import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'
import { ui } from '../data/ui.js'
import './Logo.css'

export default function Logo({ inverted = false, onClick }) {
  const { t } = useLang()

  return (
    <Link to="/" className={inverted ? 'logo logo--inverted' : 'logo'} aria-label={t(ui.toHome)} onClick={onClick}>
      <span className="logo__mark">E|C</span>
      <span className="logo__text">
        <span className="logo__name">Engineering College</span>
        <span className="logo__program">{t(ui.program)}</span>
      </span>
    </Link>
  )
}
