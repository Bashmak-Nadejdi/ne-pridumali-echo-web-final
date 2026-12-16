import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { validateForm } from '../utils/validateForm.js'
import './ContactForm.css'

const TOPICS = ['Поступление', 'Учёба на направлении', 'Стажировки и партнёрство', 'Другое']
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
  const [values, setValues] = useState({ ...emptyForm, topic: initialTopic })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSent, setIsSent] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (isSubmitted) {
      setErrors(validateForm(nextValues))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateForm(values)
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
        <h3>Спасибо, {values.name.trim()}!</h3>
        <p>Ваш вопрос принят. Приёмная комиссия ответит на {values.email.trim()} в течение двух рабочих дней.</p>
        <button type="button" className="btn btn--outline" onClick={handleReset}>
          Задать ещё вопрос
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field label="Имя" name="name" error={errors.name}>
        <input id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={handleChange} placeholder="Айбек" />
      </Field>

      <div className="form__row">
        <Field label="Email" name="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} placeholder="name@example.com" />
        </Field>
        <Field label="Телефон" name="phone" error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={handleChange} placeholder="+996 700 123 456" />
        </Field>
      </div>

      <Field label="Тема" name="topic" error={errors.topic}>
        <select id="topic" name="topic" value={values.topic} onChange={handleChange}>
          <option value="">Выберите тему</option>
          {TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Вопрос" name="message" error={errors.message}>
        <textarea id="message" name="message" rows={5} value={values.message} onChange={handleChange} placeholder="Например: какие документы нужны для поступления?" />
      </Field>

      <button type="submit" className="btn btn--primary form__submit">
        Отправить вопрос
      </button>
      <p className="form__note">Нажимая кнопку, вы соглашаетесь, что мы свяжемся с вами по указанным контактам.</p>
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
