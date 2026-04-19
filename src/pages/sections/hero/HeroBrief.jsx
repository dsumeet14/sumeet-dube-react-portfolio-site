import { useState, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { FileText, Send, Rocket } from 'lucide-react'
import { useTheme } from '../../../hooks/useTheme'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { contact } from '../../../data/skills'
import StatusBadge from '../../../components/shared/StatusBadge'

const capabilityChips = [
  { icon: '⚙', label: 'Backend Systems' },
  { icon: '🧠', label: 'AI / ML' },
  { icon: '☁', label: 'Self-Hosted Infra' },
  { icon: '🔗', label: 'Multi-Tenant Platforms' },
]

export default function HeroBrief() {
  const { theme } = useTheme()
  const reducedMotion = useReducedMotion()
  const avatarSrc = theme === 'dark' ? '/assets/img/avatar.png' : '/assets/img/avatar_light.png'
  const [flipped, setFlipped] = useState(false)

  const typeText = "Hi, I'm Sumeet Dube"
  const [displayText, setDisplayText] = useState('')
  const indexRef = useRef(0)

  useEffect(() => {
    if (reducedMotion) { setDisplayText(typeText); return }
    indexRef.current = 0
    setDisplayText('')
    const timer = setInterval(() => {
      indexRef.current++
      setDisplayText(typeText.slice(0, indexRef.current))
      if (indexRef.current >= typeText.length) clearInterval(timer)
    }, 35)
    return () => clearInterval(timer)
  }, [reducedMotion])

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2.5rem', padding: '3rem 0 2rem' }}
      className="hero-section"
    >
      <div className="hero-inner">
        <div className="hero-text">
          <span className="mono-label" style={{ color: 'var(--color-accent-primary)' }}>
            HQ-00 // MISSION BRIEF
          </span>

          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', fontWeight: 800,
            letterSpacing: '-0.02em', lineHeight: 1.15, marginTop: '0.75rem',
            color: 'var(--color-text-primary)', minHeight: '1.3em',
          }}>
            {displayText}
            <span style={{
              display: 'inline-block', width: '2px', height: '1em',
              background: 'var(--color-accent-primary)', marginLeft: '2px',
              verticalAlign: 'text-bottom', animation: 'pulse-glow 1s ease-in-out infinite',
            }} />
          </h1>

          <p style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', fontWeight: 600,
            color: 'var(--color-accent-primary)', marginTop: '0.5rem', letterSpacing: '-0.01em',
          }}>
            Backend Engineer
          </p>
          <p style={{
            fontSize: 'var(--text-base)', color: 'var(--color-text-secondary)',
            marginTop: '0.35rem', maxWidth: '480px', lineHeight: 1.6,
          }}>
            Building scalable backend systems and intelligent AI-driven products.
          </p>

          {/* Capability chips */}
          <div className="hero-chips" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
            {capabilityChips.map((chip) => (
              <span key={chip.label} className="hero-chip" style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                padding: '0.3rem 0.7rem', borderRadius: '6px',
                border: '1px solid var(--color-border-subtle)',
                background: 'var(--color-bg-elevated)',
                fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
                letterSpacing: '0.04em', color: 'var(--color-text-secondary)',
                transition: 'border-color var(--transition-fast), color var(--transition-fast)',
              }}>
                <span style={{ fontSize: '0.8rem' }}>{chip.icon}</span>
                {chip.label}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1rem' }}>
            <StatusBadge status="active" label="Available" />
          </div>

          {/* CTAs */}
          <div className="hero-ctas" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Link to="/projects" className="btn-primary-glow" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.75rem 1.5rem', borderRadius: '8px',
              background: 'var(--color-accent-primary)', color: 'var(--color-bg-primary)',
              fontWeight: 700, fontSize: 'var(--text-sm)', letterSpacing: '0.02em',
              transition: 'box-shadow var(--transition-fast), transform var(--transition-fast)',
            }}>
              <Rocket size={16} /> View Work
            </Link>
            <a href={contact.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-hover"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.75rem 1.5rem', borderRadius: '8px',
                border: '1px solid var(--color-border-accent)', color: 'var(--color-accent-primary)',
                fontWeight: 600, fontSize: 'var(--text-sm)',
                transition: 'background var(--transition-fast), transform var(--transition-fast)',
              }}>
              <FileText size={16} /> Resume
            </a>
            <Link to="/contact" className="btn-outline-hover" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.75rem 1.5rem', borderRadius: '8px',
              border: '1px solid var(--color-border-subtle)', color: 'var(--color-text-secondary)',
              fontWeight: 600, fontSize: 'var(--text-sm)',
              transition: 'background var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast), transform var(--transition-fast)',
            }}>
              <Send size={16} /> Contact
            </Link>
          </div>
        </div>

        {/* Avatar Flip Card — rounded-square to match dossier grid */}
        <div
          className="hero-avatar"
          onClick={() => setFlipped((f) => !f)}
          style={{ cursor: 'pointer', perspective: '800px' }}
          role="button" aria-label="Flip avatar" tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setFlipped((f) => !f)}
        >
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.5 }}
            style={{ width: '200px', height: '200px', position: 'relative', transformStyle: 'preserve-3d' }}
          >
            <img src={avatarSrc} alt="Sumeet Dube avatar" style={{
              position: 'absolute', width: '100%', height: '100%', borderRadius: '16px',
              objectFit: 'cover', border: '2px solid var(--color-border-accent)',
              backfaceVisibility: 'hidden', boxShadow: 'var(--shadow-glow)',
            }} />
            <img src="/assets/img/pp.png" alt="Sumeet Dube photo" style={{
              position: 'absolute', width: '100%', height: '100%', borderRadius: '16px',
              objectFit: 'cover', border: '2px solid var(--color-border-accent)',
              backfaceVisibility: 'hidden', transform: 'rotateY(180deg)',
            }} />
          </motion.div>
        </div>
      </div>

      <style>{`
        .hero-inner { display: flex; flex-direction: column-reverse; align-items: center; gap: 2rem; width: 100%; }
        .hero-text { text-align: center; }
        .hero-avatar { margin: 0 auto; }
        .hero-chips { justify-content: center; }
        .hero-chip:hover { border-color: var(--color-border-accent) !important; color: var(--color-text-primary) !important; }
        .btn-primary-glow:hover { box-shadow: 0 0 20px rgba(79,209,197,0.3), 0 0 40px rgba(79,209,197,0.1) !important; transform: translateY(-1px); }
        .btn-outline-hover:hover { background: var(--color-bg-elevated) !important; transform: translateY(-1px); }

        @media (max-width: 480px) {
          .hero-text .hero-ctas { flex-direction: column; }
          .hero-text .hero-ctas a, .hero-text .hero-ctas > * { width: 100%; justify-content: center; }
        }
        @media (min-width: 768px) {
          .hero-inner { flex-direction: row; justify-content: space-between; align-items: center; }
          .hero-text { text-align: left; flex: 1; }
          .hero-avatar { margin: 0; }
          .hero-chips { justify-content: flex-start; }
        }
      `}</style>
    </section>
  )
}
