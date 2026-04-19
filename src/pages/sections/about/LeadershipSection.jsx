import { motion } from 'motion/react'
import { Shield, Rocket } from 'lucide-react'
import { leadership } from '../../../data/skills'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import SectionHeader from '../../../components/shared/SectionHeader'

export default function LeadershipSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section style={{ padding: '2rem 0' }}>
      <SectionHeader
        code="LDR-01"
        title="Leadership & Initiatives"
        subtitle="Student council roles, clubs, and community building."
        meta={`${leadership.length} Roles`}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1rem',
        }}
      >
        {leadership.map((item, i) => {
          const isFounder = item.role === 'Founder'
          const Icon = isFounder ? Rocket : Shield

          const card = (
            <div
              key={i}
              style={{
                padding: '1.25rem',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: '10px',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon size={16} style={{ color: 'var(--color-accent-primary)', flexShrink: 0 }} />
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent-primary)',
                  }}
                >
                  {item.period}
                </span>
              </div>

              <p
                style={{
                  fontWeight: 600,
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-primary)',
                  lineHeight: 1.3,
                }}
              >
                {item.role}
              </p>

              <p
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-accent-secondary)',
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.03em',
                }}
              >
                {item.org}
              </p>

              <p
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.5,
                  marginTop: '0.25rem',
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
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              {card}
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
