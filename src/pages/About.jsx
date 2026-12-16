import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { programFacts, studyAreas, graduateSkills, collegeValues } from '../data/about.js'
import './About.css'

const TEXT = {
  title: { ru: 'О направлении', ky: 'Багыт жөнүндө', en: 'About the programme' },
  subtitle: {
    ru: 'Программная инженерия — это не только код. Это умение спроектировать продукт, сделать его в команде и довести до пользователей.',
    ky: 'Программалык инженерия — бул код гана эмес. Бул продуктуну долбоорлоп, командада жасап, колдонуучуларга жеткире билүү.',
    en: 'Software engineering is more than code. It is the skill of designing a product, building it as a team and getting it to users.',
  },
  introTitle: { ru: 'Чему учит направление', ky: 'Багыт эмнеге үйрөтөт', en: 'What the programme teaches' },
  intro1: {
    ru: 'Программный инженер создаёт программы, мобильные приложения и системы для компаний. Он не только пишет код, но и понимает, как устроен компьютер, как защитить данные и как команда доводит продукт до пользователей.',
    ky: 'Программалык инженер компаниялар үчүн программаларды, мобилдик тиркемелерди жана системаларды түзөт. Ал код жазуу менен гана чектелбей, компьютер кантип түзүлгөнүн, маалыматтарды кантип коргоону жана команда продуктуну колдонуучуларга кантип жеткирерин түшүнөт.',
    en: 'A software engineer builds programs, mobile apps and systems for companies. They do more than write code: they understand how computers work, how to protect data and how a team gets a product to its users.',
  },
  intro2: {
    ru: 'Первый курс даёт общеобразовательную базу, английский язык и компьютерную грамотность. Со второго курса начинаются профессиональные предметы: программирование на Java, структуры данных, мобильная разработка, информационная безопасность, AI-инструменты и производственная практика.',
    ky: 'Биринчи курс жалпы билим берүүчү базаны, англис тилин жана компьютердик сабаттуулукту берет. Экинчи курстан кесиптик сабактар башталат: Java тилинде программалоо, маалымат структуралары, мобилдик иштеп чыгуу, маалыматтык коопсуздук, AI-куралдар жана өндүрүштүк практика.',
    en: 'Year one provides a general education base, English and computer literacy. Professional subjects start in year two: Java programming, data structures, mobile development, information security, AI tools and an industrial internship.',
  },
  seePlan: { ru: 'Смотреть учебный план', ky: 'Окуу планын көрүү', en: 'View the curriculum' },
  areasTitle: { ru: 'Что изучают', ky: 'Эмнелерди окушат', en: 'What you study' },
  areasText: {
    ru: 'Профессиональные предметы, из которых складывается профессия разработчика.',
    ky: 'Иштеп чыгуучунун кесибин түзгөн кесиптик сабактар.',
    en: 'The professional subjects that make up a developer’s craft.',
  },
  skillsTitle: { ru: 'Навыки выпускника', ky: 'Бүтүрүүчүнүн көндүмдөрү', en: 'Graduate skills' },
  skillsText: {
    ru: 'Что умеет студент после трёх лет обучения.',
    ky: 'Үч жылдык окуудан кийин студент эмнелерди жасай алат.',
    en: 'What students can do after three years of study.',
  },
  collegeText: {
    ru: 'Направление работает в инженерном колледже E|C в Бишкеке.',
    ky: 'Багыт Бишкектеги E|C инженердик колледжинде иштейт.',
    en: 'The programme is part of E|C Engineering College in Bishkek.',
  },
}

export default function About() {
  const { t } = useLang()

  return (
    <>
      <PageHeader title={TEXT.title} subtitle={TEXT.subtitle} />

      <section className="section">
        <div className="container about-intro">
          <div className="about-intro__text">
            <h2>{t(TEXT.introTitle)}</h2>
            <p>{t(TEXT.intro1)}</p>
            <p>{t(TEXT.intro2)}</p>
            <Link to="/curriculum" className="btn btn--outline">
              {t(TEXT.seePlan)}
            </Link>
          </div>
          <dl className="about-facts">
            {programFacts.map((fact) => (
              <div key={fact.id} className="about-facts__row">
                <dt>{t(fact.label)}</dt>
                <dd>{t(fact.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.areasTitle)}</h2>
            <p>{t(TEXT.areasText)}</p>
          </div>
          <div className="grid grid--4">
            {studyAreas.map((area) => (
              <Card key={area.id} index={area.id - 1} icon={area.icon} title={t(area.title)} text={t(area.text)} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.skillsTitle)}</h2>
            <p>{t(TEXT.skillsText)}</p>
          </div>
          <ul className="skills-list">
            {graduateSkills.map((skill) => (
              <li key={skill.en}>
                <Check size={18} aria-hidden="true" />
                {t(skill)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>E|C Engineering College</h2>
            <p>{t(TEXT.collegeText)}</p>
          </div>
          <div className="grid grid--2">
            {collegeValues.map((item) => (
              <Card key={item.id} title={t(item.title)} text={t(item.text)} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
