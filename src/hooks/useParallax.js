import { useEffect } from 'react'

// Пишет положение курсора над элементом в CSS-переменные --mx и --my (от -1 до 1)
export default function useParallax(ref) {
  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return

    let frame
    function handleMove(event) {
      const rect = element.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--mx', x.toFixed(3))
        element.style.setProperty('--my', y.toFixed(3))
      })
    }
    function handleLeave() {
      element.style.setProperty('--mx', '0')
      element.style.setProperty('--my', '0')
    }

    element.addEventListener('pointermove', handleMove)
    element.addEventListener('pointerleave', handleLeave)
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', handleMove)
      element.removeEventListener('pointerleave', handleLeave)
    }
  }, [ref])
}
