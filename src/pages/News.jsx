import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import NewsCard from '../components/NewsCard.jsx'
import { news, newsCategories } from '../data/news.js'

const TEXT = {
  title: { ru: 'Новости и события', ky: 'Жаңылыктар жана иш-чаралар', en: 'News and events' },
  subtitle: {
    ru: 'Хакатоны, лекции, достижения студентов и дни открытых дверей.',
    ky: 'Хакатондор, лекциялар, студенттердин жетишкендиктери жана ачык эшиктер күндөрү.',
    en: 'Hackathons, lectures, student achievements and open days.',
  },
}

export default function News() {
  const [category, setCategory] = useState('all')

  const sortedNews = [...news].sort((a, b) => b.date.localeCompare(a.date))
  const visibleNews = category === 'all' ? sortedNews : sortedNews.filter((item) => item.category === category)

  return (
    <>
      <PageHeader title={TEXT.title} subtitle={TEXT.subtitle} />
      <section className="section">
        <div className="container">
          <CategoryFilter categories={newsCategories} active={category} onChange={setCategory} />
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
