import { skillCategories } from '../../../data/skills'
import SectionHeader from '../../../components/shared/SectionHeader'
import DossierPanel from '../../../components/shared/DossierPanel'
import TagChip from '../../../components/shared/TagChip'
import { Code, Server, Smartphone, Cloud, Brain } from 'lucide-react'

const iconMap = { Code, Server, Smartphone, Cloud, Brain }

export default function SkillsGrid() {
  return (
    <section style={{ padding: '2rem 0' }}>
      <SectionHeader
        code="SKL-01"
        title="Capabilities"
        subtitle="Core competencies grouped by domain."
        meta="5 DOMAINS"
      />

      {/* Categorized skill groups — tags, no progress bars */}
      <div className="skill-categories-grid">
        {skillCategories.map((group) => {
          const Icon = iconMap[group.icon]
          return (
            <DossierPanel
              key={group.category}
              label={group.category.toUpperCase()}
              animate={true}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                {Icon && <Icon size={16} style={{ color: 'var(--color-accent-primary)' }} />}
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-secondary)',
                    fontWeight: 600,
                  }}
                >
                  {group.category}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {group.items.map((item) => (
                  <TagChip key={item} label={item} />
                ))}
              </div>
            </DossierPanel>
          )
        })}
      </div>

      <style>{`
        .skill-categories-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        @media (min-width: 640px) {
          .skill-categories-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .skill-categories-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </section>
  )
}
