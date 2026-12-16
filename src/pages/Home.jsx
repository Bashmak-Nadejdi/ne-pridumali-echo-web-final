import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Terminal from '../components/Terminal.jsx'
import Card from '../components/Card.jsx'
import Roadmap from '../components/Roadmap.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { heroFacts, reasons, gallery } from '../data/home.js'
import { curriculum } from '../data/curriculum.js'
import { technologies } from '../data/technologies.js'
import { getTerminalLines } from '../data/terminal.js'
import { college } from '../data/site.js'
import { ui } from '../data/ui.js'
import './Home.css'

const TEXT = {
  badge: { ru: 'Направление колледжа', ky: 'Колледждин багыты', en: 'College programme' },
  lead: {
    ru: 'Программирование на Java, структуры данных, мобильные приложения, информационная безопасность и английский до уровня IELTS. Опыт программирования для поступления не нужен — первый курс даёт общеобразовательную базу и компьютерную грамотность.',
    ky: 'Java тилинде программалоо, маалымат структуралары, мобилдик тиркемелер, маалыматтык коопсуздук жана IELTS деңгээлине чейин англис тили. Тапшыруу үчүн программалоо тажрыйбасы керек эмес — биринчи курс жалпы билим берүүчү базаны жана компьютердик сабаттуулукту берет.',
    en: 'Java programming, data structures, mobile apps, information security and English up to IELTS level. No coding experience is needed to apply: year one gives you a general education base and computer literacy.',
  },
  heroAlt: {
    ru: 'Студенты направления в коридоре колледжа с ноутбуком и учебниками',
    ky: 'Багыттын студенттери колледждин коридорунда ноутбук жана окуу китептери менен',
    en: 'Programme students in the college corridor with a laptop and textbooks',
  },
  whyTitle: { ru: 'Почему стоит учиться здесь', ky: 'Эмне үчүн бул жерде окуш керек', en: 'Why study here' },
  whyText: {
    ru: 'Профессиональные предметы, английский язык и практика в одной программе.',
    ky: 'Кесиптик сабактар, англис тили жана практика бир программада.',
    en: 'Professional subjects, English and hands-on practice in one programme.',
  },
  liveTitle: { ru: 'Учёба вживую', ky: 'Окуу жандуу', en: 'Student life' },
  liveText: {
    ru: 'Работа в команде, ноутбуки на парах и много практики — так проходит обычный день на направлении.',
    ky: 'Командада иштөө, сабакта ноутбуктар жана көп практика — багыттагы кадимки күн ушундай өтөт.',
    en: 'Teamwork, laptops in class and lots of practice: a typical day on the programme.',
  },
  roadmapTitle: { ru: 'Дорожная карта обучения', ky: 'Окуунун жол картасы', en: 'Study roadmap' },
  roadmapText: {
    ru: 'Нажмите на курс и посмотрите, какие предметы и технологии изучают в этом году.',
    ky: 'Курсту басып, ошол жылы кайсы сабактар жана технологиялар окутуларын көрүңүз.',
    en: 'Click a year to see which subjects and technologies are studied.',
  },
  ctaTitle: { ru: 'Приём заявок открыт', ky: 'Арыз кабыл алуу ачык', en: 'Applications are open' },
  ctaText: {
    ru: 'Оставьте заявку или задайте вопрос — приёмная комиссия свяжется с вами.',
    ky: 'Арыз калтырыңыз же суроо бериңиз — кабыл алуу комиссиясы сиз менен байланышат.',
    en: 'Apply or ask a question and the admissions office will get in touch.',
  },
}

export default function Home() {
  const { t, lang } = useLang()
  const terminalLines = useMemo(() => getTerminalLines(lang), [lang])

  return (
    <>
      <section className="hero">
        <span className="hero__watermark" aria-hidden="true">
          SOFTWARE
        </span>
        <div className="container hero__inner">
          <div className="hero__content">
            <span className="hero__badge">
              {t(TEXT.badge)} · {college.programEn}
            </span>
            <h1>{t(ui.program)}</h1>
            <p className="hero__lead">{t(TEXT.lead)}</p>
            <div className="hero__actions">
              <Link to="/admission" className="btn btn--primary">
                {t(ui.apply)} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/curriculum" className="btn btn--glass">
                {t(ui.curriculum)}
              </Link>
            </div>
          </div>

          <div className="hero__visual">
            <img className="hero__photo" src="/photos/students-group.webp" alt={t(TEXT.heroAlt)} />
            {heroFacts.map((fact, index) => (
              <div key={fact.id} className={`hero__chip hero__chip--${index + 1} glass`}>
                <span className="hero__chip-value">{t(fact.value)}</span>
                <span className="hero__chip-label">{t(fact.label)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.whyTitle)}</h2>
            <p>{t(TEXT.whyText)}</p>
          </div>
          <div className="grid grid--4">
            {reasons.map((reason) => (
              <Card key={reason.id} icon={reason.icon} title={t(reason.title)} text={t(reason.text)} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.liveTitle)}</h2>
            <p>{t(TEXT.liveText)}</p>
          </div>
          <div className="gallery">
            {gallery.map((photo) => (
              <figure key={photo.id} className={`gallery__item gallery__item--${photo.id}`}>
                <img src={photo.src} alt={t(photo.alt)} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.roadmapTitle)}</h2>
            <p>{t(TEXT.roadmapText)}</p>
          </div>
          <Roadmap years={curriculum} technologies={technologies} />
          <Link to="/curriculum" className="home__more">
            {t(ui.allSubjects)} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <div className="cta__panel">
            <div className="cta__content">
              <h2>
                {t(TEXT.ctaTitle)} {t(college.admissionDeadline)}
              </h2>
              <p>{t(TEXT.ctaText)}</p>
              <div className="cta__actions">
                <Link to="/contacts" state={{ topic: 'admission' }} className="btn btn--light">
                  {t(ui.sendApplication)} <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/quiz" className="cta__link">
                  {t(ui.takeQuizLong)}
                </Link>
              </div>
            </div>
            <div className="cta__terminal">
              <Terminal key={lang} lines={terminalLines} title="Hello.java — terminal" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
