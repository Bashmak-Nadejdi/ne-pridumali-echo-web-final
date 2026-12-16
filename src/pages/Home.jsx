import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Terminal from '../components/Terminal.jsx'
import Card from '../components/Card.jsx'
import { heroFacts, reasons, studyPath, gallery } from '../data/home.js'
import { terminalLines } from '../data/terminal.js'
import { college } from '../data/site.js'
import './Home.css'

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="hero__watermark" aria-hidden="true">
          SOFTWARE
        </span>
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="hero__badge">Направление колледжа · {college.programEn}</span>
            <h1>Программная инженерия</h1>
            <p className="hero__lead">
              Программирование на Java, структуры данных, мобильные приложения, информационная безопасность
              и английский до уровня IELTS. Опыт программирования для поступления не нужен — первый курс
              даёт общеобразовательную базу и компьютерную грамотность.
            </p>
            <div className="hero__actions">
              <Link to="/contacts" state={{ topic: 'Поступление' }} className="btn btn--primary">
                Поступить <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/curriculum" className="btn btn--glass">
                Учебный план
              </Link>
            </div>
          </div>

          <div className="hero__visual">
            <img
              className="hero__photo"
              src="/photos/students-group.jpg"
              alt="Студенты направления в коридоре колледжа с ноутбуком и учебниками"
            />
            {heroFacts.map((fact, index) => (
              <div key={fact.id} className={`hero__chip hero__chip--${index + 1} glass`}>
                <span className="hero__chip-value">{fact.value}</span>
                <span className="hero__chip-label">{fact.label}</span>
              </div>
            ))}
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
            <h2>Учёба вживую</h2>
            <p>Работа в команде, ноутбуки на парах и много практики — так проходит обычный день на направлении.</p>
          </div>
          <div className="gallery">
            {gallery.map((photo) => (
              <figure key={photo.id} className={`gallery__item gallery__item--${photo.id}`}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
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
        <div className="container">
          <div className="cta__panel">
            <div className="cta__content">
              <h2>Приём заявок открыт {college.admissionDeadline}</h2>
              <p>Оставьте заявку или задайте вопрос — приёмная комиссия свяжется с вами.</p>
              <div className="cta__actions">
                <Link to="/contacts" state={{ topic: 'Поступление' }} className="btn btn--light">
                  Подать заявку <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/quiz" className="cta__link">
                  Пройти тест «Подходит ли тебе программирование?»
                </Link>
              </div>
            </div>
            <div className="cta__terminal">
              <Terminal lines={terminalLines} title="Hello.java — terminal" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
