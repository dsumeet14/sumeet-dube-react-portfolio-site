import { useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * IntelCursor — Custom cursor overlay.
 * Default: small neon dot. Over interactive elements: ring expands.
 * Only on non-touch desktop.
 */
export default function IntelCursor() {
  const isMobile = useMediaQuery('(max-width: 1023px)')
  const isTouch = useMediaQuery('(pointer: coarse)')
  const reducedMotion = useReducedMotion()
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (isMobile || isTouch || reducedMotion) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = -100, my = -100
    let rx = -100, ry = -100, rafId = null

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      dot.style.transform = `translate(${mx}px, ${my}px)`
    }

    const animate = () => {
      rx += (mx - rx) * 0.15
      ry += (my - ry) * 0.15
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`
      rafId = requestAnimationFrame(animate)
    }

    const onOver = (e) => {
      const t = e.target.closest('a, button, [role="button"], input, textarea, select, .hero-chip, .dossier-tab')
      setHovering(!!t)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    rafId = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(rafId)
    }
  }, [isMobile, isTouch, reducedMotion])

  if (isMobile || isTouch || reducedMotion) return null

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: -3,
          left: -3,
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'var(--color-accent-primary)',
          pointerEvents: 'none',
          zIndex: 99999,
          willChange: 'transform',
          transition: 'width 0.2s, height 0.2s, top 0.2s, left 0.2s',
          mixBlendMode: 'difference',
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: hovering ? 44 : 28,
          height: hovering ? 44 : 28,
          borderRadius: '50%',
          border: `1.5px solid ${hovering ? 'var(--color-accent-primary)' : 'rgba(79,209,197,0.35)'}`,
          background: hovering ? 'rgba(79,209,197,0.06)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 99998,
          willChange: 'transform',
          transition: 'width 0.25s ease, height 0.25s ease, border-color 0.25s ease, background 0.25s ease',
          mixBlendMode: 'normal',
        }}
      />
      <style>{`
        @media (min-width: 1024px) and (pointer: fine) {
          * { cursor: none !important; }
        }
      `}</style>
    </>
  )
}
