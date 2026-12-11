import { useEffect, useMemo, useRef, useState } from "react";

const icons = {
  spark: (
    <>
      <path d="m12 2 1.55 6.45L20 10l-6.45 1.55L12 18l-1.55-6.45L4 10l6.45-1.55L12 2Z" />
      <path d="m19 16 .65 2.35L22 19l-2.35.65L19 22l-.65-2.35L16 19l2.35-.65L19 16Z" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  grid: (
    <>
      <rect x="4" y="4" width="6" height="6" rx="1.5" />
      <rect x="14" y="4" width="6" height="6" rx="1.5" />
      <rect x="4" y="14" width="6" height="6" rx="1.5" />
      <rect x="14" y="14" width="6" height="6" rx="1.5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 8 4-8 4-8-4 8-4Z" />
      <path d="m4 12 8 4 8-4" />
      <path d="m4 17 8 4 8-4" />
    </>
  ),
  bookmark: (
    <path d="M6 4.75A2.75 2.75 0 0 1 8.75 2h6.5A2.75 2.75 0 0 1 18 4.75V21l-6-3.6L6 21V4.75Z" />
  ),
  settings: (
    <>
      <path d="M12 15.1a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2Z" />
      <path d="m19.4 15 .08.04a1.8 1.8 0 0 1 .67 2.46l-.2.34a1.8 1.8 0 0 1-2.46.66l-.08-.04a1.81 1.81 0 0 0-2.7 1.56v.09A1.8 1.8 0 0 1 12.9 22h-.4a1.8 1.8 0 0 1-1.8-1.8v-.09A1.81 1.81 0 0 0 8 18.55l-.08.04a1.8 1.8 0 0 1-2.46-.66l-.2-.34a1.8 1.8 0 0 1 .67-2.46L6 15a1.8 1.8 0 0 0 0-3.1l-.08-.04a1.8 1.8 0 0 1-.67-2.46l.2-.34a1.8 1.8 0 0 1 2.46-.66L8 8.44a1.81 1.81 0 0 0 2.7-1.56v-.09A1.8 1.8 0 0 1 12.5 5h.4a1.8 1.8 0 0 1 1.8 1.8v.09a1.81 1.81 0 0 0 2.7 1.56l.08-.04a1.8 1.8 0 0 1 2.46.66l.2.34a1.8 1.8 0 0 1-.67 2.46l-.08.04a1.8 1.8 0 0 0 0 3.1Z" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.65 9.2a2.5 2.5 0 1 1 4.35 1.67c-.85.9-2 1.28-2 2.63" />
      <path d="M12 16.8h.01" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  chevron: <path d="m7 9 5 5 5-5" />,
  external: (
    <>
      <path d="M14 5h5v5" />
      <path d="m19 5-8 8" />
      <path d="M18 13v4.25A1.75 1.75 0 0 1 16.25 19H7.75A1.75 1.75 0 0 1 6 17.25v-8.5A1.75 1.75 0 0 1 7.75 7H12" />
    </>
  ),
  link: (
    <>
      <path d="m10.5 13.5 3-3" />
      <path d="m7.3 15.8-1.1 1.1a3.3 3.3 0 0 1-4.67-4.67l3.2-3.2a3.3 3.3 0 0 1 4.67 0" />
      <path d="m16.7 8.2 1.1-1.1a3.3 3.3 0 0 1 4.67 4.67l-3.2 3.2a3.3 3.3 0 0 1-4.67 0" />
    </>
  ),
  idea: (
    <>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M8.7 14.8A6 6 0 1 1 15.3 15c-.8.7-1.3 1.3-1.3 2H10c0-.9-.5-1.5-1.3-2.2Z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.4 12h17.2M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  check: <path d="m5 12 4.2 4L19 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 5 5" />
    </>
  ),
  play: <path d="m9 6 10 6-10 6V6Z" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v11" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16M10 11v5M14 11v5" />
      <path d="m6 7 .7 13h10.6L18 7M9 7V4h6v3" />
    </>
  ),
  filter: (
    <>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </>
  ),
  code: (
    <>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V4m0 0L7 9m5-5 5 5" />
      <path d="M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" />
    </>
  ),
};

function Icon({ name, size = 18, strokeWidth = 1.8, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name] || icons.spark}
    </svg>
  );
}

const clones = [
  { name: "ReelMint", url: "higgsfield.ai/explore", source: "Live page read", time: "Dec 10, 3:46 PM", type: "video", color: "mint" },
  { name: "CodeHarbor", url: "github.com", source: "Live page read", time: "Dec 10, 7:24 PM", type: "dev", color: "blue" },
  { name: "Haven AI", url: "anthropic.com", source: "Live page read", time: "Dec 10, 7:23 PM", type: "ai", color: "peach" },
  { name: "Flowrelay", url: "n8n.io", source: "Live page read", time: "Dec 10, 7:19 PM", type: "automation", color: "orange" },
  { name: "Threadnote", url: "obsidian.md", source: "From your description", time: "Dec 10, 7:06 PM", type: "notes", color: "lavender" },
  { name: "Tasklane", url: "trello.com", source: "Live page read", time: "Dec 10, 6:44 PM", type: "tasks", color: "yellow" },
  { name: "Loopwise", url: "hubspot.com", source: "Live page read", time: "Dec 10, 6:43 PM", type: "orange", color: "coral" },
  { name: "Popstall", url: "shopify.com", source: "Live page read", time: "Dec 10, 6:41 PM", type: "shop", color: "green" },
];

const assumptions = [
  "Exact prices, credits, and limits for annual plans were not found, so the new plan prices and limits are invented for the clone.",
  "Editor steps after Create Video, Create Image, or Try now were not found, so upload, prompt, preview, and export steps are assumed.",
  "Talking avatar and speech audio steps were not found beyond the meta description, so script, face, and voice choices are assumed.",
  "Assets, Community, Arena, and Contests were only navigation labels, so saved files and shared examples are assumed from those labels.",
  "MCP Connect had no explanation in the extraction, so the clone covers sending files to other apps in plain words and keeps the main flow jargon-free.",
];

const foundItems = [
  "The page title and meta description present one place to choose a creation flow for AI videos, images, talking head avatars, or speech audio.",
  "Top navigation has 11 items, including Create, Home, Discover, MCP Connect, Community, Arena, Contests, Assets, and Upgrade.",
  "The first offer block is a limited-time deal: a 365-day unlimited draft offer and up to 60% off.",
  "A new video model block and a browser video support message appear next in the captured text.",
  "Creation links include Create Image, Create Video, Connect MCP, and All apps with 13 more.",
  "Named app and preset chips follow, plus a presets label. The only named content section found is about animated memories.",
];

const keepItems = [
  "Multiple creation types in one place: video, image, talking avatar, and speech audio.",
  "Direct entry points for making an image and making a video.",
  "A discover area with apps, styles, and presets to browse.",
  "Example-first sections with a try action next to each example.",
  "An assets area for saved drafts and finished files.",
  "A visible upgrade path to paid plans.",
];

const beatItems = [
  "Free to start: the first clip preview is free, with no card asked.",
  "No signup wall: make and preview first, then sign up only to save and share.",
  "Phone-first: big buttons, camera-roll upload, and vertical sizes first.",
  "Faster path: pick a style, add a photo or one sentence, and preview in under a minute.",
  "Plain words: buttons say Make a video and Bring a photo to life.",
  "One clear main button: Start creating free on every key section.",
];

const flowSteps = [
  { n: "01", title: "Land on the explore page", text: "Start with the navigation and a clear set of creation paths." },
  { n: "02", title: "Meet the offer", text: "The limited-time timer and signup discount arrive before the making tools." },
  { n: "03", title: "Browse creation links", text: "Choose Create Image, Create Video, Connect MCP, or All apps." },
  { n: "04", title: "Pick a preset", text: "Explore named apps, styles, and a finished animated memory." },
  { n: "05", title: "Try or upgrade", text: "Tap Try now, Discover apps, or Upgrade to continue." },
];

const files = [
  { name: "index.html", size: "1.8 KB", icon: "code" },
  { name: "package.json", size: "0.6 KB", icon: "code" },
  { name: "vite.config.js", size: "0.3 KB", icon: "code" },
  { name: "src/main.jsx", size: "0.4 KB", icon: "code" },
  { name: "src/App.jsx", size: "3.2 KB", icon: "code", active: true },
  { name: "src/components/Hero.jsx", size: "1.1 KB", icon: "code" },
  { name: "src/components/Features.jsx", size: "1.6 KB", icon: "code" },
  { name: "src/styles.css", size: "8.4 KB", icon: "code" },
  { name: "README.md", size: "1.2 KB", icon: "code" },
];

const replaySteps = [
  { label: "Surface", title: "The page makes a promise", text: "One place for video, image, avatar, and voice — but the offer arrives before the making.", meta: "116 words captured" },
  { label: "Flow", title: "The journey has too many doors", text: "Creation links, named apps, presets, and upgrade calls compete for the first click.", meta: "11 nav items mapped" },
  { label: "Gap", title: "The first win is missing", text: "There is no visible path from one photo to a finished, shareable moment.", meta: "6 gaps spotted" },
  { label: "Beat", title: "Make the first clip free", text: "Keep the creative range. Lose the waiting room. Let people preview before they sign up.", meta: "3 advantages shaped" },
  { label: "Build", title: "A better version is ready", text: "A phone-first flow, a clear action, and a complete React project you can own.", meta: "9 files assembled" },
];

const dnaTags = ["cinematic", "warm", "editorial", "quiet confidence"];

function Logo({ compact = false }) {
  return (
    <div className={`logo-lockup ${compact ? "logo-compact" : ""}`}>
      <div className="logo-mark" aria-hidden="true">
        <span className="logo-orbit orbit-one" />
        <span className="logo-orbit orbit-two" />
        <span className="logo-core" />
      </div>
      {!compact && (
        <div className="logo-wordmark">
          <strong>REA</strong>
          <span>reverse engineer anything</span>
        </div>
      )}
    </div>
  );
}

function CloneThumb({ type, color }) {
  return (
    <div className={`clone-thumb thumb-${color}`}>
      <div className="thumb-noise" />
      {type === "video" && <><span className="thumb-sun" /><span className="thumb-mountain" /><span className="thumb-person" /></>}
      {type === "dev" && <><span className="thumb-window"><i /><i /><i /></span><b>&lt;/&gt;</b></>}
      {type === "ai" && <><span className="thumb-orb" /><span className="thumb-star star-a">✦</span><span className="thumb-star star-b">✧</span></>}
      {type === "automation" && <><span className="thumb-node node-a" /><span className="thumb-node node-b" /><span className="thumb-node node-c" /><span className="thumb-line line-a" /><span className="thumb-line line-b" /></>}
      {type === "notes" && <><span className="thumb-note-line" /><span className="thumb-note-line short" /><span className="thumb-note-dot" /></>}
      {type === "tasks" && <><span className="thumb-task-card" /><span className="thumb-task-card second" /><span className="thumb-task-check">✓</span></>}
      {type === "orange" && <><span className="thumb-orange-box" /><span className="thumb-orange-box small" /></>}
      {type === "shop" && <><span className="thumb-shop-bag" /><span className="thumb-shop-handle" /></>}
    </div>
  );
}

function Sidebar({ activeNav, setActiveNav, onNewTrace, onUpgrade }) {
  const nav = [
    { id: "new", label: "New trace", icon: "spark" },
    { id: "clones", label: "Your clones", icon: "layers", count: "8" },
    { id: "templates", label: "Saved templates", icon: "bookmark" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <Logo />
        <button className="new-trace-button" type="button" onClick={onNewTrace}>
          <span className="new-trace-icon"><Icon name="plus" size={16} /></span>
          <span>New trace</span>
          <span className="shortcut">⌘ K</span>
        </button>
        <p className="sidebar-label">Workspace</p>
        <nav className="sidebar-nav" aria-label="Workspace navigation">
          {nav.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`nav-item ${activeNav === item.id ? "active" : ""}`}
              onClick={() => setActiveNav(item.id)}
            >
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
              {item.count && <em>{item.count}</em>}
            </button>
          ))}
        </nav>
      </div>
      <div className="sidebar-bottom">
        <div className="sidebar-help-card">
          <div className="help-icon"><Icon name="help" size={17} /></div>
          <div>
            <strong>Need a hand?</strong>
            <span>Read the quick guide</span>
          </div>
          <Icon name="arrow" size={15} className="help-arrow" />
        </div>
        <div className="sidebar-rule" />
        <button className="sidebar-link" type="button" onClick={() => setActiveNav("settings")}>
          <Icon name="settings" size={17} />
          <span>Settings</span>
        </button>
        <div className="profile-row local-profile">
          <div className="profile-avatar">0</div>
          <div className="profile-copy"><strong>Local workspace</strong><span>No account needed</span></div>
          <span className="local-lock"><Icon name="lock" size={13} /></span>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ onUpgrade, onOpenMobileMenu }) {
  return (
    <header className="topbar">
      <button className="mobile-menu" type="button" onClick={onOpenMobileMenu} aria-label="Open menu"><Icon name="menu" size={20} /></button>
      <div className="crumbs"><span>Workspace</span><Icon name="chevron" size={13} /><strong>New trace</strong></div>
      <div className="topbar-actions">
        <div className="free-usage"><span className="usage-dot" /> No login · 3 free traces left</div>
        <button className="icon-button" type="button" aria-label="Help"><Icon name="help" size={18} /></button>
        <button className="icon-button notification-button" type="button" aria-label="Notifications"><span className="notification-dot" /><Icon name="spark" size={17} /></button>
        <button className="upgrade-button" type="button" onClick={onUpgrade}><span>Upgrade</span><Icon name="arrow" size={15} /></button>
      </div>
    </header>
  );
}

function TraceComposer({ mode, setMode, url, setUrl, idea, setIdea, onSubmit, isTracing, error, onSwitchToIdea }) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (mode === "link") inputRef.current?.focus();
  }, [mode]);

  return (
    <section className="composer-card" id="new-trace">
      <div className="composer-heading">
        <div>
          <span className="section-kicker"><span className="kicker-dot" /> Start with the source</span>
          <h2>What should we build?</h2>
          <p>Paste a link or drop an idea. REA traces how it works, then hands you a better version.</p>
        </div>
        <div className="composer-step">01 <span>/</span> 02</div>
      </div>
      <div className="mode-tabs" role="tablist" aria-label="Trace input type">
        <button type="button" className={mode === "link" ? "selected" : ""} onClick={() => setMode("link")} role="tab" aria-selected={mode === "link"}>
          <Icon name="link" size={16} />
          <span>Paste a link</span>
          <span className="tab-hotkey">L</span>
        </button>
        <button type="button" className={mode === "idea" ? "selected" : ""} onClick={() => setMode("idea")} role="tab" aria-selected={mode === "idea"}>
          <Icon name="idea" size={16} />
          <span>I have an idea</span>
          <span className="tab-hotkey">I</span>
        </button>
      </div>
      <form className="trace-form" onSubmit={onSubmit}>
        {mode === "link" ? (
          <div className="input-wrap">
            <Icon name="globe" size={18} />
            <input ref={inputRef} value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://your-inspiration.com" aria-label="Website to reverse-engineer" />
            {url && <button type="button" className="clear-input" onClick={() => setUrl("")} aria-label="Clear link"><Icon name="close" size={14} /></button>}
          </div>
        ) : (
          <div className="idea-input-wrap">
            <textarea value={idea} onChange={(event) => setIdea(event.target.value)} placeholder="Describe the app you want to bring to life…" aria-label="Describe your app idea" rows="2" />
            <span className="character-count">{idea.length}/500</span>
          </div>
        )}
        <button className="trace-submit" type="submit" disabled={isTracing}>
          {isTracing ? <><span className="button-spinner" /> Tracing page…</> : <><Icon name="spark" size={17} /> Trace it <span className="submit-arrow">↗</span></>}
        </button>
      </form>
      {error && <div className="form-error"><span>!</span>{error}</div>}
      {!error && mode === "link" && <div className="composer-footnote"><Icon name="check" size={13} /> Public pages work best <span>·</span> No account or credit card needed</div>}
      {!error && mode === "idea" && <div className="composer-footnote"><Icon name="spark" size={13} /> Describe the feeling, audience, or job to be done <span>·</span> We’ll fill in the gaps</div>}
      {error === "This site blocked the read." && <button className="switch-idea" type="button" onClick={onSwitchToIdea}>Switch to Idea mode <Icon name="arrow" size={14} /></button>}
    </section>
  );
}

function ResultHeader({ project, url, onPreview, onMore }) {
  return (
    <div className="result-header">
      <div className="result-title-wrap">
        <div className="result-status"><span className="live-dot" /> Trace built from the live page</div>
        <div className="result-name-row"><h2>{project}</h2><span className="result-badge">Ready to build</span></div>
        <div className="result-url"><Icon name="globe" size={13} /> {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</div>
      </div>
      <div className="result-actions">
        <button className="outline-button" type="button" onClick={onPreview}><Icon name="play" size={14} /> Open live preview</button>
        <button className="round-more" type="button" onClick={onMore} aria-label="More project actions"><Icon name="more" size={18} /></button>
      </div>
    </div>
  );
}

function TraceMetrics() {
  const metrics = [
    { value: "3", label: "headings read", icon: "layers", color: "purple" },
    { value: "11", label: "nav items read", icon: "grid", color: "blue" },
    { value: "116", label: "words captured", icon: "code", color: "orange" },
    { value: "$500", label: "price spotted", icon: "spark", color: "green" },
  ];
  return (
    <div className="metric-row">
      {metrics.map((metric) => (
        <div className="metric" key={metric.label}>
          <span className={`metric-icon metric-${metric.color}`}><Icon name={metric.icon} size={15} /></span>
          <span className="metric-copy"><strong>{metric.value}</strong><small>{metric.label}</small></span>
        </div>
      ))}
    </div>
  );
}

function InsightCard({ type, title, label, children, items }) {
  return (
    <section className={`insight-card ${type === "assumptions" ? "assumption-card" : "found-card"}`}>
      <div className="insight-topline">
        <span className={`insight-icon ${type === "assumptions" ? "assumption-icon" : "found-icon"}`}><Icon name={type === "assumptions" ? "idea" : "search"} size={16} /></span>
        <span className="insight-label">{label}</span>
      </div>
      <h3>{title}</h3>
      {children}
      <ul className="insight-list">
        {items.map((item, index) => <li key={index}><span className="list-mark">{type === "assumptions" ? "•" : "✓"}</span><span>{item}</span></li>)}
      </ul>
    </section>
  );
}

function TraceMap() {
  const [tab, setTab] = useState("surface");
  return (
    <section className="trace-map section-card">
      <div className="trace-map-head">
        <div><span className="section-kicker"><span className="kicker-dot purple-dot" /> The REA trace</span><h3>What we learned from the page</h3></div>
        <div className="trace-tabs" role="tablist">
          {[{ id: "surface", label: "Surface" }, { id: "flow", label: "Flow" }, { id: "fits", label: "Fits" }].map((item) => (
            <button type="button" key={item.id} className={tab === item.id ? "active" : ""} onClick={() => setTab(item.id)} role="tab" aria-selected={tab === item.id}>{item.label}</button>
          ))}
        </div>
      </div>
      {tab === "surface" && (
        <div className="surface-panel">
          <div className="surface-copy"><p className="large-copy">One place to choose a creation flow for AI video, images, talking avatars, or speech audio.</p><p>REA found an explore page that leads with offers, then moves people into presets and examples. We keep the creative breadth, but make the first step feel lighter.</p></div>
          <div className="surface-points"><div><span>01</span><strong>Creation-first</strong><small>Four formats, one home</small></div><div><span>02</span><strong>Browseable</strong><small>Apps, styles, presets</small></div><div><span>03</span><strong>Example-led</strong><small>Try beside the result</small></div></div>
        </div>
      )}
      {tab === "flow" && (
        <div className="flow-panel">
          {flowSteps.map((step) => <div className="flow-step" key={step.n}><span className="flow-number">{step.n}</span><div><strong>{step.title}</strong><p>{step.text}</p></div><Icon name="arrow" size={15} /></div>)}
        </div>
      )}
      {tab === "fits" && (
        <div className="fit-panel"><div className="fit-column keep-column"><div className="fit-title"><span className="fit-title-icon"><Icon name="check" size={15} /></span><h4>Keep</h4><span>6 signals</span></div><ul>{keepItems.slice(0, 4).map((item) => <li key={item}><Icon name="check" size={14} />{item}</li>)}</ul></div><div className="fit-column beat-column"><div className="fit-title"><span className="fit-title-icon"><Icon name="spark" size={15} /></span><h4>Beat it</h4><span>6 opportunities</span></div><ul>{beatItems.slice(0, 4).map((item) => <li key={item}><Icon name="spark" size={14} />{item}</li>)}</ul></div></div>
      )}
    </section>
  );
}

function TraceReplay({ onToast }) {
  const [activeStep, setActiveStep] = useState(3);
  const [playing, setPlaying] = useState(false);
  const step = replaySteps[activeStep];

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setActiveStep((current) => {
        if (current >= replaySteps.length - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, 1150);
    return () => window.clearInterval(timer);
  }, [playing]);

  const replay = () => {
    setActiveStep(0);
    setPlaying(true);
    onToast("Playing the reasoning behind this trace");
  };

  return (
    <section className="replay-card surprise-card">
      <div className="surprise-card-head">
        <div className="surprise-title-wrap"><span className="surprise-icon replay-icon"><Icon name="play" size={14} /></span><div><span className="section-kicker">Trace Replay <span className="new-chip">new</span></span><h3>Play the reasoning, not just the result.</h3></div></div>
        <button type="button" className="replay-button" onClick={playing ? () => setPlaying(false) : replay}><Icon name={playing ? "close" : "play"} size={13} /> {playing ? "Pause" : "Replay trace"}</button>
      </div>
      <div className="replay-body">
        <div className="replay-stage"><div className="replay-stage-glow" /><div className="replay-page-card page-back"><span /><i /><i /></div><div className="replay-page-card page-middle"><span /><i /><i /><i /></div><div className={`replay-page-card page-front replay-${activeStep}`}><div className="replay-card-top"><span className="replay-card-dot" /><span>{step.label}</span><small>{String(activeStep + 1).padStart(2, "0")}</small></div><strong>{step.title}</strong><p>{step.text}</p><span className="replay-card-meta"><Icon name="spark" size={10} /> {step.meta}</span></div></div>
        <div className="replay-copy"><span className="replay-current">Step {String(activeStep + 1).padStart(2, "0")} <i>/ 05</i></span><h4>{step.label === "Build" ? "You get the why, too." : `REA spotted the ${step.label.toLowerCase()}.`}</h4><p>{step.text}</p><div className="replay-track" aria-label="Trace replay progress">{replaySteps.map((item, index) => <button type="button" key={item.label} className={`${index === activeStep ? "active" : ""} ${index < activeStep ? "passed" : ""}`} onClick={() => { setActiveStep(index); setPlaying(false); }} aria-label={`Show ${item.label} step`}><span>{index + 1}</span></button>)}</div><div className="replay-labels">{replaySteps.map((item) => <span key={item.label}>{item.label}</span>)}</div></div>
      </div>
    </section>
  );
}

function DesignDNA({ onApply }) {
  const [applied, setApplied] = useState(false);
  const apply = () => {
    const next = !applied;
    setApplied(next);
    onApply(next);
  };

  return (
    <section className={`dna-card surprise-card ${applied ? "dna-card-applied" : ""}`}>
      <div className="surprise-card-head compact-head"><div className="surprise-title-wrap"><span className="surprise-icon dna-icon"><Icon name="spark" size={14} /></span><div><span className="section-kicker">Design DNA</span><h3>The feeling underneath the UI.</h3></div></div><span className="confidence-pill">89% match</span></div>
      <p className="dna-intro">REA reads the mood, not only the markup. This is the visual language worth carrying forward.</p>
      <div className="dna-specimen"><div className="dna-palette"><span /><span /><span /><span /><small>palette</small></div><div className="dna-type"><span className="dna-serif">Aa</span><div><strong>Soft focus</strong><small>editorial / human / warm</small></div></div></div>
      <div className="dna-tags">{dnaTags.map((tag) => <span key={tag}>#{tag}</span>)}</div>
      <button type="button" className={`dna-apply ${applied ? "applied" : ""}`} onClick={apply}>{applied ? <><Icon name="check" size={13} /> Applied to preview</> : <><Icon name="spark" size={13} /> Apply DNA to preview</>}</button>
    </section>
  );
}

function BeatLab({ onToast }) {
  const [score, setScore] = useState(84);
  const [sharpened, setSharpened] = useState(false);
  const sharpen = () => {
    if (!sharpened) {
      setScore(93);
      setSharpened(true);
      onToast("Found a sharper angle for your clone");
    } else {
      setScore(84);
      setSharpened(false);
      onToast("Original beat angle restored");
    }
  };
  return (
    <section className="beat-card surprise-card">
      <div className="surprise-card-head compact-head"><div className="surprise-title-wrap"><span className="surprise-icon beat-icon"><Icon name="spark" size={14} /></span><div><span className="section-kicker">Beat Score</span><h3>Don’t just copy. Outrun it.</h3></div></div><span className="beat-live"><span /> live</span></div>
      <div className="beat-main"><div className="score-ring" style={{ "--score": `${score * 3.6}deg` }}><div><strong>{score}</strong><small>/100</small></div></div><div className="beat-copy"><strong>{sharpened ? "That’s your unfair advantage." : "You’re already ahead here."}</strong><p>{sharpened ? "A free first preview plus a phone-first path gives this concept a clearer reason to exist." : "The foundation is strong. Ask REA to find the one angle the original forgot."}</p></div></div>
      <div className="beat-chips"><span><Icon name="check" size={11} /> friction removed</span><span><Icon name="spark" size={11} /> {sharpened ? "angle sharpened" : "1 angle waiting"}</span></div>
      <button type="button" className="beat-button" onClick={sharpen}>{sharpened ? "Reset the angle" : "Find a sharper angle"} <Icon name="arrow" size={13} /></button>
    </section>
  );
}

function VerdictCard() {
  return (
    <section className="verdict-card">
      <div className="verdict-glow glow-one" /><div className="verdict-glow glow-two" />
      <div className="verdict-top"><span className="verdict-label"><Icon name="spark" size={14} /> Verdict</span><span className="verdict-count">The clone-and-beat plan</span></div>
      <h3>Keep the creative range.<br /><em>Lose the waiting room.</em></h3>
      <p>Lead with a free first creation, not a timer or signup discount. Put the phone-first path to a finished clip in one clear motion.</p>
      <div className="verdict-points"><div><strong>01</strong><span>Free first preview</span></div><div><strong>02</strong><span>One main action</span></div><div><strong>03</strong><span>Plain-language flow</span></div></div>
    </section>
  );
}

function AppPreview({ onOpen, dnaApplied }) {
  return (
    <section className={`preview-card section-card ${dnaApplied ? "preview-dna-active" : ""}`}>
      <div className="preview-head"><div><span className="section-kicker"><span className="kicker-dot green-dot" /> Your app · live preview</span><h3>ReelMint</h3></div><div className="preview-head-actions"><span className="preview-live"><span /> Live</span>{dnaApplied && <span className="dna-live">DNA on</span>}<button type="button" className="mini-action" onClick={onOpen}><Icon name="external" size={14} /> Open</button></div></div>
      <div className="preview-browser">
        <div className="browser-top"><div className="browser-dots"><i /><i /><i /></div><div className="browser-address"><Icon name="lock" size={11} /> reelmint.app</div><span className="browser-action"><Icon name="more" size={14} /></span></div>
        <div className={`reelmint-app ${dnaApplied ? "dna-applied" : ""}`}>
          <div className="reelmint-nav"><div className="reelmint-logo"><span>R</span> ReelMint</div><div className="reelmint-links"><span className="active">Create</span><span>Explore</span><span>My clips</span></div><button>Start free <Icon name="arrow" size={11} /></button></div>
          <div className="reelmint-body"><div className="reelmint-copy"><span className="reelmint-eyebrow">MOMENTS, IN MOTION</span><h4>Bring your<br /><em>favorite moments</em><br />to life.</h4><p>Turn one photo into a short story worth replaying.</p><button>Make a clip <span>↗</span></button><div className="reelmint-stats"><span><strong>12k</strong> clips made</span><span><strong>4.9</strong> creator rating</span></div></div><div className="reelmint-art"><div className="art-grain" /><div className="art-sun" /><div className="art-horizon" /><div className="art-wave wave-one" /><div className="art-wave wave-two" /><div className="art-person"><span className="person-head" /><span className="person-body" /></div><div className="art-caption">golden hour<br /><span>15 sec · portrait</span></div><div className="art-play"><Icon name="play" size={16} /></div></div></div>
        </div>
      </div>
      <div className="preview-foot"><div className="preview-foot-copy"><span className="mini-spark"><Icon name="spark" size={14} /></span><span><strong>Built from the trace</strong><small>Phone-first · preview before signup</small></span></div><button type="button" onClick={onOpen}>Try the flow <Icon name="arrow" size={14} /></button></div>
    </section>
  );
}

function FullProject({ onDownload, onCopy }) {
  return (
    <section className="project-card section-card">
      <div className="project-head"><div><span className="section-kicker"><span className="kicker-dot blue-dot" /> The full project</span><h3>Everything you need to keep building</h3><p>React, Vite, and clean components. No black box.</p></div><div className="project-actions"><button type="button" className="mini-action" onClick={onCopy}><Icon name="code" size={14} /> Copy all</button><button type="button" className="download-button" onClick={onDownload}><Icon name="download" size={14} /> Download zip</button></div></div>
      <div className="file-list">{files.map((file) => <button type="button" className={`file-row ${file.active ? "active" : ""}`} key={file.name} onClick={() => onCopy(file.name)}><span className="file-icon"><Icon name={file.icon} size={15} /></span><span className="file-name">{file.name}</span><span className="file-size">{file.size}</span><Icon name="arrow" size={14} className="file-arrow" /></button>)}</div>
      <div className="project-footer"><span><Icon name="check" size={13} /> README includes run + deploy steps</span><span>Built a moment ago</span></div>
    </section>
  );
}

function TraceResult({ project, url, blocked, onSwitchToIdea, onPreview, onMore, onDownload, onCopy, onToast, dnaApplied, onApplyDNA }) {
  return (
    <section className="result-section" id="trace-result">
      <ResultHeader project={project} url={url} onPreview={onPreview} onMore={onMore} />
      {blocked && <div className="blocked-alert"><span className="blocked-symbol">!</span><div><strong>That site blocked the read.</strong><span>Switch to Idea mode and describe it instead. Nothing was guessed about the page.</span></div><button type="button" onClick={onSwitchToIdea}>Switch to Idea mode <Icon name="arrow" size={14} /></button></div>}
      <TraceMetrics />
      <div className="insights-grid"><InsightCard type="found" label="What the read found" title="The shape of the original" items={foundItems} /><InsightCard type="assumptions" label="Assumed — not in the read" title="Where we filled in the gaps" items={assumptions} /></div>
      <TraceMap />
      <div className="surprise-heading"><div><span className="section-kicker"><span className="kicker-dot" /> REA extras</span><h3>The parts other tools leave out.</h3></div><span>Not just a copy — a point of view.</span></div>
      <div className="surprise-grid"><TraceReplay onToast={onToast} /><DesignDNA onApply={onApplyDNA} /><BeatLab onToast={onToast} /></div>
      <VerdictCard />
      <AppPreview onOpen={onPreview} dnaApplied={dnaApplied} />
      <FullProject onDownload={onDownload} onCopy={onCopy} />
      <div className="result-delete"><button type="button" onClick={onMore}><Icon name="trash" size={14} /> Delete this clone</button><span>Nothing is published until you choose to share it.</span></div>
    </section>
  );
}

function CloneCard({ clone, selected, onClick }) {
  return (
    <button type="button" className={`clone-card ${selected ? "selected" : ""}`} onClick={onClick}>
      <CloneThumb type={clone.type} color={clone.color} />
      <span className="clone-card-copy"><strong>{clone.name}</strong><span>{clone.source}</span><small>{clone.time}</small></span>
      <Icon name="arrow" size={14} className="clone-arrow" />
    </button>
  );
}

function RightRail({ selectedClone, onSelectClone, onUpgrade }) {
  return (
    <aside className="right-rail">
      <section className="rail-section clones-section">
        <div className="rail-heading"><div><span className="section-kicker">Your workspace</span><h3>Your clones <span>8</span></h3></div><button type="button" className="rail-link" onClick={() => document.getElementById("clones-list")?.scrollIntoView({ behavior: "smooth" })}>View all <Icon name="arrow" size={13} /></button></div>
        <div className="clone-list" id="clones-list">{clones.slice(0, 6).map((clone) => <CloneCard key={clone.name} clone={clone} selected={selectedClone === clone.name} onClick={() => onSelectClone(clone)} />)}</div>
        <button type="button" className="show-more" onClick={() => onSelectClone({ name: "all", source: "all" })}>Show 2 more <Icon name="chevron" size={14} /></button>
      </section>
      <section className="rail-section usage-section">
        <div className="rail-heading"><div><span className="section-kicker">This month</span><h3>Trace usage</h3></div><span className="usage-badge">Free</span></div>
        <div className="usage-amount"><strong>2</strong><span>of 5 traces used</span></div><div className="usage-bar"><span style={{ width: "40%" }} /></div><p>Explore privately in this tab. No account or login wall — ever.</p><button type="button" className="usage-upgrade" onClick={onUpgrade}>See plans <Icon name="arrow" size={14} /></button>
      </section>
      <section className="rail-section idea-section"><div className="idea-orb"><span>✦</span></div><div><strong>Good artists copy.<br />Great artists trace.</strong><p>Start with a page you love. We’ll find the parts worth keeping.</p><button type="button" onClick={() => document.getElementById("new-trace")?.scrollIntoView({ behavior: "smooth" })}>Trace another <Icon name="arrow" size={13} /></button></div></section>
    </aside>
  );
}

function UpgradeModal({ onClose }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="upgrade-modal" role="dialog" aria-modal="true" aria-labelledby="upgrade-title">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><Icon name="close" size={18} /></button>
        <div className="modal-spark"><Icon name="spark" size={20} /></div>
        <span className="section-kicker">Build without limits</span>
        <h2 id="upgrade-title">More traces.<br /><em>More good ideas.</em></h2>
        <p>Upgrade to keep exploring, save private projects, and export every app you trace.</p>
        <div className="plan-options"><div className="plan-option selected"><span className="plan-radio" /><span><strong>Pro</strong><small>Unlimited traces · private projects</small></span><b>$19<span>/mo</span></b></div><div className="plan-option"><span className="plan-radio" /><span><strong>Team</strong><small>Shared workspace · handoffs</small></span><b>$49<span>/mo</span></b></div></div>
        <button type="button" className="modal-primary" onClick={onClose}>Continue to checkout <Icon name="arrow" size={15} /></button>
        <small className="modal-note">Cancel anytime · 7-day free trial</small>
      </div>
    </div>
  );
}

function PreviewModal({ onClose }) {
  return (
    <div className="modal-backdrop preview-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="preview-modal" role="dialog" aria-modal="true" aria-labelledby="preview-title">
        <div className="preview-modal-head"><div><span className="preview-live"><span /> Live preview</span><h2 id="preview-title">ReelMint</h2></div><button type="button" className="modal-close" onClick={onClose} aria-label="Close"><Icon name="close" size={18} /></button></div>
        <div className="preview-modal-browser"><div className="browser-top"><div className="browser-dots"><i /><i /><i /></div><div className="browser-address"><Icon name="lock" size={11} /> reelmint.app</div></div><div className="modal-reelmint"><div className="modal-reelmint-top"><span><b>R</b> ReelMint</span><span>Explore &nbsp; My clips &nbsp; <strong>Start free ↗</strong></span></div><div className="modal-reelmint-content"><span className="reelmint-eyebrow">MOMENTS, IN MOTION</span><h3>Bring your <em>favorite moments</em> to life.</h3><p>Turn one photo into a short story worth replaying.</p><button>Make a clip ↗</button><div className="modal-art"><div className="art-sun" /><div className="art-horizon" /><div className="art-wave wave-one" /><div className="art-wave wave-two" /><div className="art-person"><span className="person-head" /><span className="person-body" /></div><div className="art-caption">golden hour<br /><span>15 sec · portrait</span></div></div></div></div></div>
        <div className="preview-modal-foot"><span><Icon name="spark" size={14} /> Prototype generated from your trace</span><button type="button" onClick={onClose}>Back to project <Icon name="arrow" size={14} /></button></div>
      </div>
    </div>
  );
}

function App() {
  const [activeNav, setActiveNav] = useState("new");
  const [mode, setMode] = useState("link");
  const [url, setUrl] = useState("https://higgsfield.ai/explore");
  const [idea, setIdea] = useState("");
  const [isTracing, setIsTracing] = useState(false);
  const [hasResult, setHasResult] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const [error, setError] = useState("");
  const [project, setProject] = useState("ReelMint");
  const [selectedClone, setSelectedClone] = useState("ReelMint");
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [dnaApplied, setDnaApplied] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);

  const selectedUrl = useMemo(() => {
    if (project === "Idea sketch") return "From your description";
    if (project === "ReelMint") return url || "https://higgsfield.ai/explore";
    const clone = clones.find((item) => item.name === project);
    return clone ? `https://${clone.url}` : url;
  }, [project, url]);

  useEffect(() => {
    const handleBeforeInstall = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setToast("REA is installed — no login, no setup");
    };
    const standalone = window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator.standalone;
    setInstalled(Boolean(standalone));
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleInstall = async () => {
    if (installed) {
      setToast("REA is already on this device");
      return;
    }
    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      setInstallPrompt(null);
      if (choice?.outcome === "accepted") setToast("REA is installing — still no login");
      return;
    }
    setToast("Open your browser menu and choose Add to Home Screen — no login needed");
  };

  const handleNewTrace = () => {
    setActiveNav("new");
    setHasResult(false);
    setBlocked(false);
    setError("");
    setProject("");
    setSelectedClone("");
    setUrl("");
    setIdea("");
    setDnaApplied(false);
    window.setTimeout(() => document.getElementById("new-trace")?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  };

  const handleSelectClone = (clone) => {
    if (clone.name === "all") {
      setToast("Showing your eight most recent clones");
      return;
    }
    setActiveNav("clones");
    setSelectedClone(clone.name);
    setProject(clone.name);
    setUrl(`https://${clone.url}`);
    setBlocked(false);
    setHasResult(true);
    setToast(`${clone.name} loaded into your trace`);
    window.setTimeout(() => document.getElementById("trace-result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = mode === "link" ? url.trim() : idea.trim();
    if (!value) {
      setError(mode === "link" ? "Add a public link to trace." : "Tell us a little about the app you want to make.");
      return;
    }
    setError("");
    setIsTracing(true);
    setHasResult(false);
    setBlocked(false);
    window.setTimeout(() => {
      const isBlocked = mode === "link" && /serpapi|blocked|private|localhost/i.test(value);
      setIsTracing(false);
      setHasResult(true);
      setBlocked(isBlocked);
      if (mode === "idea") {
        setProject("Idea sketch");
        setSelectedClone("");
      } else {
        const host = value.replace(/^https?:\/\//, "").split(/[/?#]/)[0].replace(/^www\./, "");
        const name = host === "higgsfield.ai" ? "ReelMint" : host.split(".")[0].replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
        setProject(name || "New trace");
        setSelectedClone(name === "ReelMint" ? "ReelMint" : "");
      }
      window.setTimeout(() => document.getElementById("trace-result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }, 1050);
  };

  const handleCopy = (fileName = "project") => {
    setToast(fileName === "project" ? "All project files copied" : `${fileName} selected`);
  };

  const handleDownload = () => setToast("Your project zip is being prepared");

  return (
    <div className="app-shell">
      <div className={`mobile-overlay ${mobileMenu ? "show" : ""}`} onClick={() => setMobileMenu(false)} />
      <div className={`sidebar-holder ${mobileMenu ? "mobile-open" : ""}`}><Sidebar activeNav={activeNav} setActiveNav={(nav) => { setActiveNav(nav); setMobileMenu(false); }} onNewTrace={handleNewTrace} onUpgrade={() => setModal("upgrade")} /></div>
      <main className="main-content">
        <Topbar onUpgrade={() => setModal("upgrade")} onOpenMobileMenu={() => setMobileMenu(true)} />
        <div className="page-content">
          <div className="page-intro"><div><span className="eyebrow">✦ A better starting point</span><h1>Reverse engineer <em>anything.</em></h1><p>Paste a link or drop an idea. REA traces how it’s built — then hands you a better version as a complete React app.</p><div className="intro-actions"><button type="button" className={`install-button ${installed ? "installed" : ""}`} onClick={handleInstall}><span className="install-button-icon"><Icon name={installed ? "check" : "download"} size={14} /></span>{installed ? "REA installed" : "Install REA"}<small>{installed ? "ready to open" : "0 setup · 1 tap"}</small></button><span className="no-login-note"><Icon name="check" size={13} /> No login. Ever.</span></div></div><div className="intro-aside"><span className="intro-orbit orbit-a" /><span className="intro-orbit orbit-b" /><span className="intro-orbit orbit-c" /><div className="intro-aside-copy"><strong>from source</strong><span>to something yours</span></div></div></div>
          <div className="workspace-grid">
            <div className="primary-column">
              <TraceComposer mode={mode} setMode={(next) => { setMode(next); setError(""); }} url={url} setUrl={setUrl} idea={idea} setIdea={setIdea} onSubmit={handleSubmit} isTracing={isTracing} error={error} onSwitchToIdea={() => { setMode("idea"); setError(""); }} />
              {hasResult && <TraceResult project={project || "ReelMint"} url={selectedUrl || "https://higgsfield.ai/explore"} blocked={blocked} onSwitchToIdea={() => { setMode("idea"); setError(""); }} onPreview={() => setModal("preview")} onMore={() => setToast("Project actions are ready in the live preview")} onDownload={handleDownload} onCopy={handleCopy} onToast={setToast} dnaApplied={dnaApplied} onApplyDNA={setDnaApplied} />}
            </div>
            <RightRail selectedClone={selectedClone} onSelectClone={handleSelectClone} onUpgrade={() => setModal("upgrade")} />
          </div>
        </div>
      </main>
      {modal === "upgrade" && <UpgradeModal onClose={() => setModal(null)} />}
      {modal === "preview" && <PreviewModal onClose={() => setModal(null)} />}
      {toast && <div className="toast"><span><Icon name="check" size={14} /></span>{toast}</div>}
    </div>
  );
}

export default App;
