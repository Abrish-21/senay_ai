"""Detect and record sudden increases in harmful SENAY posts."""

from __future__ import annotations

import asyncio
import logging
from datetime import datetime, timedelta, timezone
from typing import Any

from alerts.telegram_alert import send_spike_alert
from config import SPIKE_THRESHOLD_MULTIPLIER, SPIKE_WINDOW_HOURS
from db import get_connection, init_db

LOGGER = logging.getLogger(__name__)


def _configure_logging() -> None:
    """Configure the standard SENAY logging format for standalone execution."""
    logging.basicConfig(
        level=logging.INFO,
        format="[SENAY][%(asctime)s][%(levelname)s] %(message)s",
    )


def _iso(value: datetime) -> str:
    """Return a normalized UTC ISO-8601 timestamp."""
    return value.astimezone(timezone.utc).isoformat()


def detect_spikes() -> list[dict[str, Any]]:
    """Detect unalerted harmful-content spikes for every monitored source."""
    init_db()
    window_end = datetime.now(timezone.utc)
    window_start = window_end - timedelta(hours=SPIKE_WINDOW_HOURS)
    baseline_start = window_start - timedelta(hours=SPIKE_WINDOW_HOURS)
    baseline_end = window_start
    current_start_iso = _iso(window_start)
    current_end_iso = _iso(window_end)
    baseline_start_iso = _iso(baseline_start)
    baseline_end_iso = _iso(baseline_end)
    cutoff_iso = _iso(window_end - timedelta(hours=24))

    with get_connection() as connection:
        sources = connection.execute(
            """
            SELECT DISTINCT source_name, platform
            FROM posts
            WHERE is_harmful = 1
            """
        ).fetchall()
        spikes: list[dict[str, Any]] = []
        for source in sources:
            current_count = connection.execute(
                """
                SELECT COUNT(*) FROM posts
                WHERE source_name = ? AND platform = ? AND is_harmful = 1
                  AND timestamp >= ? AND timestamp <= ?
                """,
                (source["source_name"], source["platform"], current_start_iso, current_end_iso),
            ).fetchone()[0]
            baseline_count = connection.execute(
                """
                SELECT COUNT(*) FROM posts
                WHERE source_name = ? AND platform = ? AND is_harmful = 1
                  AND timestamp >= ? AND timestamp < ?
                """,
                (source["source_name"], source["platform"], baseline_start_iso, baseline_end_iso),
            ).fetchone()[0]
            is_spike = (
                (baseline_count > 0 and current_count >= baseline_count * SPIKE_THRESHOLD_MULTIPLIER)
                or (baseline_count == 0 and current_count >= 5)
            )
            if not is_spike:
                continue
            recent_event = connection.execute(
                """
                SELECT 1 FROM spike_events
                WHERE source_name = ? AND platform = ? AND alerted_at >= ?
                LIMIT 1
                """,
                (source["source_name"], source["platform"], cutoff_iso),
            ).fetchone()
            if recent_event:
                continue
            ratio = current_count / baseline_count if baseline_count else float(current_count)
            spike = {
                "source_name": source["source_name"],
                "platform": source["platform"],
                "current_count": current_count,
                "baseline_count": baseline_count,
                "ratio": ratio,
            }
            connection.execute(
                """
                INSERT INTO spike_events
                    (source_name, platform, window_start, window_end,
                     post_count, baseline_count, alerted_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    source["source_name"],
                    source["platform"],
                    current_start_iso,
                    current_end_iso,
                    current_count,
                    baseline_count,
                    current_end_iso,
                ),
            )
            spikes.append(spike)
    return spikes


def run_spike_check() -> None:
    """Detect spikes, send alerts, and print the number detected."""
    _configure_logging()
    spikes = detect_spikes()
    for spike in spikes:
        try:
            asyncio.run(send_spike_alert(spike))
        except Exception:
            LOGGER.exception("Failed to send spike alert for %s.", spike["source_name"])
    print(f"Spike check complete: {len(spikes)} spikes detected")
