/**
 * TagChip - Mono font tech/category tag.
 * @param {string} label - Tag text
 * @param {function} onClick - Optional click handler (for filters)
 * @param {boolean} active - Whether this tag is selected
 */
export default function TagChip({ label, onClick, active = false }) {
  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: onClick ? '0.5rem 0.75rem' : '0.2rem 0.6rem',
    minHeight: onClick ? '44px' : 'auto',
    borderRadius: '6px',
    border: `1px solid ${active ? 'var(--color-border-accent)' : 'var(--color-border-subtle)'}`,
    background: active ? 'var(--color-bg-elevated)' : 'transparent',
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-xs)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: active ? 'var(--color-accent-primary)' : 'var(--color-text-tertiary)',
    cursor: onClick ? 'pointer' : 'default',
    transition: 'color var(--transition-fast), border-color var(--transition-fast), background var(--transition-fast)',
    whiteSpace: 'nowrap',
  }

  if (onClick) {
    return (
      <button onClick={onClick} style={style}>
        {label}
      </button>
    )
  }

  return <span style={style}>{label}</span>
}
