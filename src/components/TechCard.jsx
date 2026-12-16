import TechIcon from './TechIcon.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { courseLabel } from '../data/ui.js'
import './TechCard.css'

export default function TechCard({ name, icon, color, purpose, years, subject }) {
  const { t, lang } = useLang()

  return (
    <article className="tech-card">
      <TechIcon icon={icon} color={color} title={t(name)} />
      <div>
        <h3 className="tech-card__name">{t(name)}</h3>
        <p className="tech-card__purpose">{t(purpose)}</p>
        <p className="tech-card__meta">
          <span className="tech-card__year">{courseLabel(years[0], lang)}</span>
          <span className="tech-card__subject">{subject}</span>
        </p>
      </div>
    </article>
  )
}
