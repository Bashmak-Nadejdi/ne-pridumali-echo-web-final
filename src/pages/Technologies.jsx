import PageHeader from '../components/PageHeader.jsx'
import TechCard from '../components/TechCard.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { technologies, techCategories } from '../data/technologies.js'
import './Technologies.css'

const TEXT = {
  title: { ru: 'Технологии', ky: 'Технологиялар', en: 'Technologies' },
  subtitle: {
    ru: 'Языки и программы, которые изучают на направлении, для чего каждый нужен и на каком предмете с ним работают.',
    ky: 'Багытта окутулган тилдер жана программалар, ар бири эмне үчүн керек жана кайсы сабакта колдонулат.',
    en: 'The languages and tools you will learn, what each one is for and which course uses it.',
  },
}

export default function Technologies() {
  const { t } = useLang()

  return (
    <>
      <PageHeader title={TEXT.title} subtitle={TEXT.subtitle} />
      <section className="section">
        <div className="container">
          {techCategories.map((category) => {
            const items = technologies.filter((tech) => tech.category === category.id)

            return (
              <div key={category.id} className="tech-group">
                <h2 className="tech-group__title">{t(category.label)}</h2>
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
