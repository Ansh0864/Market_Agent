import { useState } from 'react';

const SpinIcon = () => (
  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);

export default function SearchBar({ onSearch, isLoading, placeholder }) {
  const [ticker, setTicker] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ticker.trim() && !isLoading) onSearch(ticker.trim());
  };

  return (
    <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
      {/* Outer glow */}
      <div style={{
        position: 'absolute', inset: -1.5, borderRadius: 14,
        background: 'linear-gradient(135deg, var(--indigo), var(--teal))',
        opacity: isLoading ? 0.5 : 0.35,
        filter: 'blur(6px)',
        pointerEvents: 'none',
        transition: 'opacity 0.3s',
      }} />

      <div style={{
        position: 'relative',
        display: 'flex',
        borderRadius: 12,
        border: '1.5px solid var(--border-light)',
        background: 'var(--bg-surface)',
        overflow: 'hidden',
      }}>
        {/* Icon */}
        <div style={{ display: 'flex', alignItems: 'center', paddingLeft: 18, color: 'var(--text-muted)', flexShrink: 0 }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
            <polyline points="16 7 22 7 22 13"/>
          </svg>
        </div>

        {/* Input */}
        <input
          type="text"
          value={ticker}
          onChange={(e) => setTicker(e.target.value.toUpperCase())}
          placeholder={placeholder || 'Enter ticker symbol — e.g. NVDA, AAPL, TSLA'}
          disabled={isLoading}
          autoComplete="off"
          spellCheck="false"
          style={{
            flex: 1,
            background: 'transparent',
            padding: '15px 16px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9rem',
            color: 'var(--text-primary)',
            border: 'none',
            outline: 'none',
            letterSpacing: '0.04em',
          }}
        />

        {/* Button */}
        <button
          type="submit"
          disabled={isLoading || !ticker.trim()}
          style={{
            padding: '0 28px',
            background: (!isLoading && ticker.trim())
              ? 'linear-gradient(135deg, var(--indigo) 0%, #818cf8 100%)'
              : 'var(--bg-elevated)',
            color: (!isLoading && ticker.trim()) ? '#ffffff' : 'var(--text-muted)',
            border: 'none',
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: '0.83rem',
            letterSpacing: '0.05em',
            cursor: (!isLoading && ticker.trim()) ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            transition: 'all 0.2s',
            flexShrink: 0,
          }}
        >
          {isLoading ? (
            <><SpinIcon /> Processing</>
          ) : (
            <>
              Analyze
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </>
          )}
        </button>
      </div>
    </form>
  );
}