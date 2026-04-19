import { motion } from 'motion/react'
import { GraduationCap } from 'lucide-react'
import { education } from '../../../data/skills'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import SectionHeader from '../../../components/shared/SectionHeader'

export default function EducationTimeline() {
  const reducedMotion = useReducedMotion()

  return (
    <section style={{ padding: '2rem 0' }}>
      <SectionHeader code="EDU-01" title="Education" subtitle="Academic background and qualifications." meta="GPA 9.26" />

      <div style={{ position: 'relative', paddingLeft: '2rem' }}>
        {/* Vertical line */}
        <div
          style={{
            position: 'absolute',
            left: '0.55rem',
            top: '0.5rem',
            bottom: '0.5rem',
            width: '2px',
            background: 'var(--color-border-accent)',
          }}
        />

        {education.map((edu, i) => {
          const content = (
            <div
              key={i}
              style={{
                position: 'relative',
                marginBottom: '1.5rem',
                padding: '1rem 1.25rem',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: '10px',
              }}
            >
              {/* Node dot */}
              <div
                style={{
                  position: 'absolute',
                  left: '-2rem',
                  top: '1.25rem',
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: 'var(--color-accent-primary)',
                  border: '2px solid var(--color-bg-primary)',
                  transform: 'translateX(0.05rem)',
                }}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <GraduationCap size={16} style={{ color: 'var(--color-accent-primary)' }} />
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent-primary)',
                  }}
                >
                  {edu.score}
                </span>
              </div>
              <p
                style={{
                  fontWeight: 600,
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-primary)',
                }}
              >
                {edu.level}
              </p>
              <p
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-text-secondary)',
                  marginTop: '0.2rem',
                }}
              >
                {edu.institution}
              </p>
            </div>
          )

          if (reducedMotion) return content

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              {content}
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
