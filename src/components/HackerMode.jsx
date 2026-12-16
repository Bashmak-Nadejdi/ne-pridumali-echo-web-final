import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import './HackerMode.css'

// Пасхалка: ↑ ↑ ↓ ↓ ← → ← → B A (или 5 быстрых нажатий на значок E|C) включает «хакерский» режим
const CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
const CHARS = '01{}[]<>/=;+*JAVAアイウエオカキクケコサシスセソ'

const TEXT = {
  on: { ru: 'Хакерский режим включён', ky: 'Хакер режими күйгүзүлдү', en: 'Hacker mode enabled' },
  off: {
    ru: 'Esc или тот же код — выключить',
    ky: 'Өчүрүү үчүн Esc же ошол эле код',
    en: 'Press Esc or enter the code again to exit',
  },
  exit: { ru: 'Выйти', ky: 'Чыгуу', en: 'Exit' },
}

function MatrixRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const size = 16
    let columns = []
    let frame
    let last = 0

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      columns = Array.from({ length: Math.ceil(canvas.width / size) }, () => Math.random() * -50)
    }

    function draw(time) {
      frame = requestAnimationFrame(draw)
      if (time - last < 50) return
      last = time
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#39ff14'
      ctx.font = `${size}px monospace`
      columns.forEach((y, i) => {
        ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], i * size, y * size)
        columns[i] = y * size > canvas.height && Math.random() > 0.97 ? 0 : y + 1
      })
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="matrix-rain" aria-hidden="true" />
}

export default function HackerMode() {
  const { t } = useLang()
  const [isOn, setIsOn] = useState(false)
  const [toastHidden, setToastHidden] = useState(false)

  useEffect(() => {
    let position = 0
    let taps = []

    function toggle() {
      setToastHidden(false)
      setIsOn((value) => !value)
    }

    function handleKey(event) {
      if (event.key === 'Escape') {
        setIsOn(false)
        return
      }
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      position = key === CODE[position] ? position + 1 : key === CODE[0] ? 1 : 0
      if (position === CODE.length) {
        position = 0
        toggle()
      }
    }

    function handleClick(event) {
      if (!event.target.closest('.logo__mark')) return
      const now = Date.now()
      taps = [...taps.filter((time) => now - time < 2000), now]
      if (taps.length >= 5) {
        taps = []
        toggle()
      }
    }

    window.addEventListener('keydown', handleKey)
    document.addEventListener('click', handleClick)
    console.log('%c↑ ↑ ↓ ↓ ← → ← → B A', 'color:#39ff14;background:#000;padding:4px 8px;font-family:monospace')
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.removeEventListener('click', handleClick)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (!isOn) {
      delete root.dataset.hacker
      return
    }
    root.dataset.hacker = 'on'
    const timer = setTimeout(() => setToastHidden(true), 4000)
    return () => clearTimeout(timer)
  }, [isOn])

  if (!isOn) return null

  return (
    <>
      <MatrixRain />
      {!toastHidden && (
        <div className="hacker-toast" role="status">
          <strong>&gt; ACCESS GRANTED_</strong>
          <span>{t(TEXT.on)}</span>
          <small>{t(TEXT.off)}</small>
        </div>
      )}
      <button type="button" className="hacker-exit" onClick={() => setIsOn(false)}>
        [ {t(TEXT.exit)} ]
      </button>
    </>
  )
}
