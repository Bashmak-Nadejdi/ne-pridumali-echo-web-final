import { useLang } from '../i18n/LanguageContext.jsx'
import { projectCategories } from '../data/projects.js'
import './ProjectCard.css'

export default function ProjectCard({ title, category, author, description, tech, icon: Icon }) {
  const { t } = useLang()

  return (
    <article className="project-card">
      <div className="project-card__cover" aria-hidden="true">
        <Icon size={40} strokeWidth={1.5} />
      </div>
      <div className="project-card__body">
        <span className="tag">{t(projectCategories[category])}</span>
        <h3 className="project-card__title">{t(title)}</h3>
        <p className="project-card__author">{t(author)}</p>
        <p className="project-card__text">{t(description)}</p>
        <ul className="project-card__tech">
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
