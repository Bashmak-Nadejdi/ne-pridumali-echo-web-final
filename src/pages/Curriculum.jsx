import PageHeader from '../components/PageHeader.jsx'
import Roadmap from '../components/Roadmap.jsx'
import { curriculum } from '../data/curriculum.js'
import { technologies } from '../data/technologies.js'
import './Curriculum.css'

export default function Curriculum() {
  return (
    <>
      <PageHeader
        title="Учебный план"
        subtitle="Предметы направления по курсам. Каждый курс длится учебный год — первый и второй семестр."
      />

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Дорожная карта обучения</h2>
            <p>Нажмите на курс, чтобы увидеть, что изучают в этом году.</p>
          </div>
          <Roadmap years={curriculum} technologies={technologies} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>Все предметы по курсам</h2>
            <p>Названия предметов — как в системе онлайн-курсов колледжа.</p>
          </div>
          <div className="plan">
            {curriculum.map((item) => {
              const subjectCount = item.groups.reduce((sum, group) => sum + group.subjects.length, 0)

              return (
                <div key={item.year} className="plan__course">
                  <div className="plan__head">
                    <h3>{item.year} курс</h3>
                    <span className="plan__count">{subjectCount} предметов</span>
                  </div>
                  {item.note && <p className="plan__note">Программа уточняется</p>}
                  {item.groups.map((group) => (
                    <div key={group.name} className="plan__group">
                      <p className="plan__group-name">{group.name}</p>
                      <ul>
                        {group.subjects.map((subject) => (
                          <li key={subject.en}>{subject.ru}</li>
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
