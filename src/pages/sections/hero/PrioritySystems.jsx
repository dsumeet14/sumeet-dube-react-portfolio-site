import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import DossierPanel from '../../../components/shared/DossierPanel'
import StatusBadge from '../../../components/shared/StatusBadge'
import TagChip from '../../../components/shared/TagChip'

const priorityMissions = [
  {
    code: 'PRI-001',
    title: 'Multi-Tenant Parking Platform',
    org: 'Parkomate Solutions',
    status: 'active',
    statusLabel: 'ACTIVE',
    summary: 'Scalable backend handling 1,000+ daily vehicle ops across distributed sites with real-time sync and ANPR integration.',
    tags: ['Node.js', 'MySQL', 'Flutter', 'ML Kit'],
  },
  {
    code: 'PRI-002',
    title: 'AI Interview Bot & Portfolio',
    org: 'Self-hosted on NAS',
    status: 'active',
    statusLabel: 'DEPLOYED',
    summary: 'Full-stack portfolio with AI-powered interview simulation, self-hosted on Synology NAS via Docker + Cloudflare Tunnel.',
    tags: ['React', 'Node.js', 'Docker', 'Cloudflare'],
  },
  {
    code: 'PRI-003',
    title: 'RFID Attendance & Security System',
    org: 'Welco Systems',
    status: 'available',
    statusLabel: 'COMPLETED',
    summary: 'Real-time RFID event processing with anomaly detection, data ingestion pipelines, and automated alerting logic.',
    tags: ['Python', 'JavaScript', 'RFID'],
  },
]

export default function PrioritySystems() {
  return (
    <section style={{ padding: '2rem 0' }}>
      <DossierPanel label="PRIORITY SYSTEMS">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-text-tertiary)',
            }}
          >
            Top Active Missions
          </span>
          <Link
            to="/projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--color-accent-primary)',
            }}
          >
            All Case Files <ArrowRight size={12} />
          </Link>
        </div>

        <div className="priority-grid">
          {priorityMissions.map((mission) => (
            <div
              key={mission.code}
              style={{
                padding: '1rem',
                borderRadius: '8px',
                background: 'var(--color-bg-elevated)',
                border: '1px solid var(--color-border-subtle)',
                transition: 'border-color var(--transition-base)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-border-accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-border-subtle)')}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.6rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent-primary)',
                    fontWeight: 700,
                  }}
                >
                  {mission.code}
                </span>
                <StatusBadge
                  status={mission.status}
                  label={mission.statusLabel}
                  pulse={mission.status === 'active'}
                />
              </div>

              <h3
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 700,
                  color: 'var(--color-text-primary)',
                  marginBottom: '0.2rem',
                }}
              >
                {mission.title}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6rem',
                  color: 'var(--color-text-tertiary)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '0.5rem',
                }}
              >
                {mission.org}
              </p>

              <p
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '0.75rem',
                }}
              >
                {mission.summary}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                {mission.tags.map((t) => (
                  <TagChip key={t} label={t} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </DossierPanel>

      <style>{`
        .priority-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
        }
        @media (min-width: 768px) {
          .priority-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </section>
  )
}
