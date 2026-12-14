import { Link } from 'react-router-dom'
import { formatDate } from '../utils/formatDate.js'
import './NewsCard.css'

export default function NewsCard({ id, title, date, category, excerpt }) {
  return (
    <article className="news-card">
      <div className="news-card__meta">
        <time dateTime={date}>{formatDate(date)}</time>
        <span className="tag">{category}</span>
      </div>
      <h3 className="news-card__title">
        <Link to={`/news/${id}`}>{title}</Link>
      </h3>
      <p className="news-card__excerpt">{excerpt}</p>
    </article>
  )
}
