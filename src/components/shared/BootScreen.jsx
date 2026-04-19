import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const bootLines = [
  'Initializing Dossier...',
  'Loading Systems...',
  'Authenticating User...',
  'Access Granted.',
]

export default function BootScreen({ onComplete }) {
  const [lineIndex, setLineIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (lineIndex < bootLines.length) {
      const delay = lineIndex === bootLines.length - 1 ? 600 : 400
      const timer = setTimeout(() => setLineIndex((i) => i + 1), delay)
      return () => clearTimeout(timer)
    } else {
      const timer = setTimeout(() => {
        setVisible(false)
        setTimeout(onComplete, 400)
      }, 350)
      return () => clearTimeout(timer)
    }
  }, [lineIndex, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-bg-primary)',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '400px',
              padding: '2rem',
            }}
          >
            {/* Boot logo */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--color-accent-primary)',
                  border: '1px solid var(--color-border-accent)',
                  padding: '0.2rem 0.8rem',
                  borderRadius: '2px',
                }}
              >
                OPERATIONAL DOSSIER v2.0
              </span>
            </div>

            {/* Boot lines */}
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', lineHeight: 2.2 }}>
              {bootLines.slice(0, lineIndex).map((line, i) => {
                const isLast = i === bootLines.length - 1
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      color: isLast ? 'var(--color-accent-success)' : 'var(--color-text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                    }}
                  >
                    <span style={{ color: isLast ? 'var(--color-accent-success)' : 'var(--color-accent-primary)' }}>
                      {isLast ? '✓' : '>'}
                    </span>
                    {line}
                  </motion.div>
                )
              })}
              {lineIndex < bootLines.length && (
                <span style={{ color: 'var(--color-accent-primary)', animation: 'pulse-glow 0.8s ease-in-out infinite' }}>
                  ▌
                </span>
              )}
            </div>

            {/* Progress bar */}
            <div
              style={{
                marginTop: '1.5rem',
                height: '2px',
                background: 'var(--color-bg-elevated)',
                borderRadius: '1px',
                overflow: 'hidden',
              }}
            >
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${Math.min((lineIndex / bootLines.length) * 100, 100)}%` }}
                transition={{ duration: 0.3 }}
                style={{
                  height: '100%',
                  background: 'var(--color-accent-primary)',
                  borderRadius: '1px',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
