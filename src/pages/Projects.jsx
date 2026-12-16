import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { projects, projectCategories } from '../data/projects.js'

const TEXT = {
  title: { ru: 'Проекты студентов', ky: 'Студенттердин долбоорлору', en: 'Student projects' },
  subtitle: {
    ru: 'Работы, которые студенты сделали на занятиях, хакатонах и стажировках.',
    ky: 'Студенттер сабактарда, хакатондордо жана стажировкаларда жасаган иштер.',
    en: 'Work students created in class, at hackathons and during internships.',
  },
  found: { ru: 'Найдено проектов', ky: 'Табылган долбоорлор', en: 'Projects found' },
}

export default function Projects() {
  const { t } = useLang()
  const [category, setCategory] = useState('all')

  const visibleProjects = category === 'all' ? projects : projects.filter((project) => project.category === category)

  return (
    <>
      <PageHeader title={TEXT.title} subtitle={TEXT.subtitle} />
      <section className="section">
        <div className="container">
          <CategoryFilter categories={projectCategories} active={category} onChange={setCategory} />
          <p className="muted">
            {t(TEXT.found)}: {visibleProjects.length}
          </p>
          <div className="grid grid--3">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                category={project.category}
                author={project.author}
                description={project.description}
                tech={project.tech}
                icon={project.icon}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
