import { Coffee, Smartphone, Languages, Briefcase } from 'lucide-react'

// TODO: уточнить форму обучения и срок приёма заявок
export const heroFacts = [
  { id: 1, value: '3 года', label: 'срок обучения' },
  { id: 2, value: 'Очно', label: 'форма обучения' },
  { id: 3, value: 'до 15 июля', label: 'приём заявок' },
]

export const reasons = [
  {
    id: 1,
    icon: Coffee,
    title: 'Java и структуры данных',
    text: 'Один из самых востребованных языков в мире. На втором курсе — программирование на Java и структуры данных.',
  },
  {
    id: 2,
    icon: Smartphone,
    title: 'Мобильные приложения',
    text: 'Отдельный предмет по разработке мобильных приложений, плюс компьютерная графика и мультимедиа.',
  },
  {
    id: 3,
    icon: Languages,
    title: 'Английский до IELTS',
    text: 'Английский на обоих курсах, на втором — подготовка к IELTS: Listening, Speaking, Reading и Writing.',
  },
  {
    id: 4,
    icon: Briefcase,
    title: 'AI-инструменты и практика',
    text: 'Учат работать с AI-инструментами и проходить производственную практику.',
  },
]
