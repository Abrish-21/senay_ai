# SENAY Project — Copilot Instructions

## Project
Amharic harmful narrative classifier and monitoring system for Ethiopian CSO (ECYDO).
Built for Code for Africa fellowship.

## Stack
- Python 3.11
- Telethon (Telegram scraping)
- Facebook Graph API v19.0
- HuggingFace Transformers (XLM-RoBERTa-large fine-tuned)
- SQLite via sqlite3
- Streamlit dashboard
- APScheduler
- python-telegram-bot
- Docker + docker-compose

## Model
Fine-tuned XLM-RoBERTa-large at ./model/
Labels: GBV_HARMFUL | FGM_HARMFUL | SRH_HARMFUL | SAFE

## Rules
- All secrets from config.py which reads .env — never hardcode
- All SQL must use parameterized queries
- UTF-8 enforced everywhere (Ethiopic script)
- No author PII stored — only public content
- Every function needs a docstring and type hints
- Use logging module not print for production code