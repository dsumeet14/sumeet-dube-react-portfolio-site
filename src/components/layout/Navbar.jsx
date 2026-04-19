import { NavLink } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { navLinks } from '../../data/navigation'
import ThemeToggle from '../shared/ThemeToggle'

// Distinct accent per tab — like real colour-coded file dividers
const tabColors = [
  '#4fd1c5', // Home  — teal (primary)
  '#60a5fa', // About — blue
  '#a78bfa', // Projects — violet
  '#f59e0b', // Experience — amber
  '#f472b6', // Interview — pink
  '#34d399', // Labs — emerald
  '#fb923c', // Contact — orange
]

export default function Navbar({ onMenuToggle }) {
  const { theme } = useTheme()
  const logoSrc = theme === 'dark' ? '/assets/img/logo.png' : '/assets/img/logo-light.png'

  return (
    <>
    {/* Classified ticker bar */}
    <div className="classified-bar" style={{ position: 'sticky', top: 0, zIndex: 51, overflow: 'hidden' }}>
      <div className="ticker-text">
        {'▬ CLASSIFIED ▬ OPERATIONAL DOSSIER ▬ AUTHORIZED PERSONNEL ONLY ▬ SUMEET DUBE ▬ CLASSIFIED ▬ OPERATIONAL DOSSIER ▬ AUTHORIZED PERSONNEL ONLY ▬ SUMEET DUBE ▬ '.repeat(2)}
      </div>
    </div>
    <nav className="navbar-shell">
      {/* ─── Mobile / fallback bar ─── */}
      <div className="navbar-bar">
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <img src={logoSrc} alt="SD" style={{ height: '32px', width: 'auto' }} />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-secondary)',
              letterSpacing: '0.08em',
            }}
          >
            DOSSIER
          </span>
        </NavLink>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ThemeToggle />
          <button
            onClick={onMenuToggle}
            aria-label="Toggle menu"
            className="mobile-menu-btn"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              border: '1px solid var(--color-border-subtle)',
              background: 'var(--color-bg-card)',
              color: 'var(--color-text-secondary)',
            }}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* ─── Desktop dossier file tabs ─── */}
      <div className="dossier-tabs-row">
        {/* Logo — sits on the folder spine */}
        <NavLink to="/" className="dossier-logo-tab">
          <img src={logoSrc} alt="SD" style={{ height: '28px', width: 'auto' }} />
          <span className="dossier-logo-label">DOSSIER</span>
        </NavLink>

        <div style={{ flex: 1 }} />

        {/* Colour-coded file divider tabs */}
        <div className="dossier-tabs">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `dossier-tab ${isActive ? 'dossier-tab--active' : ''}`
              }
              style={{ '--tab-color': tabColors[i] || tabColors[0] }}
            >
              <span className="dossier-tab-stripe" />
              <span className="dossier-tab-label">{link.label.toUpperCase()}</span>
            </NavLink>
          ))}
        </div>

        <div style={{ marginLeft: '1rem', display: 'flex', alignItems: 'flex-end', paddingBottom: '0.55rem' }}>
          <ThemeToggle />
        </div>
      </div>

      {/* Folder spine — the binding edge */}
      <div className="dossier-edge" />
    </nav>

    <style>{`
      /* ─── Sticky shell with glassmorphism ─── */
      .navbar-shell {
        position: sticky;
        top: 18px;
        z-index: 50;
        background: rgba(10, 14, 20, 0.82);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
      }
      [data-theme="light"] .navbar-shell {
        background: rgba(245, 240, 232, 0.88);
      }

      /* ─── Mobile: standard bar ─── */
      .navbar-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: var(--nav-height);
        padding: 0 1rem;
        border-bottom: 1px solid var(--color-border-subtle);
      }
      .dossier-tabs-row { display: none; }
      .dossier-edge { display: none; }

      /* ─── Desktop: file-folder tabs ─── */
      @media (min-width: 1024px) {
        .navbar-bar { display: none; }

        .dossier-tabs-row {
          display: flex;
          align-items: flex-end;
          padding: 0.4rem 2.5rem 0;
        }

        /* ─ Folder spine (binding line) ─ */
        .dossier-edge {
          display: block;
          height: 3px;
          background: var(--color-bg-card);
          border-top: 1px solid var(--color-border-accent);
        }

        /* ─ Logo on the spine ─ */
        .dossier-logo-tab {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.65rem 1.5rem 0.55rem;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border-accent);
          border-bottom: none;
          border-radius: 10px 10px 0 0;
          margin-bottom: -1px;
          position: relative;
          z-index: 2;
          transition: box-shadow var(--transition-fast);
        }
        .dossier-logo-tab:hover {
          box-shadow: 0 -2px 10px rgba(79, 209, 197, 0.08);
        }
        .dossier-logo-tab:focus-visible {
          outline: 2px solid var(--color-accent-primary);
          outline-offset: -2px;
        }
        .dossier-logo-label {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--color-text-secondary);
          letter-spacing: 0.15em;
          font-weight: 700;
        }

        /* ─ Tab strip container ─ */
        .dossier-tabs {
          display: flex;
          align-items: flex-end;
          gap: 6px;
        }

        /* ─ Each file-divider tab ─ */
        .dossier-tab {
          display: flex;
          align-items: center;
          gap: 0;
          padding: 0.6rem 1.2rem 0.55rem 0;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border-subtle);
          border-bottom: none;
          border-radius: 8px 8px 0 0;
          cursor: pointer;
          position: relative;
          margin-bottom: -1px;
          z-index: 1;
          transition:
            background var(--transition-fast),
            border-color var(--transition-fast),
            transform var(--transition-fast),
            box-shadow var(--transition-fast);
          overflow: hidden;
        }

        /* Colored left stripe — the tab marker */
        .dossier-tab-stripe {
          display: block;
          width: 4px;
          align-self: stretch;
          background: var(--tab-color);
          border-radius: 4px 0 0 0;
          margin-right: 0.7rem;
          opacity: 0.3;
          transition: opacity var(--transition-fast), width var(--transition-fast), box-shadow var(--transition-fast);
        }

        /* Tab label — UPPERCASE, tactical lettering */
        .dossier-tab-label {
          font-family: var(--font-body);
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--color-text-secondary);
          white-space: nowrap;
          line-height: 1;
          letter-spacing: 0.08em;
          transition: color var(--transition-fast), text-shadow var(--transition-fast);
        }

        /* ─ Focus-visible: teal outline ─ */
        .dossier-tab:focus-visible {
          outline: 2px solid var(--tab-color);
          outline-offset: -2px;
          z-index: 5;
        }

        /* ─ Hover state ─ */
        .dossier-tab:hover {
          background: var(--color-bg-elevated);
          border-color: var(--color-border-accent);
          transform: translateY(-2px);
          z-index: 3;
        }
        .dossier-tab:hover .dossier-tab-stripe {
          opacity: 0.75;
        }
        .dossier-tab:hover .dossier-tab-label {
          color: var(--color-text-primary);
        }

        /* ─ Active state — "pulled forward" from the folder ─ */
        .dossier-tab--active {
          background: var(--color-bg-primary);
          border-color: var(--color-border-accent);
          z-index: 4;
          transform: translateY(-4px);
          box-shadow: 0 -4px 16px color-mix(in srgb, var(--tab-color) 12%, transparent);
        }
        .dossier-tab--active .dossier-tab-stripe {
          opacity: 1;
          width: 5px;
          box-shadow: 0 0 8px color-mix(in srgb, var(--tab-color) 40%, transparent);
        }
        .dossier-tab--active .dossier-tab-label {
          color: var(--tab-color);
          font-weight: 700;
          text-shadow: 0 0 12px color-mix(in srgb, var(--tab-color) 25%, transparent);
        }
        /* Merge active tab into the spine — no visible gap */
        .dossier-tab--active::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--color-bg-primary);
          z-index: 5;
        }

        /* ─ Hover on active (don't override active styles) ─ */
        .dossier-tab--active:hover {
          transform: translateY(-4px);
        }
        .dossier-tab--active:hover .dossier-tab-label {
          color: var(--tab-color);
        }
      }

      @media (min-width: 1024px) {
        .mobile-menu-btn { display: none !important; }
      }
    `}</style>
    </>
  )
}
