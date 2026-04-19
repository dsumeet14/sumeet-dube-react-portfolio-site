import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import TagChip from '../../../components/shared/TagChip'
import { useReducedMotion } from '../../../hooks/useReducedMotion'

export default function CaseFileCard({ project, index, onSelect }) {
  const reducedMotion = useReducedMotion()

  const card = (
    <div
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(project)}
      style={{
        position: 'relative',
        padding: '1.25rem',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: '12px',
        cursor: 'pointer',
        transition: 'border-color var(--transition-base), transform var(--transition-base), box-shadow var(--transition-base)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-border-accent)'
        e.currentTarget.style.boxShadow = 'var(--shadow-glow)'
        e.currentTarget.style.transform = 'scale(1.02)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-border-subtle)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.transform = 'scale(1)'
      }}
    >
      {/* Case File label */}
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--color-accent-primary)',
          marginBottom: '0.5rem',
        }}
      >
        CASE-{String(index + 1).padStart(3, '0')}
      </span>

      <h3
        style={{
          fontSize: 'var(--text-base)',
          fontWeight: 700,
          color: 'var(--color-text-primary)',
          marginBottom: '0.4rem',
        }}
      >
        {project.shortName}
      </h3>

      <p
        style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--color-text-secondary)',
          lineHeight: 1.65,
          flex: 1,
          marginBottom: '0.75rem',
        }}
      >
        {project.description}
      </p>

      {/* Tech Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.5rem' }}>
        {project.techTags.map((t) => (
          <TagChip key={t} label={t} />
        ))}
      </div>

      {/* View link hint */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-tertiary)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginTop: 'auto',
        }}
      >
        <ExternalLink size={12} />
        View Details
      </div>
    </div>
  )

  if (reducedMotion) return card

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      style={{ height: '100%' }}
    >
      {card}
    </motion.div>
  )
}
