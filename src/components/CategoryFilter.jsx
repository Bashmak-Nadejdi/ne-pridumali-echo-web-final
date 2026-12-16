import { useLang } from '../i18n/LanguageContext.jsx'
import { ui } from '../data/ui.js'
import './CategoryFilter.css'

// categories — объект { id: { ru, ky, en } }; 'all' — показать всё
export default function CategoryFilter({ categories, active, onChange }) {
  const { t } = useLang()
  const options = [['all', ui.all], ...Object.entries(categories)]

  return (
    <div className="filter" role="group" aria-label={t(ui.filter)}>
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          className={id === active ? 'filter__btn filter__btn--active' : 'filter__btn'}
          aria-pressed={id === active}
          onClick={() => onChange(id)}
        >
          {t(label)}
        </button>
      ))}
    </div>
  )
}
