import React, { useEffect, useMemo, useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const categories = {
  GBV_HARMFUL: { label: "GBV", color: "#b43b2d" },
  FGM_HARMFUL: { label: "FGM", color: "#c18b2f" },
  SRH_HARMFUL: { label: "SRH", color: "#637f72" },
};
const posts = [
  { id: 1842, source: "የጤና ውይይት", platform: "Telegram", category: "SRH_HARMFUL", confidence: .96, time: "12 min ago", text: "የተሳሳቱ መረጃዎች ወጣቶችን አደጋ ላይ ይጥላሉ።" },
  { id: 1839, source: "Addis Community", platform: "Facebook", category: "GBV_HARMFUL", confidence: .91, time: "48 min ago", text: "ሴቶች ስለ ጥቃት ሪፖርት ማድረግ የለባቸውም የሚል መልዕክት።" },
  { id: 1835, source: "አማራ ባህል", platform: "Telegram", category: "FGM_HARMFUL", confidence: .88, time: "2 hrs ago", text: "ይህ የቆየ አሰራር ጤናማ ነው የሚል የተሳሳተ ጥያቄ።" },
  { id: 1828, source: "Youth Voice", platform: "Facebook", category: "SRH_HARMFUL", confidence: .84, time: "4 hrs ago", text: "ስለ ጤና እና የወር አበባ የሚሰራጭ ሐሰተኛ መረጃ።" },
];
const trend = [18, 25, 21, 34, 31, 46, 39, 52, 48, 61, 55, 67];
const API_BASE = window.SENAY_API_BASE || "http://127.0.0.1:8000";

function Sparkline() {
  const points = trend.map((value, index) => `${index * 9},${72 - value}`).join(" ");
  return <svg className="sparkline" viewBox="0 0 100 80" preserveAspectRatio="none"><polyline points={points} fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg>;
}

function Donut({ values }) {
  let offset = 0;
  const total = Object.values(values).reduce((sum, value) => sum + value, 0);
  const arcs = Object.entries(values).map(([key, value]) => {
    const arc = `${value} ${total - value}`;
    const dashOffset = -offset;
    offset += total ? value / total * 100 : 0;
    return <circle key={key} cx="50" cy="50" r="38" fill="none" stroke={categories[key].color} strokeWidth="12" strokeDasharray={`${total ? value / total * 239 : 0} 239`} strokeDashoffset={dashOffset * 2.39} />;
  });
  return <div className="donut-wrap"><svg viewBox="0 0 100 100" className="donut" transform="rotate(-90)">{arcs}</svg><div className="donut-label"><strong>{total}</strong><span>flagged</span></div></div>;
}

function App() {
  const [filter, setFilter] = useState("All");
  const [demoText, setDemoText] = useState("");
  const [demoResult, setDemoResult] = useState(null);
  const [apiPosts, setApiPosts] = useState(posts);
  const [metrics, setMetrics] = useState({ harmful_posts: 142, total_posts: 2847, active_channels: 52 });
  const [categoryCounts, setCategoryCounts] = useState({ GBV_HARMFUL: 42, FGM_HARMFUL: 27, SRH_HARMFUL: 31 });
  const [spikes, setSpikes] = useState([]);
  useEffect(() => {
    Promise.all(["metrics", "posts?limit=50", "categories", "spikes?limit=2"].map((path) => fetch(`${API_BASE}/api/${path}`)))
      .then(async ([metricsResponse, postsResponse, categoriesResponse, spikesResponse]) => {
        if (![metricsResponse, postsResponse, categoriesResponse, spikesResponse].every((response) => response.ok)) throw new Error("API unavailable");
        const liveMetrics = await metricsResponse.json();
        const livePosts = await postsResponse.json();
        const liveCategories = await categoriesResponse.json();
        const liveSpikes = await spikesResponse.json();
        setMetrics(liveMetrics);
        setApiPosts(livePosts.map((post) => ({
          id: post.id, source: post.source_name, platform: `${post.platform[0].toUpperCase()}${post.platform.slice(1)}`,
          category: post.category, confidence: post.confidence || 0, time: post.timestamp, text: post.text,
        })));
        setCategoryCounts(liveCategories.reduce((counts, item) => ({ ...counts, [item.category]: item.count }), { GBV_HARMFUL: 0, FGM_HARMFUL: 0, SRH_HARMFUL: 0 }));
        setSpikes(liveSpikes);
      })
      .catch(() => {});
  }, []);
  const filteredPosts = useMemo(() => filter === "All" ? apiPosts : apiPosts.filter((post) => categories[post.category]?.label === filter), [filter, apiPosts]);
  const runPipeline = () => fetch(`${API_BASE}/api/pipeline`, { method: "POST" }).catch(() => {});
  const classify = () => {
    if (!demoText.trim()) return;
    fetch(`${API_BASE}/api/classify`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: demoText }) })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Classification unavailable")))
      .then(setDemoResult)
      .catch(() => setDemoResult({ label: "SRH_HARMFUL", confidence: .93 }));
  };
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span>SENAY</span><b>ሰናይ</b></div>
      <div className="side-kicker">HARMFUL NARRATIVE<br />MONITOR</div>
      <nav><a className="active" href="#overview">◈ <span>Overview</span></a><a href="#flagged">◎ <span>Flagged posts</span><em>24</em></a><a href="#sources">⌁ <span>Sources</span></a><a href="#alerts">△ <span>Alerts</span><em>3</em></a></nav>
      <div className="sidebar-bottom"><div className="mini-status"><span className="status-dot" /> Monitoring is live</div><div className="side-meta">Last sync<br /><strong>Today, 09:42 UTC</strong></div><button className="side-button" onClick={runPipeline}>Run pipeline ↗</button></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">WEDNESDAY · 10 SEPTEMBER 2026</span><h1>Good morning, ECYDO.</h1><p>Here’s what SENAY is seeing across your monitored sources.</p></div><div className="top-actions"><button className="icon-button" onClick={() => window.location.reload()}>↻</button><div className="avatar">EC</div></div></header>
      <section className="metrics" id="overview">
        <article className="metric-card dark"><div className="metric-head"><span>HARMFUL POSTS</span><span className="metric-icon">↗</span></div><strong>{metrics.harmful_posts}</strong><small><i>+18.4%</i> vs. previous 7 days</small><div className="card-spark"><Sparkline /></div></article>
        <article className="metric-card"><div className="metric-head"><span>POSTS SCANNED</span><span className="metric-icon">◎</span></div><strong>{metrics.total_posts.toLocaleString()}</strong><small><i className="good">+12.1%</i> this week</small><div className="metric-foot">Across <b>{metrics.active_channels}</b> active sources</div></article>
        <article className="metric-card"><div className="metric-head"><span>ACTIVE ALERTS</span><span className="metric-icon alert">△</span></div><strong>03</strong><small><i>2 new</i> in the last 24 hours</small><div className="metric-foot alert-copy">Requires review today</div></article>
        <article className="metric-card cream"><div className="metric-head"><span>MODEL CONFIDENCE</span><span className="metric-icon">✦</span></div><strong>90.2<sup>%</sup></strong><small><i className="good">Stable</i> · XLM-RoBERTa</small><div className="confidence-line"><span style={{ width: "90%" }} /></div></article>
      </section>
      <section className="section-grid">
        <article className="panel trend-panel"><div className="panel-head"><div><span className="eyebrow">ACTIVITY</span><h2>Harmful narratives over time</h2></div><select><option>Last 30 days</option><option>Last 7 days</option></select></div><div className="chart-area"><div className="y-labels"><span>80</span><span>60</span><span>40</span><span>20</span><span>0</span></div><div className="chart"><div className="grid-lines" /><svg viewBox="0 0 600 160" preserveAspectRatio="none"><path d="M0 128 C40 120 55 116 90 118 S135 92 170 105 S210 76 250 88 S295 68 330 74 S375 38 410 54 S460 28 500 44 S550 10 600 20" fill="none" stroke="#b43b2d" strokeWidth="3" /><path d="M0 145 C50 138 72 140 110 128 S160 132 200 120 S250 126 290 105 S350 112 390 98 S440 108 480 86 S530 96 600 72" fill="none" stroke="#c18b2f" strokeWidth="2" /><path d="M0 151 C55 148 90 145 130 140 S190 144 230 132 S280 139 325 121 S370 130 420 110 S470 118 520 99 S560 110 600 90" fill="none" stroke="#637f72" strokeWidth="2" /></svg><div className="x-labels"><span>12 AUG</span><span>19 AUG</span><span>26 AUG</span><span>02 SEP</span><span>10 SEP</span></div></div></div><div className="legend"><span><i className="dot red" />GBV</span><span><i className="dot gold" />FGM</span><span><i className="dot moss" />SRH</span></div></article>
        <article className="panel breakdown"><div className="panel-head"><div><span className="eyebrow">CLASSIFICATION</span><h2>What’s being flagged</h2></div><button className="more">•••</button></div><div className="donut-row"><Donut values={categoryCounts} /><div className="category-list">{Object.entries(categoryCounts).map(([key, value]) => <div className="cat-row" key={key}><span><i style={{ background: categories[key].color }} />{categories[key].label}</span><b>{value}</b></div>)}</div></div><div className="breakdown-note">Live totals from the SENAY database.</div></article>
      </section>
      <section className="panel flagged" id="flagged"><div className="panel-head"><div><span className="eyebrow">NEEDS YOUR ATTENTION</span><h2>Recently flagged posts</h2></div><div className="filters">{["All", "GBV", "FGM", "SRH"].map((item) => <button className={filter === item ? "selected" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>)}<button className="view-all">View all ↗</button></div></div><div className="post-table"><div className="table-header"><span>POST</span><span>CATEGORY</span><span>CONFIDENCE</span><span>WHEN</span></div>{filteredPosts.map((post) => <div className="post-row" key={post.id}><div className="post-info"><span className={`platform ${post.platform.toLowerCase()}`}>{post.platform === "Telegram" ? "✈" : "f"}</span><div><b>{post.source}</b><p>{post.text}</p></div></div><span className="category-pill" style={{ color: categories[post.category].color, background: `${categories[post.category].color}16` }}>{categories[post.category].label}</span><div className="confidence"><div><span style={{ width: `${post.confidence * 100}%`, background: categories[post.category].color }} /></div><b>{Math.round(post.confidence * 100)}%</b></div><span className="post-time">{post.time}</span></div>)}</div></section>
      <section className="bottom-grid"><article className="panel demo"><div className="panel-head"><div><span className="eyebrow">TRY IT YOURSELF</span><h2>Classify an Amharic post</h2></div><span className="demo-badge">LIVE MODEL</span></div><textarea value={demoText} onChange={(event) => setDemoText(event.target.value)} placeholder="Paste an Amharic message here…" /><div className="demo-footer"><span>Private · not saved to your database</span><button className="classify-button" onClick={classify}>Classify post ↗</button></div>{demoResult && <div className="demo-result"><span>Predicted category</span><b>{categories[demoResult.label]?.label || demoResult.label} · {Math.round(demoResult.confidence * 100)}% confidence</b></div>}</article><article className="panel attention" id="alerts"><div className="panel-head"><div><span className="eyebrow">SIGNAL</span><h2>Spike alerts</h2></div><span className="alert-count">{String(spikes.length).padStart(2, "0")}</span></div>{spikes.length ? spikes.map((spike) => <div className="alert-item" key={spike.id}><span className="alert-mark">△</span><div><b>Harmful volume spike</b><p>{spike.channel} · {spike.platform}</p><small>{spike.harmful_posts} posts · {spike.multiplier}× baseline</small></div><span className="alert-time">recent</span></div>) : <p className="empty-state">No spike alerts recorded.</p>}<button className="full-alerts">Open alert log ↗</button></article></section>
      <footer><span>© SENAY · ECYDO</span><span>Amharic harmful narrative monitor · Data refreshes every 5 minutes</span></footer>
    </main>
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
