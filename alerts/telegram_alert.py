"""Deliver SENAY spike and scraper-failure alerts through Telegram."""

from __future__ import annotations

from typing import Any

from telegram import Bot

from config import TG_ALERT_CHAT_ID, TG_BOT_TOKEN


def _spike_message(spike: dict[str, Any]) -> str:
    """Format a spike event as plain language for advocacy staff."""
    return (
        "🚨 SENAY ALERT — Harmful Content Spike\n\n"
        f"Channel: {spike['source_name']} ({spike['platform']})\n"
        f"Harmful posts in last 24h: {spike['current_count']}\n"
        f"Previous 24h: {spike['baseline_count']}\n"
        f"Increase: {spike['ratio']:.1f}x\n\n"
        "⚠️ This channel requires immediate attention from the advocacy team.\n"
        "Open the SENAY dashboard to review flagged posts."
    )


async def send_spike_alert(spike: dict[str, Any]) -> None:
    """Send one harmful-content spike alert to the configured Telegram chat."""
    bot = Bot(token=TG_BOT_TOKEN)
    try:
        await bot.send_message(chat_id=TG_ALERT_CHAT_ID, text=_spike_message(spike))
    finally:
        await bot.shutdown()


async def send_scraper_failure_alert(error_message: str) -> None:
    """Send a scraper failure notification to the configured Telegram chat."""
    bot = Bot(token=TG_BOT_TOKEN)
    try:
        await bot.send_message(
            chat_id=TG_ALERT_CHAT_ID,
            text=f"⚠️ SENAY scraper failed: {error_message}. Manual check required.",
        )
    finally:
        await bot.shutdown()
