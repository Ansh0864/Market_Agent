import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import ReportView from '../components/ReportView';

const EXAMPLE_TICKERS = [
  { sym: 'AAPL',  name: 'Apple'           },
  { sym: 'NVDA',  name: 'NVIDIA'          },
  { sym: 'TSLA',  name: 'Tesla'           },
  { sym: 'MSFT',  name: 'Microsoft'       },
  { sym: 'META',  name: 'Meta Platforms'  },
  { sym: 'AMZN',  name: 'Amazon'          },
  { sym: 'GOOGL', name: 'Alphabet'        },
  { sym: 'JPM',   name: 'JPMorgan Chase'  },
];

const AGENT_STEPS = [
  { icon: '📡', label: 'Connecting to Polygon.io',                  detail: 'Fetching OHLCV data for previous session' },
  { icon: '🔎', label: 'Searching financial news via Tavily',        detail: 'Scanning Reuters, Bloomberg, CNBC, WSJ'     },
  { icon: '🧠', label: 'Llama 3.3-70B processing data',             detail: 'Running LangChain agent executor'           },
  { icon: '📝', label: 'Structuring research report',               detail: 'Applying institutional-grade format'        },
];

function AgentTerminal({ ticker }) {
  return (
    <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)' }}>
      {/* Terminal header */}
      <div style={{
        background: 'var(--bg-elevated)',
        padding: '12px 18px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {['#f87171','#fbbf24','#4ade80'].map(c => (
              <span key={c} style={{ width: 9, height: 9, borderRadius: '50%', background: c, opacity: 0.65 }} />
            ))}
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            agent_executor — Analyzing {ticker}
          </span>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--teal)' }}>
          ● RUNNING
        </span>
      </div>

      {/* Terminal body */}
      <div style={{ background: '#060a12', padding: '20px 22px', minHeight: 220 }}>
        {AGENT_STEPS.map(({ icon, label, detail }, i) => (
          <div
            key={i}
            className="animate-fade-up"
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
              marginBottom: 16,
              opacity: 0,
              animationDelay: `${i * 900}ms`,
              animationFillMode: 'forwards',
            }}
          >
            <span style={{ fontSize: '1rem', flexShrink: 0, marginTop: 1 }}>{icon}</span>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#c4cfdf', marginBottom: 2 }}>
                <span style={{ color: '#6366f1', marginRight: 8 }}>›</span>
                {label}
                <span style={{ color: '#4ade80', marginLeft: 8, animation: 'pulseRing 1.2s ease-in-out infinite' }}>█</span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#4a5a72', paddingLeft: 18 }}>
                {detail}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InfoStrip() {
  const INFO = [
    { icon: '⚡', title: 'Sub-30 Second Reports', desc: 'The LangChain agent orchestrates tool calls in parallel, delivering a complete report in under 30 seconds using Groq\'s ultra-fast inference.' },
    { icon: '📊', title: 'Live OHLCV Data', desc: 'Polygon.io provides open, high, low, close, and volume data for the most recent trading session — including VWAP and transaction count.' },
    { icon: '📰', title: 'Curated News Sources', desc: 'Tavily AI retrieves the most relevant articles from Reuters, Bloomberg, The Wall Street Journal, CNBC, MarketWatch, and Seeking Alpha.' },
    { icon: '🔒', title: 'No Data Stored', desc: 'Market Agent does not store any of your research queries or generated reports. Every session is ephemeral and private.' },
  ];

  return (
    <div style={{
      borderRadius: 14,
      border: '1px solid var(--border)',
      background: 'var(--bg-surface)',
      padding: '24px',
      marginTop: 8,
    }}>
      <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 20 }}>
        About the AI Research Agent
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
        {INFO.map(({ icon, title, desc }) => (
          <div key={title} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>{icon}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.83rem', color: 'var(--text-primary)', marginBottom: 4 }}>{title}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [report,  setReport]  = useState('');
  const [ticker,  setTicker]  = useState('');
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const handleSearch = async (sym) => {
    setLoading(true);
    setError('');
    setReport('');
    setTicker(sym);

    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const response = await fetch(`${API_BASE}/research`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ ticker: sym }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to fetch data from the server.');
      setReport(data.report);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px' }}>

        {/* Header */}
        <div className="animate-fade-up" style={{ marginBottom: 36 }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 400, color: 'var(--text-primary)', marginBottom: 10, letterSpacing: '-0.02em' }}>
            Stock Research Agent
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65, maxWidth: 580 }}>
            Enter any publicly listed US stock ticker below. The AI agent will autonomously gather price data from Polygon.io, retrieve relevant news from Tavily, and synthesize a structured research report using Llama 3.3-70B.
          </p>
        </div>

        {/* Search */}
        <div className="animate-fade-up delay-1" style={{ marginBottom: 20 }}>
          <SearchBar onSearch={handleSearch} isLoading={loading} />
        </div>

        {/* Quick picks */}
        {!report && !loading && (
          <div className="animate-fade-up delay-2" style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 36 }}>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', alignSelf: 'center', marginRight: 4 }}>Popular:</span>
            {EXAMPLE_TICKERS.map(({ sym, name }) => (
              <button
                key={sym}
                onClick={() => handleSearch(sym)}
                style={{
                  padding: '5px 13px',
                  borderRadius: 8,
                  border: '1px solid var(--border)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 6,
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--indigo)'; e.currentTarget.style.color = 'var(--indigo-light)'; e.currentTarget.style.background = 'var(--indigo-dim)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'var(--bg-surface)'; }}
              >
                <span style={{ fontWeight: 700 }}>{sym}</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{name}</span>
              </button>
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="animate-fade-in" style={{
            padding: '14px 18px',
            borderRadius: 12,
            border: '1px solid var(--down-dim)',
            background: 'rgba(244,63,94,0.06)',
            color: 'var(--down)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.82rem',
            marginBottom: 24,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
          }}>
            <span style={{ fontSize: '1rem' }}>⚠</span>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 2 }}>Agent Error</div>
              <div style={{ opacity: 0.85 }}>{error}</div>
            </div>
          </div>
        )}

        {/* Loading terminal */}
        {loading && (
          <div style={{ marginBottom: 24 }}>
            <AgentTerminal ticker={ticker} />
          </div>
        )}

        {/* Report */}
        {report && !loading && (
          <div style={{ marginBottom: 24 }}>
            <ReportView markdown={report} ticker={ticker} />
          </div>
        )}

        {/* Info strip — only when idle */}
        {!report && !loading && !error && <InfoStrip />}

      </div>
    </div>
  );
}