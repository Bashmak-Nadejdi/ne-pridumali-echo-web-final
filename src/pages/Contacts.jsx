import { useLocation } from 'react-router-dom'
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Accordion from '../components/Accordion.jsx'
import SocialIcon from '../components/SocialIcon.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { contacts, socials } from '../data/site.js'
import { faq } from '../data/faq.js'
import { ui } from '../data/ui.js'
import './Contacts.css'

const contactItems = [
  { id: 'address', icon: MapPin, label: ui.address, value: contacts.address },
  { id: 'phone', icon: Phone, label: ui.phone, value: contacts.phone, href: contacts.phoneHref },
  { id: 'hours', icon: Clock, label: ui.hours, value: contacts.hours },
]

const TEXT = {
  title: { ru: 'Контакты', ky: 'Байланыш', en: 'Contacts' },
  subtitle: {
    ru: 'Вопросы о поступлении и учёбе на направлении — позвоните, напишите или оставьте вопрос через форму.',
    ky: 'Тапшыруу жана багытта окуу тууралуу суроолор боюнча — чалыңыз, жазыңыз же форма аркылуу суроо калтырыңыз.',
    en: 'Questions about admission or studying here? Call, message us or leave a question using the form.',
  },
  map: { ru: 'Карта: как нас найти', ky: 'Карта: бизди кантип табууга болот', en: 'Map: how to find us' },
  openMap: { ru: 'Открыть в Google Картах', ky: 'Google Картадан ачуу', en: 'Open in Google Maps' },
  ask: { ru: 'Задать вопрос', ky: 'Суроо берүү', en: 'Ask a question' },
  reply: {
    ru: 'Ответим на email в течение двух рабочих дней.',
    ky: 'Эки иш күнүнүн ичинде email аркылуу жооп беребиз.',
    en: 'We will reply by email within two working days.',
  },
  faqHint: {
    ru: 'Нажмите на вопрос, чтобы увидеть ответ.',
    ky: 'Жоопту көрүү үчүн суроону басыңыз.',
    en: 'Click a question to see the answer.',
  },
}

export default function Contacts() {
  const { t } = useLang()
  const location = useLocation()
  const initialTopic = location.state?.topic || ''

  return (
    <>
      <PageHeader title={TEXT.title} subtitle={TEXT.subtitle} />

      <section className="section">
        <div className="container contacts">
          <div className="contacts__info">
            <ul className="contacts__list">
              {contactItems.map(({ id, icon: Icon, label, value, href }) => (
                <li key={id} className="contacts__item">
                  <span className="contacts__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <span className="contacts__label">{t(label)}</span>
                    {href ? <a href={href}>{value}</a> : <span>{t(value)}</span>}
                  </div>
                </li>
              ))}
            </ul>

            <ul className="contacts__socials">
              {socials.map((social) => (
                <li key={social.id}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    <SocialIcon icon={social.icon} size={18} />
                    {social.label}: {social.value}
                  </a>
                </li>
              ))}
            </ul>

            <div className="contacts__map">
              <iframe title={t(TEXT.map)} src={contacts.mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <a className="contacts__map-link" href={contacts.mapLink} target="_blank" rel="noreferrer">
              {t(TEXT.openMap)} <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="contacts__form">
            <h2>{t(TEXT.ask)}</h2>
            <p className="muted">{t(TEXT.reply)}</p>
            <ContactForm key={initialTopic} initialTopic={initialTopic} />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="contacts__faq">
            <div className="section__head">
              <h2>{t(ui.faq)}</h2>
              <p>{t(TEXT.faqHint)}</p>
            </div>
            <Accordion items={faq} />
          </div>
        </div>
      </section>
    </>
  )
}
