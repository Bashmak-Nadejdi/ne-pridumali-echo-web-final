import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone, CalendarDays, ClipboardCheck } from 'lucide-react'
import Logo from './Logo.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'
import SocialIcon from './SocialIcon.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { navLinks, contacts, college, socials } from '../data/site.js'
import { ui } from '../data/ui.js'
import './Header.css'

export default function Header() {
  const { t } = useLang()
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
              {t(ui.admissionOpen)} {t(college.admissionDeadline)}
            </span>
            <Link to="/quiz" className="header__top-item header__top-quiz" onClick={closeMenu}>
              <ClipboardCheck size={15} aria-hidden="true" />
              {t(ui.quizTeaser)}
            </Link>
          </div>
          <div className="header__top-right">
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
            <LanguageSwitcher />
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
                  {t(link.label)}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/admission" className="btn btn--primary header__cta" onClick={closeMenu}>
            {t(ui.apply)}
          </Link>
        </nav>

        <ThemeToggle />

        <button
          type="button"
          className="header__burger"
          aria-label={t(isOpen ? ui.closeMenu : ui.openMenu)}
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
