import { useState, useEffect, useCallback } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ETF_INFO = {
  SPY: { fullName: 'SPDR S&P 500 ETF Trust',              provider: 'State Street',     category: 'Broad Market' },
  QQQ: { fullName: 'Invesco QQQ Trust Series 1',          provider: 'Invesco',           category: 'Technology'   },
  DIA: { fullName: 'SPDR Dow Jones Industrial Average ETF', provider: 'State Street',   category: 'Blue Chip'    },
  IWM: { fullName: 'iShares Russell 2000 ETF',            provider: 'BlackRock',         category: 'Small Cap'    },
  GLD: { fullName: 'SPDR Gold Shares',                    provider: 'State Street',      category: 'Commodity'    },
  TLT: { fullName: 'iShares 20+ Year Treasury Bond ETF',  provider: 'BlackRock',         category: 'Fixed Income' },
};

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

function SkeletonCard() {
  return (
    <div className="card" style={{ padding: 22, borderRadius: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <div className="skeleton" style={{ height: 14, width: 60, marginBottom: 7 }} />
          <div className="skeleton" style={{ height: 10, width: 130 }} />
        </div>
        <div className="skeleton" style={{ height: 24, width: 64, borderRadius: 99 }} />
      </div>
      <div className="skeleton" style={{ height: 28, width: 110, marginBottom: 16 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 16px' }}>
        {[1,2,3,4].map(i => (
          <div key={i}>
            <div className="skeleton" style={{ height: 8, width: 36, marginBottom: 4 }} />
            <div className="skeleton" style={{ height: 11, width: 68 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function MarketCard({ item }) {
  const isUp   = item.change >= 0;
  const info   = ETF_INFO[item.symbol] || {};
  const pct    = `${isUp ? '+' : ''}${item.change?.toFixed(2)}%`;
  const catColors = { 'Broad Market': '#6366f1', 'Technology': '#2dd4bf', 'Blue Chip': '#f59e0b', 'Small Cap': '#a78bfa', 'Commodity': '#f97316', 'Fixed Income': '#22c55e' };

  return (
    <div className="card card-hover" style={{ borderRadius: 14, overflow: 'hidden', cursor: 'default' }}>
      {/* Top accent */}
      <div style={{ height: 2.5, background: isUp ? 'linear-gradient(90deg, #22c55e, #4ade80)' : 'linear-gradient(90deg, #f43f5e, #fb7185)' }} />

      <div style={{ padding: '18px 20px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, gap: 10 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: 3 }}>
              {item.symbol}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {info.fullName || item.name}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5, flexShrink: 0 }}>
            <span className={`pill ${isUp ? 'pill-up' : 'pill-down'}`}>
              {isUp ? '▲' : '▼'} {pct}
            </span>
            {info.category && (
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.62rem', padding: '2px 7px', borderRadius: 99,
                background: `${catColors[info.category] || '#6366f1'}18`, color: catColors[info.category] || '#6366f1',
                border: `1px solid ${catColors[info.category] || '#6366f1'}30`,
              }}>
                {info.category}
              </span>
            )}
          </div>
        </div>

        {/* Price */}
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.7rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16, letterSpacing: '-0.02em' }}>
          ${fmt(item.close)}
        </div>

        {/* OHLV */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 20px' }}>
          {[
            { label: 'Open',   value: `$${fmt(item.open)}`   },
            { label: 'High',   value: `$${fmt(item.high)}`   },
            { label: 'Low',    value: `$${fmt(item.low)}`    },
            { label: 'Volume', value: fmtVol(item.volume)    },
          ].map(({ label, value }) => (
            <div key={label}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>{label}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Provider */}
        {info.provider && (
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border)', fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            Provider: {info.provider}
          </div>
        )}
      </div>
    </div>
  );
}

export default function MarketOverview() {
  const [data,      setData]      = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState('');
  const [lastFetch, setLastFetch] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res  = await fetch(`${API_BASE}/market`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to fetch market data');
      setData(json.data);
      setLastFetch(new Date());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const gainers = data.filter(d => d.change >= 0).length;
  const losers  = data.filter(d => d.change <  0).length;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '48px 24px' }}>

        {/* Header */}
        <div className="animate-fade-up" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, marginBottom: 40 }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 400, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: 8 }}>
              Global Markets
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 500, lineHeight: 1.6 }}>
              Previous trading session OHLCV data for six major exchange-traded funds covering equities, commodities, and fixed income. Powered by Polygon.io.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {!loading && data.length > 0 && (
              <>
                <span className="pill pill-up">▲ {gainers} Rising</span>
                <span className="pill pill-down">▼ {losers} Falling</span>
              </>
            )}
            <button
              onClick={fetchData}
              disabled={loading}
              className="btn btn-ghost"
              style={{ padding: '8px 16px', fontSize: '0.8rem', gap: 7 }}
            >
              <svg className={loading ? 'animate-spin' : ''} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
              </svg>
              Refresh
            </button>
          </div>
        </div>

        {/* Last updated */}
        {lastFetch && (
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: 20 }}>
            Last updated {lastFetch.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} — data reflects previous session close
          </p>
        )}

        {/* Error */}
        {error && (
          <div className="animate-fade-in" style={{ padding: '14px 18px', borderRadius: 11, border: '1px solid var(--down-dim)', background: 'rgba(244,63,94,0.06)', color: 'var(--down)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginBottom: 20 }}>
            ⚠ {error} — Verify your POLYGON_API_KEY in the server .env file.
          </div>
        )}

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginBottom: 40 }}>
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : data.map((item, i) => (
                <div key={item.symbol} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms`, opacity: 0, animationFillMode: 'forwards' }}>
                  <MarketCard item={item} />
                </div>
              ))
          }
        </div>

        {/* Explainer */}
        {!loading && (
          <div style={{ borderRadius: 14, border: '1px solid var(--border)', background: 'var(--bg-surface)', padding: '24px 28px' }}>
            <h3 style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 14 }}>About the Market Data</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.65 }}>
              <p><strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Data Source:</strong> All price data is retrieved in real-time from Polygon.io using the Aggregates (Previous Day Close) endpoint. OHLCV data reflects the most recently completed trading session.</p>
              <p><strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Rate Limits:</strong> The free Polygon.io tier is capped at 5 requests per minute. When the limit is exceeded, estimated placeholder data is displayed automatically without breaking the interface.</p>
              <p><strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Refresh:</strong> Click the Refresh button to re-fetch all six ETFs simultaneously. For intraday streaming, a Polygon.io paid subscription is required.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}