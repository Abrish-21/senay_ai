"""SQLite persistence helpers and schema initialization for SENAY."""

from __future__ import annotations

import sqlite3
from pathlib import Path
from datetime import datetime, timezone
from typing import Any, Final

from config import DB_PATH

SCHEMA: Final[str] = """
CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    platform TEXT NOT NULL,
    source_name TEXT NOT NULL,
    post_id TEXT NOT NULL,
    text TEXT NOT NULL,
    timestamp TEXT NOT NULL,
    language TEXT DEFAULT 'am',
    label TEXT,
    confidence REAL,
    category TEXT,
    classified_at TEXT,
    is_harmful INTEGER DEFAULT 0,
    UNIQUE(platform, post_id)
);
CREATE TABLE IF NOT EXISTS channels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    platform TEXT NOT NULL,
    identifier TEXT NOT NULL UNIQUE,
    display_name TEXT,
    active INTEGER DEFAULT 1,
    added_at TEXT
);
CREATE TABLE IF NOT EXISTS spike_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source_name TEXT,
    platform TEXT,
    window_start TEXT,
    window_end TEXT,
    post_count INTEGER,
    baseline_count INTEGER,
    alerted_at TEXT
);
CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER REFERENCES posts(id),
    reported_label TEXT,
    correct_label TEXT,
    reported_at TEXT,
    notes TEXT
);
"""


def get_connection(db_path: Path | str = DB_PATH) -> sqlite3.Connection:
    """Open a UTF-8 SQLite connection with rows accessible by column name."""
    connection = sqlite3.connect(str(db_path))
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def init_db(db_path: Path | str = DB_PATH) -> None:
    """Create every SENAY table if it does not already exist."""
    path = Path(db_path)
    path.parent.mkdir(parents=True, exist_ok=True)
    with get_connection(path) as connection:
        connection.executescript(SCHEMA)


def query_rows(query: str, parameters: tuple[Any, ...] = ()) -> list[dict[str, Any]]:
    """Run a parameterized read query and return dictionaries for dashboard use."""
    with get_connection() as connection:
        return [dict(row) for row in connection.execute(query, parameters).fetchall()]


def insert_feedback(post_id: int, correct_label: str, notes: str = "") -> None:
    """Store reviewer feedback with the post's original predicted label."""
    with get_connection() as connection:
        post = connection.execute(
            "SELECT label FROM posts WHERE id = ?", (post_id,)
        ).fetchone()
        if post is None:
            raise ValueError(f"Post {post_id} does not exist.")
        connection.execute(
            """
            INSERT INTO feedback (post_id, reported_label, correct_label, reported_at, notes)
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                post_id,
                post["label"],
                correct_label,
                datetime.now(timezone.utc).isoformat(),
                notes,
            ),
        )


def dashboard_metrics() -> dict[str, Any]:
    """Return all-time dashboard metric values."""
    rows = query_rows(
        """
        SELECT
            (SELECT COUNT(*) FROM posts) AS total_posts,
            (SELECT COUNT(*) FROM posts WHERE is_harmful = 1) AS harmful_posts,
            (SELECT COUNT(*) FROM channels WHERE active = 1) AS active_channels,
            (SELECT MAX(timestamp) FROM posts) AS last_scrape
        """
    )
    return rows[0] if rows else {
        "total_posts": 0, "harmful_posts": 0, "active_channels": 0, "last_scrape": None
    }


def harmful_posts_since(hours: int) -> int:
    """Count harmful posts created within the requested number of past hours."""
    if hours <= 0:
        raise ValueError("hours must be greater than zero.")
    rows = query_rows(
        """
        SELECT COUNT(*) AS count FROM posts
        WHERE is_harmful = 1
          AND timestamp >= strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now', ?)
        """,
        (f"-{hours} hours",),
    )
    return int(rows[0]["count"]) if rows else 0


if __name__ == "__main__":
    init_db()
    print("✓ SENAY database initialized")
