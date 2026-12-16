import TechIcon from './TechIcon.jsx'
import './TechCard.css'

export default function TechCard({ name, icon, color, purpose, years, subject }) {
  return (
    <article className="tech-card">
      <TechIcon icon={icon} color={color} title={name} />
      <div>
        <h3 className="tech-card__name">{name}</h3>
        <p className="tech-card__purpose">{purpose}</p>
        <p className="tech-card__meta">
          <span className="tech-card__year">{years[0]} курс</span>
          <span className="tech-card__subject">{subject}</span>
        </p>
      </div>
    </article>
  )
}
