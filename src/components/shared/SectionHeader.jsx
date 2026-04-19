/**
 * SectionHeader - Display font header with mono sub-label and line accent.
 * @param {string} code - Mono section code (e.g., "SEC-01")
 * @param {string} title - Main heading text
 * @param {string} subtitle - Optional description text
 * @param {string} meta - Right-side label (defaults to code-based context)
 */
export default function SectionHeader({ code, title, subtitle, meta }) {
  const rightLabel = meta || code

  return (
    <div style={{ marginBottom: '2rem', position: 'relative' }}>
      {code && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.6rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--color-accent-primary)',
              background: 'var(--color-bg-elevated)',
              padding: '0.15rem 0.5rem',
              borderRadius: '2px',
              fontWeight: 700,
              border: '1px solid var(--color-border-accent)',
              lineHeight: 1.5,
            }}
          >
            {code}
          </span>
          <div
            style={{
              flex: 1,
              height: '1px',
              borderTop: '1px dashed var(--color-border-accent)',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.55rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-text-tertiary)',
              opacity: 0.6,
            }}
          >
            {rightLabel}
          </span>
        </div>
      )}
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-2xl)',
          fontWeight: 800,
          letterSpacing: '-0.02em',
          color: 'var(--color-text-primary)',
          textTransform: 'uppercase',
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            marginTop: '0.5rem',
            color: 'var(--color-text-secondary)',
            maxWidth: '600px',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
