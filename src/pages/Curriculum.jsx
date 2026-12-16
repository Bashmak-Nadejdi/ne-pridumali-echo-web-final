import PageHeader from '../components/PageHeader.jsx'
import Roadmap from '../components/Roadmap.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { curriculum } from '../data/curriculum.js'
import { technologies } from '../data/technologies.js'
import { courseLabel, pluralRu } from '../data/ui.js'
import './Curriculum.css'

const TEXT = {
  title: { ru: 'Учебный план', ky: 'Окуу планы', en: 'Curriculum' },
  subtitle: {
    ru: 'Предметы направления по курсам. Каждый курс длится учебный год — первый и второй семестр.',
    ky: 'Багыттын сабактары курстар боюнча. Ар бир курс бир окуу жылына созулат — биринчи жана экинчи семестр.',
    en: 'Subjects by year. Each year is one academic year with a first and second semester.',
  },
  roadmapTitle: { ru: 'Дорожная карта обучения', ky: 'Окуунун жол картасы', en: 'Study roadmap' },
  roadmapText: {
    ru: 'Нажмите на курс, чтобы увидеть, что изучают в этом году.',
    ky: 'Ошол жылы эмне окушаарын көрүү үчүн курсту басыңыз.',
    en: 'Click a year to see what is studied that year.',
  },
  allTitle: { ru: 'Все предметы по курсам', ky: 'Курстар боюнча бардык сабактар', en: 'All subjects by year' },
  allText: {
    ru: 'Названия предметов — как в системе онлайн-курсов колледжа.',
    ky: 'Сабактардын аталыштары — колледждин онлайн-курстар системасындагыдай.',
    en: 'Subject names as they appear in the college’s online course system.',
  },
  pending: { ru: 'Программа уточняется', ky: 'Программа такталууда', en: 'Programme being finalised' },
}

function subjectsLabel(count, lang) {
  if (lang === 'en') return `${count} subjects`
  if (lang === 'ky') return `${count} сабак`
  return `${count} ${pluralRu(count, ['предмет', 'предмета', 'предметов'])}`
}

export default function Curriculum() {
  const { t, lang } = useLang()

  return (
    <>
      <PageHeader title={TEXT.title} subtitle={TEXT.subtitle} />

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.roadmapTitle)}</h2>
            <p>{t(TEXT.roadmapText)}</p>
          </div>
          <Roadmap years={curriculum} technologies={technologies} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.allTitle)}</h2>
            <p>{t(TEXT.allText)}</p>
          </div>
          <div className="plan">
            {curriculum.map((item) => {
              const subjectCount = item.groups.reduce((sum, group) => sum + group.subjects.length, 0)

              return (
                <div key={item.year} className="plan__course">
                  <div className="plan__head">
                    <h3>{courseLabel(item.year, lang)}</h3>
                    <span className="plan__count">{subjectsLabel(subjectCount, lang)}</span>
                  </div>
                  {item.note && <p className="plan__note">{t(TEXT.pending)}</p>}
                  {item.groups.map((group) => (
                    <div key={group.id} className="plan__group">
                      <p className="plan__group-name">{t(group.name)}</p>
                      <ul>
                        {group.subjects.map((subject) => (
                          <li key={subject.en}>{t(subject)}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
