export const curriculum = [
  {
    year: 1,
    title: 'Фундамент',
    focus: 'Общеобразовательная база, английский язык и основы компьютерной грамотности. Предметы идут весь учебный год — в первом и втором семестре.',
    skills: [
      'Уверенно работать с компьютером, документами и таблицами',
      'Понимать английский на слух и говорить на бытовые темы',
      'Решать задачи по математике и физике — основа для программирования',
    ],
    groups: [
      {
        name: 'Информатика',
        subjects: [{ ru: 'Основы компьютерной грамотности', en: 'Fundamentals of Computer Literacy' }],
      },
      {
        name: 'Английский язык',
        subjects: [
          { ru: 'Английский: аудирование и говорение', en: 'English Listening and Speaking' },
          { ru: 'Английский: чтение и письмо', en: 'English Reading and Writing' },
        ],
      },
      {
        name: 'Точные и естественные науки',
        subjects: [
          { ru: 'Математика', en: 'Mathematics' },
          { ru: 'Физика', en: 'Physics' },
          { ru: 'Химия', en: 'Chemistry' },
          { ru: 'Астрономия', en: 'Astronomy' },
          { ru: 'География', en: 'Geography' },
        ],
      },
      {
        name: 'Кыргызский язык и гуманитарные предметы',
        subjects: [
          { ru: 'Кыргызский язык', en: 'Kyrgyz Language' },
          { ru: 'Кыргызская литература', en: 'Kyrgyz Literature' },
          { ru: 'История Кыргызстана', en: 'History of Kyrgyzstan' },
          { ru: 'Всемирная история', en: 'World History' },
          { ru: 'Человек и общество', en: 'Man and Society' },
        ],
      },
      {
        name: 'Физическая подготовка',
        subjects: [
          { ru: 'Физическая культура', en: 'Physical Education' },
          { ru: 'Начальная военная подготовка', en: 'Basic Military Training' },
        ],
      },
    ],
  },
  {
    year: 2,
    title: 'Профессия',
    focus: 'Основные профессиональные предметы: программирование на Java, структуры данных, мобильная разработка, информационная безопасность и AI-инструменты. Английский — с подготовкой к IELTS.',
    skills: [
      'Писать программы на Java и использовать структуры данных',
      'Создавать мобильные приложения',
      'Понимать, как устроены компьютер и процесс разработки ПО',
      'Защищать данные и знать основы информационной безопасности',
      'Использовать AI-инструменты в работе',
    ],
    groups: [
      {
        name: 'Программирование и разработка',
        subjects: [
          { ru: 'Программирование на Java', en: 'Programming Java' },
          { ru: 'Структуры данных', en: 'Data Structures' },
          { ru: 'Программная инженерия', en: 'Software Engineering' },
          { ru: 'Разработка мобильных приложений', en: 'Mobile App Development' },
          { ru: 'AI-инструменты', en: 'AI Tools' },
        ],
      },
      {
        name: 'Компьютерные системы',
        subjects: [
          { ru: 'Архитектура компьютеров и вычислительных систем', en: 'Computer and Computing Systems Architecture' },
          { ru: 'Информационная безопасность', en: 'Information Security' },
          { ru: 'Компьютерная графика и мультимедиа', en: 'Computer Graphics and Multimedia' },
          { ru: 'Профессиональная математика', en: 'Professional Mathematics' },
        ],
      },
      {
        name: 'Практика',
        subjects: [{ ru: 'Производственная практика', en: 'Industrial Practice' }],
      },
      {
        name: 'Языки',
        subjects: [
          { ru: 'IELTS: аудирование и говорение', en: 'IELTS Listening and Speaking' },
          { ru: 'IELTS: чтение и письмо', en: 'IELTS Reading and Writing' },
          { ru: 'Общий английский: чтение и письмо', en: 'General English Reading and Writing' },
          { ru: 'Русский язык', en: 'Russian Language' },
          { ru: 'Кыргызский язык и литература', en: 'Kyrgyz Language and Literature' },
        ],
      },
    ],
  },
  // TODO: заменить на реальные данные — программа 3 курса (пока повторяет профессиональные предметы 2 курса)
  {
    year: 3,
    title: 'Углубление',
    note: 'Программа 3 курса уточняется. Продолжаются профессиональные предметы второго курса на более глубоком уровне.',
    focus: 'Профессиональные предметы на продвинутом уровне и производственная практика.',
    skills: [
      'Разрабатывать более сложные Java- и мобильные приложения',
      'Работать в команде по процессам программной инженерии',
      'Применять знания на производственной практике',
    ],
    groups: [
      {
        name: 'Программирование и разработка',
        subjects: [
          { ru: 'Программирование на Java', en: 'Programming Java' },
          { ru: 'Структуры данных', en: 'Data Structures' },
          { ru: 'Программная инженерия', en: 'Software Engineering' },
          { ru: 'Разработка мобильных приложений', en: 'Mobile App Development' },
          { ru: 'AI-инструменты', en: 'AI Tools' },
        ],
      },
      {
        name: 'Компьютерные системы',
        subjects: [
          { ru: 'Информационная безопасность', en: 'Information Security' },
          { ru: 'Компьютерная графика и мультимедиа', en: 'Computer Graphics and Multimedia' },
        ],
      },
      {
        name: 'Практика',
        subjects: [{ ru: 'Производственная практика', en: 'Industrial Practice' }],
      },
    ],
  },
]
