import { ClipboardCheck, Send, PhoneCall, FileText, GraduationCap } from 'lucide-react'

// Конец приёма заявок: 15 июля, 23:59 по Бишкеку (UTC+6)
export const admissionDeadline = { month: 7, day: 15 }

export const admissionSteps = [
  {
    id: 1,
    icon: ClipboardCheck,
    title: 'Пройдите тест',
    text: 'По желанию: несколько коротких вопросов помогут понять, подходит ли вам программирование.',
    link: { to: '/quiz', label: 'Пройти тест' },
  },
  {
    id: 2,
    icon: Send,
    title: 'Оставьте заявку',
    text: 'Заполните короткую форму на сайте или напишите нам в WhatsApp или Telegram.',
    link: { to: '/contacts', label: 'Оставить заявку', state: { topic: 'Поступление' } },
  },
  {
    id: 3,
    icon: PhoneCall,
    title: 'Получите консультацию',
    text: 'Приёмная комиссия свяжется с вами, ответит на вопросы и назовёт список документов.',
  },
  {
    id: 4,
    icon: FileText,
    title: 'Подайте документы',
    text: 'Принесите документы в приёмную комиссию колледжа до окончания приёма заявок.',
  },
  {
    id: 5,
    icon: GraduationCap,
    title: 'Начните учёбу',
    text: 'После зачисления — первый курс: общеобразовательная база, английский и компьютерная грамотность.',
  },
]
