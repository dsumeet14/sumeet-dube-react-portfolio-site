/**
 * Timestamp - Mono formatted date/time display.
 * @param {string} date - Date string to display
 * @param {string} label - Optional prefix label
 */
export default function Timestamp({ date, label }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-xs)',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--color-text-tertiary)',
      }}
    >
      {label && <span style={{ color: 'var(--color-text-secondary)' }}>{label}</span>}
      {date}
    </span>
  )
}
