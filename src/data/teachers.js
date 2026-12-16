const TEACHER = { ru: 'Преподаватель', ky: 'Мугалим', en: 'Teacher' }
const ENGLISH = { ru: 'Английский язык', ky: 'Англис тили', en: 'English' }

// Имена: «Фамилия Имя». Для английского — латиницей.
export const teachers = [
  {
    id: 0,
    name: { ru: 'Шайдуллаев Нурлан', ky: 'Шайдуллаев Нурлан', en: 'Shaydullaev Nurlan' },
    role: {
      ru: 'Генеральный директор, Инженерный колледж E|C',
      ky: 'Башкы директор, E|C инженердик колледжи',
      en: 'Chief Executive Officer, E|C Engineering College',
    },
    subject: {
      ru: 'Программирование на Java (Programming Java)',
      ky: 'Java тилинде программалоо (Programming Java)',
      en: 'Programming Java',
    },
    bio: '',
    photo: '/teachers/shaydullaev-nurlan.webp',
    leadership: true,
  },
  {
    id: 100,
    name: { ru: 'Доолос Айбек', ky: 'Доолос Айбек', en: 'Doolos Aibek' },
    role: { ru: 'Заместитель директора', ky: 'Директордун орун басары', en: 'Deputy Director' },
    subject: {
      ru: 'Архитектура компьютеров (Computer and Computing Systems Architecture)',
      ky: 'Компьютердин архитектурасы (Computer and Computing Systems Architecture)',
      en: 'Computer and Computing Systems Architecture',
    },
    bio: '',
    photo: '/teachers/doolos-aibek.webp',
    leadership: true,
  },
  {
    id: 101,
    name: { ru: 'Алыкулова Жибек', ky: 'Алыкулова Жибек', en: 'Alykulova Zhibek' },
    role: { ru: 'Завуч', ky: 'Окуу бөлүмүнүн башчысы', en: 'Head of Studies' },
    subject: {
      ru: 'Академический эдвайзер Enactus EC',
      ky: 'Enactus EC академиялык эдвайзери',
      en: 'Academic Advisor, Enactus EC',
    },
    bio: '',
    photo: '/teachers/alykulova-zhibek.webp',
    leadership: true,
  },
  {
    id: 102,
    name: { ru: 'Уйсал Зумрад', ky: 'Уйсал Зумрад', en: 'Uysal Zumrad' },
    role: TEACHER,
    subject: ENGLISH,
    bio: '',
    photo: '/teachers/uysal-zumrad.webp',
  },
  {
    id: 103,
    name: { ru: 'Биилгедиева Жылдыз', ky: 'Биилгедиева Жылдыз', en: 'Biilgedieva Zhyldyz' },
    role: TEACHER,
    subject: ENGLISH,
    bio: '',
    photo: '/teachers/biigeldieva-zhyldyz.webp',
  },
  {
    id: 104,
    name: { ru: 'Бекболотова Мунара', ky: 'Бекболотова Мунара', en: 'Bekbolotova Munara' },
    role: { ru: 'Психолог', ky: 'Психолог', en: 'Psychologist' },
    subject: { ru: 'Преподаватель психологии', ky: 'Психология мугалими', en: 'Psychology teacher' },
    bio: '',
    photo: '/teachers/bekbolotova-munara.webp',
  },
  {
    id: 105,
    name: { ru: 'Бексултанова Нуржан', ky: 'Бексултанова Нуржан', en: 'Beksultanova Nurzhan' },
    role: TEACHER,
    subject: { ru: 'Математика', ky: 'Математика', en: 'Mathematics' },
    bio: '',
    photo: '/teachers/beksultanova-nurzhan.webp',
  },
  {
    id: 106,
    name: { ru: 'Абдылдаев Бактияр', ky: 'Абдылдаев Бактияр', en: 'Abdyldaev Baktiyar' },
    role: TEACHER,
    subject: { ru: 'Физическая культура', ky: 'Дене тарбия', en: 'Physical Education' },
    bio: '',
    photo: '/teachers/abdyldaev-baktiyar.webp',
  },
  {
    id: 2,
    name: { ru: 'Салихар Рамиль', ky: 'Салихар Рамиль', en: 'Salikhar Ramil' },
    role: TEACHER,
    subject: {
      ru: 'Разработка мобильных приложений (Mobile App Development)',
      ky: 'Мобилдик тиркемелерди иштеп чыгуу (Mobile App Development)',
      en: 'Mobile App Development',
    },
    bio: {
      ru: 'Со студентами создаёт мобильные приложения от макета до работающей версии.',
      ky: 'Студенттер менен мобилдик тиркемелерди макеттен иштеген версияга чейин түзөт.',
      en: 'Builds mobile apps with students, from mock-up to working version.',
    },
    photo: '/teachers/salikhar-ramil.webp',
  },
  {
    id: 107,
    name: { ru: 'Уланов Эльдар', ky: 'Уланов Эльдар', en: 'Ulanov Eldar' },
    role: TEACHER,
    subject: 'Web Programming, AI tools',
    bio: '',
    photo: '/teachers/ulanov-eldar.webp',
  },
]
