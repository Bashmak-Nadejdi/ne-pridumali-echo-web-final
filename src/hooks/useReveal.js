import { useEffect } from 'react'

// Элементы, которые плавно появляются при прокрутке
const SELECTOR = '.section__head, .grid > *, .teachers__divider'

// Плавное появление блоков при прокрутке. Запускается заново при смене страницы.
export default function useReveal(key) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const elements = document.querySelectorAll(SELECTOR)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.1 },
    )

    elements.forEach((element) => {
      // Карточки в одном ряду появляются друг за другом
      const index = Array.prototype.indexOf.call(element.parentElement.children, element)
      element.style.setProperty('--reveal-delay', `${(index % 4) * 80}ms`)
      element.classList.add('reveal')
      observer.observe(element)
    })

    return () => {
      observer.disconnect()
      elements.forEach((element) => element.classList.remove('reveal', 'is-visible'))
    }
  }, [key])
}
