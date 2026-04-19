import { useState, useCallback, useEffect } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Carousel - Lightweight carousel using Embla.
 * @param {React.ReactNode[]} children - Slides as children
 * @param {object} options - Embla options
 * @param {boolean} autoplay - Auto-scroll interval in ms (0 to disable)
 * @param {boolean} showArrows - Whether to show nav arrows
 * @param {boolean} showDots - Whether to show dot indicators
 */
export default function Carousel({
  children,
  options = { loop: true, align: 'start' },
  autoplay = 3000,
  showArrows = true,
  showDots = true,
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel(options)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState([])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback((index) => emblaApi?.scrollTo(index), [emblaApi])

  // Track selected slide
  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    setScrollSnaps(emblaApi.scrollSnapList())
    emblaApi.on('select', onSelect)
    onSelect()
    return () => emblaApi.off('select', onSelect)
  }, [emblaApi])

  // Autoplay
  useEffect(() => {
    if (!emblaApi || !autoplay) return
    let timer
    const play = () => {
      timer = setInterval(() => emblaApi.scrollNext(), autoplay)
    }
    const stop = () => clearInterval(timer)

    play()
    emblaApi.on('pointerDown', stop)
    emblaApi.on('pointerUp', play)

    return () => {
      stop()
      emblaApi.off('pointerDown', stop)
      emblaApi.off('pointerUp', play)
    }
  }, [emblaApi, autoplay])

  const slides = Array.isArray(children) ? children : [children]

  return (
    <div style={{ position: 'relative' }}>
      {/* Viewport */}
      <div ref={emblaRef} style={{ overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {slides.map((slide, i) => (
            <div
              key={i}
              style={{ flex: '0 0 100%', minWidth: 0 }}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {/* Arrows */}
      {showArrows && slides.length > 1 && (
        <>
          <button
            onClick={scrollPrev}
            aria-label="Previous slide"
            style={{
              position: 'absolute',
              top: '50%',
              left: '-0.5rem',
              transform: 'translateY(-50%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '1px solid var(--color-border-subtle)',
              background: 'var(--color-bg-card)',
              color: 'var(--color-text-secondary)',
              boxShadow: 'var(--shadow-card)',
              zIndex: 2,
            }}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={scrollNext}
            aria-label="Next slide"
            style={{
              position: 'absolute',
              top: '50%',
              right: '-0.5rem',
              transform: 'translateY(-50%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '1px solid var(--color-border-subtle)',
              background: 'var(--color-bg-card)',
              color: 'var(--color-text-secondary)',
              boxShadow: 'var(--shadow-card)',
              zIndex: 2,
            }}
          >
            <ChevronRight size={16} />
          </button>
        </>
      )}

      {/* Dots */}
      {showDots && scrollSnaps.length > 1 && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.5rem',
            marginTop: '1rem',
          }}
        >
          {scrollSnaps.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              style={{
                width: i === selectedIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background:
                  i === selectedIndex
                    ? 'var(--color-accent-primary)'
                    : 'var(--color-text-tertiary)',
                opacity: i === selectedIndex ? 1 : 0.5,
                transition: 'all var(--transition-fast)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
