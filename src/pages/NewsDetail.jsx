import { useParams } from 'react-router-dom'

export default function NewsDetail() {
  const { id } = useParams()

  return (
    <section className="section">
      <div className="container">
        <h1>Новость №{id}</h1>
        <p className="muted">Страница в разработке.</p>
      </div>
    </section>
  )
}
