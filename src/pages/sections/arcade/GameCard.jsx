import { motion } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'

export default function GameCard({ game, onPlay }) {
  const reducedMotion = useReducedMotion()

  const themeColors = {
    neon: { border: '#a855f7', glow: 'rgba(168,85,247,0.15)' },
    runner: { border: '#f97316', glow: 'rgba(249,115,22,0.15)' },
  }

  const colors = themeColors[game.theme] || themeColors.neon

  return (
    <motion.div
      whileHover={reducedMotion ? {} : { scale: 1.02, borderColor: colors.border }}
      whileTap={reducedMotion ? {} : { scale: 0.98 }}
      style={{
        padding: '1.5rem',
        borderRadius: '12px',
        border: '1px solid var(--color-border-subtle)',
        background: 'var(--color-bg-card)',
        cursor: 'pointer',
        transition: 'border-color var(--transition-fast)',
      }}
      onClick={() => onPlay(game)}
    >
      <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{game.emoji}</div>
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-lg)',
          fontWeight: 700,
          color: 'var(--color-text-primary)',
          marginBottom: '0.5rem',
        }}
      >
        {game.name}
      </h3>
      <p
        style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--color-text-secondary)',
          lineHeight: 1.6,
          marginBottom: '1rem',
        }}
      >
        {game.description}
      </p>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: colors.border,
        }}
      >
        ▶ Launch Game
      </span>
    </motion.div>
  )
}
