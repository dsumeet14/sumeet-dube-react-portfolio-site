import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * DossierPanel - Primary content wrapper with operational dossier styling.
 * @param {string} label - Mono uppercase label (e.g., "MISSION BRIEF")
 * @param {string} className - Additional class names
 * @param {boolean} animate - Whether to animate on scroll (default: true)
 * @param {React.ReactNode} children
 */
export default function DossierPanel({ label, className = '', animate = true, children, style = {} }) {
  const reducedMotion = useReducedMotion()

  const panelStyle = {
    position: 'relative',
    border: '1px solid var(--color-border-subtle)',
    borderRadius: '4px',
    padding: '1.75rem 1.5rem',
    background: 'var(--color-bg-card)',
    boxShadow: 'var(--shadow-card)',
    overflow: 'visible',
    marginTop: '0.75rem',
    ...style,
  }

  const labelStyle = {
    position: 'absolute',
    top: '-0.6rem',
    left: '1.5rem',
    padding: '0 0.5rem',
    background: 'var(--color-bg-card)',
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-xs)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--color-accent-primary)',
    lineHeight: 1,
    fontWeight: 600,
  }

  const cn = `dossier-brackets noise-grain ${className}`.trim()

  if (!animate || reducedMotion) {
    return (
      <div style={panelStyle} className={cn}>
        {label && <span style={labelStyle}>{label}</span>}
        <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
      </div>
    )
  }

  return (
    <motion.div
      style={panelStyle}
      className={cn}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {label && <span style={labelStyle}>{label}</span>}
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </motion.div>
  )
}
