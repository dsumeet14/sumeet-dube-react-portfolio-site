import { ExternalLink, Target, User, AlertTriangle, CheckCircle } from 'lucide-react'
import Modal from '../../../components/shared/Modal'
import TagChip from '../../../components/shared/TagChip'

function DossierField({ icon: Icon, label, value }) {
  if (!value) return null
  return (
    <div style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
        <Icon size={13} style={{ color: 'var(--color-accent-primary)' }} />
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-text-tertiary)',
            fontWeight: 600,
          }}
        >
          {label}
        </span>
      </div>
      <p
        style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--color-text-secondary)',
          lineHeight: 1.7,
          paddingLeft: '1.2rem',
        }}
      >
        {value}
      </p>
    </div>
  )
}

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!project) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={project.title}>
      <div>
        {/* Category + Tech Display */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--color-accent-primary)',
              padding: '0.2rem 0.5rem',
              border: '1px solid var(--color-border-accent)',
              borderRadius: '4px',
            }}
          >
            {project.category}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-tertiary)',
            }}
          >
            {project.techDisplay}
          </span>
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: 'var(--text-base)',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.75,
            marginBottom: '1.25rem',
          }}
        >
          {project.fullDescription}
        </p>

        {/* Dossier fields: mission, role, constraints, outcome */}
        <div
          style={{
            borderTop: '1px dashed var(--color-border-accent)',
            borderBottom: '1px dashed var(--color-border-accent)',
            padding: '1rem 0',
            marginBottom: '1.25rem',
          }}
        >
          <DossierField icon={Target} label="Mission" value={project.mission} />
          <DossierField icon={User} label="Your Role" value={project.role} />
          <DossierField icon={AlertTriangle} label="Constraints" value={project.constraints} />
          <DossierField icon={CheckCircle} label="Outcome" value={project.outcome} />
        </div>

        {/* Tech Tags */}
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="mono-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
            Tech Stack
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {project.techTags.map((t) => (
              <TagChip key={t} label={t} />
            ))}
          </div>
        </div>

        {/* Link */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.25rem',
            borderRadius: '8px',
            background: 'var(--color-accent-primary)',
            color: 'var(--color-bg-primary)',
            fontWeight: 600,
            fontSize: 'var(--text-sm)',
            transition: 'opacity var(--transition-fast)',
          }}
        >
          <ExternalLink size={16} />
          {project.linkLabel || 'View on GitHub'}
        </a>
      </div>
    </Modal>
  )
}
