import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Phone, Clock } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Countdown from '../components/Countdown.jsx'
import Accordion from '../components/Accordion.jsx'
import SocialIcon from '../components/SocialIcon.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { admissionDeadline, admissionSteps } from '../data/admission.js'
import { programFacts } from '../data/about.js'
import { contacts, socials } from '../data/site.js'
import { faq } from '../data/faq.js'
import { ui, writeIn } from '../data/ui.js'
import './Admission.css'

const messengers = socials.filter((social) => social.id === 'whatsapp' || social.id === 'telegram')

const TEXT = {
  title: { ru: 'Поступление', ky: 'Тапшыруу', en: 'Admission' },
  subtitle: {
    ru: 'Как поступить на направление «Программная инженерия»: пять шагов от заявки до первого учебного дня.',
    ky: '«Программалык инженерия» багытына кантип тапшырса болот: арыздан биринчи окуу күнүнө чейин беш кадам.',
    en: 'How to join the Software Engineering programme: five steps from application to your first day of classes.',
  },
  open: { ru: 'Приём заявок открыт', ky: 'Арыз кабыл алуу ачык', en: 'Applications are open' },
  noExperience: {
    ru: 'Опыт программирования не нужен — обучение начинается с основ. Важнее интерес к технологиям и готовность регулярно практиковаться.',
    ky: 'Программалоо тажрыйбасы керек эмес — окуу негиздерден башталат. Технологияга кызыгуу жана үзгүлтүксүз машыгууга даярдык маанилүүрөөк.',
    en: 'No programming experience needed: we start from the basics. Interest in technology and a willingness to practise regularly matter more.',
  },
  stepsTitle: { ru: 'Пять шагов к поступлению', ky: 'Тапшыруунун беш кадамы', en: 'Five steps to admission' },
  stepsText: {
    ru: 'От первого интереса до первого учебного дня.',
    ky: 'Алгачкы кызыгуудан биринчи окуу күнүнө чейин.',
    en: 'From first interest to your first day of classes.',
  },
  docsTitle: { ru: 'Документы и приёмная комиссия', ky: 'Документтер жана кабыл алуу комиссиясы', en: 'Documents and admissions office' },
  docsText: {
    ru: 'Точный список документов зависит от года поступления — приёмная комиссия назовёт его на консультации. Позвоните или напишите, чтобы уточнить.',
    ky: 'Документтердин так тизмеси тапшыруу жылына жараша болот — кабыл алуу комиссиясы аны кеңеш учурунда айтат. Тактоо үчүн чалыңыз же жазыңыз.',
    en: 'The exact list of documents depends on the admission year; the admissions office will give it to you during your consultation. Call or message us to check.',
  },
}

export default function Admission() {
  const { t, lang } = useLang()

  return (
    <>
      <PageHeader title={TEXT.title} subtitle={TEXT.subtitle} />

      <section className="section">
        <div className="container admission__top">
          <div>
            <h2>{t(TEXT.open)}</h2>
            <p className="muted">{t(TEXT.noExperience)}</p>
            <dl className="admission__facts">
              {programFacts.map((fact) => (
                <div key={fact.id} className="admission__fact">
                  <dt>{t(fact.label)}</dt>
                  <dd>{t(fact.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="admission__side">
            <Countdown date={admissionDeadline} />
            <Link to="/contacts" state={{ topic: 'admission' }} className="btn btn--primary admission__apply">
              {t(ui.leaveApplication)} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2>{t(TEXT.stepsTitle)}</h2>
            <p>{t(TEXT.stepsText)}</p>
          </div>
          <ol className="steps">
            {admissionSteps.map(({ id, icon: Icon, title, text, link }) => (
              <li key={id} className="steps__item">
                <span className="steps__number">{id}</span>
                <span className="steps__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <h3>{t(title)}</h3>
                <p>{t(text)}</p>
                {link && (
                  <Link to={link.to} state={link.state} className="steps__link">
                    {t(link.label)} <ArrowRight size={14} aria-hidden="true" />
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
            <h2>{t(TEXT.docsTitle)}</h2>
            <p className="muted">{t(TEXT.docsText)}</p>
            <ul className="admission__contacts">
              <li>
                <MapPin size={18} aria-hidden="true" />
                {t(contacts.address)}
              </li>
              <li>
                <Phone size={18} aria-hidden="true" />
                <a href={contacts.phoneHref}>{contacts.phone}</a>
              </li>
              <li>
                <Clock size={18} aria-hidden="true" />
                {t(contacts.hours)}
              </li>
            </ul>
            <div className="admission__messengers">
              {messengers.map((social) => (
                <a key={social.id} href={social.href} target="_blank" rel="noreferrer" className="btn btn--outline">
                  <SocialIcon icon={social.icon} size={18} />
                  {writeIn(social.label, lang)}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2>{t(ui.faq)}</h2>
            <Accordion items={faq.slice(0, 4)} />
          </div>
        </div>
      </section>
    </>
  )
}
