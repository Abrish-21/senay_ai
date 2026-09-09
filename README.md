# SENAY

SENAY is an Amharic harmful-narrative monitoring system for ECYDO.
Milestone 1 provides the project scaffold, typed environment configuration, and
SQLite schema. Copy `.env.example` to `.env`, fill in credentials, and run
`python db.py` to initialize the database.

Telegram ingestion currently accepts only posts detected as Amharic (`am`).
Non-Amharic posts are skipped before they are stored.
Facebook ingestion also accepts only posts detected as Amharic (`am`).

The classifier reads the fine-tuned XLM-RoBERTa model from `MODEL_PATH` (default
`./model`) and processes unclassified posts in batches, storing the predicted
category and confidence in SQLite.

Milestone 5 detects harmful-post spikes over consecutive 24-hour windows and
records each alert in `spike_events` to prevent duplicate notifications.

Milestone 6 generates a seven-day digest with category totals, leading harmful
channels, representative flagged posts, and newly observed sources. It delivers
the digest as UTF-8 email and Telegram messages.

The Streamlit dashboard presents overview metrics, trends, category and channel
charts, recent flagged posts, live classification, spike history, and feedback
capture. Run it with `streamlit run dashboard/app.py`.

The scheduler runs the complete pipeline daily at 02:00 UTC and sends the
weekly digest every Monday at 07:00 UTC. Start it with `python scheduler/cron.py`.

For Docker deployment, copy `.env.example` to `.env`, place the fine-tuned model
under `./model/`, and run `docker-compose up --build`. The container starts both
the scheduler and Streamlit dashboard, persists the SQLite database, logs, model
mount, and Telegram session, and exposes the dashboard at
`http://localhost:8501`.
