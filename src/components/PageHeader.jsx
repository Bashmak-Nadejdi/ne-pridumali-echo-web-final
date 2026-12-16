import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'
import { ui } from '../data/ui.js'
import './PageHeader.css'

export default function PageHeader({ title, subtitle, crumbs = [] }) {
  const { t } = useLang()

  return (
    <div className="page-header">
      <div className="container">
        <nav className="page-header__crumbs" aria-label={t(ui.breadcrumbs)}>
          <Link to="/">{t(ui.home)}</Link>
          {crumbs.map((crumb) => (
            <span key={crumb.path || t(crumb.label)}>
              <span className="page-header__sep">/</span>
              {crumb.path ? <Link to={crumb.path}>{t(crumb.label)}</Link> : t(crumb.label)}
            </span>
          ))}
          <span className="page-header__sep">/</span>
          <span aria-current="page">{t(title)}</span>
        </nav>
        <h1>{t(title)}</h1>
        {subtitle && <p className="page-header__subtitle">{t(subtitle)}</p>}
      </div>
    </div>
  )
}
