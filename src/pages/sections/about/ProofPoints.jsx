import { Briefcase, FileText, Award, TrendingUp } from 'lucide-react'
import DossierPanel from '../../../components/shared/DossierPanel'

const proofPoints = [
  { icon: TrendingUp, value: '9.26', label: 'CGPA', sub: 'B.Tech CS (AI & ML)' },
  { icon: Briefcase, value: '8', label: 'Roles & Internships', sub: 'Including DRDO & Parkomate' },
  { icon: FileText, value: '1', label: 'Published Paper', sub: 'Mammogram Segmentation — ICTEAH 2025' },
  { icon: Award, value: '1', label: 'Presented Paper', sub: 'EEG Eye State Detection — ICCIIoT 2023' },
]

export default function ProofPoints() {
  return (
    <section style={{ padding: '2rem 0 1rem' }}>
      <DossierPanel label="KEY METRICS">
        <div className="proof-grid">
          {proofPoints.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.label}
                className="proof-card"
                style={{
                  textAlign: 'center',
                  padding: '1.25rem 0.75rem',
                  borderRadius: '8px',
                  border: '1px solid var(--color-border-subtle)',
                  background: 'var(--color-bg-elevated)',
                  transition: 'transform var(--transition-fast), box-shadow var(--transition-fast), border-color var(--transition-fast)',
                }}
              >
                <Icon
                  size={22}
                  style={{ color: 'var(--color-accent-primary)', marginBottom: '0.6rem' }}
                />
                <div
                  className="proof-value"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 3vw, 2.75rem)',
                    fontWeight: 800,
                    color: 'var(--color-text-primary)',
                    lineHeight: 1,
                  }}
                >
                  {p.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent-primary)',
                    marginTop: '0.45rem',
                    fontWeight: 600,
                  }}
                >
                  {p.label}
                </div>
                <div
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-text-tertiary)',
                    marginTop: '0.2rem',
                  }}
                >
                  {p.sub}
                </div>
              </div>
            )
          })}
        </div>
      </DossierPanel>

      <style>{`
        .proof-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
        }
        .proof-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 0 20px rgba(79, 209, 197, 0.08);
          border-color: var(--color-border-accent) !important;
        }
        .proof-value {
          text-shadow: 0 0 20px rgba(79, 209, 197, 0.15);
        }
        @media (min-width: 640px) {
          .proof-grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
    </section>
  )
}
