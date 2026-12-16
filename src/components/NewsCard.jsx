import { Link } from 'react-router-dom'
import { formatDate } from '../utils/formatDate.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { newsCategories } from '../data/news.js'
import './NewsCard.css'

export default function NewsCard({ id, title, date, category, excerpt }) {
  const { t, lang } = useLang()

  return (
    <article className="news-card">
      <div className="news-card__meta">
        <time dateTime={date}>{formatDate(date, lang)}</time>
        <span className="tag">{t(newsCategories[category])}</span>
      </div>
      <h3 className="news-card__title">
        <Link to={`/news/${id}`}>{t(title)}</Link>
      </h3>
      <p className="news-card__excerpt">{t(excerpt)}</p>
    </article>
  )
}
