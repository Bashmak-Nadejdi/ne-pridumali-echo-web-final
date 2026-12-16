import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext.jsx'
import { pluralRu } from '../data/ui.js'
import './Countdown.css'

const UNITS = [
  { key: 'days', ru: ['день', 'дня', 'дней'], ky: 'күн', en: ['day', 'days'] },
  { key: 'hours', ru: ['час', 'часа', 'часов'], ky: 'саат', en: ['hour', 'hours'] },
  { key: 'minutes', ru: ['минута', 'минуты', 'минут'], ky: 'мүнөт', en: ['minute', 'minutes'] },
  { key: 'seconds', ru: ['секунда', 'секунды', 'секунд'], ky: 'секунд', en: ['second', 'seconds'] },
]

// В кыргызском после числа слово не меняется, в английском — две формы
function unitLabel(n, unit, lang) {
  if (lang === 'ky') return unit.ky
  if (lang === 'en') return n === 1 ? unit.en[0] : unit.en[1]
  return pluralRu(n, unit.ru)
}

const TITLE = {
  ru: (year) => `До конца приёма заявок — 15 июля ${year}`,
  ky: (year) => `Арыз кабыл алуу бүткөнгө чейин — ${year}-ж., 15-июль`,
  en: (year) => `Applications close on 15 July ${year}`,
}

const LEFT = {
  ru: (text) => `До конца приёма заявок ${text}`,
  ky: (text) => `Арыз кабыл алуу бүткөнгө чейин ${text} калды`,
  en: (text) => `${text} left until applications close`,
}

// Ближайшее 15 июля 23:59:59 по Бишкеку (UTC+6)
function getDeadline({ month, day }, now) {
  const year = new Date(now).getUTCFullYear()
  let deadline = Date.UTC(year, month - 1, day, 23 - 6, 59, 59)
  if (deadline < now) deadline = Date.UTC(year + 1, month - 1, day, 23 - 6, 59, 59)
  return deadline
}

function split(ms) {
  const total = Math.max(0, Math.floor(ms / 1000))
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}

export default function Countdown({ date }) {
  const { lang } = useLang()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const deadline = getDeadline(date, now)
  const left = split(deadline - now)
  const deadlineYear = new Date(deadline).getUTCFullYear()

  return (
    <div className="countdown" role="timer" aria-label={(LEFT[lang] ?? LEFT.ru)(`${left.days} ${unitLabel(left.days, UNITS[0], lang)}`)}>
      <p className="countdown__title">{(TITLE[lang] ?? TITLE.ru)(deadlineYear)}</p>
      <div className="countdown__grid" aria-hidden="true">
        {UNITS.map((unit) => (
          <div key={unit.key} className="countdown__cell">
            <span className="countdown__value">{String(left[unit.key]).padStart(2, '0')}</span>
            <span className="countdown__label">{unitLabel(left[unit.key], unit, lang)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
