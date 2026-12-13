import { Link } from 'react-router-dom'
import './PageHeader.css'

export default function PageHeader({ title, subtitle, crumbs = [] }) {
  return (
    <div className="page-header">
      <div className="container">
        <nav className="page-header__crumbs" aria-label="Навигация">
          <Link to="/">Главная</Link>
          {crumbs.map((crumb) => (
            <span key={crumb.label}>
              <span className="page-header__sep">/</span>
              {crumb.path ? <Link to={crumb.path}>{crumb.label}</Link> : crumb.label}
            </span>
          ))}
          <span className="page-header__sep">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <h1>{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>
    </div>
  )
}
