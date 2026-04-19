import { useState, useRef, useEffect } from 'react'
import { AnimatePresence } from 'motion/react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeader from '../components/shared/SectionHeader'
import GameCard from './sections/arcade/GameCard'
import GameEmbed from './sections/arcade/GameEmbed'
import { games } from '../data/skills'

export default function ArcadePage() {
  const [activeGame, setActiveGame] = useState(null)
  const embedRef = useRef(null)

  // Auto-scroll to game embed when a game is opened
  useEffect(() => {
    if (activeGame && embedRef.current) {
      setTimeout(() => {
        embedRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }, [activeGame])

  return (
    <PageTransition>
      <div className="container" style={{ padding: '4rem 1rem' }}>
        <SectionHeader code="LAB-05" title="Labs" subtitle="Interactive experiments and mini-games" />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            marginTop: '2rem',
          }}
        >
          {games.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onPlay={(g) => setActiveGame((prev) => (prev?.id === g.id ? null : g))}
            />
          ))}
        </div>

        <div ref={embedRef}>
          <AnimatePresence mode="wait">
            {activeGame && (
              <GameEmbed key={activeGame.id} game={activeGame} onClose={() => setActiveGame(null)} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  )
}
