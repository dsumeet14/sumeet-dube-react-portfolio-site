import { motion } from 'motion/react'
import { philosophy } from '../../../data/skills'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import SectionHeader from '../../../components/shared/SectionHeader'
import { bio } from '../../../data/skills'
import { Cog, BookOpen, GitBranch, Target } from 'lucide-react'

const tenIcons = [Cog, BookOpen, GitBranch, Target]

export default function PhilosophyCards() {
  const reducedMotion = useReducedMotion()

  return (
    <section style={{ padding: '2rem 0' }}>
      <SectionHeader
        code="PHI-01"
        title="Engineering Philosophy"
        subtitle={bio.philosophyIntro}
        meta="4 TENETS"
      />

      <div className="philosophy-grid">
        {philosophy.map((item, i) => {
          const Icon = tenIcons[i] || Cog
          const card = (
            <div
              key={i}
              className="philo-card"
              style={{
                padding: '1.25rem',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: '10px',
                transition: 'border-color var(--transition-base), box-shadow var(--transition-base), transform var(--transition-base)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Icon size={18} style={{ color: 'var(--color-accent-primary)', flexShrink: 0 }} />
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent-primary)',
                  }}
                >
                  TENET-0{i + 1}
                </span>
              </div>
              <h3
                style={{
                  fontSize: 'var(--text-base)',
                  fontWeight: 700,
                  color: 'var(--color-text-primary)',
                  marginBottom: '0.4rem',
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.65,
                }}
              >
                {item.description}
              </p>
            </div>
          )

          if (reducedMotion) return card

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
            >
              {card}
            </motion.div>
          )
        })}
      </div>

      <style>{`
        .philosophy-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
        }
        .philo-card:hover {
          border-color: var(--color-border-accent) !important;
          box-shadow: var(--shadow-glow) !important;
          transform: translateY(-4px) !important;
        }
        @media (min-width: 640px) {
          .philosophy-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </section>
  )
}
