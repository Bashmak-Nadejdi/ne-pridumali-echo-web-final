import PageHeader from '../components/PageHeader.jsx'
import TechCard from '../components/TechCard.jsx'
import { technologies, techCategories } from '../data/technologies.js'
import './Technologies.css'

export default function Technologies() {
  return (
    <>
      <PageHeader
        title="Технологии"
        subtitle="Языки и программы, которые изучают на направлении, для чего каждый нужен и на каком предмете с ним работают."
      />
      <section className="section">
        <div className="container">
          {techCategories.map((category) => {
            const items = technologies.filter((tech) => tech.category === category)

            return (
              <div key={category} className="tech-group">
                <h2 className="tech-group__title">{category}</h2>
                <div className="grid grid--3">
                  {items.map((tech) => (
                    <TechCard
                      key={tech.id}
                      name={tech.name}
                      icon={tech.icon}
                      color={tech.color}
                      purpose={tech.purpose}
                      years={tech.years}
                      subject={tech.subject}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
