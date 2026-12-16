import { Coffee, Smartphone, Bug, ShieldCheck, Palette, Wrench } from 'lucide-react'

export const professions = [
  {
    id: 1,
    icon: Coffee,
    title: { ru: 'Java-разработчик (junior)', ky: 'Java-иштеп чыгуучу (junior)', en: 'Junior Java developer' },
    text: {
      ru: 'Пишет программы и серверную часть приложений на Java — один из самых востребованных языков.',
      ky: 'Java тилинде программаларды жана тиркемелердин сервердик бөлүгүн жазат — эң суроо-талаптуу тилдердин бири.',
      en: 'Writes programs and app back ends in Java, one of the most in-demand languages.',
    },
  },
  {
    id: 2,
    icon: Smartphone,
    title: { ru: 'Мобильный разработчик', ky: 'Мобилдик иштеп чыгуучу', en: 'Mobile developer' },
    text: {
      ru: 'Создаёт приложения для телефонов: от экранов и логики до публикации в магазине приложений.',
      ky: 'Телефондор үчүн тиркемелерди түзөт: экрандардан жана логикадан баштап тиркемелер дүкөнүнө жарыялоого чейин.',
      en: 'Builds phone apps, from screens and logic to publishing in the app store.',
    },
  },
  {
    id: 3,
    icon: Bug,
    title: { ru: 'Тестировщик (QA)', ky: 'Тестирлөөчү (QA)', en: 'QA tester' },
    text: {
      ru: 'Проверяет программы, находит ошибки до пользователей и описывает их для разработчиков.',
      ky: 'Программаларды текшерет, каталарды колдонуучулардан мурун таап, иштеп чыгуучулар үчүн сүрөттөйт.',
      en: 'Checks software, finds bugs before users do and reports them to developers.',
    },
  },
  {
    id: 4,
    icon: ShieldCheck,
    title: {
      ru: 'Специалист по информационной безопасности (junior)',
      ky: 'Маалыматтык коопсуздук боюнча адис (junior)',
      en: 'Junior information security specialist',
    },
    text: {
      ru: 'Помогает защищать данные и системы компании, следит за уязвимостями.',
      ky: 'Компаниянын маалыматтарын жана системаларын коргоого жардам берет, аялуу жерлерди көзөмөлдөйт.',
      en: 'Helps protect company data and systems and keeps track of vulnerabilities.',
    },
  },
  {
    id: 5,
    icon: Palette,
    title: { ru: 'Специалист по графике и мультимедиа', ky: 'Графика жана мультимедиа адиси', en: 'Graphics and multimedia specialist' },
    text: {
      ru: 'Готовит графику, интерфейсы и мультимедиа-материалы для приложений и сайтов.',
      ky: 'Тиркемелер жана сайттар үчүн графика, интерфейс жана мультимедиа материалдарын даярдайт.',
      en: 'Creates graphics, interfaces and multimedia for apps and websites.',
    },
  },
  {
    id: 6,
    icon: Wrench,
    title: { ru: 'IT-специалист технической поддержки', ky: 'Техникалык колдоо боюнча IT-адис', en: 'IT support specialist' },
    text: {
      ru: 'Настраивает компьютеры и программы, помогает пользователям решать технические проблемы.',
      ky: 'Компьютерлерди жана программаларды орнотот, колдонуучуларга техникалык көйгөйлөрдү чечүүгө жардам берет.',
      en: 'Sets up computers and software and helps users solve technical problems.',
    },
  },
]

export const careerSteps = [
  {
    id: 1,
    title: { ru: 'Портфолио', ky: 'Портфолио', en: 'Portfolio' },
    text: {
      ru: 'На профессиональных предметах студент собирает свои проекты на GitHub: программы и приложения.',
      ky: 'Кесиптик сабактарда студент өз долбоорлорун GitHub’ка чогултат: программалар жана тиркемелер.',
      en: 'In professional courses, students collect their projects on GitHub: programs and apps.',
    },
  },
  {
    id: 2,
    title: { ru: 'Английский и IELTS', ky: 'Англис тили жана IELTS', en: 'English and IELTS' },
    text: {
      ru: 'Английский язык открывает доступ к документации, международным компаниям и удалённой работе.',
      ky: 'Англис тили документацияга, эл аралык компанияларга жана алыстан иштөөгө жол ачат.',
      en: 'English opens the door to documentation, international companies and remote work.',
    },
  },
  {
    id: 3,
    title: { ru: 'Производственная практика', ky: 'Өндүрүштүк практика', en: 'Industrial internship' },
    text: {
      ru: 'Практика в компании: студент работает над реальными задачами вместе со специалистами.',
      ky: 'Компаниядагы практика: студент адистер менен бирге чыныгы маселелердин үстүндө иштейт.',
      en: 'An internship at a company: students work on real tasks alongside professionals.',
    },
  },
  {
    id: 4,
    title: { ru: 'Первая работа', ky: 'Биринчи жумуш', en: 'First job' },
    text: {
      ru: 'После практики выпускник может начать работу junior-специалистом или продолжить учёбу.',
      ky: 'Практикадан кийин бүтүрүүчү junior-адис катары иштей баштайт же окуусун улантат.',
      en: 'After the internship, graduates can start as junior specialists or continue their studies.',
    },
  },
]

// logo — файл в public/partners, url — сайт компании (без url карточка не кликается)
// tile — цвет плашки под логотипом (для белых логотипов и логотипов со своим фоном)
// TODO: добавить логотипы APRD и «Кыргыз Шоколад», ссылки KRJC, CAYU, УТРК, APRD
export const partners = [
  { id: 1, name: 'EPAM', logo: '/partners/epam.webp', url: 'https://www.epam.com' },
  {
    id: 2,
    name: { ru: 'Парк высоких технологий', ky: 'Жогорку технологиялар паркы', en: 'High Technology Park' },
    logo: '/partners/htp.webp',
    tile: '#000088',
    url: 'https://ht.kg',
  },
  { id: 3, name: 'Beeline', logo: '/partners/beeline.webp', url: 'https://beeline.kg' },
  { id: 4, name: 'Bakai Bank', logo: '/partners/bakai.webp', url: 'https://bakai.kg' },
  { id: 5, name: 'Demir Bank', logo: '/partners/demir.webp', url: 'https://demirbank.kg' },
  { id: 6, name: 'Strategeast', logo: '/partners/strategeast.webp', url: 'https://strategeast.org' },
  { id: 7, name: 'KRJC', logo: '/partners/krjc.webp', tile: '#1c3458' },
  { id: 8, name: 'APRD' },
  { id: 9, name: 'CAYU', logo: '/partners/cayu.webp' },
  { id: 10, name: { ru: 'Кыргыз Шоколад', ky: 'Кыргыз Шоколад', en: 'Kyrgyz Chocolate' } },
  { id: 11, name: 'УТРК', logo: '/partners/utrk.webp' },
]
