import { useState, useEffect } from 'react';

const API_BASE   = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const STORAGE_KEY = 'ma-watchlist';

function fmt(n) {
  if (!n && n !== 0) return '—';
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtVol(v) {
  if (!v) return '—';
  if (v >= 1e9) return (v / 1e9).toFixed(2) + 'B';
  if (v >= 1e6) return (v / 1e6).toFixed(2) + 'M';
  return v.toLocaleString();
}

function StockCard({ item, onRemove }) {
  const isUp    = item.change >= 0;
  const hasErr  = !!item.error;
  const pct     = item.change != null ? `${isUp ? '+' : ''}${item.change.toFixed(2)}%` : null;
  const dailyDollar = item.open && item.close ? (item.close - item.open).toFixed(2) : null;

  return (
    <div className="card card-hover" style={{ borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ height: 2.5, background: hasErr ? 'var(--border)' : isUp ? 'linear-gradient(90deg, #22c55e, #4ade80)' : 'linear-gradient(90deg, #f43f5e, #fb7185)' }} />

      <div style={{ padding: '18px 20px' }}>
        {/* Top row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: 3 }}>
              {item.ticker}
            </div>
            {hasErr ? (
              <div style={{ fontSize: '0.75rem', color: 'var(--down)' }}>{item.error}</div>
            ) : pct && (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: isUp ? 'var(--up)' : 'var(--down)', display: 'flex', alignItems: 'center', gap: 6 }}>
                {isUp ? '▲' : '▼'} {pct}
                {dailyDollar && (
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>
                    ({isUp ? '+' : ''}${dailyDollar})
                  </span>
                )}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {!hasErr && item.close != null && (
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                ${fmt(item.close)}
              </div>
            )}
            <button
              onClick={() => onRemove(item.ticker)}
              title="Remove from watchlist"
              style={{
                width: 28, height: 28, borderRadius: 7, border: '1px solid var(--border)',
                background: 'transparent', color: 'var(--text-muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--down)'; e.currentTarget.style.color = 'var(--down)'; e.currentTarget.style.background = 'var(--down-dim)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Data grid */}
        {!hasErr && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 20px', borderTop: '1px solid var(--border)', paddingTop: 14 }}>
            {[
              { label: 'Open',   value: `$${fmt(item.open)}`  },
              { label: 'High',   value: `$${fmt(item.high)}`  },
              { label: 'Low',    value: `$${fmt(item.low)}`   },
              { label: 'Volume', value: fmtVol(item.volume)   },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>{label}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.83rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{value}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [watchlist, setWatchlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || ['AAPL', 'MSFT', 'NVDA']; }
    catch { return ['AAPL', 'MSFT', 'NVDA']; }
  });
  const [stockData,   setStockData]   = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');
  const [inputTicker, setInputTicker] = useState('');
  const [addError,    setAddError]    = useState('');

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist)); }, [watchlist]);

  useEffect(() => {
    if (watchlist.length === 0) { setStockData([]); return; }
    fetchPortfolio();
  }, [watchlist]);

  const fetchPortfolio = async () => {
    if (!watchlist.length) return;
    setLoading(true);
    setError('');
    try {
      const res  = await fetch(`${API_BASE}/portfolio`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ tickers: watchlist }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to fetch');
      setStockData(json.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addTicker = () => {
    const sym = inputTicker.trim().toUpperCase();
    if (!sym) return;
    if (watchlist.includes(sym)) { setAddError(`${sym} is already in your watchlist`); return; }
    if (watchlist.length >= 10)  { setAddError('Maximum 10 tickers per watchlist'); return; }
    setAddError('');
    setWatchlist(prev => [...prev, sym]);
    setInputTicker('');
  };

  const removeTicker = (sym) => {
    setWatchlist(prev => prev.filter(t => t !== sym));
    setStockData(prev => prev.filter(d => d.ticker !== sym));
  };

  const gainers = stockData.filter(d => !d.error && d.change >= 0);
  const losers  = stockData.filter(d => !d.error && d.change <  0);
  const avgChange = stockData.filter(d => !d.error && d.change != null).reduce((a, d) => a + d.change, 0) / (stockData.filter(d => !d.error && d.change != null).length || 1);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '48px 24px' }}>

        {/* Header */}
        <div className="animate-fade-up" style={{ marginBottom: 36 }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 400, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: 8 }}>
            Portfolio Watchlist
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: 560 }}>
            Track up to 10 stock positions with live OHLCV data from Polygon.io. Your watchlist is saved to your browser and persists across sessions. Add any valid US stock ticker to begin monitoring.
          </p>
        </div>

        {/* Summary bar */}
        {!loading && stockData.filter(d => !d.error).length > 0 && (
          <div className="animate-fade-in" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 1,
            borderRadius: 13,
            overflow: 'hidden',
            border: '1px solid var(--border)',
            background: 'var(--border)',
            marginBottom: 24,
          }}>
            {[
              { label: 'Tracked',    value: watchlist.length,              color: 'var(--text-primary)'  },
              { label: 'Rising',     value: gainers.length,                color: 'var(--up)'            },
              { label: 'Falling',    value: losers.length,                 color: 'var(--down)'          },
              { label: 'Avg Change', value: `${avgChange >= 0 ? '+' : ''}${avgChange.toFixed(2)}%`, color: avgChange >= 0 ? 'var(--up)' : 'var(--down)' },
            ].map(({ label, value, color }) => (
              <div key={label} style={{ background: 'var(--bg-surface)', padding: '16px 20px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.1rem', color, marginBottom: 3 }}>{value}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Add ticker panel */}
        <div className="animate-fade-up delay-1 card" style={{ padding: '20px 22px', marginBottom: 24, borderRadius: 14 }}>
          <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: 14 }}>
            Add a Ticker to Watchlist
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input
              value={inputTicker}
              onChange={e => { setInputTicker(e.target.value.toUpperCase()); setAddError(''); }}
              onKeyDown={e => e.key === 'Enter' && addTicker()}
              placeholder="e.g. AAPL"
              maxLength={8}
              className="input-base"
              style={{ flex: 1, minWidth: 140, padding: '10px 14px', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', letterSpacing: '0.05em' }}
            />
            <button
              onClick={addTicker}
              disabled={!inputTicker.trim() || watchlist.length >= 10}
              className="btn btn-primary"
              style={{ fontSize: '0.85rem', padding: '10px 22px', background: 'linear-gradient(135deg, var(--indigo), #818cf8)', flexShrink: 0 }}
            >
              + Add
            </button>
            <button
              onClick={fetchPortfolio}
              disabled={loading || !watchlist.length}
              className="btn btn-ghost"
              style={{ padding: '10px 16px', flexShrink: 0 }}
            >
              <svg className={loading ? 'animate-spin' : ''} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
              </svg>
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 9, flexWrap: 'wrap', gap: 6 }}>
            {addError && <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--down)' }}>{addError}</span>}
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
              {watchlist.length} / 10 positions tracked
            </span>
          </div>
        </div>

        {error && (
          <div style={{ padding: '12px 16px', borderRadius: 10, border: '1px solid var(--down-dim)', background: 'rgba(244,63,94,0.05)', color: 'var(--down)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', marginBottom: 20 }}>
            ⚠ {error}
          </div>
        )}

        {watchlist.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '64px 24px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📊</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>Your watchlist is empty. Add tickers above to start tracking.</div>
          </div>
        ) : loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {watchlist.map(t => (
              <div key={t} className="card" style={{ padding: 20, borderRadius: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                  <div>
                    <div className="skeleton" style={{ height: 16, width: 58, marginBottom: 6 }} />
                    <div className="skeleton" style={{ height: 10, width: 90 }} />
                  </div>
                  <div className="skeleton" style={{ height: 26, width: 80 }} />
                </div>
                <div className="skeleton" style={{ height: 30, width: 110, marginBottom: 16 }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 10 }} />)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {stockData.map((item, i) => (
              <div key={item.ticker} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms`, opacity: 0, animationFillMode: 'forwards' }}>
                <StockCard item={item} onRemove={removeTicker} />
              </div>
            ))}
          </div>
        )}

        {/* Info panel */}
        {!loading && stockData.length > 0 && (
          <div style={{ marginTop: 36, borderRadius: 14, border: '1px solid var(--border)', background: 'var(--bg-surface)', padding: '20px 24px' }}>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Data Note:</strong> All prices reflect the previous trading session's closing values from Polygon.io. The free tier is limited to 5 API calls per minute — if you see estimated values, it indicates that rate limit was briefly exceeded. Your watchlist is stored in your browser's local storage and is never sent to any server.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}