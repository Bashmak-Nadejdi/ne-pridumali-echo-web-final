import { siInstagram, siWhatsapp, siTelegram } from 'simple-icons'

export const college = {
  name: 'E|C Engineering College',
  program: { ru: 'Программная инженерия', ky: 'Программалык инженерия', en: 'Software Engineering' },
  programEn: 'Software Engineering',
  admissionDeadline: { ru: 'до 15 июля', ky: '15-июлга чейин', en: 'until 15 July' },
}

export const navLinks = [
  { path: '/about', label: { ru: 'О направлении', ky: 'Багыт жөнүндө', en: 'About' } },
  { path: '/curriculum', label: { ru: 'Учебный план', ky: 'Окуу планы', en: 'Curriculum' } },
  { path: '/technologies', label: { ru: 'Технологии', ky: 'Технологиялар', en: 'Technologies' } },
  { path: '/teachers', label: { ru: 'Преподаватели', ky: 'Мугалимдер', en: 'Teachers' } },
  { path: '/career', label: { ru: 'Карьера', ky: 'Карьера', en: 'Career' } },
  { path: '/projects', label: { ru: 'Проекты', ky: 'Долбоорлор', en: 'Projects' } },
  { path: '/news', label: { ru: 'Новости', ky: 'Жаңылыктар', en: 'News' } },
  { path: '/contacts', label: { ru: 'Контакты', ky: 'Байланыш', en: 'Contacts' } },
]

export const contacts = {
  address: {
    ru: 'г. Бишкек, ул. Сухэ-Батора, 23 (Саякбая Каралаева, 7а/1)',
    ky: 'Бишкек ш., Сүхэ-Батор көч., 23 (Саякбай Каралаев, 7а/1)',
    en: '23 Sukhe-Bator St. (7a/1 Sayakbay Karalaev St.), Bishkek',
  },
  phone: '+996 226 14 22 22',
  phoneHref: 'tel:+996226142222',
  hours: { ru: 'Пн–Пт, 9:00–17:00', ky: 'Дш–Жм, 9:00–17:00', en: 'Mon–Fri, 9:00–17:00' },
  mapSrc: 'https://www.google.com/maps?q=Сухэ-Батора+23,+Бишкек&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Сухэ-Батора+23+Бишкек',
}

export const socials = [
  { id: 'instagram', label: 'Instagram', value: '@engineering.college.la', icon: siInstagram, href: 'https://www.instagram.com/engineering.college.la?gwpx=eXUxbHRteWVhdHNl' },
  { id: 'whatsapp', label: 'WhatsApp', value: '+996 226 14 22 22', icon: siWhatsapp, href: 'https://api.whatsapp.com/send?phone=996226142222' },
  { id: 'telegram', label: 'Telegram', value: '+996 226 14 22 22', icon: siTelegram, href: 'https://t.me/+996226142222' },
]

// TODO: заменить на реальные данные — имена авторов сайта
export const authors = ['Имя Фамилия', 'Имя Фамилия']
