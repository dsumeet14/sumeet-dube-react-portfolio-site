/**
 * StatusBadge - Small pill with dot indicator.
 * @param {'active'|'pending'|'inactive'|'available'} status
 * @param {string} label - Text to display
 * @param {boolean} pulse - Whether to animate the dot (default: true for active)
 */
export default function StatusBadge({ status = 'active', label, pulse = true }) {
  const colors = {
    active: 'var(--color-accent-primary)',
    pending: 'var(--color-accent-signal)',
    inactive: 'var(--color-accent-danger)',
    available: 'var(--color-accent-success)',
  }

  const dotColor = colors[status] || colors.active

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: '0.25rem 0.75rem',
        borderRadius: '9999px',
        border: '1px solid var(--color-border-subtle)',
        background: 'var(--color-bg-elevated)',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-xs)',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--color-text-secondary)',
        lineHeight: 1.2,
      }}
    >
      <span
        className={pulse && status === 'active' ? 'animate-pulse-glow' : ''}
        style={{
          display: 'inline-block',
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: dotColor,
          flexShrink: 0,
        }}
      />
      {label}
    </span>
  )
}
