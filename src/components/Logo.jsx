import { Link } from 'react-router-dom'
import './Logo.css'

export default function Logo({ inverted = false, onClick }) {
  return (
    <Link to="/" className={inverted ? 'logo logo--inverted' : 'logo'} aria-label="На главную" onClick={onClick}>
      <span className="logo__mark">E|C</span>
      <span className="logo__text">
        <span className="logo__name">Engineering College</span>
        <span className="logo__program">Программная инженерия</span>
      </span>
    </Link>
  )
}
