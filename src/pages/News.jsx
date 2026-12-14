import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import NewsCard from '../components/NewsCard.jsx'
import { news } from '../data/news.js'

const ALL = 'Все'

export default function News() {
  const [category, setCategory] = useState(ALL)

  const categories = [...new Set(news.map((item) => item.category))]
  const sortedNews = [...news].sort((a, b) => b.date.localeCompare(a.date))
  const visibleNews = category === ALL ? sortedNews : sortedNews.filter((item) => item.category === category)

  return (
    <>
      <PageHeader title="Новости и события" subtitle="Хакатоны, лекции, достижения студентов и дни открытых дверей." />
      <section className="section">
        <div className="container">
          <CategoryFilter categories={categories} active={category} onChange={setCategory} allLabel={ALL} />
          <div className="grid grid--2">
            {visibleNews.map((item) => (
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
        </div>
      </section>
    </>
  )
}
