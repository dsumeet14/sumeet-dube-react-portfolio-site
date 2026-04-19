import { useState } from 'react'
import { motion } from 'motion/react'
import { ChevronDown, Building2, Link as LinkIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import Timestamp from '../../../components/shared/Timestamp'
import StatusBadge from '../../../components/shared/StatusBadge'

function TimelineEntry({ entry, index }) {
  const [expanded, setExpanded] = useState(false)
  const reducedMotion = useReducedMotion()

  const card = (
    <div
      style={{
        position: 'relative',
        padding: '1.25rem',
        background: entry.current ? 'var(--color-bg-elevated)' : 'var(--color-bg-card)',
        border: entry.current ? '1px solid var(--color-border-accent)' : '1px solid var(--color-border-subtle)',
        borderRadius: '10px',
        cursor: 'pointer',
        transition: 'border-color var(--transition-base), box-shadow var(--transition-base), opacity var(--transition-base)',
        opacity: entry.current ? 1 : 0.85,
      }}
      onClick={() => setExpanded((e) => !e)}
      onKeyDown={(e) => e.key === 'Enter' && setExpanded((x) => !x)}
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-border-accent)'
        e.currentTarget.style.opacity = '1'
        e.currentTarget.style.boxShadow = 'var(--shadow-glow)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = entry.current ? 'var(--color-border-accent)' : 'var(--color-border-subtle)'
        e.currentTarget.style.opacity = entry.current ? '1' : '0.85'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Timestamp date={entry.date} />
            {entry.current && (
              <StatusBadge status="active" label="ACTIVE" pulse />
            )}
            {entry.freelance && (
              <StatusBadge status="pending" label="FREELANCE" />
            )}
          </div>
          <h3
            style={{
              fontSize: 'var(--text-base)',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              marginTop: '0.35rem',
            }}
          >
            {entry.role}
          </h3>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              marginTop: '0.25rem',
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-secondary)',
            }}
          >
            <Building2 size={14} style={{ color: 'var(--color-accent-primary)' }} />
            {entry.company}
          </div>
        </div>

        <ChevronDown
          size={18}
          style={{
            color: 'var(--color-text-tertiary)',
            transition: 'transform var(--transition-fast)',
            transform: expanded ? 'rotate(180deg)' : 'rotate(0)',
            flexShrink: 0,
            marginTop: '0.25rem',
          }}
        />
      </div>

      {/* Expandable Details */}
      <motion.div
        initial={false}
        animate={{
          height: expanded ? 'auto' : 0,
          opacity: expanded ? 1 : 0,
        }}
        transition={{ duration: reducedMotion ? 0 : 0.25, ease: 'easeOut' }}
        style={{ overflow: 'hidden' }}
      >
        <ul
          style={{
            marginTop: '0.75rem',
            paddingLeft: '1.1rem',
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.75,
          }}
        >
          {entry.details.map((detail, i) => (
            <li key={i} style={{ marginBottom: '0.25rem' }}>
              {detail}
            </li>
          ))}
        </ul>

        {/* Related project link */}
        {entry.relatedProject && (
          <Link
            to="/projects"
            onClick={(e) => e.stopPropagation()}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              marginTop: '0.75rem',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--color-accent-primary)',
            }}
          >
            <LinkIcon size={12} />
            View Related Project →
          </Link>
        )}
      </motion.div>
    </div>
  )

  return card
}

export default function TimelineTrack({ entries }) {
  const reducedMotion = useReducedMotion()

  return (
    <div style={{ position: 'relative' }}>
      {/* Vertical line (desktop: center, mobile: left) */}
      <div className="timeline-line" />

      <div className="timeline-entries">
        {entries.map((entry, i) => {
          const isLeft = entry.side === 'left'

          const wrapped = (
            <div
              key={entry.id}
              className={`timeline-item ${isLeft ? 'tl-left' : 'tl-right'}`}
            >
              {/* Node dot */}
              <div className="timeline-dot" />
              <TimelineEntry entry={entry} index={i} />
            </div>
          )

          if (reducedMotion) return wrapped

          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`timeline-item ${isLeft ? 'tl-left' : 'tl-right'}`}
            >
              <div className="timeline-dot" />
              <TimelineEntry entry={entry} index={i} />
            </motion.div>
          )
        })}
      </div>

      <style>{`
        .timeline-line {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--color-border-accent);
          left: 0.55rem;
        }
        .timeline-entries {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding-left: 2rem;
        }
        .timeline-item {
          position: relative;
        }
        .timeline-dot {
          position: absolute;
          left: -2rem;
          top: 1.5rem;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--color-accent-primary);
          border: 2px solid var(--color-bg-primary);
          transform: translateX(0.05rem);
          z-index: 1;
        }

        @media (min-width: 768px) {
          .timeline-line {
            left: 50%;
            transform: translateX(-1px);
          }
          .timeline-entries {
            padding-left: 0;
          }
          .timeline-item {
            width: 50%;
            padding: 0 1.5rem;
          }
          .tl-left {
            align-self: flex-start;
          }
          .tl-right {
            align-self: flex-end;
          }
          .tl-left .timeline-dot {
            left: auto;
            right: -1.55rem;
          }
          .tl-right .timeline-dot {
            left: -1.55rem;
          }
          .timeline-entries {
            display: flex;
            flex-direction: column;
            align-items: stretch;
          }
        }
      `}</style>
    </div>
  )
}
