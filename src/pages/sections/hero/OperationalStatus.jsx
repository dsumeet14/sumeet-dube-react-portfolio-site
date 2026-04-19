import { Briefcase, Code, GraduationCap, Server } from 'lucide-react'
import DossierPanel from '../../../components/shared/DossierPanel'
import StatusBadge from '../../../components/shared/StatusBadge'

const statusItems = [
  {
    icon: Briefcase,
    label: 'Current Role',
    value: 'Jr. Software Developer',
    sub: 'Parkomate Solutions',
    status: 'active',
  },
  {
    icon: Code,
    label: 'Focus Area',
    value: 'Backend + ML Systems',
    sub: 'APIs, Databases, AI',
    status: 'active',
  },
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'B.Tech CS (AI & ML)',
    sub: 'BVDU — GPA 9.26',
    status: 'available',
  },
  {
    icon: Server,
    label: 'Deployment',
    value: 'Self-Hosted NAS',
    sub: 'Docker + Cloudflare + PM2',
    status: 'active',
  },
]

export default function OperationalStatus() {
  return (
    <section style={{ padding: '2rem 0' }}>
      <DossierPanel label="OPERATIONAL STATUS">
        <div className="op-status-grid">
          {statusItems.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="op-status-card"
                style={{
                  display: 'flex',
                  gap: '0.75rem',
                  alignItems: 'flex-start',
                  padding: '1rem',
                  borderRadius: '8px',
                  background: 'var(--color-bg-elevated)',
                  border: '1px solid var(--color-border-subtle)',
                  transition: 'transform var(--transition-fast), box-shadow var(--transition-fast), border-color var(--transition-fast)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    background: 'var(--color-bg-primary)',
                    color: 'var(--color-accent-primary)',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      marginBottom: '0.25rem',
                    }}
                  >
                    <span className="mono-label">{item.label}</span>
                    <StatusBadge status={item.status} label={item.status} pulse={item.status === 'active'} />
                  </div>
                  <p
                    style={{
                      fontSize: 'var(--text-sm)',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {item.value}
                  </p>
                  <p
                    style={{
                      fontSize: 'var(--text-xs)',
                      color: 'var(--color-text-secondary)',
                      marginTop: '0.15rem',
                    }}
                  >
                    {item.sub}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </DossierPanel>

      <style>{`
        .op-status-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }
        .op-status-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 0 20px rgba(79, 209, 197, 0.08);
          border-color: var(--color-border-accent) !important;
        }
        @media (min-width: 640px) {
          .op-status-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .op-status-grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
    </section>
  )
}
