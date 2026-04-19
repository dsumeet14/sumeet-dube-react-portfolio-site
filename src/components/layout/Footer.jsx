import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer
      style={{
        borderTop: '1px solid var(--color-border-accent)',
        background: 'var(--color-bg-secondary)',
        padding: '1.75rem 1rem 1.25rem',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Social Links + Back to Top */}
        <div
          style={{
            display: 'flex',
            gap: '0.75rem',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '1.25rem',
          }}
        >
          {[
            { href: 'https://github.com/dsumeet14', label: 'GitHub', Icon: Github },
            { href: 'https://linkedin.com/in/sumeetdube', label: 'LinkedIn', Icon: Linkedin },
            { href: 'mailto:Sumeetdube7@gmail.com', label: 'Email', Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={label !== 'Email' ? '_blank' : undefined}
              rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="footer-social-link"
            >
              <Icon size={17} />
            </a>
          ))}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="footer-social-link"
            style={{ marginLeft: '0.25rem' }}
          >
            <ArrowUp size={15} />
          </button>
        </div>

        {/* Classification ribbon + Copyright */}
        <div style={{ textAlign: 'center', marginBottom: '0.35rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.55rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-accent-primary)',
              opacity: 0.35,
              border: '1px solid var(--color-border-accent)',
              padding: '0.12rem 0.6rem',
              borderRadius: '2px',
            }}
          >
            TOP SECRET // EYES ONLY
          </span>
        </div>
        <p
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            color: 'var(--color-text-tertiary)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            opacity: 0.5,
            marginBottom: '0.35rem',
          }}
        >
          SYSTEM STATUS &bull; <span style={{ color: 'var(--color-accent-success)' }}>ONLINE</span> &bull; LAST DEPLOYMENT {new Date().getFullYear()}
        </p>
        <p
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
            letterSpacing: '0.08em',
          }}
        >
          &copy; {new Date().getFullYear()} SUMEET DUBE // OPERATIONAL DOSSIER
        </p>
      </div>

      <style>{`
        .footer-social-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 8px;
          border: 1px solid var(--color-border-subtle);
          color: var(--color-text-tertiary);
          background: transparent;
          cursor: pointer;
          transition: color var(--transition-fast), border-color var(--transition-fast), background var(--transition-fast);
        }
        .footer-social-link:hover {
          color: var(--color-accent-primary);
          border-color: var(--color-border-accent);
          background: var(--color-bg-card);
        }
      `}</style>
    </footer>
  )
}
