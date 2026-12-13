# Demo Deployment Runbook

This runbook prepares SENAY for a controlled staff demo with a separately hosted static dashboard and API. It does not configure or deploy a vendor account. Choose hosting providers and supply their secret settings before the final deploy.

## Deployment Shape

- **Frontend:** static host serving `web/dashboard/` as-is. The dashboard bundle is already built; no Node build step is needed.
- **Backend:** Python 3.11 container running FastAPI. It needs a persistent writable volume for SQLite, the model files, and (if collection is enabled) the Telethon session.
- **Network:** HTTPS on both services. Configure the backend CORS origin to the exact dashboard origin.
- **Instance size:** use a backend with at least 8 GB RAM for the 2.24 GB float32 model plus Python/PyTorch overhead. Smaller instances may start the API but are not expected to load the classifier reliably.

The API supports the hosting platform's `PORT` environment variable. The `/health` route is public for provider health checks; all `/api/*` routes require a bearer token. Local Docker port mappings bind to loopback only.

## Backend Environment

Set secrets in the hosting provider's secret manager, not in source files or the frontend bundle:

| Variable | Value |
|---|---|
| `SENAY_API_TOKEN` | A randomly generated secret with at least 32 characters. Generate with `openssl rand -hex 32`. Share only with trusted demo staff. |
| `API_ALLOWED_ORIGINS` | Exact static dashboard origin, for example `https://senay-demo.example`. No wildcard. |
| `DB_PATH` | Persistent disk path, for example `/var/data/senay.db`. |
| `MODEL_PATH` | Directory containing all model artifacts, for example `/var/data/model`. |
| `TG_SESSION_PATH` | Persistent Telethon session path, for example `/var/data/tg_session`. |
| Telegram settings | `TG_API_ID`, `TG_API_HASH`, `TG_BOT_TOKEN`, and `TG_ALERT_CHAT_ID`; needed for live collection/alerts. |
| Facebook settings | `FB_ACCESS_TOKEN`; collection remains skipped without it. Replace the placeholder seed page with authorized page IDs before enabling collection. |
| Email settings | SMTP values and recipients; optional, and email delivery is skipped when incomplete. |

The bearer token is a shared demo credential, not individual user identity or role-based access. Anyone given it can access flagged post text and invoke the dashboard's action endpoints. Do not distribute it to an open audience or treat this as production authentication.

## Backend Start

For a Python service, install `requirements.txt` and start:

```sh
uvicorn api.main:app --host 0.0.0.0 --port "$PORT"
```

For container hosting, the current `Dockerfile` starts API, scheduler, and Streamlit together; publish only the API port. The Streamlit UI does not have application authentication and must not be exposed publicly. Run a single backend instance while the in-process scheduler is enabled, or scheduled jobs may run more than once.

Mount persistent storage and place `senay.db`, the complete `model/` directory, and the Telethon session file there. These files are intentionally excluded from Git; a Git-based host will not have the model or local database unless you upload or provision them separately. Verify that the deployed database contains only data appropriate for the demo.

## Frontend Setup

1. Set `window.SENAY_API_BASE` in `web/dashboard/index.html` to the backend's HTTPS URL. Keep the assignment before `bundle.js`.
2. Deploy the contents of `web/dashboard/` as a static site.
3. Set backend `API_ALLOWED_ORIGINS` to the exact deployed frontend origin.
4. Open the dashboard and enter `SENAY_API_TOKEN` when prompted. The token is held in page memory only and is not embedded in the built bundle.

For local preview, the default API URL and CORS origins target `http://127.0.0.1:8000` and the dashboard's localhost port 4184.

## Pre-Demo Checks

- Confirm `GET /health` returns `200` from the backend's public URL.
- Confirm `/api/metrics` without a bearer token returns `401`, then returns `200` with the configured token.
- Confirm the dashboard's exact origin is accepted and a different origin is not.
- Confirm the database, model, and Telegram session paths are persistent and readable/writable as intended.
- Run a real `/api/classify` request only after confirming memory headroom; the model load has not yet been verified in this environment.
- Leave the pipeline/digest buttons unused until Telegram session authorization, source IDs, outbound notifications, and operator consent are verified. The current Facebook seed is a placeholder and Facebook has no configured token.
- Confirm the provider's TLS URL, log retention, backup/restore, and access settings before sharing the demo URL.

## Current Deployment Blockers

- No frontend/backend provider has been selected and no provider account is connected here.
- The current Python virtual environment lacks `requests` and `streamlit`; a clean install from `requirements.txt` is needed for the complete application. Docker is unavailable in this environment, so the image and Compose configuration were not built or executed.
- The model is not tracked by Git and real inference was not tested due available-memory limits.
- Live Telegram/Meta/SMTP connections and provider persistence have not been verified.
