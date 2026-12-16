const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\+996\d{9}$/

const MESSAGES = {
  nameRequired: { ru: 'Введите имя', ky: 'Атыңызды жазыңыз', en: 'Enter your name' },
  nameShort: { ru: 'Имя должно быть не короче 2 букв', ky: 'Аты 2 тамгадан кыска болбошу керек', en: 'Name must be at least 2 letters' },
  emailRequired: { ru: 'Введите email', ky: 'Email жазыңыз', en: 'Enter your email' },
  emailFormat: { ru: 'Email должен быть в формате name@example.com', ky: 'Email name@example.com форматында болушу керек', en: 'Email must look like name@example.com' },
  phoneRequired: { ru: 'Введите номер телефона', ky: 'Телефон номериңизди жазыңыз', en: 'Enter your phone number' },
  phoneFormat: { ru: 'Номер должен быть в формате +996 XXX XXX XXX', ky: 'Номер +996 XXX XXX XXX форматында болушу керек', en: 'Number must be in the format +996 XXX XXX XXX' },
  topicRequired: { ru: 'Выберите тему вопроса', ky: 'Суроонун темасын тандаңыз', en: 'Choose a topic' },
  messageRequired: { ru: 'Напишите ваш вопрос', ky: 'Сурооңузду жазыңыз', en: 'Write your question' },
  messageShort: { ru: 'Вопрос должен быть не короче 10 символов', ky: 'Суроо 10 белгиден кыска болбошу керек', en: 'Question must be at least 10 characters' },
}

export function validateForm(values, lang = 'ru') {
  const errors = {}
  const phone = values.phone.replace(/[\s()-]/g, '')
  const msg = (key) => MESSAGES[key][lang] ?? MESSAGES[key].ru

  if (!values.name.trim()) {
    errors.name = msg('nameRequired')
  } else if (values.name.trim().length < 2) {
    errors.name = msg('nameShort')
  }

  if (!values.email.trim()) {
    errors.email = msg('emailRequired')
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = msg('emailFormat')
  }

  if (!phone) {
    errors.phone = msg('phoneRequired')
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = msg('phoneFormat')
  }

  if (!values.topic) {
    errors.topic = msg('topicRequired')
  }

  if (!values.message.trim()) {
    errors.message = msg('messageRequired')
  } else if (values.message.trim().length < 10) {
    errors.message = msg('messageShort')
  }

  return errors
}
