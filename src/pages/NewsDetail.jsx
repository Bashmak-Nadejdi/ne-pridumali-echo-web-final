import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import NewsCard from '../components/NewsCard.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { news, newsCategories } from '../data/news.js'
import { formatDate } from '../utils/formatDate.js'
import './NewsDetail.css'

const NEWS = { ru: 'Новости', ky: 'Жаңылыктар', en: 'News' }

const TEXT = {
  notFound: { ru: 'Новость не найдена', ky: 'Жаңылык табылган жок', en: 'News item not found' },
  notFoundText: {
    ru: 'Такой новости нет или она была удалена.',
    ky: 'Мындай жаңылык жок же ал өчүрүлгөн.',
    en: 'This news item does not exist or has been removed.',
  },
  allNews: { ru: 'Все новости', ky: 'Бардык жаңылыктар', en: 'All news' },
  otherNews: { ru: 'Другие новости', ky: 'Башка жаңылыктар', en: 'More news' },
}

export default function NewsDetail() {
  const { t, lang } = useLang()
  const { id } = useParams()
  const article = news.find((item) => item.id === Number(id))
  const crumbs = [{ label: NEWS, path: '/news' }]

  if (!article) {
    return (
      <>
        <PageHeader title={TEXT.notFound} crumbs={crumbs} />
        <section className="section">
          <div className="container">
            <p>{t(TEXT.notFoundText)}</p>
            <Link to="/news" className="btn btn--outline">
              <ArrowLeft size={16} aria-hidden="true" /> {t(TEXT.allNews)}
            </Link>
          </div>
        </section>
      </>
    )
  }

  const otherNews = news.filter((item) => item.id !== article.id).slice(0, 2)

  return (
    <>
      <PageHeader title={article.title} crumbs={crumbs} />
      <section className="section">
        <div className="container news-detail">
          <article className="news-detail__article">
            <div className="news-detail__meta">
              <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
              <span className="tag">{t(newsCategories[article.category])}</span>
            </div>
            {article.content.map((paragraph) => (
              <p key={paragraph.en}>{t(paragraph)}</p>
            ))}
            <Link to="/news" className="news-detail__back">
              <ArrowLeft size={16} aria-hidden="true" /> {t(TEXT.allNews)}
            </Link>
          </article>

          <aside className="news-detail__aside">
            <h2 className="news-detail__aside-title">{t(TEXT.otherNews)}</h2>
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
