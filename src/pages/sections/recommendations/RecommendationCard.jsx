import { useState } from 'react'
import { Quote } from 'lucide-react'
import { recommendations } from '../../../data/recommendations'
import Carousel from '../../../components/shared/Carousel'
import DossierPanel from '../../../components/shared/DossierPanel'
import SectionHeader from '../../../components/shared/SectionHeader'
import Modal from '../../../components/shared/Modal'

function RecommendationCard({ rec, onReadMore }) {
  return (
    <DossierPanel label="INTEL REPORT" animate={false} style={{ height: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '0.5rem 0' }}>
        <Quote size={24} style={{ color: 'var(--color-accent-primary)', opacity: 0.4 }} />
        <p
          style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-secondary)',
            fontStyle: 'italic',
            lineHeight: 1.65,
          }}
        >
          "{rec.excerpt}"
        </p>
        <div>
          <p
            style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
            }}
          >
            — {rec.name}
          </p>
          <p
            style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-tertiary)',
              marginTop: '0.15rem',
            }}
          >
            {rec.title}
          </p>
          {rec.relationship && (
            <p
              style={{
                fontSize: '0.6rem',
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.06em',
                color: 'var(--color-accent-primary)',
                marginTop: '0.3rem',
                opacity: 0.7,
              }}
            >
              {rec.relationship}
            </p>
          )}
        </div>
        <button
          onClick={() => onReadMore(rec)}
          style={{
            alignSelf: 'flex-start',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--color-accent-primary)',
            marginTop: '0.25rem',
          }}
        >
          Read Full →
        </button>
      </div>
    </DossierPanel>
  )
}

export default function RecommendationCarousel() {
  const [selected, setSelected] = useState(null)

  return (
    <section style={{ padding: '2rem 0' }}>
      <SectionHeader
        code="REC-01"
        title="Intel Reports"
        subtitle="What colleagues and mentors have to say."
      />

      <div style={{ margin: '0 1.5rem' }}>
        <Carousel autoplay={5000}>
          {recommendations.map((rec) => (
            <RecommendationCard key={rec.id} rec={rec} onReadMore={setSelected} />
          ))}
        </Carousel>
      </div>

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.name}` : ''}
      >
        {selected && (
          <div>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                color: 'var(--color-text-tertiary)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}
            >
              {selected.title}
            </p>
            {selected.paragraphs.map((p, i) => (
              <p
                key={i}
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.75,
                  marginBottom: '0.75rem',
                }}
              >
                {p}
              </p>
            ))}
          </div>
        )}
      </Modal>
    </section>
  )
}
