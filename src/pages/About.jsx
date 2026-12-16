import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import { programFacts, studyAreas, graduateSkills, collegeValues } from '../data/about.js'
import './About.css'

export default function About() {
  return (
    <>
      <PageHeader
        title="О направлении"
        subtitle="Программная инженерия — это не только код. Это умение спроектировать продукт, сделать его в команде и довести до пользователей."
      />

      <section className="section">
        <div className="container about-intro">
          <div className="about-intro__text">
            <h2>Чему учит направление</h2>
            <p>
              Программный инженер создаёт программы, мобильные приложения и системы для компаний. Он не только
              пишет код, но и понимает, как устроен компьютер, как защитить данные и как команда доводит продукт
              до пользователей.
            </p>
            <p>
              Первый курс даёт общеобразовательную базу, английский язык и компьютерную грамотность. Со второго
              курса начинаются профессиональные предметы: программирование на Java, структуры данных, мобильная
              разработка, информационная безопасность, AI-инструменты и производственная практика.
            </p>
            <Link to="/curriculum" className="btn btn--outline">
              Смотреть учебный план
            </Link>
          </div>
          <dl className="about-facts">
            {programFacts.map((fact) => (
              <div key={fact.id} className="about-facts__row">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>Что изучают</h2>
            <p>Профессиональные предметы, из которых складывается профессия разработчика.</p>
          </div>
          <div className="grid grid--4">
            {studyAreas.map((area) => (
              <Card key={area.id} icon={area.icon} title={area.title} text={area.text} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Навыки выпускника</h2>
            <p>Что умеет студент после трёх лет обучения.</p>
          </div>
          <ul className="skills-list">
            {graduateSkills.map((skill) => (
              <li key={skill}>
                <Check size={18} aria-hidden="true" />
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>E|C Engineering College</h2>
            <p>Направление работает в инженерном колледже E|C в Бишкеке.</p>
          </div>
          <div className="grid grid--2">
            {collegeValues.map((item) => (
              <Card key={item.id} title={item.title} text={item.text} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
