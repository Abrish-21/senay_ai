"""Generate and deliver weekly harmful-narrative summaries for SENAY."""

from __future__ import annotations

import asyncio
import logging
import smtplib
from datetime import datetime, timedelta, timezone
from email.mime.text import MIMEText
from typing import Any

from telegram import Bot

from config import (
    DIGEST_EMAIL_RECIPIENTS,
    SMTP_HOST,
    SMTP_PASSWORD,
    SMTP_PORT,
    SMTP_USER,
    TG_ALERT_CHAT_ID,
    TG_BOT_TOKEN,
)
from db import get_connection, init_db

LOGGER = logging.getLogger(__name__)
TELEGRAM_LIMIT = 4096
CATEGORIES = ("GBV_HARMFUL", "FGM_HARMFUL", "SRH_HARMFUL")


def _week_bounds() -> tuple[datetime, datetime]:
    """Return the UTC seven-day interval ending at the current instant."""
    end = datetime.now(timezone.utc)
    return end - timedelta(days=7), end


def generate_digest_data() -> dict[str, Any]:
    """Aggregate the past seven days of classified posts for the weekly digest."""
    init_db()
    start, end = _week_bounds()
    start_iso, end_iso = start.isoformat(), end.isoformat()
    with get_connection() as connection:
        total = connection.execute(
            "SELECT COUNT(*) FROM posts WHERE timestamp >= ? AND timestamp <= ?",
            (start_iso, end_iso),
        ).fetchone()[0]
        harmful = connection.execute(
            """
            SELECT COUNT(*) FROM posts
            WHERE timestamp >= ? AND timestamp <= ? AND is_harmful = 1
            """,
            (start_iso, end_iso),
        ).fetchone()[0]
        category_rows = connection.execute(
            """
            SELECT category, COUNT(*) AS count FROM posts
            WHERE timestamp >= ? AND timestamp <= ? AND is_harmful = 1
            GROUP BY category
            """,
            (start_iso, end_iso),
        ).fetchall()
        by_category = {category: 0 for category in CATEGORIES}
        by_category.update({row["category"]: row["count"] for row in category_rows if row["category"]})
        top_rows = connection.execute(
            """
            SELECT source_name, platform, COUNT(*) AS harmful_count
            FROM posts
            WHERE timestamp >= ? AND timestamp <= ? AND is_harmful = 1
            GROUP BY source_name, platform
            ORDER BY harmful_count DESC, source_name ASC
            LIMIT 5
            """,
            (start_iso, end_iso),
        ).fetchall()
        sample_rows = connection.execute(
            """
            SELECT source_name, platform, text, category, confidence
            FROM posts
            WHERE timestamp >= ? AND timestamp <= ? AND is_harmful = 1
              AND category IN (?, ?, ?)
            ORDER BY confidence DESC, timestamp DESC
            """,
            (start_iso, end_iso, *CATEGORIES),
        ).fetchall()
        samples: list[dict[str, Any]] = []
        seen_categories: set[str] = set()
        for row in sample_rows:
            if row["category"] in seen_categories:
                continue
            seen_categories.add(row["category"])
            samples.append(
                {
                    "source_name": row["source_name"],
                    "platform": row["platform"],
                    "text_preview": row["text"][:200],
                    "category": row["category"],
                    "confidence": float(row["confidence"] or 0),
                }
            )
            if len(samples) == len(CATEGORIES):
                break
        new_rows = connection.execute(
            """
            SELECT source_name, platform, MIN(timestamp) AS first_seen
            FROM posts
            GROUP BY source_name, platform
            HAVING first_seen >= ? AND first_seen <= ?
            ORDER BY first_seen
            """,
            (start_iso, end_iso),
        ).fetchall()
    return {
        "week_start": start.date().isoformat(),
        "week_end": end.date().isoformat(),
        "total_posts_scanned": total,
        "total_harmful_posts": harmful,
        "harmful_pct": (harmful / total * 100) if total else 0.0,
        "by_category": by_category,
        "top_5_channels": [dict(row) for row in top_rows],
        "sample_harmful_posts": samples,
        "new_channels_detected": [
            {"source_name": row["source_name"], "platform": row["platform"]}
            for row in new_rows
        ],
    }


def format_digest_text(data: dict[str, Any]) -> str:
    """Format aggregated digest data as plain text for staff."""
    lines = [
        "═" * 39,
        f"SENAY Weekly Digest — {data['week_start']} to {data['week_end']}",
        "═" * 39,
        "",
        "📊 OVERVIEW",
        f"Total posts scanned: {data['total_posts_scanned']}",
        f"Harmful posts detected: {data['total_harmful_posts']} ({data['harmful_pct']:.1f}%)",
        "",
        "📂 BY CATEGORY",
        f"• GBV-related harmful content: {data['by_category'].get('GBV_HARMFUL', 0)} posts",
        f"• FGM-related harmful content: {data['by_category'].get('FGM_HARMFUL', 0)} posts",
        f"• SRH misinformation: {data['by_category'].get('SRH_HARMFUL', 0)} posts",
        "",
        "🔴 TOP 5 MOST ACTIVE HARMFUL CHANNELS THIS WEEK",
    ]
    lines.extend(
        f"{index}. {row['source_name']} ({row['platform']}) — {row['harmful_count']} harmful posts"
        for index, row in enumerate(data["top_5_channels"], 1)
    )
    if not data["top_5_channels"]:
        lines.append("None detected this week.")
    lines.extend(["", "📌 SAMPLE FLAGGED CONTENT (for context only — do not reshare)"])
    for sample in data["sample_harmful_posts"]:
        lines.extend(
            [
                f"[Category: {sample['category']} | Confidence: {sample['confidence']:.0%}]",
                f"Source: {sample['source_name']}",
                f"\"{sample['text_preview']}...\"",
            ]
        )
    if not data["sample_harmful_posts"]:
        lines.append("None detected this week.")
    lines.extend(["", "🆕 NEW CHANNELS DETECTED THIS WEEK"])
    lines.extend(
        f"{row['source_name']} ({row['platform']})"
        for row in data["new_channels_detected"]
    )
    if not data["new_channels_detected"]:
        lines.append("None detected this week.")
    lines.extend(
        [
            "",
            "─────────────────────────────────────",
            "Generated by SENAY | Built for ECYDO operations",
            "To flag a false positive, reply to this message or use the feedback form.",
            "═" * 39,
        ]
    )
    return "\n".join(lines)


def send_digest_email(digest_text: str) -> None:
    """Send the digest as UTF-8 plain text email, logging SMTP failures."""
    if not all((SMTP_HOST, SMTP_USER, SMTP_PASSWORD, DIGEST_EMAIL_RECIPIENTS)):
        LOGGER.warning("Weekly digest email skipped: SMTP configuration is incomplete.")
        return
    message = MIMEText(digest_text, "plain", "utf-8")
    message["Subject"] = "SENAY Weekly Digest"
    message["From"] = SMTP_USER
    message["To"] = ", ".join(DIGEST_EMAIL_RECIPIENTS)
    try:
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=30) as smtp:
            smtp.starttls()
            smtp.login(SMTP_USER, SMTP_PASSWORD)
            smtp.sendmail(SMTP_USER, list(DIGEST_EMAIL_RECIPIENTS), message.as_string())
    except smtplib.SMTPException:
        LOGGER.exception("Failed to send weekly digest email.")


def _chunks(text: str) -> list[str]:
    """Split text into Telegram-safe chunks without dropping content."""
    return [text[index : index + TELEGRAM_LIMIT] for index in range(0, len(text), TELEGRAM_LIMIT)] or [""]


async def send_digest_telegram(digest_text: str) -> None:
    """Send the digest in one or more Telegram-safe messages."""
    bot = Bot(token=TG_BOT_TOKEN)
    try:
        for chunk in _chunks(digest_text):
            await bot.send_message(chat_id=TG_ALERT_CHAT_ID, text=chunk)
    finally:
        await bot.shutdown()


def run_weekly_digest() -> None:
    """Generate and deliver the weekly digest through email and Telegram."""
    data = generate_digest_data()
    digest_text = format_digest_text(data)
    send_digest_email(digest_text)
    asyncio.run(send_digest_telegram(digest_text))
    print(f"✓ Weekly digest sent to {len(DIGEST_EMAIL_RECIPIENTS)} recipients")
