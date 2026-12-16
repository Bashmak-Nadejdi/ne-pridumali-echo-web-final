import { useLocation } from 'react-router-dom'
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Accordion from '../components/Accordion.jsx'
import SocialIcon from '../components/SocialIcon.jsx'
import { contacts, socials } from '../data/site.js'
import { faq } from '../data/faq.js'
import './Contacts.css'

const contactItems = [
  { id: 'address', icon: MapPin, label: 'Адрес', value: contacts.address },
  { id: 'phone', icon: Phone, label: 'Телефон', value: contacts.phone, href: contacts.phoneHref },
  { id: 'hours', icon: Clock, label: 'Часы работы', value: contacts.hours },
]

export default function Contacts() {
  const location = useLocation()
  const initialTopic = location.state?.topic || ''

  return (
    <>
      <PageHeader
        title="Контакты"
        subtitle="Вопросы о поступлении и учёбе на направлении — позвоните, напишите или оставьте вопрос через форму."
      />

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
                    <span className="contacts__label">{label}</span>
                    {href ? <a href={href}>{value}</a> : <span>{value}</span>}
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
              <iframe title="Карта: как нас найти" src={contacts.mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <a className="contacts__map-link" href={contacts.mapLink} target="_blank" rel="noreferrer">
              Открыть в Google Картах <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="contacts__form">
            <h2>Задать вопрос</h2>
            <p className="muted">Ответим на email в течение двух рабочих дней.</p>
            <ContactForm key={initialTopic} initialTopic={initialTopic} />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="contacts__faq">
            <div className="section__head">
              <h2>Частые вопросы</h2>
              <p>Нажмите на вопрос, чтобы увидеть ответ.</p>
            </div>
            <Accordion items={faq} />
          </div>
        </div>
      </section>
    </>
  )
}
