"""FastAPI service exposing SENAY data and operational controls."""

from __future__ import annotations

import asyncio
import os
import secrets
from datetime import datetime, timezone
from typing import Any

from fastapi import BackgroundTasks, Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from config import API_ALLOWED_ORIGINS, SENAY_API_TOKEN
from db import dashboard_metrics, get_connection, harmful_posts_since, init_db, insert_feedback, query_rows

app = FastAPI(
    title="SENAY API",
    description="Amharic harmful narrative monitoring API for ECYDO.",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=list(API_ALLOWED_ORIGINS),
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"],
)
bearer_scheme = HTTPBearer(auto_error=False)


def require_api_token(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
) -> None:
    """Require a configured bearer token before serving protected API routes."""
    if not SENAY_API_TOKEN:
        raise HTTPException(status_code=503, detail="API access is not configured.")
    if credentials is None or not secrets.compare_digest(
        credentials.credentials, SENAY_API_TOKEN
    ):
        raise HTTPException(
            status_code=401,
            detail="A valid bearer token is required.",
            headers={"WWW-Authenticate": "Bearer"},
        )


class ClassificationRequest(BaseModel):
    """Request body for live Amharic text classification."""

    text: str = Field(min_length=1, max_length=20_000)


class FeedbackRequest(BaseModel):
    """Request body for dashboard classification feedback."""

    post_id: int = Field(gt=0)
    correct_label: str
    notes: str = Field(default="", max_length=5_000)


def _run_async(coroutine: Any) -> None:
    """Run an async operation from a FastAPI background task."""
    asyncio.run(coroutine)


@app.on_event("startup")
def startup() -> None:
    """Initialize the idempotent SENAY database on API startup."""
    init_db()


@app.get("/health")
def health() -> dict[str, str]:
    """Return a lightweight service health response."""
    with get_connection() as connection:
        connection.execute("SELECT 1").fetchone()
    return {"status": "ok", "service": "senay-api"}


@app.get("/api/metrics", dependencies=[Depends(require_api_token)])
def metrics() -> dict[str, Any]:
    """Return all-time and recent dashboard metric values."""
    values = dashboard_metrics()
    values["today_harmful"] = harmful_posts_since(24)
    values["week_harmful"] = harmful_posts_since(24 * 7)
    return values


@app.get("/api/trends", dependencies=[Depends(require_api_token)])
def trends(
    days: int = Query(default=30, ge=1, le=365),
    hours: int | None = Query(default=None, ge=1, le=168),
    all_time: bool = Query(default=False),
) -> list[dict[str, Any]]:
    """Return harmful-category counts by hour, day, or across all history."""
    if hours is not None:
        return query_rows(
            """
            SELECT substr(timestamp, 1, 13) AS date, category, COUNT(*) AS count
            FROM posts
            WHERE is_harmful = 1
              AND timestamp >= strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now', ?)
              AND category IN (?, ?, ?)
            GROUP BY date, category ORDER BY date
            """,
            (f"-{hours} hours", "GBV_HARMFUL", "FGM_HARMFUL", "SRH_HARMFUL"),
        )
    query = """
        SELECT substr(timestamp, 1, 10) AS date, category, COUNT(*) AS count
        FROM posts
        WHERE is_harmful = 1
          AND category IN (?, ?, ?)
    """
    parameters: list[Any] = ["GBV_HARMFUL", "FGM_HARMFUL", "SRH_HARMFUL"]
    if not all_time:
        query += " AND timestamp >= strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now', ?)"
        parameters.append(f"-{days} days")
    query += " GROUP BY date, category ORDER BY date"
    return query_rows(
        query,
        tuple(parameters),
    )


@app.get("/api/categories", dependencies=[Depends(require_api_token)])
def categories() -> list[dict[str, Any]]:
    """Return all-time harmful category totals."""
    return query_rows(
        """
        SELECT category, COUNT(*) AS count FROM posts
        WHERE is_harmful = 1 AND category IN (?, ?, ?)
        GROUP BY category ORDER BY count DESC
        """,
        ("GBV_HARMFUL", "FGM_HARMFUL", "SRH_HARMFUL"),
    )


@app.get("/api/channels", dependencies=[Depends(require_api_token)])
def channels(limit: int = Query(default=10, ge=1, le=100)) -> list[dict[str, Any]]:
    """Return channels ranked by harmful-post volume."""
    return query_rows(
        """
        SELECT source_name, platform, COUNT(*) AS harmful_count
        FROM posts WHERE is_harmful = 1
        GROUP BY source_name, platform
        ORDER BY harmful_count DESC LIMIT ?
        """,
        (limit,),
    )


@app.get("/api/posts", dependencies=[Depends(require_api_token)])
def posts(
    category: str | None = None,
    platform: str | None = None,
    limit: int = Query(default=50, ge=1, le=200),
) -> list[dict[str, Any]]:
    """Return recent harmful posts with optional category/platform filters."""
    clauses = ["is_harmful = 1"]
    parameters: list[Any] = []
    if category:
        clauses.append("category = ?")
        parameters.append(category)
    if platform:
        clauses.append("platform = ?")
        parameters.append(platform)
    parameters.append(limit)
    return query_rows(
        f"""
        SELECT id, timestamp, source_name, platform, category, confidence, text
        FROM posts WHERE {' AND '.join(clauses)}
        ORDER BY timestamp DESC LIMIT ?
        """,
        tuple(parameters),
    )


@app.get("/api/spikes", dependencies=[Depends(require_api_token)])
def spikes(limit: int = Query(default=20, ge=1, le=100)) -> list[dict[str, Any]]:
    """Return recent recorded spike events."""
    return query_rows(
        """
        SELECT id, alerted_at AS date, source_name AS channel, platform,
               post_count AS harmful_posts, baseline_count AS baseline,
               CASE WHEN baseline_count > 0
                    THEN ROUND(CAST(post_count AS REAL) / baseline_count, 1)
                    ELSE post_count END AS multiplier
        FROM spike_events ORDER BY alerted_at DESC LIMIT ?
        """,
        (limit,),
    )


@app.post("/api/classify", dependencies=[Depends(require_api_token)])
def classify(request: ClassificationRequest) -> dict[str, Any]:
    """Classify one Amharic text without storing it."""
    try:
        from classifier.inference import classify_single_post
        return classify_single_post(request.text)
    except (ModuleNotFoundError, NameError) as error:
        dependency = getattr(error, "name", "runtime")
        raise HTTPException(status_code=503, detail=f"Classifier dependency is unavailable: {dependency}") from error
    except (FileNotFoundError, RuntimeError, ValueError) as error:
        raise HTTPException(status_code=422, detail=str(error)) from error


@app.post("/api/feedback", status_code=201, dependencies=[Depends(require_api_token)])
def feedback(request: FeedbackRequest) -> dict[str, str]:
    """Store staff feedback for a classified post."""
    valid_labels = {"GBV_HARMFUL", "FGM_HARMFUL", "SRH_HARMFUL", "SAFE"}
    if request.correct_label not in valid_labels:
        raise HTTPException(status_code=422, detail="Unsupported classification label.")
    with get_connection() as connection:
        exists = connection.execute(
            "SELECT 1 FROM posts WHERE id = ?", (request.post_id,)
        ).fetchone()
    if not exists:
        raise HTTPException(status_code=404, detail="Post not found.")
    insert_feedback(request.post_id, request.correct_label, request.notes)
    return {"status": "saved"}


@app.post("/api/pipeline", status_code=202, dependencies=[Depends(require_api_token)])
def pipeline(background_tasks: BackgroundTasks) -> dict[str, str]:
    """Start the complete scraper/classifier/spike pipeline in the background."""
    try:
        from scheduler.cron import run_pipeline_now
    except ModuleNotFoundError as error:
        raise HTTPException(status_code=503, detail=f"Pipeline dependency is unavailable: {error.name}") from error
    background_tasks.add_task(run_pipeline_now)
    return {"status": "started"}


@app.post("/api/classify-unclassified", status_code=202, dependencies=[Depends(require_api_token)])
def classify_unclassified(background_tasks: BackgroundTasks) -> dict[str, str]:
    """Start classification of all unclassified posts in the background."""
    try:
        from classifier.inference import classify_unclassified_posts
    except (ModuleNotFoundError, NameError) as error:
        dependency = getattr(error, "name", "runtime")
        raise HTTPException(status_code=503, detail=f"Classifier dependency is unavailable: {dependency}") from error
    background_tasks.add_task(classify_unclassified_posts)
    return {"status": "started"}


@app.post("/api/digest", status_code=202, dependencies=[Depends(require_api_token)])
def digest(background_tasks: BackgroundTasks) -> dict[str, str]:
    """Start weekly digest generation and delivery in the background."""
    try:
        from digest.weekly_digest import run_weekly_digest
    except ModuleNotFoundError as error:
        raise HTTPException(status_code=503, detail=f"Digest dependency is unavailable: {error.name}") from error
    background_tasks.add_task(run_weekly_digest)
    return {"status": "started"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "api.main:app",
        host="0.0.0.0",
        port=int(os.getenv("PORT", "8000")),
        reload=False,
    )
