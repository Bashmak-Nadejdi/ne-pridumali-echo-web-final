import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { professions, careerSteps, partners } from '../data/career.js'
import { ui } from '../data/ui.js'
import './Career.css'

const TEXT = {
  title: { ru: 'Карьера', ky: 'Карьера', en: 'Career' },
  subtitle: {
    ru: 'Кем работают выпускники направления, как проходит стажировка и с какими компаниями сотрудничает колледж.',
    ky: 'Багыттын бүтүрүүчүлөрү ким болуп иштешет, стажировка кантип өтөт жана колледж кайсы компаниялар менен кызматташат.',
    en: 'What graduates go on to do, how internships work and which companies the college works with.',
  },
  jobsTitle: { ru: 'Кем можно работать', ky: 'Ким болуп иштесе болот', en: 'Career options' },
  jobsText: {
    ru: 'Профессии, к которым готовит направление «Программная инженерия».',
    ky: '«Программалык инженерия» багыты даярдаган кесиптер.',
    en: 'The jobs the Software Engineering programme prepares you for.',
  },
  pathTitle: { ru: 'Путь к первой работе', ky: 'Биринчи жумушка жол', en: 'The path to your first job' },
  pathText: {
    ru: 'Как студент становится разработчиком за время учёбы.',
    ky: 'Окуу мезгилинде студент кантип иштеп чыгуучу болот.',
    en: 'How a student becomes a developer during their studies.',
  },
  partnersTitle: { ru: 'Компании-партнёры', ky: 'Өнөктөш компаниялар', en: 'Partner companies' },
  partnersText: {
    ru: 'Партнёры колледжа, в которых студенты проходят практику и стажировки. Нажмите на логотип, чтобы открыть сайт компании.',
    ky: 'Студенттер практикадан жана стажировкадан өткөн колледждин өнөктөштөрү. Компаниянын сайтын ачуу үчүн логотипти басыңыз.',
    en: 'College partners where students do internships and work placements. Click a logo to visit the company’s website.',
  },
  visit: { ru: 'Открыть сайт', ky: 'Сайтты ачуу', en: 'Visit website' },
  ctaText: {
    ru: 'Хотите узнать, подходит ли вам эта профессия?',
    ky: 'Бул кесип сизге ылайыктуубу, билгиңиз келеби?',
    en: 'Want to find out if this career suits you?',
  },
}

export default function Career() {
  const { t } = useLang()

  return (
    <>
      <PageHeader title={TEXT.title} subtitle={TEXT.subtitle} />

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.jobsTitle)}</h2>
            <p>{t(TEXT.jobsText)}</p>
          </div>
          <div className="grid grid--3">
            {professions.map((profession) => (
              <Card key={profession.id} index={profession.id - 1} icon={profession.icon} title={t(profession.title)} text={t(profession.text)} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.pathTitle)}</h2>
            <p>{t(TEXT.pathText)}</p>
          </div>
          <ol className="career-steps">
            {careerSteps.map((step, index) => (
              <li key={step.id} className="career-steps__item">
                <span className="career-steps__number">{index + 1}</span>
                <h3>{t(step.title)}</h3>
                <p>{t(step.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.partnersTitle)}</h2>
            <p>{t(TEXT.partnersText)}</p>
          </div>
          <ul className="partners">
            {partners.map((partner) => {
              const name = t(partner.name)
              const content = (
                <>
                  <span className="partners__logo" style={partner.tile ? { background: partner.tile } : undefined}>
                    {partner.logo ? (
                      <img src={partner.logo} alt="" loading="lazy" />
                    ) : (
                      <span className="partners__initials">{name}</span>
                    )}
                  </span>
                  <span className="partners__name">
                    {name}
                    {partner.url && <ArrowUpRight size={15} aria-hidden="true" />}
                  </span>
                </>
              )

              return (
                <li key={partner.id}>
                  {partner.url ? (
                    <a
                      className="partners__item partners__item--link"
                      href={partner.url}
                      target="_blank"
                      rel="noreferrer"
                      title={`${t(TEXT.visit)}: ${name}`}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="partners__item">{content}</div>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="career-cta">
            <p>{t(TEXT.ctaText)}</p>
            <Link to="/quiz" className="btn btn--primary">
              {t(ui.takeQuiz)}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
