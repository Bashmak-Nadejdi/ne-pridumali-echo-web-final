import './Card.css'

export default function Card({ icon: Icon, title, text, children }) {
  return (
    <article className="card">
      {Icon && (
        <span className="card__icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.75} />
        </span>
      )}
      <h3 className="card__title">{title}</h3>
      {text && <p className="card__text">{text}</p>}
      {children}
    </article>
  )
}
