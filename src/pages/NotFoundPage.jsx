import { Link } from 'react-router-dom'
import PageTransition from '../components/layout/PageTransition'

export default function NotFoundPage() {
  return (
    <PageTransition>
      <div
        className="container"
        style={{
          padding: '6rem 1rem',
          textAlign: 'center',
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span className="mono-label">ERR-404 // SIGNAL LOST</span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-3xl)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            marginTop: '0.5rem',
            color: 'var(--color-accent-signal)',
          }}
        >
          404
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', marginTop: '1rem', marginBottom: '2rem' }}>
          This sector is uncharted. No data found.
        </p>
        <Link
          to="/"
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '8px',
            background: 'var(--color-accent-primary)',
            color: 'var(--color-bg-primary)',
            fontWeight: 600,
            fontSize: 'var(--text-sm)',
          }}
        >
          Return to HQ
        </Link>
      </div>
    </PageTransition>
  )
}
