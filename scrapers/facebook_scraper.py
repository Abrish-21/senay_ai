"""Scrape public Facebook pages for Amharic posts and persist them for SENAY."""

from __future__ import annotations

import logging
import time
from datetime import datetime, timezone
from typing import Any, Final
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from langdetect import detect
from langdetect.lang_detect_exception import LangDetectException

from config import FB_ACCESS_TOKEN, SCRAPE_LIMIT_PER_CHANNEL
from db import get_connection, init_db

LOGGER = logging.getLogger(__name__)
GRAPH_API_URL: Final[str] = "https://graph.facebook.com/v19.0"
REQUEST_TIMEOUT_SECONDS: Final[int] = 30
SEED_PAGES: Final[list[dict[str, str]]] = [
    {"identifier": "example_page_id_1", "display_name": "Example Page 1"},
]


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


def _parse_timestamp(value: str) -> str:
    """Parse a Graph API timestamp and return UTC ISO-8601."""
    return _utc_iso(datetime.fromisoformat(value.replace("Z", "+00:00")))


def _is_amharic(text: str) -> bool:
    """Return whether a post is detected as Amharic, defaulting safely on failure."""
    try:
        return detect(text) == "am"
    except LangDetectException:
        LOGGER.debug("Language detection failed; retaining post as Amharic.", exc_info=True)
        return True


def _seed_pages() -> None:
    """Insert configured seed pages without changing existing page records."""
    now = _utc_iso(datetime.now(timezone.utc))
    with get_connection() as connection:
        connection.executemany(
            """
            INSERT OR IGNORE INTO channels
                (platform, identifier, display_name, active, added_at)
            VALUES (?, ?, ?, 1, ?)
            """,
            [
                ("facebook", page["identifier"], page["display_name"], now)
                for page in SEED_PAGES
            ],
        )


def _active_pages() -> list[dict[str, str]]:
    """Return active Facebook pages from the database."""
    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT identifier, COALESCE(display_name, identifier) AS display_name
            FROM channels
            WHERE platform = ? AND active = 1
            ORDER BY id
            """,
            ("facebook",),
        ).fetchall()
    return [dict(row) for row in rows]


def _latest_timestamp(source_name: str) -> str | None:
    """Return the newest stored timestamp for a Facebook page."""
    with get_connection() as connection:
        row = connection.execute(
            """
            SELECT MAX(timestamp) AS latest_timestamp
            FROM posts
            WHERE platform = ? AND source_name = ?
            """,
            ("facebook", source_name),
        ).fetchone()
    return row["latest_timestamp"] if row else None


def _store_post(page_name: str, post: dict[str, Any]) -> bool:
    """Store one eligible Amharic Graph API post."""
    text = (post.get("message") or "").strip()
    if len(text) < 10 or not _is_amharic(text):
        return False
    post_id = post.get("id")
    created_time = post.get("created_time")
    if not post_id or not created_time:
        LOGGER.warning("Skipping Facebook post without id or created_time.")
        return False
    with get_connection() as connection:
        cursor = connection.execute(
            """
            INSERT OR IGNORE INTO posts
                (platform, source_name, post_id, text, timestamp, language, label)
            VALUES (?, ?, ?, ?, ?, ?, NULL)
            """,
            (
                "facebook",
                page_name,
                str(post_id),
                text,
                _parse_timestamp(str(created_time)),
                "am",
            ),
        )
    return cursor.rowcount == 1


def _request_posts(page_id: str, url: str | None = None) -> dict[str, Any]:
    """Request one Graph API page, retrying a rate-limit response once."""
    import requests

    request_url = url or f"{GRAPH_API_URL}/{page_id}/posts"
    if url:
        parts = urlsplit(url)
        safe_query = urlencode(
            [(key, value) for key, value in parse_qsl(parts.query) if key != "access_token"]
        )
        request_url = urlunsplit((parts.scheme, parts.netloc, parts.path, safe_query, parts.fragment))
    params = (
        {"fields": "id,message,created_time", "limit": 100}
        if url is None
        else None
    )
    for attempt in range(2):
        response = requests.get(
            request_url,
            params=params,
            headers={"Authorization": f"Bearer {FB_ACCESS_TOKEN}"},
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        payload = response.json()
        error = payload.get("error")
        if not error:
            return payload
        code = error.get("code")
        if code in (4, 32) and attempt == 0:
            LOGGER.warning("Facebook rate limit for page %s; retrying in 60 seconds.", page_id)
            time.sleep(60)
            continue
        raise RuntimeError(
            f"Facebook API error {code}: {error.get('message', error)}"
        )
    raise RuntimeError(f"Facebook request failed for page {page_id}.")


def _log_api_error(page_id: str, error: Exception) -> None:
    """Log a Facebook API error with actionable guidance where available."""
    message = str(error)
    if "190" in message:
        LOGGER.error("FB token expired, renew FB_ACCESS_TOKEN")
    elif "200" in message:
        LOGGER.error("Insufficient permissions for page %s", page_id)
    else:
        LOGGER.error("Facebook page %s failed: %s", page_id, message)


def _scrape_page(page: dict[str, str]) -> int:
    """Fetch paginated, newer posts for one Facebook page."""
    page_id = page["identifier"]
    page_name = page["display_name"]
    latest = _latest_timestamp(page_name)
    fetched = 0
    inserted = 0
    next_url: str | None = None
    while fetched < SCRAPE_LIMIT_PER_CHANNEL:
        payload = _request_posts(page_id, next_url)
        posts = payload.get("data", [])
        if not posts:
            break
        reached_existing = False
        for post in posts:
            created_time = post.get("created_time")
            if not created_time:
                continue
            timestamp = _parse_timestamp(str(created_time))
            if latest and timestamp <= latest:
                reached_existing = True
                break
            fetched += 1
            if _store_post(page_name, post):
                inserted += 1
            if fetched >= SCRAPE_LIMIT_PER_CHANNEL:
                break
        if reached_existing or fetched >= SCRAPE_LIMIT_PER_CHANNEL:
            break
        next_url = payload.get("paging", {}).get("next")
        if not next_url:
            break
    return inserted


def run_facebook_scraper() -> None:
    """Scrape all active public Facebook pages and print a run summary."""
    _configure_logging()
    init_db()
    if not FB_ACCESS_TOKEN:
        LOGGER.warning("Facebook scraper skipped: FB_ACCESS_TOKEN is not configured.")
        print("✓ Facebook scrape skipped: FB_ACCESS_TOKEN is not configured")
        return
    _seed_pages()
    pages = _active_pages()
    new_posts = 0
    errors = 0
    for page in pages:
        try:
            new_posts += _scrape_page(page)
        except Exception as error:
            errors += 1
            _log_api_error(page["identifier"], error)
    print(
        f"✓ Facebook scrape complete: {len(pages)} pages, "
        f"{new_posts} new posts, {errors} errors"
    )


if __name__ == "__main__":
    run_facebook_scraper()
