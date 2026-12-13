"""Scrape public Telegram channels for Amharic posts and persist them for SENAY."""

from __future__ import annotations

import logging
from datetime import datetime, timezone
from typing import Any, Final

from langdetect import detect
from langdetect.lang_detect_exception import LangDetectException
from telethon import TelegramClient

from config import SCRAPE_LIMIT_PER_CHANNEL, TG_API_HASH, TG_API_ID, TG_SESSION_PATH
from db import get_connection, init_db

LOGGER = logging.getLogger(__name__)
SEED_CHANNELS: Final[list[dict[str, str]]] = [
    {"identifier": "EthPHI", "display_name": "Ethiopian Public Health Institute"},
    {"identifier": "bbcamharicofficial", "display_name": "BBC Amharic"},
    {"identifier": "EthiopianNewsA", "display_name": "Ethiopian News Agency"},
]
SESSION_PATH: Final[str] = TG_SESSION_PATH


def _configure_logging() -> None:
    """Configure the standard SENAY logging format for standalone execution."""
    logging.basicConfig(
        level=logging.INFO,
        format="[SENAY][%(asctime)s][%(levelname)s] %(message)s",
    )


def _utc_iso(value: datetime) -> str:
    """Return a timezone-aware datetime as a normalized UTC ISO-8601 string."""
    if value.tzinfo is None:
        value = value.replace(tzinfo=timezone.utc)
    return value.astimezone(timezone.utc).isoformat()


def _detect_language(text: str) -> str:
    """Detect language, returning Amharic for uncertain or failed detection."""
    try:
        return detect(text)
    except LangDetectException:
        LOGGER.debug("Language detection failed; defaulting to Amharic.", exc_info=True)
        return "am"


def _seed_channels() -> None:
    """Insert configured seed channels without changing existing channel records."""
    now = _utc_iso(datetime.now(timezone.utc))
    with get_connection() as connection:
        connection.executemany(
            """
            INSERT OR IGNORE INTO channels
                (platform, identifier, display_name, active, added_at)
            VALUES (?, ?, ?, 1, ?)
            """,
            [
                ("telegram", channel["identifier"], channel["display_name"], now)
                for channel in SEED_CHANNELS
            ],
        )


def _active_channels() -> list[dict[str, str]]:
    """Return active Telegram channels from the database."""
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT identifier, COALESCE(display_name, identifier) AS display_name
            FROM channels
            WHERE platform = ? AND active = 1
            ORDER BY id
            """,
            ("telegram",),
        ).fetchall()
    return [dict(row) for row in rows]


def _latest_timestamp(identifier: str) -> str | None:
    """Return the newest stored timestamp for a Telegram channel."""
    with get_connection() as connection:
        row = connection.execute(
            """
            SELECT MAX(timestamp) AS latest_timestamp
            FROM posts
            WHERE platform = ? AND source_name = ?
            """,
            ("telegram", identifier),
        ).fetchone()
    return row["latest_timestamp"] if row else None


def _store_message(identifier: str, message: Any) -> bool:
    """Store one eligible Telegram message and report whether it was inserted."""
    text = (getattr(message, "text", None) or "").strip()
    if len(text) < 10:
        return False
    language = _detect_language(text)
    if language != "am":
        return False

    message_date = getattr(message, "date", None)
    if not isinstance(message_date, datetime):
        LOGGER.warning("Skipping Telegram message %s without a valid date.", getattr(message, "id", "?"))
        return False

    with get_connection() as connection:
        cursor = connection.execute(
            """
            INSERT OR IGNORE INTO posts
                (platform, source_name, post_id, text, timestamp, language, label)
            VALUES (?, ?, ?, ?, ?, ?, NULL)
            """,
            (
                "telegram",
                identifier,
                str(message.id),
                text,
                _utc_iso(message_date),
                language,
            ),
        )
    return cursor.rowcount == 1


async def _scrape_channel(client: TelegramClient, channel: dict[str, str]) -> int:
    """Fetch and store new messages for one channel."""
    identifier = channel["identifier"]
    latest = _latest_timestamp(identifier)
    inserted = 0
    async for message in client.iter_messages(
        identifier,
        limit=SCRAPE_LIMIT_PER_CHANNEL,
    ):
        message_date = getattr(message, "date", None)
        if latest and isinstance(message_date, datetime):
            if _utc_iso(message_date) <= latest:
                break
        if _store_message(identifier, message):
            inserted += 1
    return inserted


async def run_telegram_scraper() -> None:
    """Scrape all active public Telegram channels and print a run summary."""
    _configure_logging()
    init_db()
    _seed_channels()
    channels = _active_channels()
    new_posts = 0
    errors = 0

    client = TelegramClient(SESSION_PATH, TG_API_ID, TG_API_HASH)
    await client.connect()
    try:
        if not await client.is_user_authorized():
            raise RuntimeError(
                "Telegram session is not authenticated. Run this scraper interactively "
                "once and complete the phone-code login to create tg_session.session."
            )
        for channel in channels:
            try:
                new_posts += await _scrape_channel(client, channel)
            except Exception:
                errors += 1
                LOGGER.exception("Telegram channel %s failed.", channel["identifier"])
    finally:
        await client.disconnect()

    print(
        f"✓ Telegram scrape complete: {len(channels)} channels, "
        f"{new_posts} new posts, {errors} errors"
    )


if __name__ == "__main__":
    import asyncio

    asyncio.run(run_telegram_scraper())
