import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * SkillBar - Animated progress bar for skills.
 * @param {string} label - Skill name
 * @param {number} level - Percentage (0-100)
 */
export default function SkillBar({ label, level }) {
  const reducedMotion = useReducedMotion()

  return (
    <div style={{ marginBottom: '1rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.4rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--color-text-secondary)',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-accent-primary)',
          }}
        >
          {level}%
        </span>
      </div>
      <div
        style={{
          width: '100%',
          height: '6px',
          borderRadius: '3px',
          background: 'var(--color-bg-elevated)',
          overflow: 'hidden',
        }}
      >
        {reducedMotion ? (
          <div
            style={{
              width: `${level}%`,
              height: '100%',
              borderRadius: '3px',
              background: 'linear-gradient(to right, var(--color-accent-primary), var(--color-accent-secondary))',
            }}
          />
        ) : (
          <motion.div
            style={{
              height: '100%',
              borderRadius: '3px',
              background: 'linear-gradient(to right, var(--color-accent-primary), var(--color-accent-secondary))',
            }}
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        )}
      </div>
    </div>
  )
}
