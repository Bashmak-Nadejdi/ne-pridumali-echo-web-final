import { siOpenjdk, siIntellijidea, siGit, siGithub, siAndroid, siAndroidstudio, siFigma, siBlender, siLinux, siWireshark } from 'simple-icons'
import { Sparkles, FileSpreadsheet } from 'lucide-react'

export const techCategories = ['Программирование', 'Мобильная разработка', 'Графика и мультимедиа', 'Системы и безопасность', 'Базовые инструменты']

// TODO: уточнить у преподавателей, какие именно программы используются на каждом предмете
export const technologies = [
  { id: 1, name: 'Java', icon: siOpenjdk, color: '#e76f00', category: 'Программирование', years: [2, 3], subject: 'Programming Java', purpose: 'Основной язык направления: на нём пишут серверные программы, Android-приложения и корпоративные системы.' },
  { id: 2, name: 'IntelliJ IDEA', icon: siIntellijidea, category: 'Программирование', years: [2, 3], subject: 'Programming Java', purpose: 'Среда разработки для Java: подсказывает код, находит ошибки и запускает программу.' },
  { id: 3, name: 'Git', icon: siGit, category: 'Программирование', years: [2, 3], subject: 'Software Engineering', purpose: 'Сохраняет историю изменений кода: можно вернуться к прошлой версии и работать в команде.' },
  { id: 4, name: 'GitHub', icon: siGithub, category: 'Программирование', years: [2, 3], subject: 'Software Engineering', purpose: 'Хранилище проектов в интернете: pull request, код-ревью и портфолио разработчика.' },
  { id: 5, name: 'AI-ассистенты', icon: Sparkles, color: '#7c3aed', category: 'Программирование', years: [2, 3], subject: 'AI Tools', purpose: 'Нейросети для поиска ошибок, объяснения кода и документации. Учат пользоваться ими с умом.' },
  { id: 6, name: 'Android', icon: siAndroid, color: '#2e9e5b', category: 'Мобильная разработка', years: [2, 3], subject: 'Mobile App Development', purpose: 'Самая популярная мобильная платформа: приложения для миллионов телефонов.' },
  { id: 7, name: 'Android Studio', icon: siAndroidstudio, color: '#2e9e5b', category: 'Мобильная разработка', years: [2, 3], subject: 'Mobile App Development', purpose: 'Официальная среда для создания Android-приложений: экраны, эмулятор телефона, сборка.' },
  { id: 8, name: 'Figma', icon: siFigma, category: 'Графика и мультимедиа', years: [2, 3], subject: 'Computer Graphics and Multimedia', purpose: 'Макеты интерфейсов и графика: как будет выглядеть экран приложения до написания кода.' },
  { id: 9, name: 'Blender', icon: siBlender, category: 'Графика и мультимедиа', years: [2, 3], subject: 'Computer Graphics and Multimedia', purpose: '3D-графика и анимация: модели, сцены и видео для игр и мультимедиа.' },
  { id: 10, name: 'Linux', icon: siLinux, color: '#333333', category: 'Системы и безопасность', years: [2, 3], subject: 'Computer and Computing Systems Architecture', purpose: 'Операционная система серверов: как устроены процессы, файлы и права доступа.' },
  { id: 11, name: 'Wireshark', icon: siWireshark, category: 'Системы и безопасность', years: [2, 3], subject: 'Information Security', purpose: 'Анализ сетевого трафика: видно, какие данные уходят по сети и где они незащищены.' },
  { id: 12, name: 'Документы и таблицы', icon: FileSpreadsheet, color: '#1a7f4b', category: 'Базовые инструменты', years: [1], subject: 'Fundamentals of Computer Literacy', purpose: 'Текстовые документы, электронные таблицы и презентации — база для учёбы и работы.' },
]
