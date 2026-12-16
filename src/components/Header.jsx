import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone, CalendarDays, ClipboardCheck } from 'lucide-react'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import SocialIcon from './SocialIcon.jsx'
import { navLinks, contacts, college, socials } from '../data/site.js'
import './Header.css'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  function closeMenu() {
    setIsOpen(false)
  }

  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <header className="header">
      <div className="header__top">
        <div className="container header__top-inner">
          <div className="header__top-group">
            <span className="header__top-item">
              <CalendarDays size={15} aria-hidden="true" />
              Приём заявок {college.admissionDeadline}
            </span>
            <Link to="/quiz" className="header__top-item header__top-quiz" onClick={closeMenu}>
              <ClipboardCheck size={15} aria-hidden="true" />
              Тест: подходит ли тебе программирование?
            </Link>
          </div>
          <div className="header__top-contacts">
            <a className="header__top-item" href={contacts.phoneHref}>
              <Phone size={15} aria-hidden="true" />
              {contacts.phone}
            </a>
            {socials.map((social) => (
              <a
                key={social.id}
                className="header__top-item header__top-social"
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <SocialIcon icon={social.icon} size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container header__main">
        <Logo onClick={closeMenu} />

        <nav className={isOpen ? 'header__nav header__nav--open' : 'header__nav'} id="main-nav">
          <ul className="header__list">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) => (isActive ? 'header__link header__link--active' : 'header__link')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/admission" className="btn btn--primary header__cta" onClick={closeMenu}>
            Поступить
          </Link>
        </nav>

        <ThemeToggle />

        <button
          type="button"
          className="header__burger"
          aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isOpen}
          aria-controls="main-nav"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}
