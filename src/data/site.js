export const college = {
  name: 'E|C Engineering College',
  program: 'Программная инженерия',
  programEn: 'Software Engineering',
  admissionDeadline: 'до 15 июля',
}

export const navLinks = [
  { path: '/about', label: 'О направлении' },
  { path: '/curriculum', label: 'Учебный план' },
  { path: '/technologies', label: 'Технологии' },
  { path: '/teachers', label: 'Преподаватели' },
  { path: '/career', label: 'Карьера' },
  { path: '/projects', label: 'Проекты' },
  { path: '/news', label: 'Новости' },
  { path: '/contacts', label: 'Контакты' },
]

import { siInstagram, siWhatsapp, siTelegram } from 'simple-icons'

export const contacts = {
  address: 'г. Бишкек, ул. Сухэ-Батора, 23 (Саякбая Каралаева, 7а/1)',
  phone: '+996 226 14 22 22',
  phoneHref: 'tel:+996226142222',
  hours: 'Пн–Пт, 9:00–17:00',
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
