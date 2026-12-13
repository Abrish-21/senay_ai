"""Run and schedule SENAY's daily scraping, classification, and alert pipeline."""

from __future__ import annotations

import asyncio
import logging
from datetime import datetime, timezone
from threading import Event
from typing import Any, Callable, Coroutine

from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger

from db import init_db

LOGGER = logging.getLogger(__name__)


def _configure_logging() -> None:
    """Configure the standard SENAY logging format."""
    logging.basicConfig(
        level=logging.INFO,
        format="[SENAY][%(asctime)s][%(levelname)s] %(message)s",
    )


def _run_async(coroutine: Coroutine[Any, Any, None]) -> None:
    """Run an async pipeline operation from the synchronous scheduler."""
    asyncio.run(coroutine)


def _failure_alert(error: Exception) -> None:
    """Send a best-effort Telegram alert for a failed pipeline step."""
    try:
        from alerts.telegram_alert import send_scraper_failure_alert

        _run_async(send_scraper_failure_alert(str(error)))
    except Exception:
        LOGGER.exception("Could not send pipeline failure alert.")


def _run_step(name: str, operation: Callable[[], None]) -> None:
    """Run one pipeline step while isolating and reporting its failures."""
    try:
        operation()
    except Exception as error:
        LOGGER.exception("Pipeline step %s failed.", name)
        _failure_alert(error)


def run_pipeline_now() -> None:
    """Run all pipeline steps immediately, continuing after individual failures."""

    def scrape_telegram() -> None:
        """Load and run Telegram collection independently of other adapters."""
        from scrapers.telegram_scraper import run_telegram_scraper

        _run_async(run_telegram_scraper())

    def scrape_facebook() -> None:
        """Load and run Facebook collection as an isolated pipeline step."""
        from scrapers.facebook_scraper import run_facebook_scraper

        run_facebook_scraper()

    def classify() -> None:
        """Load and run the classifier lazily so scheduler startup needs no model."""
        from classifier.inference import classify_unclassified_posts

        classify_unclassified_posts()

    def check_spikes() -> None:
        """Load and run spike detection independently of collection adapters."""
        from alerts.spike_detector import run_spike_check

        run_spike_check()

    steps: tuple[tuple[str, Callable[[], None]], ...] = (
        ("Telegram scraper", scrape_telegram),
        ("Facebook scraper", scrape_facebook),
        ("Classifier", classify),
        ("Spike check", check_spikes),
    )
    for name, operation in steps:
        _run_step(name, operation)
    LOGGER.info("Daily pipeline complete at %s", datetime.now(timezone.utc).isoformat())


def _run_weekly_digest() -> None:
    """Run the weekly digest job with isolated error handling."""
    from digest.weekly_digest import run_weekly_digest

    _run_step("Weekly digest", run_weekly_digest)


def start_scheduler() -> BackgroundScheduler:
    """Initialize the database, register UTC jobs, and start the scheduler."""
    _configure_logging()
    init_db()
    scheduler = BackgroundScheduler(timezone="UTC")
    scheduler.add_job(
        run_pipeline_now,
        CronTrigger(hour=2, minute=0, timezone="UTC"),
        id="daily_pipeline",
        replace_existing=True,
    )
    scheduler.add_job(
        _run_weekly_digest,
        CronTrigger(day_of_week="mon", hour=7, minute=0, timezone="UTC"),
        id="weekly_digest",
        replace_existing=True,
    )
    scheduler.start()
    print(
        "✓ SENAY scheduler started. Daily scrape at 02:00 UTC. "
        "Weekly digest Mondays at 07:00 UTC."
    )
    return scheduler


if __name__ == "__main__":
    start_scheduler()
    Event().wait()
