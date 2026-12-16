import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { validateForm } from '../utils/validateForm.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import './ContactForm.css'

const TOPICS = [
  { id: 'admission', label: { ru: 'Поступление', ky: 'Тапшыруу', en: 'Admission' } },
  { id: 'study', label: { ru: 'Учёба на направлении', ky: 'Багытта окуу', en: 'Studying on the programme' } },
  { id: 'partnership', label: { ru: 'Стажировки и партнёрство', ky: 'Стажировкалар жана өнөктөштүк', en: 'Internships and partnership' } },
  { id: 'other', label: { ru: 'Другое', ky: 'Башка', en: 'Other' } },
]

const TEXT = {
  thanks: { ru: 'Спасибо', ky: 'Рахмат', en: 'Thank you' },
  accepted: {
    ru: (email) => `Ваш вопрос принят. Приёмная комиссия ответит на ${email} в течение двух рабочих дней.`,
    ky: (email) => `Сурооңуз кабыл алынды. Кабыл алуу комиссиясы эки иш күнүнүн ичинде ${email} дарегине жооп берет.`,
    en: (email) => `Your question has been received. The admissions office will reply to ${email} within two working days.`,
  },
  askMore: { ru: 'Задать ещё вопрос', ky: 'Дагы суроо берүү', en: 'Ask another question' },
  name: { ru: 'Имя', ky: 'Аты', en: 'Name' },
  phone: { ru: 'Телефон', ky: 'Телефон', en: 'Phone' },
  topic: { ru: 'Тема', ky: 'Тема', en: 'Topic' },
  chooseTopic: { ru: 'Выберите тему', ky: 'Теманы тандаңыз', en: 'Choose a topic' },
  question: { ru: 'Вопрос', ky: 'Суроо', en: 'Question' },
  placeholder: {
    ru: 'Например: какие документы нужны для поступления?',
    ky: 'Мисалы: тапшыруу үчүн кандай документтер керек?',
    en: 'For example: what documents do I need to apply?',
  },
  submit: { ru: 'Отправить вопрос', ky: 'Суроону жөнөтүү', en: 'Send question' },
  consent: {
    ru: 'Нажимая кнопку, вы соглашаетесь, что мы свяжемся с вами по указанным контактам.',
    ky: 'Баскычты басуу менен, биз сиз менен көрсөтүлгөн байланыштар аркылуу байланышабыз деп макулдугуңузду бересиз.',
    en: 'By clicking the button, you agree that we may contact you using the details provided.',
  },
}
const STORAGE_KEY = 'se-questions'

const emptyForm = { name: '', email: '', phone: '', topic: '', message: '' }

function saveQuestion(question) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved, question]))
  } catch {
    return
  }
}

export default function ContactForm({ initialTopic = '' }) {
  const { t, lang } = useLang()
  const [values, setValues] = useState({ ...emptyForm, topic: initialTopic })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSent, setIsSent] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (isSubmitted) {
      setErrors(validateForm(nextValues, lang))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateForm(values, lang)
    setErrors(nextErrors)
    setIsSubmitted(true)

    if (Object.keys(nextErrors).length > 0) return

    saveQuestion({ ...values, date: new Date().toLocaleString('ru-RU') })
    setIsSent(true)
  }

  function handleReset() {
    setValues(emptyForm)
    setErrors({})
    setIsSubmitted(false)
    setIsSent(false)
  }

  if (isSent) {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={40} aria-hidden="true" />
        <h3>{t(TEXT.thanks)}, {values.name.trim()}!</h3>
        <p>{(TEXT.accepted[lang] ?? TEXT.accepted.ru)(values.email.trim())}</p>
        <button type="button" className="btn btn--outline" onClick={handleReset}>
          {t(TEXT.askMore)}
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field label={t(TEXT.name)} name="name" error={errors.name}>
        <input id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={handleChange} placeholder="Айбек" />
      </Field>

      <div className="form__row">
        <Field label="Email" name="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} placeholder="name@example.com" />
        </Field>
        <Field label={t(TEXT.phone)} name="phone" error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={handleChange} placeholder="+996 700 123 456" />
        </Field>
      </div>

      <Field label={t(TEXT.topic)} name="topic" error={errors.topic}>
        <select id="topic" name="topic" value={values.topic} onChange={handleChange}>
          <option value="">{t(TEXT.chooseTopic)}</option>
          {TOPICS.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {t(topic.label)}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t(TEXT.question)} name="message" error={errors.message}>
        <textarea id="message" name="message" rows={5} value={values.message} onChange={handleChange} placeholder={t(TEXT.placeholder)} />
      </Field>

      <button type="submit" className="btn btn--primary form__submit">
        {t(TEXT.submit)}
      </button>
      <p className="form__note">{t(TEXT.consent)}</p>
    </form>
  )
}

function Field({ label, name, error, children }) {
  return (
    <div className={error ? 'form__field form__field--error' : 'form__field'}>
      <label htmlFor={name}>{label}</label>
      {children}
      {error && (
        <span className="form__error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
