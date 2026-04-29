import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const PAGES = [
  {
    icon: '🏠',
    name: 'Home',
    route: '/',
    color: '#6366f1',
    glow: 'rgba(99,102,241,0.25)',
    description: 'The landing page introduces Market Agent and its core value proposition. It features an animated particle canvas, floating geometric shapes, morphing color blobs, and a live ticker tape scrolling real-time stock symbols. You can jump directly to any module from the feature cards or click the primary CTA to start an AI research session.',
    features: ['Live ticker tape with full company names', 'Animated background with particle system and floating orbs', 'Feature cards linking to all four modules', 'Technology stack information and platform stats'],
  },
  {
    icon: '⚡',
    name: 'AI Research Agent',
    route: '/dashboard',
    color: '#818cf8',
    glow: 'rgba(129,140,248,0.25)',
    description: 'The core product of Market Agent. Enter any valid US stock ticker and the LangChain.js agent executor automatically orchestrates two tool calls — Polygon.io for OHLCV price data and Tavily for financial news — then feeds both to Llama 3.3-70B running on Groq, which synthesizes a professional Markdown research report. Reports include price performance, market sentiment classification, recent news catalysts, analyst outlook, and key investment risks.',
    features: ['Real-time OHLCV data from Polygon.io', 'Breaking news retrieval from Reuters, Bloomberg, WSJ, CNBC via Tavily AI', 'Llama 3.3-70B synthesis via Groq ultra-fast inference', 'Copy to clipboard and download as Markdown file', 'Animated terminal loading view showing agent steps', 'One-click quick-picks for eight popular stocks'],
  },
  {
    icon: '📊',
    name: 'Global Markets',
    route: '/market',
    color: '#2dd4bf',
    glow: 'rgba(45,212,191,0.25)',
    description: 'Displays previous trading session OHLCV data for six major exchange-traded funds that collectively track the most important segments of the global financial markets. Each card shows the full ETF name, provider, asset category, closing price, daily change percentage, and a breakdown of open, high, low, and volume. The page auto-loads on arrival and supports manual refresh.',
    features: [
      'SPDR S&P 500 ETF Trust (SPY) by State Street — Broad Market',
      'Invesco QQQ Trust Series 1 (QQQ) — Technology & Growth',
      'SPDR Dow Jones Industrial Average ETF (DIA) — Blue Chip',
      'iShares Russell 2000 ETF (IWM) by BlackRock — Small Cap',
      'SPDR Gold Shares (GLD) — Commodity / Safe Haven',
      'iShares 20+ Year Treasury Bond ETF (TLT) by BlackRock — Fixed Income',
      'Graceful fallback with estimated data when Polygon rate limit is hit',
    ],
  },
  {
    icon: '💼',
    name: 'Portfolio Watchlist',
    route: '/portfolio',
    color: '#a78bfa',
    glow: 'rgba(167,139,250,0.25)',
    description: 'A personal stock tracker that lets you build a watchlist of up to 10 positions and monitor their price data in one place. Your watchlist is saved to the browser\'s local storage and persists across sessions — no account required. Click the refresh icon to re-fetch all positions simultaneously. The summary bar at the top shows how many positions are gaining, losing, and your portfolio\'s average daily change.',
    features: ['Up to 10 ticker positions per watchlist', 'Persistent local storage — survives page refreshes and browser restarts', 'Portfolio summary: total tracked, gainers, losers, average daily change', 'Per-card daily dollar change alongside percentage', 'Remove individual positions with one click', 'Graceful rate-limit fallback from Polygon.io free tier'],
  },
  {
    icon: '📰',
    name: 'Financial News Feed',
    route: '/news',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.25)',
    description: 'An AI-curated news search engine powered by Tavily AI Search, filtered to trusted financial publications. Search any topic — earnings, Federal Reserve decisions, commodity prices, IPO filings, cryptocurrency, macroeconomics, or a specific company name. Results display the source publication\'s full name, publication time, headline, and a content excerpt with a direct link to the original article.',
    features: [
      'Sourced from Reuters, Bloomberg, The Wall Street Journal, Financial Times, CNBC, MarketWatch, Seeking Alpha, The Motley Fool, Barron\'s, Forbes, and Yahoo Finance',
      'Eight curated trending topic shortcuts covering key market themes',
      'Full publication name displayed for every article',
      'Time-ago display (e.g. "3h ago", "2d ago")',
      'Direct links open full articles in a new tab',
      'Skeleton loading cards during fetch operations',
    ],
  },
  {
    icon: 'ℹ️',
    name: 'About',
    route: '/about',
    color: '#ec4899',
    glow: 'rgba(236,72,153,0.25)',
    description: 'This page. Provides a comprehensive description of every page in the Market Agent platform, explains the underlying technology stack, and details the data sources and AI models powering the application. Useful for new users who want to understand how the system works before running their first analysis.',
    features: ['Descriptions for all six pages', 'Technology stack breakdown', 'Data source explanations', 'Architecture overview'],
  },
];



export default function About() {
  const { theme } = useTheme();
  const isLight   = theme === 'light';

  const bg     = isLight ? '#f0f4ff' : '#05070f';
  const cardBg = isLight ? 'rgba(255,255,255,0.75)' : 'rgba(12,18,32,0.65)';

  return (
    <div style={{ minHeight: '100vh', background: bg, position: 'relative', overflow: 'hidden' }}>

      {/* Background blobs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, #6366f1, #a78bfa)', opacity: isLight ? 0.05 : 0.07, filter: 'blur(80px)' }} />
        <div style={{ position: 'absolute', bottom: '0%', right: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, #2dd4bf, #06b6d4)', opacity: isLight ? 0.05 : 0.06, filter: 'blur(70px)' }} />
        <div style={{ position: 'absolute', top: '40%', left: '50%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, #ec4899, #f59e0b)', opacity: isLight ? 0.04 : 0.05, filter: 'blur(60px)' }} />
      </div>

      <div style={{ position: 'relative', zIndex: 5, maxWidth: 1080, margin: '0 auto', padding: '52px 24px 72px' }}>

        {/* Header */}
        <div style={{ marginBottom: 52, maxWidth: 640 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 99, border: '1px solid rgba(99,102,241,0.3)', background: 'rgba(99,102,241,0.08)', marginBottom: 20 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#818cf8', letterSpacing: '0.08em' }}>PLATFORM DOCUMENTATION</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400, color: isLight ? '#0d1526' : '#e8edf8', letterSpacing: '-0.025em', marginBottom: 14 }}>
            About Market Agent
          </h1>
          <p style={{ color: isLight ? '#4a5a7a' : '#7a8fad', fontSize: '0.95rem', lineHeight: 1.7 }}>
            Market Agent is an autonomous financial intelligence platform that combines AI language models, real-time market data APIs, and a curated news search engine into a single integrated research tool. Below you will find a detailed description of every page and its features.
          </p>
        </div>

        {/* Page descriptions */}
        <section style={{ marginBottom: 64 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.6rem', fontWeight: 400, color: isLight ? '#0d1526' : '#e8edf8', marginBottom: 24, letterSpacing: '-0.02em' }}>
            Pages & Features
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {PAGES.map(({ icon, name, route, color, glow, description, features }) => (
              <div key={route} style={{
                background: cardBg,
                border: `1px solid ${color}25`,
                borderRadius: 18,
                padding: '26px 28px',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                boxShadow: `0 4px 24px ${glow}15`,
              }}>
                {/* Title row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginBottom: 14, flexWrap: 'wrap' }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: `${color}20`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
                    {icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem', color: isLight ? '#0d1526' : '#e8edf8', marginBottom: 1 }}>{name}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: color, letterSpacing: '0.04em' }}>{route}</div>
                  </div>
                  <Link to={route} style={{ textDecoration: 'none' }}>
                    <button style={{
                      padding: '7px 16px', borderRadius: 9,
                      border: `1px solid ${color}40`, background: `${color}12`,
                      color, fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.78rem',
                      cursor: 'pointer', transition: 'all 0.15s', flexShrink: 0,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = `${color}22`; }}
                    onMouseLeave={e => { e.currentTarget.style.background = `${color}12`; }}
                    >
                      Open Page →
                    </button>
                  </Link>
                </div>

                {/* Description */}
                <p style={{ fontSize: '0.85rem', color: isLight ? '#4a5a7a' : '#7a8fad', lineHeight: 1.75, marginBottom: 16 }}>
                  {description}
                </p>

                {/* Feature list */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {features.map((f, i) => (
                    <span key={i} style={{
                      padding: '4px 11px', borderRadius: 99,
                      background: `${color}10`, border: `1px solid ${color}25`,
                      color: isLight ? (color === '#f59e0b' ? '#92400e' : isLight ? '#4f46e5' : color) : color,
                      fontSize: '0.72rem', fontWeight: 500, lineHeight: 1.4,
                    }}>
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <button style={{
              padding: '13px 32px', borderRadius: 12, border: 'none',
              background: 'linear-gradient(135deg, #6366f1, #a78bfa, #2dd4bf)',
              backgroundSize: '200% 200%',
              color: '#fff', fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
              boxShadow: '0 8px 28px rgba(99,102,241,0.35)',
              transition: 'transform 0.15s, box-shadow 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(99,102,241,0.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(99,102,241,0.35)'; }}
            >
              Run Your First Analysis →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}