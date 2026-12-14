import { Smartphone, ShieldCheck, Gamepad2, ListChecks, Image, Library, Calculator, Network } from 'lucide-react'

// TODO: заменить на реальные данные — проекты студентов, авторы и ссылки
export const projects = [
  { id: 1, title: 'Приложение «Расписание группы»', category: 'Мобильные', author: 'Студенты 2 курса', description: 'Мобильное приложение: расписание занятий группы и напоминания о парах.', tech: ['Java', 'Android'], icon: Smartphone },
  { id: 2, title: 'Библиотека колледжа', category: 'Java', author: 'Студенты 2 курса', description: 'Консольная программа учёта книг: поиск, выдача и возврат, хранение данных в файле.', tech: ['Java'], icon: Library },
  { id: 3, title: 'Визуализация сортировок', category: 'Java', author: 'Студент 2 курса', description: 'Программа показывает, как работают сортировки и стек с очередью — проект по структурам данных.', tech: ['Java', 'Data Structures'], icon: ListChecks },
  { id: 4, title: 'Проверка надёжности паролей', category: 'Безопасность', author: 'Студенты 2 курса', description: 'Утилита оценивает пароль и объясняет, как сделать его надёжнее.', tech: ['Java'], icon: ShieldCheck },
  { id: 5, title: 'Мини-игра «Лабиринт»', category: 'Графика и игры', author: 'Студент 2 курса', description: 'Небольшая 2D-игра с уровнями — проект по компьютерной графике.', tech: ['Java', 'Graphics'], icon: Gamepad2 },
  { id: 6, title: 'Анализ домашней сети', category: 'Безопасность', author: 'Студенты 2 курса', description: 'Исследование трафика учебной сети и отчёт о найденных уязвимостях.', tech: ['Wireshark', 'Linux'], icon: Network },
  { id: 7, title: 'Калькулятор стипендии', category: 'Мобильные', author: 'Студент 2 курса', description: 'Мобильное приложение для расчёта среднего балла и стипендии.', tech: ['Java', 'Android'], icon: Calculator },
  { id: 8, title: 'Постер направления', category: 'Графика и игры', author: 'Студенты 2 курса', description: 'Графический постер и короткий видеоролик о направлении для дня открытых дверей.', tech: ['Figma', 'Multimedia'], icon: Image },
]
