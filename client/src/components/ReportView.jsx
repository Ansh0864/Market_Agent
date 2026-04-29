import ReactMarkdown from 'react-markdown';
import { useState } from 'react';

export default function ReportView({ markdown, ticker }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `${ticker || 'report'}-analysis.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateStr = now.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div className="animate-fade-up card" style={{ overflow: 'hidden', boxShadow: '0 24px 64px rgba(0,0,0,0.28)' }}>
      {/* Gradient accent strip */}
      <div style={{ height: 3, background: 'linear-gradient(90deg, var(--indigo) 0%, var(--teal) 50%, #a78bfa 100%)' }} />

      {/* Header */}
      <div style={{
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-elevated)',
        gap: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Window dots */}
          <div style={{ display: 'flex', gap: 5 }}>
            {['#f87171','#fbbf24','#4ade80'].map(c => (
              <span key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.7 }} />
            ))}
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            research-report.md{ticker ? ` · ${ticker}` : ''}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
            {dateStr} · {timeStr}
          </span>

          {/* Download */}
          <button
            onClick={handleDownload}
            title="Download as Markdown"
            style={{
              padding: '5px 11px', borderRadius: 7, border: '1px solid var(--border)',
              background: 'var(--bg-surface)', color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)', fontSize: '0.68rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 5,
            }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            .MD
          </button>

          {/* Copy */}
          <button
            onClick={handleCopy}
            style={{
              padding: '5px 11px', borderRadius: 7,
              border: copied ? '1px solid var(--teal)' : '1px solid var(--border)',
              background: copied ? 'var(--teal-dim)' : 'var(--bg-surface)',
              color: copied ? 'var(--teal)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)', fontSize: '0.68rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 5,
              transition: 'all 0.2s',
            }}
          >
            {copied ? (
              <>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '28px 32px' }}>
        <div className="report-prose">
          <ReactMarkdown>{markdown}</ReactMarkdown>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding: '11px 20px',
        borderTop: '1px solid var(--border)',
        background: 'var(--bg-elevated)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
          Llama 3.3-70B · LangChain Agent Executor · Polygon.io + Tavily
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--teal)', display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--teal)', display: 'inline-block' }} />
          Report Complete
        </span>
      </div>
    </div>
  );
}