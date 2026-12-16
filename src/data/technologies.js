import { siOpenjdk, siIntellijidea, siGit, siGithub, siAndroid, siAndroidstudio, siFigma, siBlender, siLinux, siWireshark } from 'simple-icons'
import { Sparkles, FileSpreadsheet } from 'lucide-react'

export const techCategories = [
  { id: 'programming', label: { ru: 'Программирование', ky: 'Программалоо', en: 'Programming' } },
  { id: 'mobile', label: { ru: 'Мобильная разработка', ky: 'Мобилдик иштеп чыгуу', en: 'Mobile development' } },
  { id: 'graphics', label: { ru: 'Графика и мультимедиа', ky: 'Графика жана мультимедиа', en: 'Graphics and multimedia' } },
  { id: 'systems', label: { ru: 'Системы и безопасность', ky: 'Системалар жана коопсуздук', en: 'Systems and security' } },
  { id: 'basics', label: { ru: 'Базовые инструменты', ky: 'Негизги куралдар', en: 'Basic tools' } },
]

// TODO: уточнить у преподавателей, какие именно программы используются на каждом предмете
export const technologies = [
  {
    id: 1, name: 'Java', icon: siOpenjdk, color: '#e76f00', category: 'programming', years: [2, 3], subject: 'Programming Java',
    purpose: {
      ru: 'Основной язык направления: на нём пишут серверные программы, Android-приложения и корпоративные системы.',
      ky: 'Багыттын негизги тили: анда сервердик программалар, Android-тиркемелер жана корпоративдик системалар жазылат.',
      en: 'The core language of the programme, used for server software, Android apps and enterprise systems.',
    },
  },
  {
    id: 2, name: 'IntelliJ IDEA', icon: siIntellijidea, category: 'programming', years: [2, 3], subject: 'Programming Java',
    purpose: {
      ru: 'Среда разработки для Java: подсказывает код, находит ошибки и запускает программу.',
      ky: 'Java үчүн иштеп чыгуу чөйрөсү: кодду сунуштайт, каталарды табат жана программаны иштетет.',
      en: 'A Java IDE that suggests code, finds errors and runs your program.',
    },
  },
  {
    id: 3, name: 'Git', icon: siGit, category: 'programming', years: [2, 3], subject: 'Software Engineering',
    purpose: {
      ru: 'Сохраняет историю изменений кода: можно вернуться к прошлой версии и работать в команде.',
      ky: 'Коддогу өзгөрүүлөрдүн тарыхын сактайт: мурунку версияга кайтып, командада иштесе болот.',
      en: 'Keeps the history of code changes, so you can go back to an earlier version and work as a team.',
    },
  },
  {
    id: 4, name: 'GitHub', icon: siGithub, category: 'programming', years: [2, 3], subject: 'Software Engineering',
    purpose: {
      ru: 'Хранилище проектов в интернете: pull request, код-ревью и портфолио разработчика.',
      ky: 'Интернеттеги долбоорлор сактагычы: pull request, код-ревью жана иштеп чыгуучунун портфолиосу.',
      en: 'Online home for projects: pull requests, code review and a developer portfolio.',
    },
  },
  {
    id: 5, name: { ru: 'AI-ассистенты', ky: 'AI-жардамчылар', en: 'AI assistants' }, icon: Sparkles, color: '#7c3aed', category: 'programming', years: [2, 3], subject: 'AI Tools',
    purpose: {
      ru: 'Нейросети для поиска ошибок, объяснения кода и документации. Учат пользоваться ими с умом.',
      ky: 'Каталарды издөө, кодду жана документацияны түшүндүрүү үчүн нейрон тармактары. Аларды акылга салып колдонууга үйрөтөт.',
      en: 'Neural networks that find bugs and explain code and docs. You learn to use them wisely.',
    },
  },
  {
    id: 6, name: 'Android', icon: siAndroid, color: '#2e9e5b', category: 'mobile', years: [2, 3], subject: 'Mobile App Development',
    purpose: {
      ru: 'Самая популярная мобильная платформа: приложения для миллионов телефонов.',
      ky: 'Эң популярдуу мобилдик платформа: миллиондогон телефондор үчүн тиркемелер.',
      en: 'The most popular mobile platform, with apps for millions of phones.',
    },
  },
  {
    id: 7, name: 'Android Studio', icon: siAndroidstudio, color: '#2e9e5b', category: 'mobile', years: [2, 3], subject: 'Mobile App Development',
    purpose: {
      ru: 'Официальная среда для создания Android-приложений: экраны, эмулятор телефона, сборка.',
      ky: 'Android-тиркемелерди түзүү үчүн расмий чөйрө: экрандар, телефон эмулятору, жыйноо.',
      en: 'The official environment for Android apps: screens, a phone emulator and builds.',
    },
  },
  {
    id: 8, name: 'Figma', icon: siFigma, category: 'graphics', years: [2, 3], subject: 'Computer Graphics and Multimedia',
    purpose: {
      ru: 'Макеты интерфейсов и графика: как будет выглядеть экран приложения до написания кода.',
      ky: 'Интерфейс макеттери жана графика: код жазылганга чейин тиркеменин экраны кандай болорун көрсөтөт.',
      en: 'Interface mock-ups and graphics: what an app screen will look like before any code is written.',
    },
  },
  {
    id: 9, name: 'Blender', icon: siBlender, category: 'graphics', years: [2, 3], subject: 'Computer Graphics and Multimedia',
    purpose: {
      ru: '3D-графика и анимация: модели, сцены и видео для игр и мультимедиа.',
      ky: '3D-графика жана анимация: оюндар жана мультимедиа үчүн моделдер, сахналар жана видео.',
      en: '3D graphics and animation: models, scenes and video for games and multimedia.',
    },
  },
  {
    id: 10, name: 'Linux', icon: siLinux, color: '#333333', category: 'systems', years: [2, 3], subject: 'Computer and Computing Systems Architecture',
    purpose: {
      ru: 'Операционная система серверов: как устроены процессы, файлы и права доступа.',
      ky: 'Серверлердин операциялык системасы: процесстер, файлдар жана кирүү укуктары кантип иштейт.',
      en: 'The operating system of servers: how processes, files and permissions work.',
    },
  },
  {
    id: 11, name: 'Wireshark', icon: siWireshark, category: 'systems', years: [2, 3], subject: 'Information Security',
    purpose: {
      ru: 'Анализ сетевого трафика: видно, какие данные уходят по сети и где они незащищены.',
      ky: 'Тармак трафигин талдоо: тармак аркылуу кандай маалыматтар кетип жатканы жана алар кайсы жерде корголбогону көрүнөт.',
      en: 'Network traffic analysis: see what data travels over the network and where it is unprotected.',
    },
  },
  {
    id: 12, name: { ru: 'Документы и таблицы', ky: 'Документтер жана таблицалар', en: 'Documents and spreadsheets' }, icon: FileSpreadsheet, color: '#1a7f4b', category: 'basics', years: [1], subject: 'Fundamentals of Computer Literacy',
    purpose: {
      ru: 'Текстовые документы, электронные таблицы и презентации — база для учёбы и работы.',
      ky: 'Текст документтери, электрондук таблицалар жана презентациялар — окуу жана иш үчүн негиз.',
      en: 'Text documents, spreadsheets and presentations: the basics for study and work.',
    },
  },
]
