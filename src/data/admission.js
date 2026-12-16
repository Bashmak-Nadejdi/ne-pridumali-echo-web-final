import { ClipboardCheck, Send, PhoneCall, FileText, GraduationCap } from 'lucide-react'

// Конец приёма заявок: 15 июля, 23:59 по Бишкеку (UTC+6)
export const admissionDeadline = { month: 7, day: 15 }

export const admissionSteps = [
  {
    id: 1,
    icon: ClipboardCheck,
    title: { ru: 'Пройдите тест', ky: 'Тест тапшырыңыз', en: 'Take the quiz' },
    text: {
      ru: 'По желанию: несколько коротких вопросов помогут понять, подходит ли вам программирование.',
      ky: 'Каалооңуз боюнча: бир нече кыска суроо программалоо сизге ылайыктуубу же жокпу, түшүнүүгө жардам берет.',
      en: 'Optional: a few short questions will help you see whether programming suits you.',
    },
    link: { to: '/quiz', label: { ru: 'Пройти тест', ky: 'Тест тапшыруу', en: 'Take the quiz' } },
  },
  {
    id: 2,
    icon: Send,
    title: { ru: 'Оставьте заявку', ky: 'Арыз калтырыңыз', en: 'Send an application' },
    text: {
      ru: 'Заполните короткую форму на сайте или напишите нам в WhatsApp или Telegram.',
      ky: 'Сайттагы кыска форманы толтуруңуз же бизге WhatsApp же Telegram аркылуу жазыңыз.',
      en: 'Fill in the short form on the website or message us on WhatsApp or Telegram.',
    },
    link: { to: '/contacts', label: { ru: 'Оставить заявку', ky: 'Арыз калтыруу', en: 'Apply now' }, state: { topic: 'admission' } },
  },
  {
    id: 3,
    icon: PhoneCall,
    title: { ru: 'Получите консультацию', ky: 'Кеңеш алыңыз', en: 'Get advice' },
    text: {
      ru: 'Приёмная комиссия свяжется с вами, ответит на вопросы и назовёт список документов.',
      ky: 'Кабыл алуу комиссиясы сиз менен байланышып, суроолоруңузга жооп берет жана документтердин тизмесин айтат.',
      en: 'The admissions office will contact you, answer your questions and tell you which documents to bring.',
    },
  },
  {
    id: 4,
    icon: FileText,
    title: { ru: 'Подайте документы', ky: 'Документтерди тапшырыңыз', en: 'Submit documents' },
    text: {
      ru: 'Принесите документы в приёмную комиссию колледжа до окончания приёма заявок.',
      ky: 'Арыз кабыл алуу бүткөнгө чейин документтерди колледждин кабыл алуу комиссиясына алып келиңиз.',
      en: 'Bring your documents to the college admissions office before applications close.',
    },
  },
  {
    id: 5,
    icon: GraduationCap,
    title: { ru: 'Начните учёбу', ky: 'Окууну баштаңыз', en: 'Start studying' },
    text: {
      ru: 'После зачисления — первый курс: общеобразовательная база, английский и компьютерная грамотность.',
      ky: 'Кабыл алынгандан кийин — биринчи курс: жалпы билим берүүчү база, англис тили жана компьютердик сабаттуулук.',
      en: 'Once enrolled, year one gives you a general education base, English and computer literacy.',
    },
  },
]
