"""Run XLM-RoBERTa inference and persist classifications for SENAY posts."""

from __future__ import annotations

import logging
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from transformers import pipeline

from config import MODEL_PATH
from db import get_connection, init_db

LOGGER = logging.getLogger(__name__)


def _load_classifier() -> Any:
    """Load the configured classifier once and explain missing model files clearly."""
    model_path = Path(MODEL_PATH)
    if not model_path.exists():
        raise FileNotFoundError(
            f"Fine-tuned model not found at {model_path}. "
            "Place the trained model in ./model/ or set MODEL_PATH in .env."
        )
    try:
        return pipeline("text-classification", model=str(model_path), top_k=1)
    except (OSError, ValueError) as error:
        raise RuntimeError(
            f"Could not load the classifier from {model_path}. "
            "Check that the fine-tuned model files are complete."
        ) from error


classifier: Any = _load_classifier()


def _configure_logging() -> None:
    """Configure the standard SENAY logging format for standalone execution."""
    logging.basicConfig(
        level=logging.INFO,
        format="[SENAY][%(asctime)s][%(levelname)s] %(message)s",
    )


def _now_iso() -> str:
    """Return the current UTC time as ISO-8601."""
    return datetime.now(timezone.utc).isoformat()


def _result_dict(result: Any) -> dict[str, Any]:
    """Normalize one pipeline result from either supported top-k shape."""
    while isinstance(result, list):
        if not result:
            raise ValueError("Classifier returned no result.")
        result = result[0]
    if not isinstance(result, dict) or "label" not in result or "score" not in result:
        raise ValueError(f"Unexpected classifier result: {result!r}")
    label = str(result["label"])
    return {
        "label": label,
        "confidence": float(result["score"]),
        "category": label,
        "is_harmful": 0 if label == "SAFE" else 1,
    }


def classify_single_post(text: str) -> dict[str, Any]:
    """Classify one post for the dashboard live demo."""
    if not text.strip():
        raise ValueError("Text must not be empty.")
    result = classifier(text, truncation=True, max_length=512)
    return _result_dict(result)


def classify_unclassified_posts(batch_size: int = 32) -> dict[str, int]:
    """Classify all unclassified posts in bounded batches and update the database."""
    if batch_size <= 0:
        raise ValueError("batch_size must be greater than zero.")
    _configure_logging()
    init_db()
    with get_connection() as connection:
        posts = connection.execute(
            "SELECT id, text FROM posts WHERE label IS NULL ORDER BY id"
        ).fetchall()

    total = len(posts)
    harmful = 0
    for start in range(0, total, batch_size):
        batch = posts[start : start + batch_size]
        results = classifier(
            [str(post["text"]) for post in batch],
            truncation=True,
            max_length=512,
        )
        if len(results) != len(batch):
            raise ValueError(
                f"Classifier returned {len(results)} results for {len(batch)} posts."
            )
        updates: list[tuple[str, float, str, int, str, int]] = []
        classified_at = _now_iso()
        for post, result in zip(batch, results):
            prediction = _result_dict(result)
            harmful += prediction["is_harmful"]
            updates.append(
                (
                    prediction["label"],
                    prediction["confidence"],
                    prediction["category"],
                    prediction["is_harmful"],
                    classified_at,
                    int(post["id"]),
                )
            )
        with get_connection() as connection:
            connection.executemany(
                """
                UPDATE posts
                SET label = ?, confidence = ?, category = ?,
                    is_harmful = ?, classified_at = ?
                WHERE id = ?
                """,
                updates,
            )
        processed = min(start + len(batch), total)
        if processed % 100 == 0 or processed == total:
            LOGGER.info("Classified %d/%d posts.", processed, total)

    safe = total - harmful
    summary = {
        "total_classified": total,
        "harmful_count": harmful,
        "safe_count": safe,
    }
    print(
        f"✓ Classification complete: {total} posts "
        f"({harmful} harmful, {safe} safe)"
    )
    return summary
