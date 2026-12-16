import { Coffee, Smartphone, Languages, Briefcase } from 'lucide-react'

// TODO: уточнить форму обучения и срок приёма заявок
export const heroFacts = [
  {
    id: 1,
    value: { ru: '3 года', ky: '3 жыл', en: '3 years' },
    label: { ru: 'срок обучения', ky: 'окуу мөөнөтү', en: 'of study' },
  },
  {
    id: 2,
    value: { ru: 'Очно', ky: 'Күндүзгү', en: 'Full-time' },
    label: { ru: 'форма обучения', ky: 'окуу формасы', en: 'on campus' },
  },
  {
    id: 3,
    value: { ru: 'до 15 июля', ky: '15-июлга чейин', en: 'by 15 July' },
    label: { ru: 'приём заявок', ky: 'арыз кабыл алуу', en: 'applications' },
  },
]

export const reasons = [
  {
    id: 1,
    icon: Coffee,
    title: { ru: 'Java и структуры данных', ky: 'Java жана маалымат структуралары', en: 'Java and data structures' },
    text: {
      ru: 'Один из самых востребованных языков в мире. На втором курсе — программирование на Java и структуры данных.',
      ky: 'Дүйнөдөгү эң суроо-талаптуу тилдердин бири. Экинчи курста — Java тилинде программалоо жана маалымат структуралары.',
      en: 'One of the most in-demand languages in the world. In the second year: Java programming and data structures.',
    },
  },
  {
    id: 2,
    icon: Smartphone,
    title: { ru: 'Мобильные приложения', ky: 'Мобилдик тиркемелер', en: 'Mobile apps' },
    text: {
      ru: 'Отдельный предмет по разработке мобильных приложений, плюс компьютерная графика и мультимедиа.',
      ky: 'Мобилдик тиркемелерди иштеп чыгуу боюнча өзүнчө сабак, ошондой эле компьютердик графика жана мультимедиа.',
      en: 'A dedicated mobile app development course, plus computer graphics and multimedia.',
    },
  },
  {
    id: 3,
    icon: Languages,
    title: { ru: 'Английский до IELTS', ky: 'IELTSке чейин англис тили', en: 'English up to IELTS' },
    text: {
      ru: 'Английский на обоих курсах, на втором — подготовка к IELTS: Listening, Speaking, Reading и Writing.',
      ky: 'Англис тили эки курста тең, экинчисинде — IELTSке даярдоо: Listening, Speaking, Reading жана Writing.',
      en: 'English in both years; in the second year, IELTS preparation: Listening, Speaking, Reading and Writing.',
    },
  },
  {
    id: 4,
    icon: Briefcase,
    title: { ru: 'AI-инструменты и практика', ky: 'AI-куралдар жана практика', en: 'AI tools and internship' },
    text: {
      ru: 'Учат работать с AI-инструментами и проходить производственную практику.',
      ky: 'AI-куралдар менен иштөөгө үйрөтөт жана өндүрүштүк практикадан өткөрөт.',
      en: 'You learn to work with AI tools and complete an industrial internship.',
    },
  },
]

export const gallery = [
  {
    id: 1,
    src: '/photos/students-laptops.webp',
    alt: {
      ru: 'Двое студентов работают за ноутбуками на диване в холле колледжа',
      ky: 'Эки студент колледждин холлунда диванда ноутбук менен иштеп жатышат',
      en: 'Two students working on laptops on a sofa in the college hall',
    },
  },
  {
    id: 2,
    src: '/photos/student-coding.webp',
    alt: { ru: 'Студент пишет код за ноутбуком', ky: 'Студент ноутбукта код жазып жатат', en: 'A student writing code on a laptop' },
  },
  {
    id: 3,
    src: '/photos/students-class.webp',
    alt: {
      ru: 'Студенты вместе разбирают задачу на паре',
      ky: 'Студенттер сабакта маселени чогуу талдап жатышат',
      en: 'Students working through a task together in class',
    },
  },
  {
    id: 4,
    src: '/photos/student-portrait.webp',
    alt: { ru: 'Студентка с ноутбуком в руках', ky: 'Колунда ноутбугу бар студент кыз', en: 'A student holding a laptop' },
  },
]
