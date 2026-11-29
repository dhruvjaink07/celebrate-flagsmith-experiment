import React, { useState, useEffect, useRef } from 'react';
import {
  initFlagsmithSDK,
  resolveCtaVariant,
  getOrCreateVisitorId,
  trackEvent,
  CTA_TEXT_MAP,
  LOCAL_OVERRIDE_KEY,
} from './flagsmith';

export default function App() {
  const [view, setView] = useState(() => {
    if (window.location.hash === '#results') return 'results';
    if (window.location.hash === '#video') return 'video';
    return 'landing';
  });
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [visitorId, setVisitorId] = useState('');
  const [variant, setVariant] = useState('control');
  const [isFlagsmithLoaded, setIsFlagsmithLoaded] = useState(false);
  const [recentEvents, setRecentEvents] = useState([]);
  const [sessionMetrics, setSessionMetrics] = useState({
    page_view: 0,
    cta_click: 0,
    waitlist_signup: 0,
  });

  // Interactive Live Preview Custom Copy state
  const [customCtaText, setCustomCtaText] = useState('Plan my celebration in 2 minutes');
  const [testClickCount, setTestClickCount] = useState(0);

  const videoRef = useRef(null);

  const logEvent = (name, details = {}) => {
    const entry = {
      id: Date.now() + Math.random(),
      time: new Date().toLocaleTimeString(),
      name,
      details,
    };
    setRecentEvents((prev) => [entry, ...prev.slice(0, 4)]);
    setSessionMetrics((prev) => ({
      ...prev,
      [name]: (prev[name] || 0) + 1,
    }));
  };

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#results') setView('results');
      else if (window.location.hash === '#video') setView('video');
      else setView('landing');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const id = getOrCreateVisitorId();
    setVisitorId(id);

    // Initialize Flagsmith SDK
    initFlagsmithSDK({
      onFlagsChange: () => {
        setVariant(resolveCtaVariant());
      },
    }).then(({ variant: initialVariant }) => {
      setVariant(initialVariant);
      setIsFlagsmithLoaded(true);

      // Track page_view event tied to visitor identity and variant
      trackEvent('page_view', { variant: initialVariant });
      logEvent('page_view', { variant: initialVariant });
    });
  }, []);

  const ctaText = CTA_TEXT_MAP[variant] || CTA_TEXT_MAP.control;

  const navigateTo = (targetView) => {
    setView(targetView);
    if (targetView === 'results') window.location.hash = '#results';
    else if (targetView === 'video') window.location.hash = '#video';
    else window.location.hash = '';
  };

  const handleCtaClick = async () => {
    await trackEvent('cta_click', { variant, visitorId });
    logEvent('cta_click', { variant, visitorId });

    const waitlistEl = document.getElementById('waitlist');
    if (waitlistEl) {
      waitlistEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWaitlistSubmit = async (e) => {
    e.preventDefault();
    if (email.trim()) {
      await trackEvent('waitlist_signup', { variant, visitorId });
      logEvent('waitlist_signup', { email: email.trim(), variant });
      setSubmitted(true);
      setEmail('');
    }
  };

  const handleLocalVariantToggle = (newVariant) => {
    if (newVariant === 'reset') {
      localStorage.removeItem(LOCAL_OVERRIDE_KEY);
    } else {
      localStorage.setItem(LOCAL_OVERRIDE_KEY, newVariant);
    }
    const resolved = resolveCtaVariant();
    setVariant(resolved);
    logEvent('variant_switched', { newVariant: resolved });
  };

  const seekVideoTo = (seconds) => {
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      videoRef.current.play();
    }
  };

  const handleCustomCtaTest = async () => {
    setTestClickCount((c) => c + 1);
    await trackEvent('cta_click', { variant: 'custom_preview', copy: customCtaText, visitorId });
    logEvent('cta_click', { variant: 'custom_preview', copy: customCtaText });
  };

  return (
    <div className="app-container">
      <header>
        <div className="logo" onClick={() => navigateTo('landing')} style={{ cursor: 'pointer' }}>
          <span>✨</span> Celebrate
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            className={`nav-link ${view === 'landing' ? 'active' : ''}`}
            onClick={() => navigateTo('landing')}
          >
            Landing Page
          </button>
          <button
            className={`nav-link ${view === 'video' ? 'active' : ''}`}
            onClick={() => navigateTo('video')}
          >
            🎬 Launch Video & Studio
          </button>
          <button
            className={`nav-link ${view === 'results' ? 'active' : ''}`}
            onClick={() => navigateTo('results')}
          >
            A/B Results
          </button>
          <span
            style={{
              fontSize: '0.75rem',
              padding: '0.2rem 0.5rem',
              borderRadius: '9999px',
              backgroundColor: isFlagsmithLoaded ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
              color: isFlagsmithLoaded ? '#34d399' : '#fbbf24',
              border: `1px solid ${isFlagsmithLoaded ? 'rgba(16, 185, 129, 0.4)' : 'rgba(245, 158, 11, 0.4)'}`,
            }}
          >
            {isFlagsmithLoaded ? 'Flagsmith Connected' : 'Connecting...'}
          </span>
        </nav>
      </header>

      {view === 'landing' && (
        <main>
          <section className="hero">
            <h1>
              Celebrate moments that matter, <span>stress-free</span>
            </h1>
            <p className="hero-subtitle">
              From milestone birthdays and unforgettable weddings to intimate dinner parties.
              We curate venues, vendors, and schedules so you can actually enjoy your own event.
            </p>

            <div className="cta-group">
              <button
                className="btn-cta"
                onClick={handleCtaClick}
                data-variant={variant}
                id="hero-cta-button"
              >
                {ctaText}
              </button>
              <span className="cta-note">No credit card required • Personalized recommendations</span>
            </div>
          </section>

          <section className="features">
            <div className="feature-card">
              <span className="feature-icon">🎯</span>
              <h3>Tailored Vendor Matching</h3>
              <p>
                Instantly connect with verified caterers, photographers, florists, and DJs that match
                your specific vibe, date, and budget.
              </p>
            </div>

            <div className="feature-card">
              <span className="feature-icon">⏱️</span>
              <h3>Instant Timeline & Budgeting</h3>
              <p>
                Automated milestone checklists and real-time expense tracking prevent last-minute
                surprises and budget overruns.
              </p>
            </div>

            <div className="feature-card">
              <span className="feature-icon">💌</span>
              <h3>Smart RSVPs & Guest Management</h3>
              <p>
                Send beautiful digital invites, track attendee confirmations, and gather dietary
                restrictions all in one central dashboard.
              </p>
            </div>
          </section>

          <section id="waitlist" className="waitlist-section">
            <h2>Get Early VIP Access</h2>
            <p>Be the first to create and celebrate memorable events with zero chaos.</p>

            {submitted ? (
              <p className="waitlist-success">🎉 Thank you! You're on the list. We'll be in touch soon.</p>
            ) : (
              <form className="waitlist-form" onSubmit={handleWaitlistSubmit}>
                <input
                  type="email"
                  className="waitlist-input"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="waitlist-btn">
                  Join Waitlist
                </button>
              </form>
            )}
          </section>

          {/* Real-time Event Feed for Demo Verification */}
          {recentEvents.length > 0 && (
            <section
              style={{
                maxWidth: '640px',
                margin: '1.5rem auto',
                padding: '1rem',
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '8px',
                fontSize: '0.85rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: '#94a3b8' }}>
                <strong>📡 Flagsmith Event Dispatcher</strong>
                <span>Live Telemetry</span>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {recentEvents.map((ev) => (
                  <li
                    key={ev.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontFamily: 'monospace',
                      color: ev.name === 'cta_click' ? '#f472b6' : '#93c5fd',
                    }}
                  >
                    <span>
                      ✓ {ev.name} {JSON.stringify(ev.details)}
                    </span>
                    <span style={{ color: '#64748b' }}>{ev.time}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>
      )}

      {view === 'video' && (
        <main className="video-view-container">
          <div className="results-header">
            <h1>Launch Video & Interactive Studio</h1>
            <p>Built with Hyperframes + Flagsmith Experimentation</p>
          </div>

          {/* Video Player */}
          <div className="video-player-wrapper">
            <video
              ref={videoRef}
              className="video-player-element"
              controls
              playsInline
              poster="./demo-poster.jpg"
              src="./demo-video.mp4"
            />
          </div>

          {/* Chapters / Timeline Scrubber */}
          <div className="chapters-grid">
            <button className="chapter-btn" onClick={() => seekVideoTo(0)}>
              <span className="chapter-time">0:00 — THE HOOK</span>
              <span className="chapter-title">Which CTA Converts?</span>
            </button>
            <button className="chapter-btn" onClick={() => seekVideoTo(3.7)}>
              <span className="chapter-time">0:04 — FLAGSMITH</span>
              <span className="chapter-title">Multivariate Flag</span>
            </button>
            <button className="chapter-btn" onClick={() => seekVideoTo(8.0)}>
              <span className="chapter-time">0:08 — TELEMETRY</span>
              <span className="chapter-title">Live Clicks & Events</span>
            </button>
            <button className="chapter-btn" onClick={() => seekVideoTo(13.0)}>
              <span className="chapter-time">0:13 — RESULTS</span>
              <span className="chapter-title">A/B Conversion Data</span>
            </button>
          </div>

          {/* Interactive UI Copy Editor & Live Preview */}
          <div className="interactive-editor-card">
            <h2>🎨 Live UI Copy & Variant Studio</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
              Experiment with button copy variations in real time. Click to test the conversion telemetry stream.
            </p>

            <div className="editor-controls">
              <input
                type="text"
                className="editor-input"
                value={customCtaText}
                onChange={(e) => setCustomCtaText(e.target.value)}
                placeholder="Type any test copy..."
              />
              <button
                className="waitlist-btn"
                onClick={() => setCustomCtaText('Plan my celebration in 2 minutes')}
              >
                Preset: Benefit
              </button>
              <button
                className="waitlist-btn"
                style={{ background: '#334155' }}
                onClick={() => setCustomCtaText('Get started')}
              >
                Preset: Generic
              </button>
            </div>

            <div className="preview-stage">
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>LIVE BUTTON PREVIEW</span>
              <button
                className="btn-cta"
                onClick={handleCustomCtaTest}
                style={{ fontSize: '1.25rem', padding: '1rem 2.5rem' }}
              >
                {customCtaText || 'Click here'}
              </button>
              <span style={{ fontSize: '0.85rem', color: '#34d399' }}>
                Clicks tested: <strong>{testClickCount}</strong> (Dispatches <code>cta_click</code> to Flagsmith)
              </span>
            </div>
          </div>

          {/* Hyperframes Desktop & Local Studio Details */}
          <div className="results-card">
            <h2>💻 Edit Composition Code in Hyperframes Studio</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              The video is 100% code-driven (GSAP + HTML5 + CSS) inside <code>brag-output/composition/</code>. You can launch the interactive Hyperframes Preview Studio locally to inspect keyframes, scrub audio waveforms, and edit animations in real-time:
            </p>

            <div className="studio-command-box">
              <code>npm run video:preview</code>
              <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Starts Studio on port 3002</span>
            </div>
          </div>
        </main>
      )}

      {view === 'results' && (
        <main className="results-container">
          <div className="results-header">
            <h1>Flagsmith Experiment Results</h1>
            <p>Track 01: Test Something Real — Toggle Wars Experimentation Hackathon</p>
          </div>

          <div className="results-card">
            <h2>🧪 Core Hypothesis</h2>
            <div className="hypothesis-box">
              "A benefit-led CTA ('Plan my celebration in 2 minutes') gets a higher click-through than a generic CTA ('Get started')."
            </div>
          </div>

          <div className="results-card">
            <h2>⚖️ Experiment Configuration & Variants</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Traffic is split evenly across 100% of visitors. Identities are anonymously pinned to ensure sticky variant delivery across returning sessions.
            </p>
            <div className="variants-grid">
              <div className="variant-card">
                <span className="variant-badge control">Control (50% Traffic)</span>
                <h3>"Get started"</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  Standard industry copy. Neutral intent and low descriptive commitment.
                </p>
                <div>
                  Flag Value: <code>control</code>
                </div>
              </div>

              <div className="variant-card">
                <span className="variant-badge benefit">Benefit Variant (50% Traffic)</span>
                <h3>"Plan my celebration in 2 minutes"</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  Benefit-led value proposition highlighting low time commitment and direct outcome.
                </p>
                <div>
                  Flag Value: <code>benefit</code>
                </div>
              </div>
            </div>
          </div>

          <div className="results-card">
            <h2>📊 Conversion Metrics</h2>
            <table className="metrics-table">
              <thead>
                <tr>
                  <th>Metric Name</th>
                  <th>Type</th>
                  <th>Trigger Point</th>
                  <th>Session Count</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>cta_click</code></td>
                  <td><strong>Primary Metric</strong></td>
                  <td>User clicks primary hero button</td>
                  <td>{sessionMetrics.cta_click}</td>
                </tr>
                <tr>
                  <td><code>page_view</code></td>
                  <td>Impression / Exposure</td>
                  <td>User lands and flag is evaluated</td>
                  <td>{sessionMetrics.page_view}</td>
                </tr>
                <tr>
                  <td><code>waitlist_signup</code></td>
                  <td>Secondary Conversion</td>
                  <td>User submits email for VIP early access</td>
                  <td>{sessionMetrics.waitlist_signup}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="results-card">
            <h2>📈 Data & Significance Status</h2>
            <div className="data-callout">
              <strong>Honest Data Statement:</strong> No fake or simulated numbers are shown here. Real visitor telemetry is actively streamed to Flagsmith's Experimentation pipeline via <code>@flagsmith/flagsmith</code>.
              <br /><br />
              Aggregate sample sizes, confidence intervals, p-values, and statistical power are computed directly in the Flagsmith Experiment dashboard once sufficient traffic thresholds are satisfied.
            </div>

            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <a
                href="https://app.flagsmith.com"
                target="_blank"
                rel="noreferrer"
                className="btn-cta"
                style={{ display: 'inline-block', textDecoration: 'none', fontSize: '0.95rem', padding: '0.75rem 1.75rem' }}
              >
                Open Flagsmith Experiment Dashboard →
              </a>
            </div>
          </div>
        </main>
      )}

      <footer>
        <div className="experiment-notice">
          <span className="experiment-dot"></span>
          This page is running an A/B test powered by Flagsmith.
        </div>
        <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#64748b' }}>
          Visitor ID: <code style={{ color: '#94a3b8' }}>{visitorId || 'initializing...'}</code> | Flag Variant: <code style={{ color: '#a5b4fc' }}>{variant}</code> ("{ctaText}")
        </div>
        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => handleLocalVariantToggle('control')}
            style={{ fontSize: '0.7rem', padding: '2px 8px', background: '#1e293b', border: '1px solid #334155', color: '#cbd5e1', borderRadius: '4px', cursor: 'pointer' }}
          >
            Test Control ("Get started")
          </button>
          <button
            onClick={() => handleLocalVariantToggle('benefit')}
            style={{ fontSize: '0.7rem', padding: '2px 8px', background: '#1e293b', border: '1px solid #334155', color: '#cbd5e1', borderRadius: '4px', cursor: 'pointer' }}
          >
            Test Benefit ("Plan my celebration in 2 minutes")
          </button>
          <button
            onClick={() => handleLocalVariantToggle('reset')}
            style={{ fontSize: '0.7rem', padding: '2px 8px', background: '#1e293b', border: '1px solid #334155', color: '#cbd5e1', borderRadius: '4px', cursor: 'pointer' }}
          >
            Reset (Live Flag)
          </button>
        </div>
      </footer>
    </div>
  );
}
