import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink, CheckCircle } from 'lucide-react'
import { motion } from 'motion/react'
import DossierPanel from '../../../components/shared/DossierPanel'
import SectionHeader from '../../../components/shared/SectionHeader'
import { contact } from '../../../data/skills'
import { useReducedMotion } from '../../../hooks/useReducedMotion'

const quickLinks = [
  { icon: Mail, label: 'Email', href: `mailto:${contact.email}`, text: contact.email },
  { icon: Phone, label: 'Phone', href: `tel:${contact.phones[0].replace(/\s/g, '')}`, text: contact.phones[0] },
  { icon: Linkedin, label: 'LinkedIn', href: contact.linkedin, text: 'linkedin.com/in/sumeetdube', external: true },
  { icon: Github, label: 'GitHub', href: contact.github, text: 'github.com/dsumeet14', external: true },
  { icon: MapPin, label: 'Location', href: null, text: contact.address },
]

export default function ContactSection() {
  const reducedMotion = useReducedMotion()
  const [searchParams] = useSearchParams()
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (searchParams.get('submitted') === 'true') setSubmitted(true)
  }, [searchParams])

  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '2rem',
    maxWidth: '900px',
    margin: '0 auto',
  }

  const inputStyle = {
    width: '100%',
    padding: '0.85rem 1rem',
    borderRadius: '8px',
    border: '1px solid var(--color-border-subtle)',
    background: 'var(--color-bg-card)',
    color: 'var(--color-text-primary)',
    fontSize: 'var(--text-sm)',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'border-color var(--transition-fast)',
  }

  const labelStyle = {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-xs)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--color-text-tertiary)',
    marginBottom: '0.35rem',
    display: 'block',
  }

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
        <motion.div
          initial={reducedMotion ? {} : { scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <CheckCircle size={56} style={{ color: 'var(--color-status-active)', margin: '0 auto 1rem' }} />
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-2xl)',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
            }}
          >
            Transmission Received
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.75rem', maxWidth: '420px', margin: '0.75rem auto 0' }}>
            Thank you for reaching out! I'll get back to you within 24-48 hours.
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div style={containerStyle}>
      <SectionHeader code="COM-06" title="Open Channel" subtitle="Send a message or connect through other channels" />

      {/* Availability badge */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.4rem 0.9rem',
          borderRadius: '20px',
          border: '1px solid rgba(34,197,94,0.3)',
          background: 'rgba(34,197,94,0.06)',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--color-accent-success)',
          marginBottom: '0.5rem',
        }}
      >
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-accent-success)', display: 'inline-block', animation: 'pulse-glow 2s ease-in-out infinite' }} />
        Available for Backend / AI roles
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {/* Contact Form */}
        <DossierPanel label="TRANSMIT MESSAGE">
          <form
            action={contact.formAction}
            method="POST"
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            {/* FormSubmit hidden fields */}
            <input type="hidden" name="_subject" value={contact.formSubject} />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value={contact.formRedirect} />

            <div>
              <label style={labelStyle} htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required placeholder="Your name" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle} htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required placeholder="you@example.com" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle} htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="What's on your mind?"
                style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }}
              />
            </div>
            <button
              type="submit"
              style={{
                padding: '0.7rem 1.5rem',
                borderRadius: '8px',
                background: 'var(--color-accent-primary)',
                color: 'var(--color-bg-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                border: 'none',
                cursor: 'pointer',
                transition: 'opacity var(--transition-fast)',
                alignSelf: 'flex-start',
              }}
            >
              Send Transmission →
            </button>
          </form>
        </DossierPanel>

        {/* Quick Links */}
        <DossierPanel label="DIRECT CHANNELS">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {quickLinks.map((link) => {
              const Icon = link.icon
              const content = (
                <div
                  key={link.label}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border-subtle)',
                    background: 'var(--color-bg-card)',
                    transition: 'border-color var(--transition-fast)',
                  }}
                >
                  <Icon size={18} style={{ color: 'var(--color-accent-primary)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      {link.label}
                    </span>
                    <span style={{ display: 'block', fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)', marginTop: '0.15rem', wordBreak: 'break-all' }}>
                      {link.text}
                      {link.external && <ExternalLink size={12} style={{ marginLeft: '0.35rem', opacity: 0.5, verticalAlign: 'middle' }} />}
                    </span>
                  </div>
                </div>
              )

              return link.href ? (
                <a key={link.label} href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noopener noreferrer' : undefined} style={{ textDecoration: 'none' }}>
                  {content}
                </a>
              ) : (
                <div key={link.label}>{content}</div>
              )
            })}
          </div>
        </DossierPanel>
      </div>
    </div>
  )
}
