const KY_MONTHS = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь']

export function formatDate(isoDate, lang = 'ru') {
  const [year, month, day] = isoDate.split('-').map(Number)

  // Кыргызскую локаль поддерживают не все браузеры — собираем дату вручную
  if (lang === 'ky') return `${day}-${KY_MONTHS[month - 1]}, ${year}-ж.`

  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString(lang === 'en' ? 'en-GB' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
}
