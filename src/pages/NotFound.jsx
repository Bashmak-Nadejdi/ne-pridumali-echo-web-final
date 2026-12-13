import { Link } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <p className="not-found__code">404</p>
        <h1>Страница не найдена</h1>
        <p className="muted">Возможно, адрес набран с ошибкой или страница была удалена.</p>
        <pre className="not-found__terminal">
          <code>$ cd {'<'}эта страница{'>'}{'\n'}bash: no such file or directory</code>
        </pre>
        <Link to="/" className="btn btn--primary">
          На главную
        </Link>
      </div>
    </section>
  )
}
