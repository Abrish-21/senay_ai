"""SQLite persistence helpers and schema initialization for SENAY."""

from __future__ import annotations

import sqlite3
from pathlib import Path
from typing import Final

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


if __name__ == "__main__":
    init_db()
    print("✓ SENAY database initialized")
