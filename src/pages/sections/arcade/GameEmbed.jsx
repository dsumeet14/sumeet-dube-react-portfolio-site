import { X, Maximize2, Minimize2 } from 'lucide-react'
import { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'motion/react'

export default function GameEmbed({ game, onClose }) {
  const [fullscreen, setFullscreen] = useState(false)
  const wrapperRef = useRef(null)

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      wrapperRef.current?.requestFullscreen?.()
      setFullscreen(true)
    } else {
      document.exitFullscreen?.()
      setFullscreen(false)
    }
  }, [])

  // Listen for fullscreen changes (e.g. user presses Escape)
  useEffect(() => {
    const handler = () => setFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', handler)
    return () => document.removeEventListener('fullscreenchange', handler)
  }, [])

  return (
    <motion.div
      ref={wrapperRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      style={{
        marginTop: '1.5rem',
        borderRadius: '12px',
        border: '1px solid var(--color-border-subtle)',
        overflow: 'hidden',
        background: 'var(--color-bg-card)',
      }}
    >
      {/* Control bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.5rem 0.75rem',
          borderBottom: '1px solid var(--color-border-subtle)',
          background: 'var(--color-bg-secondary)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
            letterSpacing: '0.08em',
          }}
        >
          {game.emoji} {game.name.toUpperCase()}
        </span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={toggleFullscreen}
            aria-label="Toggle fullscreen"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.45rem 1rem',
              borderRadius: '6px',
              border: '1px solid var(--color-border-accent)',
              color: 'var(--color-accent-primary)',
              background: 'var(--color-bg-elevated)',
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontWeight: 600,
              transition: 'background var(--transition-fast)',
            }}
          >
            {fullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            {fullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </button>
          <button
            onClick={onClose}
            aria-label="Close game"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '6px',
              border: '1px solid var(--color-border-subtle)',
              color: 'var(--color-text-tertiary)',
              background: 'transparent',
              cursor: 'pointer',
            }}
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Iframe */}
      <iframe
        src={game.src}
        title={game.name}
        style={{
          width: '100%',
          height: fullscreen ? '100vh' : 'min(70vh, 600px)',
          border: 'none',
          display: 'block',
        }}
        allow="accelerometer; gyroscope"
      />
    </motion.div>
  )
}
