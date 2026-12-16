// Общие подписи интерфейса на трёх языках: ru — русский, ky — кыргызский, en — английский
export const ui = {
  program: { ru: 'Программная инженерия', ky: 'Программалык инженерия', en: 'Software Engineering' },
  admissionOpen: { ru: 'Приём заявок', ky: 'Арыз кабыл алуу', en: 'Applications open' },
  quizTeaser: {
    ru: 'Тест: подходит ли тебе программирование?',
    ky: 'Тест: программалоо сага ылайыктуубу?',
    en: 'Quiz: is programming right for you?',
  },
  quizName: {
    ru: 'Тест «Подходит ли тебе программирование?»',
    ky: '«Программалоо сага ылайыктуубу?» тести',
    en: 'Quiz “Is programming right for you?”',
  },
  takeQuizLong: {
    ru: 'Пройти тест «Подходит ли тебе программирование?»',
    ky: '«Программалоо сага ылайыктуубу?» тестин тапшыруу',
    en: 'Take the quiz “Is programming right for you?”',
  },
  takeQuiz: { ru: 'Пройти тест', ky: 'Тест тапшыруу', en: 'Take the quiz' },
  apply: { ru: 'Поступить', ky: 'Тапшыруу', en: 'Apply' },
  sendApplication: { ru: 'Подать заявку', ky: 'Арыз берүү', en: 'Submit an application' },
  leaveApplication: { ru: 'Оставить заявку', ky: 'Арыз калтыруу', en: 'Leave an application' },
  howToApply: { ru: 'Как поступить', ky: 'Кантип тапшырса болот', en: 'How to apply' },
  curriculum: { ru: 'Учебный план', ky: 'Окуу планы', en: 'Curriculum' },
  allSubjects: { ru: 'Все предметы по курсам', ky: 'Курстар боюнча бардык сабактар', en: 'All subjects by year' },
  openMenu: { ru: 'Открыть меню', ky: 'Менюну ачуу', en: 'Open menu' },
  closeMenu: { ru: 'Закрыть меню', ky: 'Менюну жабуу', en: 'Close menu' },
  home: { ru: 'Главная', ky: 'Башкы бет', en: 'Home' },
  toHome: { ru: 'На главную', ky: 'Башкы бетке', en: 'Back to home' },
  breadcrumbs: { ru: 'Навигация', ky: 'Навигация', en: 'Breadcrumbs' },
  all: { ru: 'Все', ky: 'Баары', en: 'All' },
  filter: { ru: 'Фильтр по категории', ky: 'Категория боюнча чыпка', en: 'Filter by category' },
  back: { ru: 'Назад', ky: 'Артка', en: 'Back' },
  next: { ru: 'Далее', ky: 'Кийинки', en: 'Next' },
  faq: { ru: 'Частые вопросы', ky: 'Көп берилүүчү суроолор', en: 'Frequently asked questions' },
  address: { ru: 'Адрес', ky: 'Дарек', en: 'Address' },
  phone: { ru: 'Телефон', ky: 'Телефон', en: 'Phone' },
  hours: { ru: 'Часы работы', ky: 'Иш убактысы', en: 'Opening hours' },
  toTop: { ru: 'Наверх', ky: 'Өйдө', en: 'Back to top' },
  showMessengers: {
    ru: 'Написать в WhatsApp или Telegram',
    ky: 'WhatsApp же Telegram аркылуу жазуу',
    en: 'Message us on WhatsApp or Telegram',
  },
  hideMessengers: { ru: 'Скрыть мессенджеры', ky: 'Мессенджерлерди жашыруу', en: 'Hide messengers' },
  themeLight: { ru: 'Светлая тема', ky: 'Жарык тема', en: 'Light theme' },
  themeDark: { ru: 'Тёмная тема', ky: 'Караңгы тема', en: 'Dark theme' },
  enableLight: { ru: 'Включить светлую тему', ky: 'Жарык теманы күйгүзүү', en: 'Switch to light theme' },
  enableDark: { ru: 'Включить тёмную тему', ky: 'Караңгы теманы күйгүзүү', en: 'Switch to dark theme' },
}

// «2 курс» / «2-курс» / «Year 2»
export function courseLabel(year, lang) {
  if (lang === 'en') return `Year ${year}`
  if (lang === 'ky') return `${year}-курс`
  return `${year} курс`
}

// «Написать в WhatsApp» на нужном языке
export function writeIn(name, lang) {
  if (lang === 'en') return `Message us on ${name}`
  if (lang === 'ky') return `${name} аркылуу жазуу`
  return `Написать в ${name}`
}

// Русское склонение: 1 день, 2 дня, 5 дней
export function pluralRu(n, [one, few, many]) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}
