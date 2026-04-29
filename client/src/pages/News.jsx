import { useState, useEffect } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const TRENDING_TOPICS = [
  { label: 'Markets Today',           query: 'stock market performance today'       },
  { label: 'Federal Reserve Policy',  query: 'federal reserve interest rate decision' },
  { label: 'Technology Earnings',     query: 'tech company quarterly earnings report' },
  { label: 'Cryptocurrency',          query: 'bitcoin cryptocurrency market news'    },
  { label: 'Energy & Commodities',    query: 'oil gas energy commodity prices'       },
  { label: 'IPO Filings',             query: 'IPO initial public offering 2025'      },
  { label: 'Inflation & CPI',         query: 'inflation consumer price index report' },
  { label: 'Mergers & Acquisitions',  query: 'merger acquisition deal announcement'  },
];

const SOURCE_LABELS = {
  'reuters.com':        'Reuters',
  'bloomberg.com':      'Bloomberg',
  'wsj.com':            'The Wall Street Journal',
  'ft.com':             'Financial Times',
  'cnbc.com':           'CNBC',
  'marketwatch.com':    'MarketWatch',
  'seekingalpha.com':   'Seeking Alpha',
  'fool.com':           'The Motley Fool',
  'barrons.com':        "Barron's",
  'forbes.com':         'Forbes',
  'yahoo.com':          'Yahoo Finance',
  'businessinsider.com':'Business Insider',
};

function timeSince(dateStr) {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000);
  const m = Math.floor(diff / 60000);
  if (d > 1)  return `${d}d ago`;
  if (h >= 1) return `${h}h ago`;
  return `${m}m ago`;
}

function getSourceLabel(url) {
  if (!url) return 'Unknown';
  try {
    const host = new URL(url).hostname.replace('www.', '');
    return SOURCE_LABELS[host] || host;
  } catch { return 'Unknown'; }
}

function NewsCard({ article, index }) {
  const sourceLabel = getSourceLabel(article.url);
  const timeAgo     = timeSince(article.publishedDate);

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-hover animate-fade-up"
      style={{
        padding: '20px',
        borderRadius: 14,
        textDecoration: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        cursor: 'pointer',
        animationDelay: `${index * 55}ms`,
        opacity: 0,
        animationFillMode: 'forwards',
      }}
    >
      {/* Source + date */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <span className="pill pill-indigo" style={{ fontSize: '0.65rem' }}>
          {sourceLabel}
        </span>
        {timeAgo && (
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', flexShrink: 0 }}>
            {timeAgo}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: '0.88rem',
        fontWeight: 600,
        color: 'var(--text-primary)',
        lineHeight: 1.45,
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        margin: 0,
      }}>
        {article.title}
      </h3>

      {/* Excerpt */}
      <p style={{
        fontSize: '0.78rem',
        color: 'var(--text-muted)',
        lineHeight: 1.65,
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        margin: 0,
        flex: 1,
      }}>
        {article.content}
      </p>

      {/* Read more */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', fontWeight: 600, color: 'var(--indigo-light)', marginTop: 'auto' }}>
        Read Full Article
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </div>
    </a>
  );
}

function SkeletonCard() {
  return (
    <div className="card" style={{ padding: 20, borderRadius: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
        <div className="skeleton" style={{ height: 20, width: 90, borderRadius: 99 }} />
        <div className="skeleton" style={{ height: 14, width: 44 }} />
      </div>
      <div className="skeleton" style={{ height: 14, width: '95%', marginBottom: 5 }} />
      <div className="skeleton" style={{ height: 14, width: '80%', marginBottom: 14 }} />
      <div className="skeleton" style={{ height: 10, width: '100%', marginBottom: 4 }} />
      <div className="skeleton" style={{ height: 10, width: '88%', marginBottom: 4 }} />
      <div className="skeleton" style={{ height: 10, width: '70%' }} />
    </div>
  );
}

export default function News() {
  const [articles,    setArticles]    = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');
  const [query,       setQuery]       = useState('');
  const [activeQuery, setActiveQuery] = useState('');

  const fetchNews = async (q) => {
    if (!q?.trim()) return;
    setLoading(true);
    setError('');
    setArticles([]);
    setActiveQuery(q);
    try {
      const res  = await fetch(`${API_BASE}/news`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ query: q }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to fetch news');
      setArticles(json.articles || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNews('global stock market financial news today'); }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) fetchNews(query.trim());
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '48px 24px' }}>

        {/* Header */}
        <div className="animate-fade-up" style={{ marginBottom: 36 }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 400, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: 8 }}>
            Financial News Feed
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: 560 }}>
            AI-curated financial news sourced from Reuters, Bloomberg, The Wall Street Journal, CNBC, and other premium outlets. Powered by Tavily AI Search.
          </p>
        </div>

        {/* Search bar */}
        <form onSubmit={handleSubmit} className="animate-fade-up delay-1" style={{ position: 'relative', marginBottom: 20 }}>
          <div style={{ position: 'absolute', inset: -1.5, borderRadius: 14, background: 'linear-gradient(135deg, var(--indigo), var(--teal))', opacity: 0.25, filter: 'blur(6px)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', display: 'flex', borderRadius: 12, border: '1.5px solid var(--border-light)', background: 'var(--bg-surface)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', paddingLeft: 18, color: 'var(--text-muted)', flexShrink: 0 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
            </div>
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search news — e.g. Apple earnings, Fed rate decision, oil prices..."
              style={{ flex: 1, background: 'transparent', padding: '14px 14px', color: 'var(--text-primary)', fontFamily: 'var(--font-sans)', fontSize: '0.88rem', border: 'none', outline: 'none' }}
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              style={{
                padding: '0 26px',
                background: query.trim() ? 'linear-gradient(135deg, var(--indigo), #818cf8)' : 'var(--bg-elevated)',
                color: query.trim() ? '#fff' : 'var(--text-muted)',
                border: 'none', fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.83rem',
                cursor: query.trim() ? 'pointer' : 'not-allowed', flexShrink: 0,
              }}
            >
              Search
            </button>
          </div>
        </form>

        {/* Trending topics */}
        <div className="animate-fade-up delay-2" style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 36 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', alignSelf: 'center', marginRight: 4 }}>Trending:</span>
          {TRENDING_TOPICS.map(({ label, query: q }) => {
            const isActive = activeQuery === q;
            return (
              <button
                key={label}
                onClick={() => { setQuery(q); fetchNews(q); }}
                style={{
                  padding: '5px 13px',
                  borderRadius: 99,
                  border: `1px solid ${isActive ? 'var(--indigo)' : 'var(--border)'}`,
                  background: isActive ? 'var(--indigo-dim)' : 'transparent',
                  color: isActive ? 'var(--indigo-light)' : 'var(--text-muted)',
                  fontFamily: 'var(--font-sans)', fontSize: '0.78rem', fontWeight: isActive ? 600 : 400,
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; }}}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Result count */}
        {activeQuery && !loading && (
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 18 }}>
            {articles.length > 0 ? `${articles.length} articles` : 'No results'} for <span style={{ color: 'var(--text-secondary)' }}>"{activeQuery}"</span>
          </p>
        )}

        {/* Error */}
        {error && (
          <div style={{ padding: '13px 16px', borderRadius: 11, border: '1px solid var(--down-dim)', background: 'rgba(244,63,94,0.05)', color: 'var(--down)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', marginBottom: 20 }}>
            ⚠ {error} — Ensure TAVILY_API_KEY is set in your server .env file.
          </div>
        )}

        {/* Articles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : articles.map((article, i) => <NewsCard key={i} article={article} index={i} />)
          }
        </div>

        {/* Empty */}
        {!loading && !error && articles.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 24px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📭</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>No articles found. Try a different search term.</div>
          </div>
        )}

        {/* Disclaimer */}
        {!loading && articles.length > 0 && (
          <div style={{ marginTop: 32, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg-surface)', padding: '16px 20px' }}>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
              News results are retrieved from Tavily AI Search and sourced from publicly available financial publications. Market Agent does not endorse any specific news source and does not provide investment advice. Content is for informational purposes only.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}