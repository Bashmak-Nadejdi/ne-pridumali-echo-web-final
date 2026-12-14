import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Terminal from '../components/Terminal.jsx'
import Card from '../components/Card.jsx'
import { heroFacts, reasons, studyPath } from '../data/home.js'
import { terminalLines } from '../data/terminal.js'
import { college } from '../data/site.js'
import './Home.css'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="eyebrow">Направление колледжа · {college.programEn}</span>
            <h1>Программная инженерия</h1>
            <p className="hero__lead">
              Программирование на Java, структуры данных, мобильные приложения, информационная безопасность
              и английский до уровня IELTS. Опыт программирования для поступления не нужен — первый курс
              даёт общеобразовательную базу и компьютерную грамотность.
            </p>
            <div className="hero__actions">
              <Link to="/contacts" state={{ topic: 'Поступление' }} className="btn btn--primary">
                Поступить
              </Link>
              <Link to="/curriculum" className="btn btn--outline">
                Учебный план
              </Link>
            </div>
            <dl className="hero__facts">
              {heroFacts.map((fact) => (
                <div key={fact.id} className="hero__fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="hero__terminal">
            <Terminal lines={terminalLines} title="Hello.java — terminal" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Почему стоит учиться здесь</h2>
            <p>Профессиональные предметы, английский язык и практика в одной программе.</p>
          </div>
          <div className="grid grid--4">
            {reasons.map((reason) => (
              <Card key={reason.id} icon={reason.icon} title={reason.title} text={reason.text} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>Три года — три шага</h2>
            <p>Каждый курс добавляет новый уровень: от первых программ до работы в команде над продуктом.</p>
          </div>
          <ol className="study-path">
            {studyPath.map((step) => (
              <li key={step.id} className="study-path__step">
                <span className="study-path__year">{step.year}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <Link to="/curriculum" className="home__more">
            Подробный учебный план <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div>
            <h2>Приём заявок открыт {college.admissionDeadline}</h2>
            <p>Оставьте заявку или задайте вопрос — приёмная комиссия свяжется с вами.</p>
          </div>
          <div className="cta__actions">
            <Link to="/contacts" state={{ topic: 'Поступление' }} className="btn btn--light">
              Подать заявку
            </Link>
            <Link to="/quiz" className="cta__link">
              Пройти тест «Подходит ли тебе программирование?»
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
