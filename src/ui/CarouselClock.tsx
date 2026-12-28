import { useEffect, useRef, useState } from 'react'

// CSS owns the three-second clock, so the site's Pause Animations setting
// and reduced-motion preference stop autoplay along with other animation.
export function CarouselClock({ onAdvance, reset }: { onAdvance: () => void; reset: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [inactive, setInactive] = useState(true)
  useEffect(() => {
    let visible = false
    const update = () => setInactive(!visible || document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting)
      update()
    })
    observer.observe(ref.current!)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return (
    <span ref={ref} className="carousel-clock" data-paused={inactive} aria-hidden="true">
      <i key={reset} aria-hidden="true" className="carousel-timer" onAnimationIteration={onAdvance} />
    </span>
  )
}
