import { bio, contact } from '../../../data/skills'
import DossierPanel from '../../../components/shared/DossierPanel'
import { MapPin, Mail, Phone, Linkedin, Github } from 'lucide-react'

export default function BioSection() {
  const avatarSrc = '/assets/img/pp.png'

  return (
    <section style={{ padding: '2rem 0' }}>
      <DossierPanel label="SUBJECT PROFILE">
        <div className="bio-layout">
          {/* Avatar */}
          <div style={{ flexShrink: 0, textAlign: 'center' }}>
            <img
              src={avatarSrc}
              alt="Sumeet Dube"
              style={{
                width: '140px',
                height: '140px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid var(--color-border-accent)',
                boxShadow: 'var(--shadow-glow)',
              }}
            />
          </div>

          {/* Info */}
          <div style={{ flex: 1 }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-xl)',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                marginBottom: '0.75rem',
              }}
            >
              {bio.heading}
            </h2>
            <p
              style={{
                fontSize: 'var(--text-base)',
                color: 'var(--color-text-secondary)',
                lineHeight: 1.75,
                marginBottom: '1rem',
              }}
            >
              {bio.text}
            </p>
            <p
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--color-text-tertiary)',
                lineHeight: 1.65,
                marginBottom: '1.25rem',
              }}
            >
              {bio.focus}
            </p>

            {/* Contact Info */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem 1.5rem',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-text-secondary)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={14} style={{ color: 'var(--color-accent-primary)' }} />
                {contact.address}
              </span>
              <a
                href={`mailto:${contact.email}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Mail size={14} /> {contact.email}
              </a>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Phone size={14} style={{ color: 'var(--color-accent-primary)' }} />
                {contact.phones[0]}
              </span>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Linkedin size={14} /> LinkedIn
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Github size={14} /> GitHub
              </a>
            </div>
          </div>
        </div>
      </DossierPanel>

      <style>{`
        .bio-layout {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          padding: 0.5rem 0;
        }
        @media (min-width: 640px) {
          .bio-layout {
            flex-direction: row;
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  )
}
