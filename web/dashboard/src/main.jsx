import React, { useEffect, useMemo, useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const categories = {
  GBV_HARMFUL: { label: "GBV", color: "#b43b2d" },
  FGM_HARMFUL: { label: "FGM", color: "#c18b2f" },
  SRH_HARMFUL: { label: "SRH", color: "#637f72" },
};
const API_BASE = window.SENAY_API_BASE || "http://127.0.0.1:8000";
const trendColors = { GBV_HARMFUL: "#b43b2d", FGM_HARMFUL: "#c18b2f", SRH_HARMFUL: "#637f72" };
let apiToken = "";
let apiTokenPrompt = null;

function getApiToken() {
  if (apiToken) return Promise.resolve(apiToken);
  if (!apiTokenPrompt) {
    apiTokenPrompt = Promise.resolve()
      .then(() => window.prompt("Enter the SENAY dashboard access token"))
      .then((value) => {
        apiToken = value?.trim() || "";
        return apiToken;
      })
      .finally(() => { apiTokenPrompt = null; });
  }
  return apiTokenPrompt;
}

async function apiFetch(url, options = {}) {
  const token = await getApiToken();
  if (!token) throw new Error("An API access token is required.");
  const headers = new Headers(options.headers || {});
  headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(url, { ...options, headers });
  if (response.status === 401) apiToken = "";
  return response;
}

function smoothPath(values, max) {
  if (!values.length) return "";
  const points = values.map((value, index) => [
    (index / Math.max(values.length - 1, 1)) * 600,
    155 - (value / Math.max(max, 1)) * 135,
  ]);
  if (points.length < 3) return points.map(([x, y]) => `${x},${y}`).join(" ");
  return points.reduce((path, [x, y], index) => {
    if (!index) return `M ${x} ${y}`;
    const previous = points[index - 1];
    const controlX = (previous[0] + x) / 2;
    return `${path} C ${controlX} ${previous[1]}, ${controlX} ${y}, ${x} ${y}`;
  }, "");
}

function Donut({ values }) {
  const total = Object.values(values).reduce((sum, value) => sum + value, 0);
  let offset = 0;
  const arcs = Object.entries(values).map(([key, value]) => {
    const dash = total ? (value / total) * 239 : 0;
    const circle = <circle key={key} cx="50" cy="50" r="38" fill="none" stroke={categories[key].color} strokeWidth="12" strokeDasharray={`${dash} 239`} strokeDashoffset={-offset} />;
    offset += dash;
    return circle;
  });
  return <div className="donut-wrap"><svg viewBox="0 0 100 100" className="donut" transform="rotate(-90)">{arcs}</svg><div className="donut-label"><strong>{total}</strong><span>flagged</span></div></div>;
}

function App() {
  const [filter, setFilter] = useState("All");
  const [range, setRange] = useState(30);
  const [demoText, setDemoText] = useState("");
  const [demoResult, setDemoResult] = useState(null);
  const [apiPosts, setApiPosts] = useState([]);
  const [metrics, setMetrics] = useState({ harmful_posts: 0, total_posts: 0, active_channels: 0, today_harmful: 0, week_harmful: 0 });
  const [categoryCounts, setCategoryCounts] = useState({ GBV_HARMFUL: 0, FGM_HARMFUL: 0, SRH_HARMFUL: 0 });
  const [spikes, setSpikes] = useState([]);
  const [trends, setTrends] = useState([]);
  const [channels, setChannels] = useState([]);
  const [status, setStatus] = useState("Connecting to SENAY API…");
  const [busy, setBusy] = useState("");
  const rangeLabel = range === 0 ? "All time" : range === 24 ? "24 hours ago" : `${range} days ago`;

  const loadData = () => {
    setStatus("Refreshing live data…");
    return Promise.all([
      apiFetch(`${API_BASE}/api/metrics`),
      apiFetch(`${API_BASE}/api/posts?limit=50`),
      apiFetch(`${API_BASE}/api/categories`),
      apiFetch(`${API_BASE}/api/spikes?limit=20`),
      apiFetch(range === 0 ? `${API_BASE}/api/trends?all_time=true` : range === 24 ? `${API_BASE}/api/trends?hours=24` : `${API_BASE}/api/trends?days=${range}`),
      apiFetch(`${API_BASE}/api/channels?limit=10`),
    ]).then(async (responses) => {
      if (responses.some((response) => !response.ok)) throw new Error("API request failed");
      const [liveMetrics, livePosts, liveCategories, liveSpikes, liveTrends, liveChannels] = await Promise.all(responses.map((response) => response.json()));
      setMetrics(liveMetrics);
      setApiPosts(livePosts.map((post) => ({ ...post, platform: post.platform[0].toUpperCase() + post.platform.slice(1), source: post.source_name, time: post.timestamp })));
      setCategoryCounts(liveCategories.reduce((counts, item) => ({ ...counts, [item.category]: item.count }), { GBV_HARMFUL: 0, FGM_HARMFUL: 0, SRH_HARMFUL: 0 }));
      setSpikes(liveSpikes);
      setTrends(liveTrends);
      setChannels(liveChannels);
      setStatus(`Live · updated ${new Date().toLocaleTimeString()}`);
    }).catch(() => setStatus("API unavailable · verify the API URL and access token"));
  };

  useEffect(() => { loadData(); }, [range]);

  const filteredPosts = useMemo(() => filter === "All" ? apiPosts : apiPosts.filter((post) => categories[post.category]?.label === filter), [filter, apiPosts]);
  const trendSeries = useMemo(() => {
    const dates = [...new Set(trends.map((row) => row.date))];
    const max = Math.max(...trends.map((row) => row.count), 1);
    return Object.keys(trendColors).map((category) => ({
      category,
      path: smoothPath(dates.map((date) => trends.find((row) => row.date === date && row.category === category)?.count || 0), max),
    }));
  }, [trends]);
  const hasTrendData = trends.length > 0;

  const runAction = (name, endpoint) => {
    setBusy(name);
    apiFetch(`${API_BASE}${endpoint}`, { method: "POST" })
      .then(async (response) => { if (!response.ok) { const detail = await response.json().catch(() => ({})); throw new Error(detail.detail || "Action failed"); } })
      .then(() => setStatus(`${name} started · refresh shortly`))
      .catch((error) => setStatus(`${name} could not start: ${error.message}`))
      .finally(() => setBusy(""));
  };

  const classify = () => {
    if (!demoText.trim()) return;
    setBusy("Classifying");
    apiFetch(`${API_BASE}/api/classify`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: demoText }) })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Classification unavailable")))
      .then(setDemoResult)
      .catch(() => setStatus("Live classifier unavailable · verify model files and dependencies"))
      .finally(() => setBusy(""));
  };

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span>SENAY</span><b>ሰናይ</b></div>
      <div className="side-kicker">HARMFUL NARRATIVE<br />MONITOR</div>
      <nav><a className="active" href="#overview">◈ <span>Overview</span></a><a href="#flagged">◎ <span>Flagged posts</span><em>{apiPosts.length}</em></a><a href="#sources">⌁ <span>Sources</span></a><a href="#alerts">△ <span>Alerts</span><em>{spikes.length}</em></a></nav>
      <div className="sidebar-bottom"><div className="mini-status"><span className="status-dot" /> {status}</div><div className="side-meta">Last scrape<br /><strong>{metrics.last_scrape || "No posts yet"}</strong></div><button className="side-button" onClick={() => runAction("Pipeline", "/api/pipeline")} disabled={Boolean(busy)}>Run pipeline ↗</button><button className="side-button" onClick={() => runAction("Classification", "/api/classify-unclassified")} disabled={Boolean(busy)}>Classify queue ↗</button><button className="side-button" onClick={() => runAction("Digest", "/api/digest")} disabled={Boolean(busy)}>Send digest ↗</button></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">SENAY OPERATIONS</span><h1>Good morning, ECYDO.</h1><p>Live intelligence from your monitored public sources.</p></div><div className="top-actions"><button className="icon-button" onClick={loadData} disabled={Boolean(busy)}>↻</button><div className="avatar">EC</div></div></header>
      <section className="metrics" id="overview">
        <article className="metric-card dark"><div className="metric-head"><span>HARMFUL POSTS</span><span className="metric-icon">↗</span></div><strong>{metrics.harmful_posts}</strong><small>{metrics.week_harmful} in the last 7 days</small></article>
        <article className="metric-card"><div className="metric-head"><span>POSTS SCANNED</span><span className="metric-icon">◎</span></div><strong>{metrics.total_posts.toLocaleString()}</strong><div className="metric-foot">Across <b>{metrics.active_channels}</b> active sources</div></article>
        <article className="metric-card"><div className="metric-head"><span>ACTIVE ALERTS</span><span className="metric-icon alert">△</span></div><strong>{spikes.length}</strong><div className="metric-foot alert-copy">Recorded spike events</div></article>
        <article className="metric-card cream"><div className="metric-head"><span>TODAY'S HARMFUL</span><span className="metric-icon">✦</span></div><strong>{metrics.today_harmful}</strong><small>Live database count</small></article>
      </section>
      <section className="section-grid">
        <article className="panel trend-panel"><div className="panel-head"><div><span className="eyebrow">ACTIVITY</span><h2>Harmful narratives over time</h2></div><select value={range} onChange={(event) => setRange(Number(event.target.value))}><option value="24">Last 24 hours</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="0">All time</option></select></div><div className="chart-area"><div className="chart"><div className="grid-lines" />{hasTrendData ? <svg viewBox="0 0 600 160" preserveAspectRatio="none">{trendSeries.map((series) => <path key={series.category} d={series.path} fill="none" stroke={trendColors[series.category]} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />)}</svg> : <p className="empty-state">No harmful posts in this window.</p>}<div className="x-labels"><span>{rangeLabel}</span><span>Today</span></div></div></div><div className="legend">{Object.entries(trendColors).map(([category, color]) => <span key={category}><i className="dot" style={{ background: color }} />{categories[category].label}</span>)}</div></article>
        <article className="panel breakdown"><div className="panel-head"><div><span className="eyebrow">CLASSIFICATION</span><h2>What's being flagged</h2></div><button className="more" onClick={loadData}>↻</button></div><div className="donut-row"><Donut values={categoryCounts} /><div className="category-list">{Object.entries(categoryCounts).map(([key, value]) => <div className="cat-row" key={key}><span><i style={{ background: categories[key].color }} />{categories[key].label}</span><b>{value}</b></div>)}</div></div><div className="breakdown-note">Live totals from the SENAY database.</div></article>
      </section>
      <section className="panel flagged" id="flagged"><div className="panel-head"><div><span className="eyebrow">NEEDS YOUR ATTENTION</span><h2>Recently flagged posts</h2></div><div className="filters">{["All", "GBV", "FGM", "SRH"].map((item) => <button className={filter === item ? "selected" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>)}<button className="view-all" onClick={() => document.getElementById("flagged").scrollIntoView({ behavior: "smooth" })}>View all ↗</button></div></div><div className="post-table"><div className="table-header"><span>POST</span><span>CATEGORY</span><span>CONFIDENCE</span><span>WHEN</span></div>{filteredPosts.length ? filteredPosts.map((post) => <div className="post-row" key={post.id}><div className="post-info"><span className={`platform ${post.platform.toLowerCase()}`}>{post.platform === "Telegram" ? "✈" : "f"}</span><div><b>{post.source}</b><p>{post.text}</p></div></div><span className="category-pill" style={{ color: categories[post.category]?.color, background: `${categories[post.category]?.color || "#999"}16` }}>{categories[post.category]?.label || post.category}</span><div className="confidence"><div><span style={{ width: `${(post.confidence || 0) * 100}%`, background: categories[post.category]?.color }} /></div><b>{Math.round((post.confidence || 0) * 100)}%</b></div><span className="post-time">{post.time}</span></div>) : <p className="empty-state">No flagged posts match this filter.</p>}</div></section>
      <section className="panel" id="sources"><div className="panel-head"><div><span className="eyebrow">MONITORED SOURCES</span><h2>Top harmful sources</h2></div><button className="more" onClick={loadData}>↻</button></div><div className="post-table">{channels.length ? channels.map((channel) => <div className="post-row" key={`${channel.platform}-${channel.source_name}`}><div className="post-info"><span className={`platform ${channel.platform}`}>{channel.platform === "telegram" ? "✈" : "f"}</span><div><b>{channel.source_name}</b><p>{channel.platform}</p></div></div><strong>{channel.harmful_count} harmful posts</strong></div>) : <p className="empty-state">No monitored source data yet.</p>}</div></section>
      <section className="bottom-grid"><article className="panel demo"><div className="panel-head"><div><span className="eyebrow">TRY IT YOURSELF</span><h2>Classify an Amharic post</h2></div><span className="demo-badge">LIVE MODEL</span></div><textarea value={demoText} onChange={(event) => setDemoText(event.target.value)} placeholder="Paste an Amharic message here…" /><div className="demo-footer"><span>Private · not saved to your database</span><button className="classify-button" onClick={classify} disabled={Boolean(busy)}>Classify post ↗</button></div>{demoResult && <div className="demo-result"><span>Predicted category</span><b>{categories[demoResult.label]?.label || demoResult.label} · {Math.round(demoResult.confidence * 100)}% confidence</b></div>}</article><article className="panel attention" id="alerts"><div className="panel-head"><div><span className="eyebrow">SIGNAL</span><h2>Spike alerts</h2></div><span className="alert-count">{spikes.length}</span></div>{spikes.length ? spikes.slice(0, 3).map((spike) => <div className="alert-item" key={spike.id}><span className="alert-mark">△</span><div><b>Harmful volume spike</b><p>{spike.channel} · {spike.platform}</p><small>{spike.harmful_posts} posts · {spike.multiplier}× baseline</small></div></div>) : <p className="empty-state">No spike alerts recorded.</p>}<button className="full-alerts" onClick={loadData}>Refresh alert log ↗</button></article></section>
      <footer><span>© SENAY · ECYDO</span><span>{status}</span></footer>
    </main>
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
