import { Coffee, Smartphone, GitBranch, ShieldCheck, Cpu, Palette, Sparkles, Languages } from 'lucide-react'

// TODO: заменить на реальные данные — уточнить базу поступления, язык обучения и квалификацию
export const programFacts = [
  { id: 1, label: { ru: 'Срок обучения', ky: 'Окуу мөөнөтү', en: 'Duration' }, value: { ru: '3 года', ky: '3 жыл', en: '3 years' } },
  { id: 2, label: { ru: 'Форма обучения', ky: 'Окуу формасы', en: 'Mode of study' }, value: { ru: 'Очная', ky: 'Күндүзгү', en: 'Full-time' } },
  { id: 3, label: { ru: 'Поступление', ky: 'Кабыл алуу', en: 'Entry' }, value: { ru: 'На базе 9 класса', ky: '9-класстын базасында', en: 'After grade 9' } },
  { id: 4, label: { ru: 'Язык обучения', ky: 'Окутуу тили', en: 'Language of study' }, value: { ru: 'Русский', ky: 'Орус тили', en: 'Russian' } },
  { id: 5, label: { ru: 'Квалификация', ky: 'Квалификация', en: 'Qualification' }, value: { ru: 'Техник-программист', ky: 'Техник-программист', en: 'Programming technician' } },
  { id: 6, label: { ru: 'Приём заявок', ky: 'Арыз кабыл алуу', en: 'Applications' }, value: { ru: 'До 15 июля', ky: '15-июлга чейин', en: 'Until 15 July' } },
]

export const studyAreas = [
  {
    id: 1,
    icon: Coffee,
    title: { ru: 'Программирование на Java', ky: 'Java тилинде программалоо', en: 'Java programming' },
    text: {
      ru: 'Основной язык направления: синтаксис, объектно-ориентированное программирование и структуры данных.',
      ky: 'Багыттын негизги тили: синтаксис, объектке багытталган программалоо жана маалымат структуралары.',
      en: 'The core language of the programme: syntax, object-oriented programming and data structures.',
    },
  },
  {
    id: 2,
    icon: Smartphone,
    title: { ru: 'Мобильная разработка', ky: 'Мобилдик иштеп чыгуу', en: 'Mobile development' },
    text: {
      ru: 'Создание мобильных приложений: экраны, логика, работа с данными на телефоне.',
      ky: 'Мобилдик тиркемелерди түзүү: экрандар, логика, телефондогу маалыматтар менен иштөө.',
      en: 'Building mobile apps: screens, logic and working with data on the phone.',
    },
  },
  {
    id: 3,
    icon: GitBranch,
    title: { ru: 'Программная инженерия', ky: 'Программалык инженерия', en: 'Software engineering' },
    text: {
      ru: 'Как устроен процесс разработки ПО: требования, проектирование, командная работа, тестирование.',
      ky: 'Программалык камсыздоону иштеп чыгуу процесси: талаптар, долбоорлоо, командада иштөө, тестирлөө.',
      en: 'How software is made: requirements, design, teamwork and testing.',
    },
  },
  {
    id: 4,
    icon: ShieldCheck,
    title: { ru: 'Информационная безопасность', ky: 'Маалыматтык коопсуздук', en: 'Information security' },
    text: {
      ru: 'Защита данных и систем, основные угрозы и способы им противостоять.',
      ky: 'Маалыматтарды жана системаларды коргоо, негизги коркунучтар жана аларга каршы туруу жолдору.',
      en: 'Protecting data and systems, the main threats and how to counter them.',
    },
  },
  {
    id: 5,
    icon: Cpu,
    title: { ru: 'Архитектура компьютеров', ky: 'Компьютердин архитектурасы', en: 'Computer architecture' },
    text: {
      ru: 'Как устроены компьютер и вычислительные системы — от процессора до операционной системы.',
      ky: 'Компьютер жана эсептөө системалары кантип түзүлгөн — процессордон операциялык системага чейин.',
      en: 'How computers and computing systems work, from the processor to the operating system.',
    },
  },
  {
    id: 6,
    icon: Palette,
    title: { ru: 'Графика и мультимедиа', ky: 'Графика жана мультимедиа', en: 'Graphics and multimedia' },
    text: {
      ru: 'Компьютерная графика, работа с изображениями, звуком и видео.',
      ky: 'Компьютердик графика, сүрөт, үн жана видео менен иштөө.',
      en: 'Computer graphics and working with images, sound and video.',
    },
  },
  {
    id: 7,
    icon: Sparkles,
    title: { ru: 'AI-инструменты', ky: 'AI-куралдар', en: 'AI tools' },
    text: {
      ru: 'Как пользоваться нейросетями в учёбе и разработке — с пониманием, а не вслепую.',
      ky: 'Нейрон тармактарын окууда жана иштеп чыгууда түшүнүп колдонуу, сокур эмес.',
      en: 'How to use neural networks in study and development, with understanding rather than blindly.',
    },
  },
  {
    id: 8,
    icon: Languages,
    title: { ru: 'Английский и IELTS', ky: 'Англис тили жана IELTS', en: 'English and IELTS' },
    text: {
      ru: 'Английский на обоих курсах, на втором — подготовка к экзамену IELTS по всем четырём навыкам.',
      ky: 'Англис тили эки курста тең, экинчисинде — төрт көндүм боюнча IELTS экзаменине даярдоо.',
      en: 'English in both years; in the second year, preparation for all four parts of the IELTS exam.',
    },
  },
]

export const graduateSkills = [
  { ru: 'Писать программы на Java', ky: 'Java тилинде программа жазуу', en: 'Write programs in Java' },
  { ru: 'Выбирать и использовать структуры данных', ky: 'Маалымат структураларын тандоо жана колдонуу', en: 'Choose and use data structures' },
  { ru: 'Создавать мобильные приложения', ky: 'Мобилдик тиркемелерди түзүү', en: 'Build mobile apps' },
  { ru: 'Понимать процесс разработки ПО и работать в команде', ky: 'ПК иштеп чыгуу процессин түшүнүү жана командада иштөө', en: 'Understand the software process and work in a team' },
  { ru: 'Знать основы информационной безопасности', ky: 'Маалыматтык коопсуздуктун негиздерин билүү', en: 'Know the basics of information security' },
  { ru: 'Понимать устройство компьютера и вычислительных систем', ky: 'Компьютер жана эсептөө системаларынын түзүлүшүн түшүнүү', en: 'Understand how computers and computing systems work' },
  { ru: 'Работать с графикой и мультимедиа', ky: 'Графика жана мультимедиа менен иштөө', en: 'Work with graphics and multimedia' },
  { ru: 'Использовать AI-инструменты в работе', ky: 'Иште AI-куралдарды колдонуу', en: 'Use AI tools at work' },
  { ru: 'Сдавать IELTS и читать документацию на английском', ky: 'IELTS тапшыруу жана англис тилиндеги документацияны окуу', en: 'Take IELTS and read documentation in English' },
  { ru: 'Применять знания на производственной практике', ky: 'Билимди өндүрүштүк практикада колдонуу', en: 'Apply knowledge during an industrial internship' },
]

export const collegeValues = [
  {
    id: 1,
    title: { ru: 'Миссия колледжа', ky: 'Колледждин миссиясы', en: 'Mission' },
    text: {
      ru: 'Обучать, поддерживать и вдохновлять новое поколение инженеров. Через практико-ориентированное обучение, наставничество и ценностный подход мы готовим выпускников, способных создавать инновационные и социально значимые решения.',
      ky: 'Инженерлердин жаңы муунун окутуу, колдоо жана шыктандыруу. Практикага багытталган окутуу, насаатчылык жана баалуулуктарга негизделген мамиле аркылуу биз инновациялык жана социалдык маанилүү чечимдерди түзө алган бүтүрүүчүлөрдү даярдайбыз.',
      en: 'To teach, support and inspire a new generation of engineers. Through hands-on learning, mentoring and a values-based approach, we prepare graduates who can create innovative and socially meaningful solutions.',
    },
  },
  {
    id: 2,
    title: { ru: 'Видение', ky: 'Көз караш', en: 'Vision' },
    text: {
      ru: 'Колледж, который узнают по качеству инженерного образования. Открытое и инклюзивное сообщество, где ценят креативность, разнообразие и сотрудничество — основу инноваций и обучения на протяжении всей жизни.',
      ky: 'Инженердик билимдин сапаты менен таанылган колледж. Чыгармачылык, ар түрдүүлүк жана кызматташтык бааланган ачык жана инклюзивдүү коомчулук — инновациялардын жана өмүр бою окуунун негизи.',
      en: 'A college known for the quality of its engineering education. An open and inclusive community that values creativity, diversity and collaboration, the foundation of innovation and lifelong learning.',
    },
  },
]
