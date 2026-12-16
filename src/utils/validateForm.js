const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\+996\d{9}$/

export function validateForm(values) {
  const errors = {}
  const phone = values.phone.replace(/[\s()-]/g, '')

  if (!values.name.trim()) {
    errors.name = 'Введите имя'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Имя должно быть не короче 2 букв'
  }

  if (!values.email.trim()) {
    errors.email = 'Введите email'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Email должен быть в формате name@example.com'
  }

  if (!phone) {
    errors.phone = 'Введите номер телефона'
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = 'Номер должен быть в формате +996 XXX XXX XXX'
  }

  if (!values.topic) {
    errors.topic = 'Выберите тему вопроса'
  }

  if (!values.message.trim()) {
    errors.message = 'Напишите ваш вопрос'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Вопрос должен быть не короче 10 символов'
  }

  return errors
}
