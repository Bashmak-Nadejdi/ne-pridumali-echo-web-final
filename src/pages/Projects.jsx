import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'

const ALL = 'Все'

export default function Projects() {
  const [category, setCategory] = useState(ALL)

  const categories = [...new Set(projects.map((project) => project.category))]
  const visibleProjects =
    category === ALL ? projects : projects.filter((project) => project.category === category)

  return (
    <>
      <PageHeader
        title="Проекты студентов"
        subtitle="Работы, которые студенты сделали на занятиях, хакатонах и стажировках."
      />
      <section className="section">
        <div className="container">
          <CategoryFilter categories={categories} active={category} onChange={setCategory} allLabel={ALL} />
          <p className="muted">Найдено проектов: {visibleProjects.length}</p>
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
