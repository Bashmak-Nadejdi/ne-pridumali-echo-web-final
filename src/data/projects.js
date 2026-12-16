import { Smartphone, ShieldCheck, Gamepad2, ListChecks, Image, Library, Calculator, Network } from 'lucide-react'

export const projectCategories = {
  mobile: { ru: 'Мобильные', ky: 'Мобилдик', en: 'Mobile' },
  java: { ru: 'Java', ky: 'Java', en: 'Java' },
  security: { ru: 'Безопасность', ky: 'Коопсуздук', en: 'Security' },
  graphics: { ru: 'Графика и игры', ky: 'Графика жана оюндар', en: 'Graphics and games' },
}

const STUDENTS = { ru: 'Студенты 2 курса', ky: '2-курстун студенттери', en: 'Second-year students' }
const STUDENT = { ru: 'Студент 2 курса', ky: '2-курстун студенти', en: 'Second-year student' }

// TODO: заменить на реальные данные — проекты студентов, авторы и ссылки
export const projects = [
  {
    id: 1, category: 'mobile', author: STUDENTS, tech: ['Java', 'Android'], icon: Smartphone,
    title: { ru: 'Приложение «Расписание группы»', ky: '«Топтун сабак жадыбалы» тиркемеси', en: 'Group Timetable app' },
    description: {
      ru: 'Мобильное приложение: расписание занятий группы и напоминания о парах.',
      ky: 'Мобилдик тиркеме: топтун сабак жадыбалы жана сабактар тууралуу эскертмелер.',
      en: 'A mobile app with the group’s class timetable and lesson reminders.',
    },
  },
  {
    id: 2, category: 'java', author: STUDENTS, tech: ['Java'], icon: Library,
    title: { ru: 'Библиотека колледжа', ky: 'Колледждин китепканасы', en: 'College library' },
    description: {
      ru: 'Консольная программа учёта книг: поиск, выдача и возврат, хранение данных в файле.',
      ky: 'Китептерди эсепке алуучу консолдук программа: издөө, берүү жана кайтаруу, маалыматты файлда сактоо.',
      en: 'A console program for tracking books: search, lending and returns, with data stored in a file.',
    },
  },
  {
    id: 3, category: 'java', author: STUDENT, tech: ['Java', 'Data Structures'], icon: ListChecks,
    title: { ru: 'Визуализация сортировок', ky: 'Сорттоону визуализациялоо', en: 'Sorting visualiser' },
    description: {
      ru: 'Программа показывает, как работают сортировки и стек с очередью — проект по структурам данных.',
      ky: 'Программа сорттоолор, стек жана кезек кантип иштээрин көрсөтөт — маалымат структуралары боюнча долбоор.',
      en: 'Shows how sorting algorithms, stacks and queues work. A data structures project.',
    },
  },
  {
    id: 4, category: 'security', author: STUDENTS, tech: ['Java'], icon: ShieldCheck,
    title: { ru: 'Проверка надёжности паролей', ky: 'Сырсөздүн бекемдигин текшерүү', en: 'Password strength checker' },
    description: {
      ru: 'Утилита оценивает пароль и объясняет, как сделать его надёжнее.',
      ky: 'Утилита сырсөздү баалап, аны кантип бекемирээк кылууну түшүндүрөт.',
      en: 'A tool that rates a password and explains how to make it stronger.',
    },
  },
  {
    id: 5, category: 'graphics', author: STUDENT, tech: ['Java', 'Graphics'], icon: Gamepad2,
    title: { ru: 'Мини-игра «Лабиринт»', ky: '«Лабиринт» мини-оюну', en: 'Maze mini-game' },
    description: {
      ru: 'Небольшая 2D-игра с уровнями — проект по компьютерной графике.',
      ky: 'Деңгээлдери бар чакан 2D-оюн — компьютердик графика боюнча долбоор.',
      en: 'A small 2D game with levels. A computer graphics project.',
    },
  },
  {
    id: 6, category: 'security', author: STUDENTS, tech: ['Wireshark', 'Linux'], icon: Network,
    title: { ru: 'Анализ домашней сети', ky: 'Үй тармагын талдоо', en: 'Home network analysis' },
    description: {
      ru: 'Исследование трафика учебной сети и отчёт о найденных уязвимостях.',
      ky: 'Окуу тармагынын трафигин изилдөө жана табылган аялуу жерлер боюнча отчет.',
      en: 'A study of traffic on the training network and a report on the vulnerabilities found.',
    },
  },
  {
    id: 7, category: 'mobile', author: STUDENT, tech: ['Java', 'Android'], icon: Calculator,
    title: { ru: 'Калькулятор стипендии', ky: 'Стипендия калькулятору', en: 'Scholarship calculator' },
    description: {
      ru: 'Мобильное приложение для расчёта среднего балла и стипендии.',
      ky: 'Орточо баалы жана стипендияны эсептөө үчүн мобилдик тиркеме.',
      en: 'A mobile app that calculates your grade average and scholarship.',
    },
  },
  {
    id: 8, category: 'graphics', author: STUDENTS, tech: ['Figma', 'Multimedia'], icon: Image,
    title: { ru: 'Постер направления', ky: 'Багыттын постери', en: 'Programme poster' },
    description: {
      ru: 'Графический постер и короткий видеоролик о направлении для дня открытых дверей.',
      ky: 'Ачык эшиктер күнү үчүн багыт тууралуу графикалык постер жана кыска видеоролик.',
      en: 'A poster and a short video about the programme for the open day.',
    },
  },
]
