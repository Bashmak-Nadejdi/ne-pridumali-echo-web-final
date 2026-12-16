import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock } from 'lucide-react'
import SocialIcon from './SocialIcon.jsx'
import Logo from './Logo.jsx'
import { navLinks, contacts, socials, authors } from '../data/site.js'
import './Footer.css'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <Logo inverted />
          <p>
            Направление «Программная инженерия» инженерного колледжа E|C в Бишкеке. Учим создавать
            программы и мобильные приложения — от первой строчки кода до производственной практики.
          </p>
        </div>

        <div>
          <p className="footer__title">Разделы</p>
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer__title">Абитуриенту</p>
          <ul className="footer__links">
            <li><Link to="/admission">Как поступить</Link></li>
            <li><Link to="/contacts" state={{ topic: 'Поступление' }}>Подать заявку</Link></li>
            <li><Link to="/quiz">Тест «Подходит ли тебе программирование?»</Link></li>
            <li><Link to="/curriculum">Что изучают по курсам</Link></li>
            <li><Link to="/contacts">Частые вопросы</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer__title">Контакты</p>
          <ul className="footer__contacts">
            <li><MapPin size={16} aria-hidden="true" />{contacts.address}</li>
            <li><Phone size={16} aria-hidden="true" /><a href={contacts.phoneHref}>{contacts.phone}</a></li>
            <li><Clock size={16} aria-hidden="true" />{contacts.hours}</li>
          </ul>
          <ul className="footer__socials">
            {socials.map((social) => (
              <li key={social.id}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  <SocialIcon icon={social.icon} />
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {year} E|C Engineering College</span>
          <span>Разработано студентами: {authors.join(', ')}</span>
        </div>
      </div>
    </footer>
  )
}
