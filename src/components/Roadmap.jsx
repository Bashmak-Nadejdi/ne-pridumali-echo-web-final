import { useState } from 'react'
import { Check, Info, ArrowLeft, ArrowRight } from 'lucide-react'
import TechIcon from './TechIcon.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { ui, courseLabel } from '../data/ui.js'
import './Roadmap.css'

const TEXT = {
  choose: { ru: 'Выберите курс', ky: 'Курсту тандаңыз', en: 'Choose a year' },
  studies: { ru: 'Что изучают в этом году', ky: 'Бул жылы эмне окушат', en: 'What you study this year' },
  skills: { ru: 'Чему научишься', ky: 'Эмнени үйрөнөсүң', en: 'What you will learn' },
  tech: { ru: 'Технологии', ky: 'Технологиялар', en: 'Technologies' },
}

export default function Roadmap({ years, technologies }) {
  const { t, lang } = useLang()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const current = years[selectedIndex]
  const currentTech = technologies.filter((tech) => tech.years.includes(current.year))
  const progress = (selectedIndex / (years.length - 1)) * 100

  return (
    <div className="roadmap">
      <div className="roadmap__track">
        <div className="roadmap__line" aria-hidden="true">
          <div className="roadmap__line-fill" style={{ width: `${progress}%` }} />
        </div>
        <ol className="roadmap__stops" role="tablist" aria-label={t(TEXT.choose)}>
          {years.map((item, index) => {
            const state = index === selectedIndex ? 'active' : index < selectedIndex ? 'passed' : 'next'

            return (
              <li key={item.year} className={`roadmap__stop roadmap__stop--${state}`}>
                <button
                  type="button"
                  role="tab"
                  id={`roadmap-tab-${item.year}`}
                  aria-selected={index === selectedIndex}
                  aria-controls="roadmap-panel"
                  className="roadmap__node"
                  onClick={() => setSelectedIndex(index)}
                >
                  <span className="roadmap__number">{item.year}</span>
                  <span className="roadmap__course">{courseLabel(item.year, lang)}</span>
                  <span className="roadmap__title">{t(item.title)}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="roadmap__panel" role="tabpanel" id="roadmap-panel" aria-labelledby={`roadmap-tab-${current.year}`}>
        <div className="roadmap__head">
          <h3>
            {courseLabel(current.year, lang)} · {t(current.title)}
          </h3>
          <p>{t(current.focus)}</p>
          {current.note && (
            <p className="roadmap__note">
              <Info size={16} aria-hidden="true" />
              {t(current.note)}
            </p>
          )}
        </div>

        <div className="roadmap__body">
          <div>
            <h4 className="roadmap__subhead">{t(TEXT.studies)}</h4>
            <div className="roadmap__groups">
              {current.groups.map((group) => (
                <div key={group.id} className="roadmap__group">
                  <p className="roadmap__group-name">{t(group.name)}</p>
                  <ul className="roadmap__subjects">
                    {group.subjects.map((subject) => (
                      <li key={subject.en}>
                        {t(subject)}
                        {lang !== 'en' && <span lang="en">{subject.en}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="roadmap__side">
            <h4 className="roadmap__subhead">{t(TEXT.skills)}</h4>
            <ul className="roadmap__skills">
              {current.skills.map((skill) => (
                <li key={skill.en}>
                  <Check size={16} aria-hidden="true" />
                  {t(skill)}
                </li>
              ))}
            </ul>

            <h4 className="roadmap__subhead">{t(TEXT.tech)}</h4>
            <ul className="roadmap__tech">
              {currentTech.map((tech) => (
                <li key={tech.id}>
                  <TechIcon icon={tech.icon} color={tech.color} size={18} title={t(tech.name)} small />
                  {t(tech.name)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="roadmap__nav">
          <button
            type="button"
            className="btn btn--outline"
            disabled={selectedIndex === 0}
            onClick={() => setSelectedIndex(selectedIndex - 1)}
          >
            <ArrowLeft size={16} aria-hidden="true" /> {selectedIndex > 0 ? courseLabel(years[selectedIndex - 1].year, lang) : t(ui.back)}
          </button>
          <button
            type="button"
            className="btn btn--outline"
            disabled={selectedIndex === years.length - 1}
            onClick={() => setSelectedIndex(selectedIndex + 1)}
          >
            {selectedIndex < years.length - 1 ? courseLabel(years[selectedIndex + 1].year, lang) : t(ui.next)} <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
