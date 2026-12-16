import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Terminal from '../components/Terminal.jsx'
import Card from '../components/Card.jsx'
import Roadmap from '../components/Roadmap.jsx'
import Orbs from '../components/Orbs.jsx'
import Marquee from '../components/Marquee.jsx'
import CountUp from '../components/CountUp.jsx'
import CodePuzzle from '../components/CodePuzzle.jsx'
import useParallax from '../hooks/useParallax.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { heroFacts, reasons, gallery } from '../data/home.js'
import { curriculum } from '../data/curriculum.js'
import { technologies } from '../data/technologies.js'
import { getTerminalLines } from '../data/terminal.js'
import { college } from '../data/site.js'
import { teachers } from '../data/teachers.js'
import { partners } from '../data/career.js'
import { ui, pluralRu } from '../data/ui.js'
import './Home.css'

// Цифры берутся из данных сайта, подписи — с правильным окончанием
const STATS = [
  { id: 'years', value: 3, ru: ['год обучения', 'года обучения', 'лет обучения'], ky: 'жыл окуу', en: 'years of study' },
  { id: 'teachers', value: teachers.length, ru: ['преподаватель', 'преподавателя', 'преподавателей'], ky: 'мугалим', en: 'teachers' },
  { id: 'tech', value: technologies.length, ru: ['технология', 'технологии', 'технологий'], ky: 'технология', en: 'technologies' },
  { id: 'partners', value: partners.length, ru: ['компания-партнёр', 'компании-партнёра', 'компаний-партнёров'], ky: 'өнөктөш компания', en: 'partner companies' },
]

function statLabel(stat, lang) {
  if (lang === 'ru') return pluralRu(stat.value, stat.ru)
  return stat[lang]
}

const BADGE_TEXT = 'SOFTWARE ENGINEERING • E|C COLLEGE • BISHKEK • '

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
  puzzleTitle: { ru: 'Попробуй себя в Java', ky: 'Java тилинде өзүңдү сына', en: 'Try your hand at Java' },
  puzzleText: {
    ru: 'Собери программу из перемешанных строк и запусти её. Три уровня, опыт не нужен.',
    ky: 'Аралаштырылган саптардан программа чогултуп, аны иштет. Үч деңгээл, тажрыйба керек эмес.',
    en: 'Put the shuffled lines in order and run the program. Three levels, no experience needed.',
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
  const heroRef = useRef(null)
  useParallax(heroRef)

  return (
    <>
      <section className="hero" ref={heroRef}>
        <span className="hero__watermark" aria-hidden="true">
          SOFTWARE
        </span>
        <Orbs />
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
            <div className="hero__frame">
              <img className="hero__photo" src="/photos/students-group.webp" alt={t(TEXT.heroAlt)} />
            </div>
            <svg className="hero__badge-ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="hero-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <circle cx="100" cy="100" r="96" />
              <text>
                <textPath href="#hero-ring">{BADGE_TEXT + BADGE_TEXT}</textPath>
              </text>
              <text x="100" y="114" textAnchor="middle" className="hero__badge-mark">
                E|C
              </text>
            </svg>
            {heroFacts.map((fact, index) => (
              <div key={fact.id} className={`hero__chip hero__chip--${index + 1} glass`}>
                <span className="hero__chip-value">{t(fact.value)}</span>
                <span className="hero__chip-label">{t(fact.label)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={technologies} />

      <section className="stats">
        <div className="container stats__grid">
          {STATS.map((stat) => (
            <div key={stat.id} className="stats__item">
              <span className="stats__value">
                <CountUp value={stat.value} />
              </span>
              <span className="stats__label">{statLabel(stat, lang)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.whyTitle)}</h2>
            <p>{t(TEXT.whyText)}</p>
          </div>
          <div className="grid grid--4">
            {reasons.map((reason, index) => (
              <Card key={reason.id} index={index} icon={reason.icon} title={t(reason.title)} text={t(reason.text)} />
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

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.puzzleTitle)}</h2>
            <p>{t(TEXT.puzzleText)}</p>
          </div>
          <CodePuzzle />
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
