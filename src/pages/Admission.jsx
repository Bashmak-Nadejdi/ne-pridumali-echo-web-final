import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Phone, Clock } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Countdown from '../components/Countdown.jsx'
import Accordion from '../components/Accordion.jsx'
import SocialIcon from '../components/SocialIcon.jsx'
import { admissionDeadline, admissionSteps } from '../data/admission.js'
import { programFacts } from '../data/about.js'
import { contacts, socials } from '../data/site.js'
import { faq } from '../data/faq.js'
import './Admission.css'

const messengers = socials.filter((social) => social.id === 'whatsapp' || social.id === 'telegram')

export default function Admission() {
  return (
    <>
      <PageHeader
        title="Поступление"
        subtitle="Как поступить на направление «Программная инженерия»: пять шагов от заявки до первого учебного дня."
      />

      <section className="section">
        <div className="container admission__top">
          <div>
            <h2>Приём заявок открыт</h2>
            <p className="muted">
              Опыт программирования не нужен — обучение начинается с основ. Важнее интерес к технологиям и
              готовность регулярно практиковаться.
            </p>
            <dl className="admission__facts">
              {programFacts.map((fact) => (
                <div key={fact.id} className="admission__fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="admission__side">
            <Countdown date={admissionDeadline} />
            <Link to="/contacts" state={{ topic: 'Поступление' }} className="btn btn--primary admission__apply">
              Оставить заявку <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>Пять шагов к поступлению</h2>
            <p>От первого интереса до первого учебного дня.</p>
          </div>
          <ol className="steps">
            {admissionSteps.map(({ id, icon: Icon, title, text, link }) => (
              <li key={id} className="steps__item">
                <span className="steps__number">{id}</span>
                <span className="steps__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                {link && (
                  <Link to={link.to} state={link.state} className="steps__link">
                    {link.label} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container admission__docs">
          <div>
            <h2>Документы и приёмная комиссия</h2>
            <p className="muted">
              Точный список документов зависит от года поступления — приёмная комиссия назовёт его на консультации.
              Позвоните или напишите, чтобы уточнить.
            </p>
            <ul className="admission__contacts">
              <li>
                <MapPin size={18} aria-hidden="true" />
                {contacts.address}
              </li>
              <li>
                <Phone size={18} aria-hidden="true" />
                <a href={contacts.phoneHref}>{contacts.phone}</a>
              </li>
              <li>
                <Clock size={18} aria-hidden="true" />
                {contacts.hours}
              </li>
            </ul>
            <div className="admission__messengers">
              {messengers.map((social) => (
                <a key={social.id} href={social.href} target="_blank" rel="noreferrer" className="btn btn--outline">
                  <SocialIcon icon={social.icon} size={18} />
                  Написать в {social.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2>Частые вопросы</h2>
            <Accordion items={faq.slice(0, 4)} />
          </div>
        </div>
      </section>
    </>
  )
}
