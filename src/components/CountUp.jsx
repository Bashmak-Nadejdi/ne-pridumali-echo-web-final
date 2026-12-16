import { useEffect, useRef, useState } from 'react'

const DURATION = 1400

function canAnimate() {
  return 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Число «набегает» от 0 до значения, когда попадает на экран
export default function CountUp({ value }) {
  const ref = useRef(null)
  const [current, setCurrent] = useState(() => (canAnimate() ? 0 : value))

  useEffect(() => {
    if (!canAnimate()) return

    let frame
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / DURATION)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCurrent(Math.round(eased * value))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(ref.current)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return <span ref={ref}>{current}</span>
}
