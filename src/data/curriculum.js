// Названия предметов: ru, ky и en (en — как в системе онлайн-курсов колледжа)
const S = {
  literacy: { ru: 'Основы компьютерной грамотности', ky: 'Компьютердик сабаттуулуктун негиздери', en: 'Fundamentals of Computer Literacy' },
  engLS: { ru: 'Английский: аудирование и говорение', ky: 'Англис тили: угуу жана сүйлөө', en: 'English Listening and Speaking' },
  engRW: { ru: 'Английский: чтение и письмо', ky: 'Англис тили: окуу жана жазуу', en: 'English Reading and Writing' },
  math: { ru: 'Математика', ky: 'Математика', en: 'Mathematics' },
  physics: { ru: 'Физика', ky: 'Физика', en: 'Physics' },
  chemistry: { ru: 'Химия', ky: 'Химия', en: 'Chemistry' },
  astronomy: { ru: 'Астрономия', ky: 'Астрономия', en: 'Astronomy' },
  geography: { ru: 'География', ky: 'География', en: 'Geography' },
  kyrgyz: { ru: 'Кыргызский язык', ky: 'Кыргыз тили', en: 'Kyrgyz Language' },
  kyrgyzLit: { ru: 'Кыргызская литература', ky: 'Кыргыз адабияты', en: 'Kyrgyz Literature' },
  historyKg: { ru: 'История Кыргызстана', ky: 'Кыргызстандын тарыхы', en: 'History of Kyrgyzstan' },
  worldHistory: { ru: 'Всемирная история', ky: 'Дүйнө тарыхы', en: 'World History' },
  society: { ru: 'Человек и общество', ky: 'Адам жана коом', en: 'Man and Society' },
  pe: { ru: 'Физическая культура', ky: 'Дене тарбия', en: 'Physical Education' },
  military: { ru: 'Начальная военная подготовка', ky: 'Алгачкы аскердик даярдык', en: 'Basic Military Training' },
  java: { ru: 'Программирование на Java', ky: 'Java тилинде программалоо', en: 'Programming Java' },
  ds: { ru: 'Структуры данных', ky: 'Маалымат структуралары', en: 'Data Structures' },
  se: { ru: 'Программная инженерия', ky: 'Программалык инженерия', en: 'Software Engineering' },
  mobile: { ru: 'Разработка мобильных приложений', ky: 'Мобилдик тиркемелерди иштеп чыгуу', en: 'Mobile App Development' },
  ai: { ru: 'AI-инструменты', ky: 'AI-куралдар', en: 'AI Tools' },
  arch: { ru: 'Архитектура компьютеров и вычислительных систем', ky: 'Компьютерлердин жана эсептөө системаларынын архитектурасы', en: 'Computer and Computing Systems Architecture' },
  security: { ru: 'Информационная безопасность', ky: 'Маалыматтык коопсуздук', en: 'Information Security' },
  graphics: { ru: 'Компьютерная графика и мультимедиа', ky: 'Компьютердик графика жана мультимедиа', en: 'Computer Graphics and Multimedia' },
  proMath: { ru: 'Профессиональная математика', ky: 'Кесиптик математика', en: 'Professional Mathematics' },
  practice: { ru: 'Производственная практика', ky: 'Өндүрүштүк практика', en: 'Industrial Practice' },
  ieltsLS: { ru: 'IELTS: аудирование и говорение', ky: 'IELTS: угуу жана сүйлөө', en: 'IELTS Listening and Speaking' },
  ieltsRW: { ru: 'IELTS: чтение и письмо', ky: 'IELTS: окуу жана жазуу', en: 'IELTS Reading and Writing' },
  generalEng: { ru: 'Общий английский: чтение и письмо', ky: 'Жалпы англис тили: окуу жана жазуу', en: 'General English Reading and Writing' },
  russian: { ru: 'Русский язык', ky: 'Орус тили', en: 'Russian Language' },
  kyrgyzLangLit: { ru: 'Кыргызский язык и литература', ky: 'Кыргыз тили жана адабияты', en: 'Kyrgyz Language and Literature' },
}

const G = {
  it: { ru: 'Информатика', ky: 'Информатика', en: 'Computer science' },
  english: { ru: 'Английский язык', ky: 'Англис тили', en: 'English' },
  sciences: { ru: 'Точные и естественные науки', ky: 'Так жана табигый илимдер', en: 'Maths and sciences' },
  humanities: { ru: 'Кыргызский язык и гуманитарные предметы', ky: 'Кыргыз тили жана гуманитардык сабактар', en: 'Kyrgyz and humanities' },
  physical: { ru: 'Физическая подготовка', ky: 'Дене тарбия', en: 'Physical training' },
  dev: { ru: 'Программирование и разработка', ky: 'Программалоо жана иштеп чыгуу', en: 'Programming and development' },
  systems: { ru: 'Компьютерные системы', ky: 'Компьютердик системалар', en: 'Computer systems' },
  practice: { ru: 'Практика', ky: 'Практика', en: 'Internship' },
  languages: { ru: 'Языки', ky: 'Тилдер', en: 'Languages' },
}

export const curriculum = [
  {
    year: 1,
    title: { ru: 'Фундамент', ky: 'Пайдубал', en: 'Foundation' },
    focus: {
      ru: 'Общеобразовательная база, английский язык и основы компьютерной грамотности. Предметы идут весь учебный год — в первом и втором семестре.',
      ky: 'Жалпы билим берүүчү база, англис тили жана компьютердик сабаттуулуктун негиздери. Сабактар окуу жылы бою — биринчи жана экинчи семестрде өтөт.',
      en: 'A general education base, English and computer literacy basics. Subjects run all year, in both the first and second semester.',
    },
    skills: [
      { ru: 'Уверенно работать с компьютером, документами и таблицами', ky: 'Компьютер, документтер жана таблицалар менен ишенимдүү иштөө', en: 'Work confidently with computers, documents and spreadsheets' },
      { ru: 'Понимать английский на слух и говорить на бытовые темы', ky: 'Англис тилин угуп түшүнүү жана күнүмдүк темаларда сүйлөө', en: 'Understand spoken English and talk about everyday topics' },
      { ru: 'Решать задачи по математике и физике — основа для программирования', ky: 'Математика жана физика боюнча маселелерди чечүү — программалоонун негизи', en: 'Solve maths and physics problems, the foundation for programming' },
    ],
    groups: [
      { id: 'it', name: G.it, subjects: [S.literacy] },
      { id: 'english', name: G.english, subjects: [S.engLS, S.engRW] },
      { id: 'sciences', name: G.sciences, subjects: [S.math, S.physics, S.chemistry, S.astronomy, S.geography] },
      { id: 'humanities', name: G.humanities, subjects: [S.kyrgyz, S.kyrgyzLit, S.historyKg, S.worldHistory, S.society] },
      { id: 'physical', name: G.physical, subjects: [S.pe, S.military] },
    ],
  },
  {
    year: 2,
    title: { ru: 'Профессия', ky: 'Кесип', en: 'Profession' },
    focus: {
      ru: 'Основные профессиональные предметы: программирование на Java, структуры данных, мобильная разработка, информационная безопасность и AI-инструменты. Английский — с подготовкой к IELTS.',
      ky: 'Негизги кесиптик сабактар: Java тилинде программалоо, маалымат структуралары, мобилдик иштеп чыгуу, маалыматтык коопсуздук жана AI-куралдар. Англис тили — IELTSке даярдоо менен.',
      en: 'The core professional subjects: Java programming, data structures, mobile development, information security and AI tools. English with IELTS preparation.',
    },
    skills: [
      { ru: 'Писать программы на Java и использовать структуры данных', ky: 'Java тилинде программа жазуу жана маалымат структураларын колдонуу', en: 'Write Java programs and use data structures' },
      { ru: 'Создавать мобильные приложения', ky: 'Мобилдик тиркемелерди түзүү', en: 'Build mobile apps' },
      { ru: 'Понимать, как устроены компьютер и процесс разработки ПО', ky: 'Компьютер жана ПК иштеп чыгуу процесси кантип түзүлгөнүн түшүнүү', en: 'Understand how computers and the software process work' },
      { ru: 'Защищать данные и знать основы информационной безопасности', ky: 'Маалыматтарды коргоо жана маалыматтык коопсуздуктун негиздерин билүү', en: 'Protect data and know the basics of information security' },
      { ru: 'Использовать AI-инструменты в работе', ky: 'Иште AI-куралдарды колдонуу', en: 'Use AI tools at work' },
    ],
    groups: [
      { id: 'dev', name: G.dev, subjects: [S.java, S.ds, S.se, S.mobile, S.ai] },
      { id: 'systems', name: G.systems, subjects: [S.arch, S.security, S.graphics, S.proMath] },
      { id: 'practice', name: G.practice, subjects: [S.practice] },
      { id: 'languages', name: G.languages, subjects: [S.ieltsLS, S.ieltsRW, S.generalEng, S.russian, S.kyrgyzLangLit] },
    ],
  },
  // TODO: заменить на реальные данные — программа 3 курса (пока повторяет профессиональные предметы 2 курса)
  {
    year: 3,
    title: { ru: 'Углубление', ky: 'Тереңдетүү', en: 'Advanced' },
    note: {
      ru: 'Программа 3 курса уточняется. Продолжаются профессиональные предметы второго курса на более глубоком уровне.',
      ky: '3-курстун программасы такталууда. Экинчи курстун кесиптик сабактары тереңирээк деңгээлде уланат.',
      en: 'The year 3 programme is still being finalised. Second-year professional subjects continue at a deeper level.',
    },
    focus: {
      ru: 'Профессиональные предметы на продвинутом уровне и производственная практика.',
      ky: 'Жогорку деңгээлдеги кесиптик сабактар жана өндүрүштүк практика.',
      en: 'Professional subjects at an advanced level and an industrial internship.',
    },
    skills: [
      { ru: 'Разрабатывать более сложные Java- и мобильные приложения', ky: 'Татаалыраак Java жана мобилдик тиркемелерди иштеп чыгуу', en: 'Build more complex Java and mobile apps' },
      { ru: 'Работать в команде по процессам программной инженерии', ky: 'Программалык инженериянын процесстери боюнча командада иштөө', en: 'Work in a team using software engineering processes' },
      { ru: 'Применять знания на производственной практике', ky: 'Билимди өндүрүштүк практикада колдонуу', en: 'Apply knowledge during an industrial internship' },
    ],
    groups: [
      { id: 'dev', name: G.dev, subjects: [S.java, S.ds, S.se, S.mobile, S.ai] },
      { id: 'systems', name: G.systems, subjects: [S.security, S.graphics] },
      { id: 'practice', name: G.practice, subjects: [S.practice] },
    ],
  },
]
