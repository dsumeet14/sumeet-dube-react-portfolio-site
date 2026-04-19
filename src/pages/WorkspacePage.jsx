import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeader from '../components/shared/SectionHeader'
import DossierPanel from '../components/shared/DossierPanel'
import { workspace } from '../data/skills'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function WorkspacePage() {
  const reducedMotion = useReducedMotion()
  const [revealedId, setRevealedId] = useState(null)

  return (
    <PageTransition>
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <SectionHeader
          code="SEC-07"
          title="Workspace"
          subtitle="You found the easter egg. Click around and discover secrets."
        />

        <DossierPanel label="CLASSIFIED DESK" style={{ maxWidth: '600px', margin: '2rem auto 0' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            {workspace.map((item, i) => (
              <motion.button
                key={item.label}
                onClick={() => setRevealedId((prev) => (prev === i ? null : i))}
                whileHover={reducedMotion ? {} : { scale: 1.1, y: -4 }}
                whileTap={reducedMotion ? {} : { scale: 0.95 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '1.25rem 1rem',
                  borderRadius: '12px',
                  border: revealedId === i
                    ? '1px solid var(--color-border-accent)'
                    : '1px solid var(--color-border-subtle)',
                  background: revealedId === i ? 'var(--color-bg-elevated)' : 'var(--color-bg-card)',
                  cursor: 'pointer',
                  width: '120px',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <img
                  src={item.icon}
                  alt={item.label}
                  style={{
                    width: '48px',
                    height: '48px',
                    filter: 'var(--color-text-primary)' === '#ffffff' ? 'invert(1)' : 'none',
                    opacity: 0.8,
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'block'
                  }}
                />
                <span style={{ display: 'none', fontSize: '2rem' }}>
                  {item.label === 'Laptop' ? '💻' : item.label === 'Coffee' ? '☕' : '📋'}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {item.label}
                </span>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {revealedId !== null && (
              <motion.div
                key={revealedId}
                initial={reducedMotion ? {} : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                style={{
                  marginTop: '1.5rem',
                  padding: '1rem 1.25rem',
                  borderRadius: '8px',
                  border: '1px dashed var(--color-border-accent)',
                  background: 'var(--color-bg-elevated)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-accent-primary)',
                  lineHeight: 1.6,
                }}
              >
                {workspace[revealedId].action}
              </motion.div>
            )}
          </AnimatePresence>
        </DossierPanel>
      </div>
    </PageTransition>
  )
}
