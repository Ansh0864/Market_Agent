import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { path: '/',          label: 'Home'      },
  { path: '/dashboard', label: 'AI Agent'  },
  { path: '/market',    label: 'Markets'   },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/news',      label: 'News'      },
  { path: '/about',     label: 'About'     },
];

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>
);

export default function Navbar() {
  const location          = useLocation();
  const { theme, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLight           = theme === 'light';

  const isActive = (path) => location.pathname === path;

  const navBg     = isLight ? 'rgba(245,247,255,0.88)' : 'rgba(6,9,15,0.88)';
  const navBorder = isLight ? 'var(--border)'           : 'var(--border)';

  return (
    <>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50, width: '100%',
        background: navBg, borderBottom: `1px solid ${navBorder}`,
        backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 10,
              background: 'linear-gradient(135deg, #6366f1 0%, #2dd4bf 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(99,102,241,0.3)',
              flexShrink: 0,
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
                <polyline points="16 7 22 7 22 13"/>
              </svg>
            </div>
            <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              Market<span style={{ color: 'var(--indigo-light)' }}>Agent</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 2 }} className="hidden-mobile">
            {NAV_LINKS.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                style={{ textDecoration: 'none' }}
                className={isActive(path) ? 'nav-link-active' : ''}
              >
                <span style={{
                  display: 'block',
                  padding: '6px 14px',
                  borderRadius: 8,
                  fontSize: '0.85rem',
                  fontWeight: isActive(path) ? 600 : 500,
                  color: isActive(path)
                    ? (isLight ? 'var(--indigo)' : 'var(--indigo-light)')
                    : 'var(--text-secondary)',
                  background: isActive(path) ? 'var(--indigo-dim)' : 'transparent',
                  transition: 'all 0.15s',
                  cursor: 'pointer',
                }}>
                  {label}
                </span>
              </Link>
            ))}
          </div>

          {/* Right controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Live dot */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }} className="hidden-mobile">
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'block' }} className="animate-pulse-ring" />
              LIVE
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              style={{
                width: 36, height: 36, borderRadius: 9, border: '1.5px solid var(--border)',
                background: 'var(--bg-elevated)', color: 'var(--text-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.15s',
              }}
            >
              {isLight ? <MoonIcon /> : <SunIcon />}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              style={{
                width: 36, height: 36, borderRadius: 9, border: '1.5px solid var(--border)',
                background: 'var(--bg-elevated)', color: 'var(--text-secondary)',
                display: 'none', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}
              className="show-mobile"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div style={{
            borderTop: '1px solid var(--border)',
            background: 'var(--bg-surface)',
            padding: '12px 16px 16px',
          }}>
            {NAV_LINKS.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setMobileOpen(false)}
                style={{ textDecoration: 'none', display: 'block' }}
              >
                <div style={{
                  padding: '10px 14px',
                  borderRadius: 9,
                  fontSize: '0.9rem',
                  fontWeight: isActive(path) ? 600 : 500,
                  color: isActive(path) ? 'var(--indigo-light)' : 'var(--text-secondary)',
                  background: isActive(path) ? 'var(--indigo-dim)' : 'transparent',
                  marginBottom: 2,
                }}>
                  {label}
                </div>
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Responsive helpers */}
      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}