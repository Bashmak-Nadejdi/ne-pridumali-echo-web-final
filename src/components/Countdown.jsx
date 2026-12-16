import { useEffect, useState } from 'react'
import './Countdown.css'

const UNITS = [
  { key: 'days', label: ['день', 'дня', 'дней'] },
  { key: 'hours', label: ['час', 'часа', 'часов'] },
  { key: 'minutes', label: ['минута', 'минуты', 'минут'] },
  { key: 'seconds', label: ['секунда', 'секунды', 'секунд'] },
]

function plural(n, [one, few, many]) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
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
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const deadline = getDeadline(date, now)
  const left = split(deadline - now)
  const deadlineYear = new Date(deadline).getUTCFullYear()

  return (
    <div className="countdown" role="timer" aria-label={`До конца приёма заявок ${left.days} ${plural(left.days, UNITS[0].label)}`}>
      <p className="countdown__title">До конца приёма заявок — 15 июля {deadlineYear}</p>
      <div className="countdown__grid" aria-hidden="true">
        {UNITS.map((unit) => (
          <div key={unit.key} className="countdown__cell">
            <span className="countdown__value">{String(left[unit.key]).padStart(2, '0')}</span>
            <span className="countdown__label">{plural(left[unit.key], unit.label)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
