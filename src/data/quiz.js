export const questions = [
  {
    id: 1,
    trait: { ru: 'Любопытство', ky: 'Кызыгуучулук', en: 'Curiosity' },
    text: {
      ru: 'Что ты делаешь, когда в игре или приложении что-то не работает?',
      ky: 'Оюнда же тиркемеде бир нерсе иштебей калса, эмне кыласың?',
      en: 'What do you do when something in a game or app doesn’t work?',
    },
    options: [
      { text: { ru: 'Пытаюсь понять, почему так происходит', ky: 'Эмне үчүн мындай болуп жатканын түшүнүүгө аракет кылам', en: 'I try to figure out why it happens' }, score: 2 },
      { text: { ru: 'Ищу решение в интернете', ky: 'Интернеттен чечим издейм', en: 'I look for a fix online' }, score: 1 },
      { text: { ru: 'Просто закрываю и забываю', ky: 'Жөн эле жаап, унутуп коём', en: 'I just close it and forget about it' }, score: 0 },
    ],
  },
  {
    id: 2,
    trait: { ru: 'Логика', ky: 'Логика', en: 'Logic' },
    text: {
      ru: 'Как ты относишься к головоломкам и задачам на логику?',
      ky: 'Табышмактарга жана логикалык маселелерге кандай карайсың?',
      en: 'How do you feel about puzzles and logic problems?',
    },
    options: [
      { text: { ru: 'Обожаю, могу сидеть над ними часами', ky: 'Абдан жакшы көрөм, сааттап отура алам', en: 'I love them and can spend hours on them' }, score: 2 },
      { text: { ru: 'Иногда интересно', ky: 'Кээде кызыктуу', en: 'Sometimes they’re interesting' }, score: 1 },
      { text: { ru: 'Скучно', ky: 'Кызыксыз', en: 'Boring' }, score: 0 },
    ],
  },
  {
    id: 3,
    trait: { ru: 'Желание создавать своё', ky: 'Өзүнүкүн түзүү каалоосу', en: 'Drive to create' },
    text: {
      ru: 'Хотел(а) бы ты сделать своё приложение, игру или сайт?',
      ky: 'Өз тиркемеңди, оюнуңду же сайтыңды жасагың келеби?',
      en: 'Would you like to make your own app, game or website?',
    },
    options: [
      { text: { ru: 'Да, у меня уже есть идеи', ky: 'Ооба, менде идеялар бар', en: 'Yes, I already have ideas' }, score: 2 },
      { text: { ru: 'Было бы интересно попробовать', ky: 'Байкап көрсөм кызыктуу болмок', en: 'It would be interesting to try' }, score: 1 },
      { text: { ru: 'Не особо', ky: 'Анчейин эмес', en: 'Not really' }, score: 0 },
    ],
  },
  {
    id: 4,
    trait: { ru: 'Упорство', ky: 'Табандуулук', en: 'Persistence' },
    text: {
      ru: 'Что ты делаешь, если задача не получается с первого раза?',
      ky: 'Маселе биринчи жолу чыкпаса, эмне кыласың?',
      en: 'What do you do if a task doesn’t work out the first time?',
    },
    options: [
      { text: { ru: 'Пробую снова другими способами', ky: 'Башка жолдор менен кайра аракет кылам', en: 'I try again in different ways' }, score: 2 },
      { text: { ru: 'Прошу помощи', ky: 'Жардам сурайм', en: 'I ask for help' }, score: 1 },
      { text: { ru: 'Бросаю', ky: 'Таштап коём', en: 'I give up' }, score: 0 },
    ],
  },
  {
    id: 5,
    trait: { ru: 'Английский язык', ky: 'Англис тили', en: 'English' },
    text: {
      ru: 'Как ты относишься к английскому языку?',
      ky: 'Англис тилине кандай карайсың?',
      en: 'How do you feel about English?',
    },
    options: [
      { text: { ru: 'Нормально, читаю и смотрю что-то на английском', ky: 'Жакшы, англисче окуйм жана көрөм', en: 'Fine, I read and watch things in English' }, score: 2 },
      { text: { ru: 'Знаю базу, готов(а) учить', ky: 'Негизин билем, үйрөнүүгө даярмын', en: 'I know the basics and am ready to learn' }, score: 1 },
      { text: { ru: 'Совсем не моё', ky: 'Такыр меники эмес', en: 'It’s not for me at all' }, score: 0 },
    ],
  },
  {
    id: 6,
    trait: { ru: 'Интерес к устройству вещей', ky: 'Буюмдардын түзүлүшүнө кызыгуу', en: 'Interest in how things work' },
    text: {
      ru: 'Тебе нравится разбираться, как устроены вещи?',
      ky: 'Буюмдар кантип түзүлгөнүн аныктаганды жакшы көрөсүңбү?',
      en: 'Do you like figuring out how things work?',
    },
    options: [
      { text: { ru: 'Да, всегда интересно, что внутри', ky: 'Ооба, ичинде эмне бар экени дайыма кызыктуу', en: 'Yes, I always want to know what’s inside' }, score: 2 },
      { text: { ru: 'Иногда', ky: 'Кээде', en: 'Sometimes' }, score: 1 },
      { text: { ru: 'Главное, чтобы работало', ky: 'Эң негизгиси — иштесе болду', en: 'As long as it works' }, score: 0 },
    ],
  },
  {
    id: 7,
    trait: { ru: 'Умение работать в команде', ky: 'Командада иштей билүү', en: 'Teamwork' },
    text: {
      ru: 'Как ты любишь работать?',
      ky: 'Кантип иштегенди жакшы көрөсүң?',
      en: 'How do you like to work?',
    },
    options: [
      { text: { ru: 'И сам(а), и в команде — зависит от задачи', ky: 'Жалгыз да, командада да — маселеге жараша', en: 'Alone or in a team, depending on the task' }, score: 2 },
      { text: { ru: 'Больше один (одна)', ky: 'Көбүнчө жалгыз', en: 'Mostly on my own' }, score: 1 },
      { text: { ru: 'Не люблю долго сидеть над одной задачей', ky: 'Бир маселенин үстүндө көпкө отурганды жактырбайм', en: 'I don’t like spending long on one task' }, score: 0 },
    ],
  },
]

export const results = [
  {
    minPercent: 70,
    title: { ru: 'Ты прирождённый разработчик!', ky: 'Сен тубаса иштеп чыгуучусуң!', en: 'You’re a born developer!' },
    text: {
      ru: 'У тебя есть любопытство, упорство и логика — главное, что нужно программисту. Ждём тебя на направлении!',
      ky: 'Сенде кызыгуучулук, табандуулук жана логика бар — программистке эң керектүү нерселер. Сени багытта күтөбүз!',
      en: 'You have curiosity, persistence and logic, the main things a programmer needs. We look forward to seeing you!',
    },
  },
  {
    minPercent: 40,
    title: { ru: 'У тебя хороший потенциал', ky: 'Сенин жакшы потенциалың бар', en: 'You have good potential' },
    text: {
      ru: 'Многие сильные разработчики начинали с интереса «попробовать». Приходи на день открытых дверей и посмотри, как мы учимся.',
      ky: 'Көптөгөн күчтүү иштеп чыгуучулар «байкап көрөйүн» деген кызыгуудан башташкан. Ачык эшиктер күнүнө келип, биз кантип окуйбуз, көр.',
      en: 'Many strong developers started out just wanting to give it a try. Come to our open day and see how we study.',
    },
  },
  {
    minPercent: 0,
    title: { ru: 'Попробуй — вдруг понравится', ky: 'Байкап көр — балким жагып калар', en: 'Give it a try, you might like it' },
    text: {
      ru: 'Программирование может удивить. Сделай маленький проект на бесплатном онлайн-курсе и проверь себя.',
      ky: 'Программалоо таң калтырышы мүмкүн. Акысыз онлайн-курста чакан долбоор жасап, өзүңдү текшерип көр.',
      en: 'Programming can surprise you. Build a small project on a free online course and see how you get on.',
    },
  },
]
