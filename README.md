# SENAY — Harmful Narrative Monitor

## What is SENAY?

SENAY helps ECYDO monitor public conversations for harmful narratives related to
gender-based violence (GBV), female genital mutilation (FGM), and sexual and
reproductive health (SRH). It collects public posts from configured Telegram
channels and Facebook pages, then classifies them for review.

The system is designed for advocacy staff, not only engineers. A dashboard
shows trends, flagged posts, active sources, and spike alerts. Weekly summaries
are delivered by email and Telegram so the team can act without checking the
dashboard every day. SENAY currently stores and processes Amharic content only.

## System Architecture

```text
 Public Telegram channels ─┐
                           ├─> Scrapers ─> SQLite (senay.db)
 Public Facebook pages ────┘                    │
                                               ▼
                                   XLM-RoBERTa Classifier
                                               │
                         ┌─────────────────────┼─────────────────────┐
                         ▼                     ▼                     ▼
                    Dashboard             Spike Alerts          Weekly Digest
                  (React + API)         (Telegram Bot)       (Email + Telegram)
```

## Quick Start

1. Clone this repository and enter its directory.
2. Create configuration: `cp .env.example .env`.
3. Fill every credential in `.env` (see [Getting Credentials](#getting-credentials)).
4. Place the fine-tuned model files in `./model/`.
5. Start the complete deployment:
   `docker-compose up --build`
6. Open <http://localhost:8501>.

For local development, install `requirements.txt`, initialize the database with
`python db.py`, and run `streamlit run dashboard/app.py`. The scheduled worker
can be started separately with `python scheduler/cron.py`.

## React Frontends

The public landing page and staff dashboard share a React-based frontend under
`web/` while remaining independently deployable:

- `web/landing` — public storytelling page, preserving the refined landing-page
  layout and interactions.
- `web/dashboard` — responsive staff dashboard with SENAY's shared design
  language, charts, flagged-post review, spike alerts, and live classifier demo.

For a local preview without Node installed, serve each directory with any static
server:

```bash
python -m http.server 4183 --directory web/landing
python -m http.server 4184 --directory web/dashboard
```

The checked-in bundles are browser-ready React output. In a normal Node
deployment, replace the Deno bundle step with the team's preferred Vite
pipeline; JSX source remains in each app's `src/` directory.

## Backend API

The React dashboard connects to the FastAPI service in `api/main.py`. Start it
locally with `python api/main.py` or `uvicorn api.main:app --port 8000`.
The service exposes `/health`, metrics, trends, categories, channels, posts,
spike events, live classification, feedback, and background pipeline controls.
Set `window.SENAY_API_BASE` before the dashboard bundle loads when the API is
hosted on a different origin.

## Getting Credentials

- **Telegram API:** create an application at <https://my.telegram.org>. Use its
  API ID and API hash for `TG_API_ID` and `TG_API_HASH`.
- **Telegram Bot:** message `@BotFather`, use `/newbot`, and save the token as
  `TG_BOT_TOKEN`. Add the bot to the alert chat and set `TG_ALERT_CHAT_ID`.
- **Facebook Graph API:** create a Meta developer app, request access to the
  public pages ECYDO is authorized to monitor, and set the resulting token as
  `FB_ACCESS_TOKEN`. Tokens must be renewed before expiry. Until configured,
  Facebook collection is skipped while Telegram monitoring continues normally.
- **SMTP:** use an SMTP provider. Gmail App Passwords are recommended over a
  normal account password. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and
  `SMTP_PASSWORD`.
- **Digest recipients:** set `DIGEST_EMAIL_RECIPIENTS` to comma-separated email
  addresses.

Never commit `.env`, access tokens, model files, database files, or Telegram
session files.

## Adding New Channels to Monitor

Initialize the database first, then insert a public source using SQLite:

```bash
sqlite3 senay.db
INSERT INTO channels (platform, identifier, display_name, added_at)
VALUES ('telegram', 'public_channel_name', 'Display Name', datetime('now'));
INSERT INTO channels (platform, identifier, display_name, added_at)
VALUES ('facebook', 'PAGE_ID', 'Display Name', datetime('now'));
```

Use the Telegram public username without `@`. For Facebook, use the page ID.
Set `active = 0` to pause a source without deleting its history:

```sql
UPDATE channels SET active = 0 WHERE identifier = 'public_channel_name';
```

## Classifier Operations

Prepare reviewed Amharic examples with the four labels
`GBV_HARMFUL`, `FGM_HARMFUL`, `SRH_HARMFUL`, and `SAFE`. Fine-tune an
XLM-RoBERTa model using your internal training workflow, evaluate macro F1 on a
held-out validation set, and replace the contents of `./model/` with the exported
Transformers model files. Restart the scheduler and dashboard after replacing
the model. Keep training data and checkpoints outside version control.

## Troubleshooting

1. **Configuration variable missing:** copy `.env.example` to `.env` and fill
   every required value. Configuration intentionally fails loudly.
2. **Model not found:** verify that `MODEL_PATH` points to a complete model
   directory, normally `./model/`.
3. **Telegram authentication/session error:** check API credentials, run the
   Telegram scraper interactively once, and persist `tg_session.session`.
4. **Facebook error 190 or 200:** renew `FB_ACCESS_TOKEN` or request the
   required page permissions from Meta.
5. **No posts appear:** confirm the channel/page is public and active in the
   `channels` table, then use the dashboard action to run the pipeline manually.

## Data Privacy Notes

SENAY monitors public channels and public pages only. It stores public post
text, source name, platform, timestamp, language, classification, confidence,
and operational event data. It does **not** store author usernames, user IDs,
profile photos, private messages, or other author PII. Access tokens and
credentials remain in `.env`, which is excluded from Git.

Flagged content is shown for internal advocacy review and should not be
reshared. ECYDO should apply its retention, access-control, and safeguarding
policies to the SQLite database and exported reports.

## Model Card

- **Architecture:** fine-tuned XLM-RoBERTa-large sequence classifier.
- **Supported input:** Amharic text; UTF-8/Ethiopic script is preserved.
- **Labels:** `GBV_HARMFUL`, `FGM_HARMFUL`, `SRH_HARMFUL`, `SAFE`.
- **Reported performance:** approximately 0.90 macro F1 on the held-out
  evaluation set supplied with the model.
- **Limitations:** predictions are advisory, confidence is not certainty, and
  sarcasm, code-switching, emerging terminology, and context outside a single
  post may reduce accuracy. Advocacy staff should review flagged content before
  taking action.

## License

MIT
