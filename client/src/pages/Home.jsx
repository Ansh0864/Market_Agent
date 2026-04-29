import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

/* ── Ticker data with full company names ─────────────────── */
const TICKER_DATA = [
  { sym: 'AAPL',  name: 'Apple Inc.',             chg: '+1.24%', up: true  },
  { sym: 'TSLA',  name: 'Tesla Inc.',              chg: '-0.87%', up: false },
  { sym: 'NVDA',  name: 'NVIDIA Corporation',      chg: '+3.15%', up: true  },
  { sym: 'MSFT',  name: 'Microsoft Corporation',   chg: '+0.92%', up: true  },
  { sym: 'GOOGL', name: 'Alphabet Inc.',            chg: '+1.43%', up: true  },
  { sym: 'AMZN',  name: 'Amazon.com Inc.',          chg: '+0.61%', up: true  },
  { sym: 'META',  name: 'Meta Platforms Inc.',      chg: '+2.18%', up: true  },
  { sym: 'JPM',   name: 'JPMorgan Chase & Co.',     chg: '+0.75%', up: true  },
  { sym: 'AMD',   name: 'Advanced Micro Devices',   chg: '+2.73%', up: true  },
  { sym: 'NFLX',  name: 'Netflix Inc.',             chg: '+4.21%', up: true  },
  { sym: 'INTC',  name: 'Intel Corporation',        chg: '-1.14%', up: false },
  { sym: 'XOM',   name: 'Exxon Mobil Corporation',  chg: '+0.55%', up: true  },
];

const FEATURES = [
  {
    icon: '⚡',
    title: 'Artificial Intelligence Research Agent',
    desc: 'Enter any stock ticker and the LangChain agent automatically fetches live OHLCV data from Polygon.io, retrieves breaking news from Tavily, then uses Llama 3.3-70B to write an institutional-grade Markdown research report in under 30 seconds.',
    link: '/dashboard',
    cta: 'Run Analysis',
    from: '#6366f1', to: '#a78bfa',
    glow: 'rgba(99,102,241,0.35)',
  },
  {
    icon: '📊',
    title: 'Global Market Overview',
    desc: 'Live OHLCV data for six major index ETFs — SPDR S&P 500, Invesco QQQ, SPDR Dow Jones, iShares Russell 2000, SPDR Gold Shares, and iShares 20+ Year Treasury Bond. Powered by Polygon.io.',
    link: '/market',
    cta: 'View Markets',
    from: '#2dd4bf', to: '#06b6d4',
    glow: 'rgba(45,212,191,0.3)',
  },
  {
    icon: '💼',
    title: 'Personal Portfolio Watchlist',
    desc: 'Track up to 10 stock positions with live price data. Each card shows closing price, open, daily high, daily low, and volume. Your watchlist persists in your browser across sessions.',
    link: '/portfolio',
    cta: 'Track Portfolio',
    from: '#f59e0b', to: '#ef4444',
    glow: 'rgba(245,158,11,0.3)',
  },
  {
    icon: '📰',
    title: 'Financial News Intelligence Feed',
    desc: 'Search any financial topic — earnings reports, Federal Reserve decisions, commodity prices, IPO filings, or cryptocurrency. Curated from Reuters, Bloomberg, The Wall Street Journal, and CNBC.',
    link: '/news',
    cta: 'Read News',
    from: '#ec4899', to: '#8b5cf6',
    glow: 'rgba(236,72,153,0.3)',
  },
];

const STATS = [
  { value: 'Llama 3.3-70B',    label: 'AI Language Model',  color: '#818cf8' },
  { value: 'Polygon.io',        label: 'Market Data',         color: '#2dd4bf' },
  { value: 'Tavily AI Search',  label: 'News Intelligence',   color: '#f59e0b' },
  { value: '< 30 Seconds',      label: 'Report Generation',   color: '#22c55e' },
];



/* ── Floating morphing orb blobs ────────────────────────── */
const BLOBS = [
  { style: { top: '-8%',  left: '-5%',  width: 550, height: 550 }, colors: ['#6366f1','#a78bfa'], dur: 18, delay: 0   },
  { style: { top: '20%',  right: '-8%', width: 480, height: 480 }, colors: ['#2dd4bf','#06b6d4'], dur: 22, delay: -5  },
  { style: { bottom: '0%',left: '25%',  width: 420, height: 420 }, colors: ['#ec4899','#f59e0b'], dur: 25, delay: -10 },
  { style: { top: '55%',  left: '-10%', width: 320, height: 320 }, colors: ['#8b5cf6','#6366f1'], dur: 20, delay: -7  },
  { style: { top: '10%',  left: '45%',  width: 260, height: 260 }, colors: ['#22c55e','#2dd4bf'], dur: 16, delay: -3  },
];

function FloatingBlob({ blobStyle, colors, dur, delay, isLight }) {
  const opacityBase = isLight ? 0.07 : 0.09;
  const id = `blob-grad-${colors[0].replace('#','')}`;
  return (
    <div
      style={{
        position: 'absolute',
        ...blobStyle,
        borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
        background: `radial-gradient(circle at 40% 40%, ${colors[0]}, ${colors[1]})`,
        opacity: opacityBase,
        filter: 'blur(70px)',
        animation: `blobMorph ${dur}s ease-in-out ${delay}s infinite alternate`,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}

/* ── Ring orbits ────────────────────────────────────────── */
function OrbitRings({ isLight }) {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {[
        { size: 480, dur: 30, color: isLight ? 'rgba(99,102,241,0.06)' : 'rgba(99,102,241,0.07)', top: '10%', left: '60%' },
        { size: 300, dur: 20, color: isLight ? 'rgba(45,212,191,0.07)' : 'rgba(45,212,191,0.08)', top: '55%', left: '10%' },
        { size: 200, dur: 14, color: isLight ? 'rgba(236,72,153,0.06)' : 'rgba(236,72,153,0.07)', top: '35%', left: '75%' },
      ].map(({ size, dur, color, top, left }, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: size, height: size,
            top, left,
            transform: 'translate(-50%,-50%)',
            borderRadius: '50%',
            border: `1px solid ${color}`,
            animation: `spinRing ${dur}s linear infinite`,
          }}
        >
          {/* Dot on ring */}
          <div style={{
            position: 'absolute',
            top: '50%', left: 0,
            transform: 'translateY(-50%) translateX(-50%)',
            width: 6, height: 6,
            borderRadius: '50%',
            background: color.replace(/[\d.]+\)$/, '0.8)'),
          }} />
        </div>
      ))}
    </div>
  );
}

/* ── Floating geometric shapes ──────────────────────────── */
const GEO_SHAPES = [
  { type: 'diamond', size: 22, color: '#818cf8', top: '18%', left: '8%',  dur: 6,  delay: 0   },
  { type: 'triangle',size: 18, color: '#2dd4bf', top: '72%', left: '12%', dur: 7,  delay: -2  },
  { type: 'circle',  size: 14, color: '#f59e0b', top: '25%', right:'10%', dur: 5,  delay: -1  },
  { type: 'diamond', size: 16, color: '#ec4899', top: '60%', right:'7%',  dur: 8,  delay: -3  },
  { type: 'square',  size: 14, color: '#22c55e', top: '40%', left: '5%',  dur: 9,  delay: -4  },
  { type: 'circle',  size: 10, color: '#a78bfa', top: '82%', left: '50%', dur: 6,  delay: -5  },
  { type: 'triangle',size: 20, color: '#06b6d4', top: '12%', left: '50%', dur: 11, delay: -6  },
  { type: 'square',  size: 12, color: '#f472b6', top: '50%', right:'20%', dur: 7,  delay: -2  },
];

function GeoShape({ type, size, color, top, left, right, dur, delay }) {
  const pos = { position: 'absolute', top, left, right, pointerEvents: 'none', zIndex: 1 };
  const anim = { animation: `geoFloat ${dur}s ease-in-out ${delay}s infinite alternate` };

  if (type === 'diamond') return (
    <div style={{ ...pos, ...anim }}>
      <div style={{ width: size, height: size, background: color, opacity: 0.6, transform: 'rotate(45deg)', borderRadius: 3 }} />
    </div>
  );
  if (type === 'triangle') return (
    <div style={{ ...pos, ...anim }}>
      <div style={{ width: 0, height: 0, borderLeft: `${size/2}px solid transparent`, borderRight: `${size/2}px solid transparent`, borderBottom: `${size}px solid ${color}`, opacity: 0.5 }} />
    </div>
  );
  if (type === 'square') return (
    <div style={{ ...pos, ...anim }}>
      <div style={{ width: size, height: size, border: `2px solid ${color}`, opacity: 0.55, borderRadius: 3 }} />
    </div>
  );
  return (
    <div style={{ ...pos, ...anim }}>
      <div style={{ width: size, height: size, borderRadius: '50%', border: `2px solid ${color}`, opacity: 0.55 }} />
    </div>
  );
}



/* ── Main component ─────────────────────────────────────── */
export default function Home() {
  const { theme } = useTheme();
  const isLight   = theme === 'light';

  const bgBase = isLight ? '#f0f4ff' : '#05070f';

  return (
    <div style={{ minHeight: '100vh', background: bgBase, position: 'relative', overflow: 'hidden' }}>

      {/* ── CSS keyframes injected inline ── */}
      <style>{`
        @keyframes blobMorph {
          0%   { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; transform: scale(1) rotate(0deg); }
          33%  { border-radius: 70% 30% 30% 70% / 70% 70% 30% 30%; transform: scale(1.05) rotate(5deg); }
          66%  { border-radius: 50% 50% 30% 70% / 50% 70% 30% 50%; transform: scale(0.97) rotate(-3deg); }
          100% { border-radius: 40% 60% 60% 40% / 60% 30% 70% 40%; transform: scale(1.03) rotate(2deg); }
        }
        @keyframes spinRing {
          from { transform: translate(-50%,-50%) rotate(0deg); }
          to   { transform: translate(-50%,-50%) rotate(360deg); }
        }
        @keyframes geoFloat {
          from { transform: translateY(0px) rotate(0deg); }
          to   { transform: translateY(-18px) rotate(15deg); }
        }
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }
        @keyframes counterSpin {
          from { transform: translate(-50%,-50%) rotate(0deg); }
          to   { transform: translate(-50%,-50%) rotate(-360deg); }
        }
        @keyframes shimmerText {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(22px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes tickerScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes pulseRing {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:0.4; transform:scale(0.75); }
        }
        .card-feature {
          background: ${isLight ? 'rgba(255,255,255,0.72)' : 'rgba(12,18,32,0.65)'};
          border: 1px solid ${isLight ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.18)'};
          border-radius: 18px;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          transition: transform 0.2s, box-shadow 0.2s;
          cursor: pointer;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 24px;
        }
        .card-feature:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(99,102,241,0.18);
        }
        .stat-card {
          background: ${isLight ? 'rgba(255,255,255,0.8)' : 'rgba(12,18,32,0.7)'};
          border: 1px solid ${isLight ? 'rgba(255,255,255,0.9)' : 'rgba(99,102,241,0.15)'};
          border-radius: 14px;
          padding: 20px 24px;
          text-align: center;
          backdrop-filter: blur(12px);
        }
        .ticker-wrap { overflow: hidden; white-space: nowrap; }
        .ticker-track { display: inline-flex; align-items: center; }
        .animate-ticker { animation: tickerScroll 38s linear infinite; }
        .ticker-wrap:hover .animate-ticker { animation-play-state: paused; }
      `}</style>

      {/* ── Blob backgrounds ── */}
      {BLOBS.map((b, i) => (
        <FloatingBlob key={i} blobStyle={b.style} colors={b.colors} dur={b.dur} delay={b.delay} isLight={isLight} />
      ))}

      {/* ── Orbit rings ── */}
      <OrbitRings isLight={isLight} />

      {/* ── Geo shapes ── */}
      {GEO_SHAPES.map((s, i) => <GeoShape key={i} {...s} />)}

      {/* ── Ticker tape ── */}
      <div className="ticker-wrap" style={{
        borderBottom: `1px solid ${isLight ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.2)'}`,
        background: isLight ? 'rgba(240,244,255,0.85)' : 'rgba(5,7,15,0.85)',
        backdropFilter: 'blur(12px)',
        padding: '9px 0',
        position: 'relative', zIndex: 10,
      }}>
        <div className="ticker-track animate-ticker">
          {[...TICKER_DATA, ...TICKER_DATA].map(({ sym, name, chg, up }, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, marginRight: 40, fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
              <span style={{ fontWeight: 700, color: isLight ? '#1e293b' : '#e2e8f0' }}>{sym}</span>
              <span style={{ color: isLight ? '#94a3b8' : '#4a5a72', fontSize: '0.64rem' }}>{name}</span>
              <span style={{ fontWeight: 700, color: up ? '#22c55e' : '#f43f5e' }}>{chg}</span>
              <span style={{ color: isLight ? '#cbd5e1' : '#1c2b45', fontSize: '0.7rem' }}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Main content ── */}
      <main style={{ position: 'relative', zIndex: 5, maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>

        {/* ── HERO ── */}
        <section style={{ paddingTop: 88, paddingBottom: 72, textAlign: 'center' }}>

          {/* Status badge */}
          <div style={{
            opacity: 0,
            animation: 'fadeUp 0.55s ease 0.1s forwards',
            marginBottom: 28,
          }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '7px 18px',
              borderRadius: 99,
              background: isLight ? 'rgba(99,102,241,0.1)' : 'rgba(99,102,241,0.15)',
              border: '1px solid rgba(99,102,241,0.35)',
              backdropFilter: 'blur(8px)',
            }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', display: 'block', animation: 'pulseRing 2s ease-in-out infinite' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#818cf8', letterSpacing: '0.08em' }}>
                SYSTEM ONLINE — MARKET AGENT V2.0
              </span>
            </div>
          </div>

          {/* Main headline */}
          <div style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.2s forwards', marginBottom: 18 }}>
            <h1 style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(3.2rem, 9vw, 7.5rem)',
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: '-0.025em',
              color: isLight ? '#0d1526' : '#e8edf8',
              margin: 0,
            }}>
              Market
              <span style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #6366f1 0%, #a78bfa 30%, #2dd4bf 60%, #f59e0b 100%)',
                backgroundSize: '300% 300%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'shimmerText 5s ease infinite',
                marginLeft: '0.12em',
              }}>
                Agent
              </span>
            </h1>
          </div>

          {/* Subheadline */}
          <div style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.35s forwards', marginBottom: 40 }}>
            <p style={{
              fontSize: 'clamp(1rem, 2.2vw, 1.18rem)',
              color: isLight ? '#4a5a7a' : '#7a8fad',
              maxWidth: 580,
              margin: '0 auto',
              lineHeight: 1.7,
              fontWeight: 400,
            }}>
              Autonomous financial intelligence powered by AI agents, institutional-grade market data from Polygon.io, and real-time news synthesis from Tavily.
            </p>
          </div>

          {/* CTA row */}
          <div style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.5s forwards', display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/dashboard" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '13px 32px',
                borderRadius: 12,
                border: 'none',
                background: 'linear-gradient(135deg, #6366f1 0%, #a78bfa 50%, #2dd4bf 100%)',
                backgroundSize: '200% 200%',
                animation: 'shimmerText 4s ease infinite',
                color: '#fff',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 9,
                boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
                transition: 'transform 0.15s, box-shadow 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(99,102,241,0.55)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(99,102,241,0.4)'; }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
                Run AI Analysis
              </button>
            </Link>

            <Link to="/market" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '12px 28px', borderRadius: 12,
                border: `1.5px solid ${isLight ? 'rgba(99,102,241,0.3)' : 'rgba(99,102,241,0.35)'}`,
                background: isLight ? 'rgba(255,255,255,0.7)' : 'rgba(12,18,32,0.6)',
                backdropFilter: 'blur(10px)',
                color: isLight ? '#4f46e5' : '#818cf8',
                fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.92rem',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = isLight ? 'rgba(99,102,241,0.08)' : 'rgba(99,102,241,0.12)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = isLight ? 'rgba(255,255,255,0.7)' : 'rgba(12,18,32,0.6)'; }}
              >
                View Markets
              </button>
            </Link>

            <Link to="/about" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '12px 28px', borderRadius: 12,
                border: `1.5px solid ${isLight ? 'rgba(45,212,191,0.3)' : 'rgba(45,212,191,0.3)'}`,
                background: isLight ? 'rgba(255,255,255,0.7)' : 'rgba(12,18,32,0.6)',
                backdropFilter: 'blur(10px)',
                color: isLight ? '#0d9488' : '#2dd4bf',
                fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.92rem',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = isLight ? 'rgba(45,212,191,0.07)' : 'rgba(45,212,191,0.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = isLight ? 'rgba(255,255,255,0.7)' : 'rgba(12,18,32,0.6)'; }}
              >
                Learn More
              </button>
            </Link>
          </div>

          {/* Floating badge cards around hero */}
          <div style={{ position: 'relative', height: 0 }}>
            {/* Left badge */}
            <div style={{
              position: 'absolute', left: '-40px', top: '-180px',
              background: isLight ? 'rgba(255,255,255,0.85)' : 'rgba(12,18,40,0.85)',
              border: '1px solid rgba(34,197,94,0.3)',
              borderRadius: 14, padding: '12px 16px',
              backdropFilter: 'blur(12px)',
              animation: 'geoFloat 6s ease-in-out infinite',
              display: 'flex', alignItems: 'center', gap: 10,
              boxShadow: '0 8px 32px rgba(34,197,94,0.15)',
              zIndex: 2,
            }}>
              <span style={{ fontSize: '1.3rem' }}>📈</span>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700, color: '#22c55e' }}>+3.15%</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', color: isLight ? '#64748b' : '#4a5a72' }}>NVIDIA Corporation</div>
              </div>
            </div>

            {/* Right badge */}
            <div style={{
              position: 'absolute', right: '-40px', top: '-150px',
              background: isLight ? 'rgba(255,255,255,0.85)' : 'rgba(12,18,40,0.85)',
              border: '1px solid rgba(99,102,241,0.3)',
              borderRadius: 14, padding: '12px 16px',
              backdropFilter: 'blur(12px)',
              animation: 'geoFloat 7s ease-in-out -3s infinite',
              display: 'flex', alignItems: 'center', gap: 10,
              boxShadow: '0 8px 32px rgba(99,102,241,0.15)',
              zIndex: 2,
            }}>
              <span style={{ fontSize: '1.3rem' }}>⚡</span>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', fontWeight: 600, color: isLight ? '#4f46e5' : '#818cf8' }}>Report Ready</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', color: isLight ? '#64748b' : '#4a5a72' }}>Llama 3.3-70B · 18s</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS STRIP ── */}
        <section style={{ marginBottom: 72, opacity: 0, animation: 'fadeUp 0.6s ease 0.6s forwards' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            {STATS.map(({ value, label, color }, i) => (
              <div key={label} className="stat-card" style={{ animationDelay: `${i * 80}ms` }}>
                <div style={{
                  fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
                  color, marginBottom: 5,
                  textShadow: `0 0 20px ${color}60`,
                }}>
                  {value}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', color: isLight ? '#94a3b8' : '#4a5a72', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FEATURE CARDS ── */}
        <section style={{ marginBottom: 72 }}>
          <div style={{ marginBottom: 36, textAlign: 'center', opacity: 0, animation: 'fadeUp 0.6s ease 0.1s forwards' }}>
            <h2 style={{
              fontFamily: 'var(--font-serif)', fontStyle: 'italic',
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 400,
              color: isLight ? '#0d1526' : '#e8edf8',
              marginBottom: 10, letterSpacing: '-0.02em',
            }}>
              Platform Capabilities
            </h2>
            <p style={{ color: isLight ? '#4a5a7a' : '#7a8fad', fontSize: '0.95rem', maxWidth: 480, margin: '0 auto' }}>
              Four integrated modules covering every step of the research-to-decision pipeline.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18 }}>
            {FEATURES.map(({ icon, title, desc, link, cta, from, to, glow }, i) => (
              <Link key={title} to={link} className="card-feature" style={{ opacity: 0, animation: `fadeUp 0.55s ease ${0.1 + i * 0.08}s forwards` }}>
                {/* Icon circle */}
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: `linear-gradient(135deg, ${from}, ${to})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem',
                  boxShadow: `0 6px 24px ${glow}`,
                  flexShrink: 0,
                }}>
                  {icon}
                </div>

                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '0.92rem', fontWeight: 700, color: isLight ? '#0d1526' : '#e8edf8', marginBottom: 8, lineHeight: 1.4 }}>
                    {title}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: isLight ? '#4a5a7a' : '#7a8fad', lineHeight: 1.7 }}>
                    {desc}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', fontWeight: 700, color: from }}>
                  {cta}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>

                {/* Colored bottom accent */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${from}, ${to})`, borderRadius: '0 0 18px 18px', opacity: 0 }} className="card-accent" />
              </Link>
            ))}
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section style={{ marginBottom: 72 }}>
          <div style={{ marginBottom: 32, textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 400, color: isLight ? '#0d1526' : '#e8edf8', marginBottom: 10, letterSpacing: '-0.02em' }}>
              How It Works
            </h2>
            <p style={{ color: isLight ? '#4a5a7a' : '#7a8fad', fontSize: '0.92rem' }}>
              From ticker input to structured research report in under 30 seconds.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {[
              { step: '01', title: 'Enter a Ticker',     desc: 'Type any valid US stock ticker — large-cap, mid-cap, or small-cap. The agent sanitizes and validates the input before making tool calls.', color: '#6366f1' },
              { step: '02', title: 'Agent Fetches Data', desc: 'The LangChain executor calls Polygon.io for OHLCV data and Tavily for breaking financial news in parallel, maximizing speed.', color: '#2dd4bf' },
              { step: '03', title: 'AI Writes Report',   desc: 'Llama 3.3-70B synthesizes price data and news into a structured Markdown report covering price performance, sentiment, catalysts, outlook, and risks.', color: '#f59e0b' },
            ].map(({ step, title, desc, color }) => (
              <div key={step} style={{
                background: isLight ? 'rgba(255,255,255,0.72)' : 'rgba(12,18,32,0.6)',
                border: `1px solid ${color}30`,
                borderRadius: 16,
                padding: '24px',
                backdropFilter: 'blur(12px)',
                display: 'flex', gap: 16, alignItems: 'flex-start',
              }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, fontSize: '1.6rem', color, opacity: 0.8, lineHeight: 1, flexShrink: 0, textShadow: `0 0 20px ${color}50` }}>
                  {step}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: isLight ? '#0d1526' : '#e8edf8', marginBottom: 7 }}>{title}</div>
                  <div style={{ fontSize: '0.8rem', color: isLight ? '#4a5a7a' : '#7a8fad', lineHeight: 1.65 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA BANNER ── */}
        <section style={{ marginBottom: 80 }}>
          <div style={{
            borderRadius: 22,
            padding: 'clamp(36px, 6vw, 56px)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            background: isLight
              ? 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 40%, #0d9488 100%)'
              : 'linear-gradient(135deg, #3730a3 0%, #6d28d9 40%, #0f766e 100%)',
            boxShadow: '0 24px 64px rgba(99,102,241,0.35)',
          }}>
            {/* Decorative circles inside banner */}
            <div style={{ position: 'absolute', top: '-40%', right: '-10%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '-30%', left: '-5%', width: 220, height: 220, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.1em', marginBottom: 14 }}>
                GET STARTED NOW
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', color: '#fff', fontWeight: 400, marginBottom: 14, letterSpacing: '-0.02em' }}>
                Start your research right now
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 32, fontSize: '0.95rem', maxWidth: 440, margin: '0 auto 32px' }}>
                Enter any stock ticker and receive a comprehensive AI-generated analysis report with live market data, recent news, and professional-grade insights.
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/dashboard" style={{ textDecoration: 'none' }}>
                  <button style={{
                    padding: '13px 32px', borderRadius: 12, border: 'none',
                    background: '#fff', color: '#4f46e5',
                    fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                    transition: 'transform 0.15s, box-shadow 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,0.25)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)'; }}
                  >
                    Get Your First Report →
                  </button>
                </Link>
                <Link to="/news" style={{ textDecoration: 'none' }}>
                  <button style={{
                    padding: '12px 28px', borderRadius: 12,
                    border: '1.5px solid rgba(255,255,255,0.4)',
                    background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)',
                    color: '#fff',
                    fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.92rem', cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
                  >
                    Browse News
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ── Footer ── */}
      <footer style={{
        position: 'relative', zIndex: 5,
        borderTop: `1px solid ${isLight ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.12)'}`,
        padding: '32px 24px',
        textAlign: 'center',
        background: isLight ? 'rgba(240,244,255,0.85)' : 'rgba(5,7,15,0.85)',
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 9, marginBottom: 8 }}>
          <div style={{ width: 26, height: 26, borderRadius: 8, background: 'linear-gradient(135deg, #6366f1, #2dd4bf)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(99,102,241,0.3)' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
              <polyline points="16 7 22 7 22 13"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: '1rem', background: 'linear-gradient(135deg, #818cf8, #2dd4bf)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            MarketAgent
          </span>
        </div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: isLight ? '#94a3b8' : '#4a5a72', letterSpacing: '0.04em' }}>
          LangChain.js · Llama 3.3-70B via Groq · Polygon.io · Tavily AI · React + Vite
        </p>
      </footer>
    </div>
  );
}