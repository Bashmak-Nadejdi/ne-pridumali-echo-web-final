export const newsCategories = {
  events: { ru: 'События', ky: 'Иш-чаралар', en: 'Events' },
  hackathons: { ru: 'Хакатоны', ky: 'Хакатондор', en: 'Hackathons' },
  announcements: { ru: 'Объявления', ky: 'Жарыялар', en: 'Announcements' },
  achievements: { ru: 'Достижения', ky: 'Жетишкендиктер', en: 'Achievements' },
}

// TODO: заменить на реальные данные — новости и события направления
export const news = [
  {
    id: 1,
    title: {
      ru: 'День открытых дверей направления «Программная инженерия»',
      ky: '«Программалык инженерия» багытынын ачык эшиктер күнү',
      en: 'Software Engineering open day',
    },
    date: '2026-12-20',
    category: 'events',
    excerpt: {
      ru: 'Покажем аудитории, проекты студентов и расскажем, как проходит обучение.',
      ky: 'Аудиторияларды, студенттердин долбоорлорун көрсөтүп, окуу кантип өтөрүн айтып беребиз.',
      en: 'We will show you our classrooms and student projects and explain how studying works.',
    },
    content: [
      {
        ru: 'Приглашаем абитуриентов и родителей на день открытых дверей. Вы увидите компьютерные аудитории, познакомитесь с преподавателями и студентами направления.',
        ky: 'Абитуриенттерди жана ата-энелерди ачык эшиктер күнүнө чакырабыз. Компьютер аудиторияларын көрүп, багыттын мугалимдери жана студенттери менен таанышасыз.',
        en: 'We invite applicants and parents to our open day. You will see the computer labs and meet the programme’s teachers and students.',
      },
      {
        ru: 'Студенты второго курса покажут свои проекты: программы на Java и мобильные приложения. Можно будет задать любые вопросы о поступлении и учёбе.',
        ky: 'Экинчи курстун студенттери өз долбоорлорун көрсөтүшөт: Java программалары жана мобилдик тиркемелер. Тапшыруу жана окуу тууралуу каалаган суроону берсеңиз болот.',
        en: 'Second-year students will present their projects: Java programs and mobile apps. You can ask any questions about admission and studies.',
      },
      {
        ru: 'Точное время и место уточняются. Следите за обновлениями на этой странице.',
        ky: 'Так убакыт жана орун такталууда. Ушул беттеги жаңылыктарды көз салып туруңуз.',
        en: 'The exact time and place are still being confirmed. Watch this page for updates.',
      },
    ],
  },
  {
    id: 2,
    title: { ru: 'Студенты провели внутренний хакатон', ky: 'Студенттер ички хакатон өткөрүштү', en: 'Students held an internal hackathon' },
    date: '2026-11-28',
    category: 'hackathons',
    excerpt: {
      ru: '48 часов, команды по 3–4 человека и задачи от преподавателей.',
      ky: '48 саат, 3–4 кишиден турган командалар жана мугалимдерден тапшырмалар.',
      en: '48 hours, teams of 3–4 and challenges set by teachers.',
    },
    content: [
      {
        ru: 'На направлении прошёл внутренний хакатон. Командам нужно было за 48 часов сделать работающий прототип приложения.',
        ky: 'Багытта ички хакатон өттү. Командалар 48 сааттын ичинде тиркеменин иштеген прототибин жасашы керек эле.',
        en: 'The programme held an internal hackathon. Teams had 48 hours to build a working app prototype.',
      },
      {
        ru: 'Лучшие проекты будут доработаны и показаны на дне открытых дверей.',
        ky: 'Эң мыкты долбоорлор өркүндөтүлүп, ачык эшиктер күнүндө көрсөтүлөт.',
        en: 'The best projects will be refined and shown at the open day.',
      },
    ],
  },
  {
    id: 3,
    title: {
      ru: 'Открыт набор в клуб спортивного программирования',
      ky: 'Спорттук программалоо клубуна кабыл алуу ачылды',
      en: 'Competitive programming club now recruiting',
    },
    date: '2026-11-15',
    category: 'announcements',
    excerpt: {
      ru: 'Клуб приглашает студентов 1–2 курсов, которые хотят решать олимпиадные задачи.',
      ky: 'Клуб олимпиадалык маселелерди чечкиси келген 1–2-курстун студенттерин чакырат.',
      en: 'The club invites first- and second-year students who want to solve olympiad problems.',
    },
    content: [
      {
        ru: 'Клуб спортивного программирования приглашает студентов, которые хотят решать алгоритмические задачи и участвовать в олимпиадах.',
        ky: 'Спорттук программалоо клубу алгоритмдик маселелерди чечүүнү жана олимпиадаларга катышууну каалаган студенттерди чакырат.',
        en: 'The competitive programming club invites students who want to solve algorithm problems and take part in olympiads.',
      },
      {
        ru: 'Занятия проходят два раза в неделю. Опыт не обязателен — начнём с основ.',
        ky: 'Сабактар жумасына эки жолу өтөт. Тажрыйба милдеттүү эмес — негиздерден баштайбыз.',
        en: 'Sessions run twice a week. No experience needed: we start with the basics.',
      },
    ],
  },
  {
    id: 4,
    title: {
      ru: 'Команда второго курса прошла на стажировку',
      ky: 'Экинчи курстун командасы стажировкага өттү',
      en: 'Second-year team wins an internship',
    },
    date: '2026-10-30',
    category: 'achievements',
    excerpt: {
      ru: 'Студенты представили своё приложение компании-партнёру колледжа.',
      ky: 'Студенттер өз тиркемесин колледждин өнөктөш компаниясына тааныштырышты.',
      en: 'Students presented their app to one of the college’s partner companies.',
    },
    content: [
      {
        ru: 'Команда студентов второго курса представила мобильное приложение компании-партнёру колледжа. По итогам презентации ребят пригласили на стажировку.',
        ky: 'Экинчи курстун студенттеринин командасы колледждин өнөктөш компаниясына мобилдик тиркемесин тааныштырды. Презентациянын жыйынтыгы боюнча балдар стажировкага чакырылды.',
        en: 'A team of second-year students presented a mobile app to a partner company of the college. After the presentation, they were invited to an internship.',
      },
      {
        ru: 'Подробности проекта — на странице «Проекты студентов».',
        ky: 'Долбоордун чоо-жайы — «Студенттердин долбоорлору» бетинде.',
        en: 'Project details are on the Student projects page.',
      },
    ],
  },
  {
    id: 5,
    title: {
      ru: 'Гостевая лекция: как устроена работа в IT-компании',
      ky: 'Конок лекция: IT-компаниядагы иш кандай уюшулган',
      en: 'Guest lecture: what working at an IT company is like',
    },
    date: '2026-10-12',
    category: 'events',
    excerpt: {
      ru: 'Практикующий разработчик рассказал о code review, Agile и первой работе.',
      ky: 'Практикалык иштеп чыгуучу code review, Agile жана биринчи жумуш тууралуу айтып берди.',
      en: 'A working developer talked about code review, Agile and landing a first job.',
    },
    content: [
      {
        ru: 'На гостевой лекции разработчик из IT-компании рассказал, как проходит рабочий день программиста, что такое code review и как устроены спринты.',
        ky: 'Конок лекцияда IT-компаниянын иштеп чыгуучусу программисттин жумуш күнү кандай өтөрүн, code review деген эмне экенин жана спринттер кантип уюшуларын айтып берди.',
        en: 'At the guest lecture, a developer from an IT company described a programmer’s working day, what code review is and how sprints work.',
      },
      {
        ru: 'Студенты задали много вопросов о собеседованиях и о том, что выучить в первую очередь.',
        ky: 'Студенттер интервьюлар жана биринчи кезекте эмнени үйрөнүү керектиги тууралуу көп суроолорду беришти.',
        en: 'Students asked lots of questions about job interviews and what to learn first.',
      },
    ],
  },
]
