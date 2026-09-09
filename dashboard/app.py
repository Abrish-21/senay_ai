"""Streamlit dashboard for ECYDO staff reviewing Amharic harmful narratives."""

from __future__ import annotations

from datetime import datetime, timezone
from typing import Any

import pandas as pd
import plotly.express as px
import streamlit as st

from db import dashboard_metrics, harmful_posts_since, init_db, insert_feedback, query_rows

st.set_page_config(layout="wide", page_title="SENAY", page_icon="🛡️")
init_db()


@st.cache_data(ttl=300)
def _metrics() -> dict[str, Any]:
    """Load top-level dashboard metrics."""
    return dashboard_metrics()


@st.cache_data(ttl=300)
def _trend_data() -> pd.DataFrame:
    """Load harmful category counts by day for the last 30 days."""
    rows = query_rows(
        """
        SELECT substr(timestamp, 1, 10) AS date, category, COUNT(*) AS count
        FROM posts
        WHERE is_harmful = 1
          AND timestamp >= strftime('%Y-%m-%dT%H:%M:%f+00:00', 'now', '-30 days')
          AND category IN (?, ?, ?)
        GROUP BY date, category ORDER BY date
        """,
        ("GBV_HARMFUL", "FGM_HARMFUL", "SRH_HARMFUL"),
    )
    return pd.DataFrame(rows)


@st.cache_data(ttl=300)
def _category_data() -> pd.DataFrame:
    """Load all-time harmful category totals."""
    return pd.DataFrame(query_rows(
        """
        SELECT category, COUNT(*) AS count FROM posts
        WHERE is_harmful = 1 AND category IN (?, ?, ?)
        GROUP BY category
        """,
        ("GBV_HARMFUL", "FGM_HARMFUL", "SRH_HARMFUL"),
    ))


@st.cache_data(ttl=300)
def _channel_data() -> pd.DataFrame:
    """Load the ten channels with the most harmful posts."""
    return pd.DataFrame(query_rows(
        """
        SELECT source_name, platform, COUNT(*) AS harmful_count
        FROM posts WHERE is_harmful = 1
        GROUP BY source_name, platform
        ORDER BY harmful_count DESC LIMIT 10
        """
    ))


@st.cache_data(ttl=300)
def _recent_posts() -> pd.DataFrame:
    """Load the fifty newest harmful posts."""
    return pd.DataFrame(query_rows(
        """
        SELECT id, timestamp, source_name, platform, category, confidence, text
        FROM posts WHERE is_harmful = 1
        ORDER BY timestamp DESC LIMIT 50
        """
    ))


@st.cache_data(ttl=300)
def _spike_events() -> pd.DataFrame:
    """Load the twenty newest spike events."""
    return pd.DataFrame(query_rows(
        """
        SELECT alerted_at AS date, source_name AS channel, platform,
               post_count AS harmful_posts, baseline_count AS baseline,
               CASE WHEN baseline_count > 0
                    THEN ROUND(CAST(post_count AS REAL) / baseline_count, 1)
                    ELSE post_count END AS multiplier
        FROM spike_events ORDER BY alerted_at DESC LIMIT 20
        """
    ))


@st.cache_data(ttl=300)
def _sidebar_counts() -> tuple[int, int]:
    """Load today's and this week's harmful-post counts."""
    return harmful_posts_since(24), harmful_posts_since(24 * 7)


def _relative_time(timestamp: str | None) -> str:
    """Format a UTC timestamp as elapsed hours for the metric card."""
    if not timestamp:
        return "No posts yet"
    value = datetime.fromisoformat(timestamp.replace("Z", "+00:00"))
    hours = max(0, int((datetime.now(timezone.utc) - value).total_seconds() // 3600))
    return f"{hours} hours ago"


def _explanation(label: str) -> str:
    """Return a plain-language explanation for a classifier label."""
    return {
        "GBV_HARMFUL": "Content that may promote or normalize gender-based violence.",
        "FGM_HARMFUL": "Content that may promote or misrepresent female genital mutilation.",
        "SRH_HARMFUL": "Misinformation or harmful claims about sexual and reproductive health.",
        "SAFE": "No harmful narrative was detected.",
    }.get(label, "The classifier returned an unrecognized category.")


st.markdown("<h1>🛡️ SENAY</h1><p>Amharic Harmful Narrative Monitor</p>", unsafe_allow_html=True)

metrics = _metrics()
st.header("Overview")
metric_columns = st.columns(4)
metric_columns[0].metric("Total Posts Scanned", metrics["total_posts"])
metric_columns[1].metric("Harmful Posts Detected", metrics["harmful_posts"])
metric_columns[2].metric("Channels Monitored", metrics["active_channels"])
metric_columns[3].metric("Last Scrape", _relative_time(metrics["last_scrape"]))

st.header("Harmful Content Over Time")
trend = _trend_data()
if trend.empty:
    st.info("No harmful posts recorded in the last 30 days.")
else:
    chart = px.line(trend, x="date", y="count", color="category", markers=True,
                    title="Harmful Narrative Trends — Last 30 Days",
                    color_discrete_map={"GBV_HARMFUL": "red", "FGM_HARMFUL": "orange", "SRH_HARMFUL": "purple"})
    st.plotly_chart(chart, use_container_width=True)

st.header("Topic Breakdown")
categories = _category_data()
if categories.empty:
    st.info("No classified harmful posts yet.")
else:
    st.plotly_chart(px.pie(categories, names="category", values="count", hole=0.55,
                           title="Harmful Content by Category (All Time)"), use_container_width=True)

st.header("Top 10 Most Active Harmful Channels")
channels = _channel_data()
if channels.empty:
    st.info("No harmful channel activity yet.")
else:
    st.plotly_chart(px.bar(channels.sort_values("harmful_count"), x="harmful_count", y="source_name",
                           color="platform", orientation="h", title="Top 10 Channels by Harmful Post Volume",
                           color_discrete_map={"telegram": "blue", "facebook": "indigo"}),
                    use_container_width=True)

st.header("Recent Flagged Posts")
posts = _recent_posts()
filter_columns = st.columns(2)
category_filter = filter_columns[0].selectbox("Category", ["All", "GBV", "FGM", "SRH"])
platform_filter = filter_columns[1].selectbox("Platform", ["All", "Telegram", "Facebook"])
if not posts.empty:
    if category_filter != "All":
        posts = posts[posts["category"].str.startswith(category_filter)]
    if platform_filter != "All":
        posts = posts[posts["platform"].str.lower() == platform_filter.lower()]
    posts = posts.assign(
        Timestamp=posts["timestamp"], Source=posts["source_name"],
        Platform=posts["platform"].str.title(), Category=posts["category"],
        Confidence=posts["confidence"].fillna(0).map(lambda value: f"{value:.0%}"),
        **{"Text Preview": posts["text"].str.slice(0, 150)},
    )
    st.dataframe(posts[["Timestamp", "Source", "Platform", "Category", "Confidence", "Text Preview"]],
                 use_container_width=True, hide_index=True)
else:
    st.info("No flagged posts yet.")

st.header("Live Demo Classifier")
demo_text = st.text_area("Paste Amharic text here to classify it")
if st.button("Classify"):
    if not demo_text.strip():
        st.warning("Please paste some text first.")
    else:
        try:
            from classifier.inference import classify_single_post
            result = classify_single_post(demo_text)
            result_columns = st.columns(2)
            result_columns[0].metric("Predicted label", result["label"])
            result_columns[1].metric("Confidence", f"{result['confidence']:.0%}")
            st.info(_explanation(result["label"]))
        except Exception as error:
            st.error(f"Classification failed: {error}")

st.header("Spike Alerts Log")
events = _spike_events()
if events.empty:
    st.info("No spike alerts recorded yet.")
else:
    st.dataframe(events, use_container_width=True, hide_index=True)

st.header("Feedback Form")
with st.form("feedback_form"):
    post_id = st.number_input("Post ID", min_value=1, step=1)
    correct_label = st.selectbox("Correct label should be", ["GBV_HARMFUL", "FGM_HARMFUL", "SRH_HARMFUL", "SAFE"])
    notes = st.text_area("Notes (optional)")
    submitted = st.form_submit_button("Submit")
    if submitted:
        try:
            insert_feedback(int(post_id), correct_label, notes)
            st.success("Thank you!")
        except Exception as error:
            st.error(f"Could not save feedback: {error}")

st.sidebar.markdown("## 🛡️ SENAY")
today_count, week_count = _sidebar_counts()
st.sidebar.metric("Today's harmful posts", today_count)
st.sidebar.metric("This week's harmful posts", week_count)
if st.sidebar.button("Run Scraper Now"):
    with st.sidebar.spinner("Running scrapers..."):
        try:
            from scheduler.cron import run_pipeline_now
            run_pipeline_now()
            st.sidebar.success("Pipeline complete.")
            st.cache_data.clear()
        except Exception as error:
            st.sidebar.error(f"Scraper failed: {error}")
if st.sidebar.button("Classify Unclassified Posts"):
    with st.sidebar.spinner("Classifying posts..."):
        try:
            from classifier.inference import classify_unclassified_posts
            classify_unclassified_posts()
            st.sidebar.success("Classification complete.")
            st.cache_data.clear()
        except Exception as error:
            st.sidebar.error(f"Classification failed: {error}")
if st.sidebar.button("Send Weekly Digest Now"):
    with st.sidebar.spinner("Sending digest..."):
        try:
            from digest.weekly_digest import run_weekly_digest
            run_weekly_digest()
            st.sidebar.success("Digest sent.")
        except Exception as error:
            st.sidebar.error(f"Digest failed: {error}")
st.sidebar.caption(f"Last updated: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}")
