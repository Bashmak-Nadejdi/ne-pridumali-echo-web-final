import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import NewsCard from '../components/NewsCard.jsx'
import { news } from '../data/news.js'
import { formatDate } from '../utils/formatDate.js'
import './NewsDetail.css'

export default function NewsDetail() {
  const { id } = useParams()
  const article = news.find((item) => item.id === Number(id))

  if (!article) {
    return (
      <>
        <PageHeader title="Новость не найдена" crumbs={[{ label: 'Новости', path: '/news' }]} />
        <section className="section">
          <div className="container">
            <p>Такой новости нет или она была удалена.</p>
            <Link to="/news" className="btn btn--outline">
              <ArrowLeft size={16} aria-hidden="true" /> Все новости
            </Link>
          </div>
        </section>
      </>
    )
  }

  const otherNews = news.filter((item) => item.id !== article.id).slice(0, 2)

  return (
    <>
      <PageHeader title={article.title} crumbs={[{ label: 'Новости', path: '/news' }]} />
      <section className="section">
        <div className="container news-detail">
          <article className="news-detail__article">
            <div className="news-detail__meta">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span className="tag">{article.category}</span>
            </div>
            {article.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link to="/news" className="news-detail__back">
              <ArrowLeft size={16} aria-hidden="true" /> Все новости
            </Link>
          </article>

          <aside className="news-detail__aside">
            <h2 className="news-detail__aside-title">Другие новости</h2>
            <div className="news-detail__list">
              {otherNews.map((item) => (
                <NewsCard
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  date={item.date}
                  category={item.category}
                  excerpt={item.excerpt}
                />
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
