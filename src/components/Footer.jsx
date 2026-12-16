import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock } from 'lucide-react'
import SocialIcon from './SocialIcon.jsx'
import Logo from './Logo.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { navLinks, contacts, socials, authors } from '../data/site.js'
import { ui } from '../data/ui.js'
import './Footer.css'

const year = new Date().getFullYear()

const TEXT = {
  about: {
    ru: 'Направление «Программная инженерия» инженерного колледжа E|C в Бишкеке. Учим создавать программы и мобильные приложения — от первой строчки кода до производственной практики.',
    ky: 'Бишкектеги E|C инженердик колледжинин «Программалык инженерия» багыты. Программаларды жана мобилдик тиркемелерди түзүүнү үйрөтөбүз — коддун биринчи сабынан өндүрүштүк практикага чейин.',
    en: 'The Software Engineering programme at E|C Engineering College in Bishkek. We teach students to build programs and mobile apps, from the first line of code to an industrial internship.',
  },
  sections: { ru: 'Разделы', ky: 'Бөлүмдөр', en: 'Sections' },
  applicants: { ru: 'Абитуриенту', ky: 'Абитуриентке', en: 'For applicants' },
  whatYouStudy: { ru: 'Что изучают по курсам', ky: 'Курстар боюнча эмне окушат', en: 'What you study each year' },
  contacts: { ru: 'Контакты', ky: 'Байланыш', en: 'Contacts' },
  madeBy: { ru: 'Разработано студентами', ky: 'Студенттер иштеп чыккан', en: 'Built by students' },
}

export default function Footer() {
  const { t } = useLang()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <Logo inverted />
          <p>{t(TEXT.about)}</p>
        </div>

        <div>
          <p className="footer__title">{t(TEXT.sections)}</p>
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{t(link.label)}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer__title">{t(TEXT.applicants)}</p>
          <ul className="footer__links">
            <li><Link to="/admission">{t(ui.howToApply)}</Link></li>
            <li><Link to="/contacts" state={{ topic: 'admission' }}>{t(ui.sendApplication)}</Link></li>
            <li><Link to="/quiz">{t(ui.quizName)}</Link></li>
            <li><Link to="/curriculum">{t(TEXT.whatYouStudy)}</Link></li>
            <li><Link to="/contacts">{t(ui.faq)}</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer__title">{t(TEXT.contacts)}</p>
          <ul className="footer__contacts">
            <li><MapPin size={16} aria-hidden="true" />{t(contacts.address)}</li>
            <li><Phone size={16} aria-hidden="true" /><a href={contacts.phoneHref}>{contacts.phone}</a></li>
            <li><Clock size={16} aria-hidden="true" />{t(contacts.hours)}</li>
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
          <span>{t(TEXT.madeBy)}: {authors.join(', ')}</span>
        </div>
      </div>
    </footer>
  )
}
