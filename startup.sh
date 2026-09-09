#!/bin/bash
set -euo pipefail

python scheduler/cron.py &
scheduler_pid=$!

cleanup() {
    kill "$scheduler_pid" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

exec streamlit run dashboard/app.py \
    --server.port=8501 \
    --server.address=0.0.0.0
