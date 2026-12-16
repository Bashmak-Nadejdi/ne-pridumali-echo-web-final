import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import { professions, careerSteps, partners } from '../data/career.js'
import './Career.css'

export default function Career() {
  return (
    <>
      <PageHeader
        title="Карьера"
        subtitle="Кем работают выпускники направления, как проходит стажировка и с какими компаниями сотрудничает колледж."
      />

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Кем можно работать</h2>
            <p>Профессии, к которым готовит направление «Программная инженерия».</p>
          </div>
          <div className="grid grid--3">
            {professions.map((profession) => (
              <Card key={profession.id} icon={profession.icon} title={profession.title} text={profession.text} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>Путь к первой работе</h2>
            <p>Как студент становится разработчиком за время учёбы.</p>
          </div>
          <ol className="career-steps">
            {careerSteps.map((step, index) => (
              <li key={step.id} className="career-steps__item">
                <span className="career-steps__number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Компании-партнёры</h2>
            <p>Партнёры колледжа, в которых студенты проходят практику и стажировки.</p>
          </div>
          <ul className="partners">
            {partners.map((partner) => (
              <li key={partner.id} className="partners__item">
                {partner.name}
              </li>
            ))}
          </ul>
          <div className="career-cta">
            <p>Хотите узнать, подходит ли вам эта профессия?</p>
            <Link to="/quiz" className="btn btn--primary">
              Пройти тест
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
