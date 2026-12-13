"""Load and validate SENAY settings from the environment."""

from __future__ import annotations

import os
from pathlib import Path
from typing import Final

from dotenv import load_dotenv

load_dotenv(override=False)


def _required(name: str) -> str:
    """Return a required environment variable or raise a clear error."""
    value = os.getenv(name, "").strip()
    if not value:
        raise RuntimeError(
            f"Required configuration variable {name} is missing. "
            "Copy .env.example to .env and fill in all credentials."
        )
    return value


def _integer(name: str, default: int) -> int:
    """Read an integer environment variable with a descriptive error."""
    value = os.getenv(name, str(default)).strip() or str(default)
    try:
        return int(value)
    except ValueError as exc:
        raise RuntimeError(f"{name} must be an integer, got {value!r}.") from exc


def _float(name: str, default: float) -> float:
    """Read a floating-point environment variable with a descriptive error."""
    value = os.getenv(name, str(default)).strip()
    try:
        return float(value)
    except ValueError as exc:
        raise RuntimeError(f"{name} must be a number, got {value!r}.") from exc


TG_API_ID: Final[int] = _integer("TG_API_ID", 0)
if TG_API_ID <= 0:
    raise RuntimeError("TG_API_ID must be a positive integer.")
TG_API_HASH: Final[str] = _required("TG_API_HASH")
TG_BOT_TOKEN: Final[str] = _required("TG_BOT_TOKEN")
TG_ALERT_CHAT_ID: Final[str] = _required("TG_ALERT_CHAT_ID")
SENAY_API_TOKEN: Final[str] = os.getenv("SENAY_API_TOKEN", "").strip()
API_ALLOWED_ORIGINS: Final[tuple[str, ...]] = tuple(
    origin.strip()
    for origin in os.getenv(
        "API_ALLOWED_ORIGINS",
        "http://localhost:4184,http://127.0.0.1:4184",
    ).split(",")
    if origin.strip()
)
FB_ACCESS_TOKEN: Final[str] = os.getenv("FB_ACCESS_TOKEN", "").strip()
SMTP_HOST: Final[str] = os.getenv("SMTP_HOST", "").strip()
SMTP_PORT: Final[int] = _integer("SMTP_PORT", 587)
SMTP_USER: Final[str] = os.getenv("SMTP_USER", "").strip()
SMTP_PASSWORD: Final[str] = os.getenv("SMTP_PASSWORD", "").strip()
DIGEST_EMAIL_RECIPIENTS: Final[tuple[str, ...]] = tuple(
    address.strip()
    for address in os.getenv("DIGEST_EMAIL_RECIPIENTS", "").split(",")
    if address.strip()
)

MODEL_PATH: Final[Path] = Path(os.getenv("MODEL_PATH", "./model"))
DB_PATH: Final[Path] = Path(os.getenv("DB_PATH", "./senay.db"))
TG_SESSION_PATH: Final[str] = os.getenv("TG_SESSION_PATH", "./tg_session.session").strip()
SPIKE_THRESHOLD_MULTIPLIER: Final[float] = _float(
    "SPIKE_THRESHOLD_MULTIPLIER", 2.0
)
SPIKE_WINDOW_HOURS: Final[int] = _integer("SPIKE_WINDOW_HOURS", 24)
SCRAPE_LIMIT_PER_CHANNEL: Final[int] = _integer("SCRAPE_LIMIT_PER_CHANNEL", 200)


def _masked(value: str) -> str:
    """Mask a secret while retaining enough information for configuration checks."""
    return f"{value[:2]}***" if len(value) > 2 else "***"


if __name__ == "__main__":
    """Print loaded settings without exposing credentials."""
    secret_names = {
        "TG_API_HASH",
        "TG_BOT_TOKEN",
        "FB_ACCESS_TOKEN",
        "SMTP_PASSWORD",
        "SENAY_API_TOKEN",
    }
    for name in (
        "TG_API_ID",
        "TG_API_HASH",
        "TG_BOT_TOKEN",
        "TG_ALERT_CHAT_ID",
        "SENAY_API_TOKEN",
        "API_ALLOWED_ORIGINS",
        "FB_ACCESS_TOKEN",
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_USER",
        "SMTP_PASSWORD",
        "DIGEST_EMAIL_RECIPIENTS",
        "MODEL_PATH",
        "DB_PATH",
        "SPIKE_THRESHOLD_MULTIPLIER",
        "SPIKE_WINDOW_HOURS",
        "SCRAPE_LIMIT_PER_CHANNEL",
    ):
        value = globals()[name]
        rendered = ", ".join(value) if isinstance(value, tuple) else str(value)
        print(f"{name}={_masked(rendered) if name in secret_names else rendered}")
