import './CategoryFilter.css'

export default function CategoryFilter({ categories, active, onChange, allLabel = 'Все' }) {
  const options = [allLabel, ...categories]

  return (
    <div className="filter" role="group" aria-label="Фильтр по категории">
      {options.map((category) => (
        <button
          key={category}
          type="button"
          className={category === active ? 'filter__btn filter__btn--active' : 'filter__btn'}
          aria-pressed={category === active}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
