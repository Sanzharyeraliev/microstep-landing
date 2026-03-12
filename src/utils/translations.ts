export type Language = 'ru' | 'en' | 'kz';

export const translations = {
  ru: {
    // Navbar
    nav: {
      features: 'Возможности',
      howItWorks: 'Как это работает',
      pricing: 'Стоимость',
      faq: 'FAQ',
      cta: 'Скачать приложение',
    },
    // Header
    header: {
      headline: 'Маленькие шаги к большой продуктивности',
      subtitle: 'MicroStep отправляет умные уведомления, которые занимают меньше минуты, но постепенно меняют вашу организованность, знания и самочувствие.',
      reward1: 'Privacy First',
      reward2: 'On-device AI',
      usersDescription: '1000+ пользователей уже с MicroStep',
    },
    // Partners
    partners: {
      title: 'Безопасность и приватность',
    },
    // Features
    features: {
      title: 'Всё необходимое для продуктивности',
      subtitle: 'MicroStep объединяет умные уведомления, очистку файлов, обучение и заботу о себе в одном приложении',
      cards: [
        {
          title: 'Умные уведомления',
          subtitle: 'Каждое уведомление занимает меньше минуты. Очистка файлов, микро-обучение, напоминания о заботе о себе — всё быстро и без стресса.',
        },
        {
          title: 'Очистка файлов',
          subtitle: 'MicroStep находит дубликаты, скриншоты и ненужные файлы. Простые действия: оставить, переместить в корзину или удалить навсегда.',
        },
        {
          title: 'Микро-обучение',
          subtitle: 'Новые слова, факты, цитаты на основе кривой забывания Эббингауза и системы Лейтнера. Выберите категории: мир, языки, факты, цитаты, история.',
        },
        {
          title: 'Микро-привычки',
          subtitle: 'Напоминания выпить воды, выпрямить осанку, сделать глубокий вдох. Маленькие действия, которые постепенно меняют самочувствие.',
        },
        {
          title: 'Календарь событий',
          subtitle: 'Сохраняйте важные даты. MicroStep напомнит за несколько дней и в день события — день рождения, дедлайн или другая важная дата.',
        },
        {
          title: 'Дневник и отчёты',
          subtitle: 'Утренние планы, вечерние итоги, недельные отчёты. Замечайте прогресс: сколько действий выполнено, что изучено, какие привычки сохранены.',
        },
      ],
    },
    // How It Works
    howItWorks: {
      title: 'Как это работает',
      subtitle: 'Простой процесс, который помогает чувствовать продуктивность каждый день без стресса и сложных систем',
      steps: [
        {
          title: 'Установка и настройка',
          subtitle: 'Загрузите MicroStep и выберите категории уведомлений: очистка файлов, микро-обучение, привычки, календарь. Настройте частоту — до 3 уведомлений в день.',
        },
        {
          title: 'Умные уведомления',
          subtitle: 'Приложение отправляет уведомления в течение дня. Каждое занимает меньше минуты: удалить дубликат файла, выучить слово, выпить воды.',
        },
        {
          title: 'Микро-обучение',
          subtitle: 'Слова с переводом и примерами, факты, цитаты появляются в готовом формате. Система основана на кривой забывания и интервальном повторении.',
        },
        {
          title: 'Дневник прогресса',
          subtitle: 'Утренние вопросы о планах, вечерние — о результатах. Замечайте маленькие победы: что сделано, что изучено, какие привычки сохранены.',
        },
        {
          title: 'Недельные отчёты',
          subtitle: 'В конце недели MicroStep показывает сводку: сколько действий выполнено, сколько нового изучено, какие привычки сохранены. Прогресс становится видимым.',
        },
      ],
    },
    // Pricing
    pricing: {
      title: 'Простая модель оплаты',
      subtitle: '3 дня бесплатно, затем разовая оплата',
      actionText: 'Скачать приложение',
      free: {
        title: 'Пробный период',
        price: '0 ₽',
        features: [
          '3 дня бесплатно',
          'Все функции доступны',
          'Полный доступ ко всем возможностям',
          'Затем разовая оплата',
        ],
      },
      pro: {
        title: 'Полная версия',
        price: '990 ₽',
        features: [
          'Разовая оплата',
          'Доступ навсегда',
          'Все функции приложения',
          'Обновления включены',
          'Поддержка разработчиков',
        ],
      },
    },
    // Testimonials
    testimonials: {
      title: 'Отзывы пользователей',
      subtitle: 'Узнайте, как MicroStep помогает другим чувствовать продуктивность',
    },
    // FAQ
    faq: {
      title: 'Часто задаваемые вопросы',
      qa: [
        {
          question: 'Как работает MicroStep?',
          answer: 'MicroStep отправляет умные уведомления в течение дня. Каждое уведомление занимает меньше минуты: очистить файл, выучить слово, сделать микро-действие. Постепенно маленькие действия меняют вашу организованность, знания и самочувствие.',
        },
        {
          question: 'Сколько уведомлений я буду получать?',
          answer: 'Вы можете настроить частоту уведомлений — от 1 до 3 в день. Приложение не перегружает вас, каждое уведомление появляется в подходящий момент и требует минимум времени.',
        },
        {
          question: 'Какие категории обучения доступны?',
          answer: 'Вы можете выбрать: Мир, Языки, Факты, Цитаты, История. Также можно добавлять свои карточки — слова, факты, цитаты. Система основана на кривой забывания Эббингауза и интервальном повторении.',
        },
        {
          question: 'Безопасны ли мои данные?',
          answer: 'Все данные хранятся только на вашем устройстве. MicroStep не передаёт информацию на серверы. Мы придерживаемся принципа Privacy First — ваша приватность защищена.',
        },
        {
          question: 'Чем отличается бесплатная версия от полной?',
          answer: 'После 3-дневного пробного периода требуется разовая оплата для продолжения использования приложения. После оплаты вы получаете пожизненный доступ ко всем функциям приложения.',
        },
        {
          question: 'Работает ли приложение офлайн?',
          answer: 'Да, MicroStep полностью работает без интернета. Все функции, включая очистку файлов, микро-обучение и напоминания, доступны офлайн.',
        },
        {
          question: 'Можно ли вернуть покупку Pro-версии?',
          answer: 'Да, вы можете запросить возврат в течение 14 дней после покупки, если приложение не оправдало ваших ожиданий. Обратитесь в поддержку через настройки приложения.',
        },
      ],
    },
    // App Banner
    appBanner: {
      title: 'Начните с маленького шага сегодня!',
      subtitle: 'Загрузите MicroStep и превратите маленькие действия в устойчивые результаты. Умные уведомления, очистка файлов и обучение — всё в одном приложении.',
    },
    // Footer
    footer: {
      privacyPolicy: 'Политика конфиденциальности',
      termsAndConditions: 'Условия использования',
      cookiesPolicy: 'Политика cookie',
      allRightsReserved: 'Все права защищены',
    },
    // Legal pages
    legal: {
      privacyTitle: 'Политика конфиденциальности — MicroStep',
      privacyDesc: 'Политика конфиденциальности MicroStep',
      termsTitle: 'Условия использования — MicroStep',
      termsDesc: 'Условия использования MicroStep',
      cookiesTitle: 'Политика использования файлов Cookie — MicroStep',
      cookiesDesc: 'Политика использования файлов cookie MicroStep',
    },
    // Language switcher
    lang: {
      ru: 'Русский',
      en: 'English',
      kz: 'Қазақша',
    },
  },
  en: {
    // Navbar
    nav: {
      features: 'Features',
      howItWorks: 'How It Works',
      pricing: 'Pricing',
      faq: 'FAQ',
      cta: 'Download App',
    },
    // Header
    header: {
      headline: 'Small Steps to Big Productivity',
      subtitle: 'MicroStep sends smart notifications that take less than a minute but gradually change your organization, knowledge, and well-being.',
      reward1: 'Privacy First',
      reward2: 'On-device AI',
      usersDescription: '1000+ users already with MicroStep',
    },
    // Partners
    partners: {
      title: 'Security & Privacy',
    },
    // Features
    features: {
      title: 'Everything You Need for Productivity',
      subtitle: 'MicroStep combines smart notifications, file cleanup, learning, and self-care in one app',
      cards: [
        {
          title: 'Smart Notifications',
          subtitle: 'Each notification takes less than a minute. File cleanup, micro-learning, self-care reminders — all fast and stress-free.',
        },
        {
          title: 'File Cleanup',
          subtitle: 'MicroStep finds duplicates, screenshots, and unnecessary files. Simple actions: keep, move to trash, or delete forever.',
        },
        {
          title: 'Micro-Learning',
          subtitle: 'New words, facts, quotes based on Ebbinghaus forgetting curve and Leitner system. Choose categories: world, languages, facts, quotes, history.',
        },
        {
          title: 'Micro-Habits',
          subtitle: 'Reminders to drink water, straighten posture, take a deep breath. Small actions that gradually improve well-being.',
        },
        {
          title: 'Events Calendar',
          subtitle: 'Save important dates. MicroStep reminds you a few days before and on the day — birthday, deadline, or any important occasion.',
        },
        {
          title: 'Journal & Reports',
          subtitle: 'Morning plans, evening summaries, weekly reports. Notice progress: how many actions completed, what learned, which habits maintained.',
        },
      ],
    },
    // How It Works
    howItWorks: {
      title: 'How It Works',
      subtitle: 'A simple process that helps you feel productive every day without stress and complex systems',
      steps: [
        {
          title: 'Install & Setup',
          subtitle: 'Download MicroStep and choose notification categories: file cleanup, micro-learning, habits, calendar. Set frequency — up to 3 notifications per day.',
        },
        {
          title: 'Smart Notifications',
          subtitle: 'The app sends notifications throughout the day. Each takes less than a minute: delete a file duplicate, learn a word, drink water.',
        },
        {
          title: 'Micro-Learning',
          subtitle: 'Words with translation and examples, facts, quotes appear in ready-to-read format. System based on forgetting curve and spaced repetition.',
        },
        {
          title: 'Progress Journal',
          subtitle: 'Morning questions about plans, evening — about results. Notice small wins: what done, what learned, which habits maintained.',
        },
        {
          title: 'Weekly Reports',
          subtitle: 'At week end MicroStep shows summary: how many actions completed, how much learned, which habits maintained. Progress becomes visible.',
        },
      ],
    },
    // Pricing
    pricing: {
      title: 'Simple Pricing',
      subtitle: '3 days free, then one-time payment',
      actionText: 'Download App',
      free: {
        title: 'Free Trial',
        price: 'Free',
        features: [
          '3 days free',
          'All features available',
          'Full access to all features',
          'Then one-time payment',
        ],
      },
      pro: {
        title: 'Full Version',
        price: '$9.99',
        features: [
          'One-time payment',
          'Lifetime access',
          'All app features',
          'Updates included',
          'Support developers',
        ],
      },
    },
    // Testimonials
    testimonials: {
      title: 'User Reviews',
      subtitle: 'See how MicroStep helps others feel productive',
    },
    // FAQ
    faq: {
      title: 'Frequently Asked Questions',
      qa: [
        {
          question: 'How does MicroStep work?',
          answer: 'MicroStep sends smart notifications throughout the day. Each notification takes less than a minute: clean a file, learn a word, do a micro-action. Gradually small actions change your organization, knowledge, and well-being.',
        },
        {
          question: 'How many notifications will I receive?',
          answer: 'You can set notification frequency — from 1 to 3 per day. The app does not overload you, each notification appears at the right time and requires minimal time.',
        },
        {
          question: 'What learning categories are available?',
          answer: 'You can choose: World, Languages, Facts, Quotes, History. You can also add your own cards — words, facts, quotes. The system is based on the Ebbinghaus forgetting curve and spaced repetition.',
        },
        {
          question: 'Is my data secure?',
          answer: 'All data is stored only on your device. MicroStep does not transmit information to servers. We follow the Privacy First principle — your privacy is protected.',
        },
        {
          question: 'What is the difference between Free Trial and Full Version?',
          answer: 'After the 3-day free trial, a one-time payment is required to continue using the app. After payment, you get lifetime access to all app features.',
        },
        {
          question: 'Does the app work offline?',
          answer: 'Yes, MicroStep works completely without internet. All features, including file cleanup, micro-learning, and reminders, are available offline.',
        },
        {
          question: 'Can I return the Pro version purchase?',
          answer: 'Yes, you can request a refund within 14 days of purchase if the app did not meet your expectations. Contact support through the app settings.',
        },
      ],
    },
    // App Banner
    appBanner: {
      title: 'Start with a Small Step Today!',
      subtitle: 'Download MicroStep and turn small actions into lasting results. Smart notifications, file cleanup, and learning — all in one app.',
    },
    // Footer
    footer: {
      privacyPolicy: 'Privacy Policy',
      termsAndConditions: 'Terms & Conditions',
      cookiesPolicy: 'Cookies Policy',
      allRightsReserved: 'All rights reserved',
    },
    // Legal pages
    legal: {
      privacyTitle: 'Privacy Policy — MicroStep',
      privacyDesc: 'MicroStep Privacy Policy',
      termsTitle: 'Terms & Conditions — MicroStep',
      termsDesc: 'MicroStep Terms of Use',
      cookiesTitle: 'Cookies Policy — MicroStep',
      cookiesDesc: 'MicroStep Cookies Policy',
    },
    // Language switcher
    lang: {
      ru: 'Russian',
      en: 'English',
      kz: 'Kazakh',
    },
  },
  kz: {
    // Navbar
    nav: {
      features: 'Мүмкіндіктер',
      howItWorks: 'Қалай жұмыс істейді',
      pricing: 'Бағалар',
      faq: 'Жиі қойылатын сұрақтар',
      cta: 'Қолданбаны жүктеу',
    },
    // Header
    header: {
      headline: 'Үлкен өнімділікке кішкентай қадамдар',
      subtitle: 'MicroStep бір минуттан аз уақыт алатын ақылды хабарламалар жібереді, бірақ біртіндеп ұйымдасқандығыңызды, біліміңізді және әл-ауқатыңызды өзгертеді.',
      reward1: 'Privacy First',
      reward2: 'On-device AI',
      usersDescription: '1000+ қолданушы MicroStep-пен',
    },
    // Partners
    partners: {
      title: 'Қауіпсіздік және құпиялылық',
    },
    // Features
    features: {
      title: 'Өнімділік үшін қажеттінің бәрі',
      subtitle: 'MicroStep ақылды хабарламаларды, файлдарды тазалауды, оқуды және өзіңізге қамқорлықты бір қолданбада біріктіреді',
      cards: [
        {
          title: 'Ақылды хабарламалар',
          subtitle: 'Әр хабарлама бір минуттан аз уақыт алады. Файлдарды тазалау, микро-оқу, өзіңізге қамқорлық еске салғыштары — бәрі жылдам және күйзеліссіз.',
        },
        {
          title: 'Файлдарды тазалау',
          subtitle: 'MicroStep көшірмелерді, скриншоттарды және қажетсіз файлдарды табады. Қарапайым әрекеттер: қалдыру, қоқысқа тастау немесе мәңгі жою.',
        },
        {
          title: 'Микро-оқу',
          subtitle: 'Эббингауз ұмыту қисығы мен Лейтнер жүйесіне негізделген жаңа сөздер, фактілер, цитаталар. Санаттарды таңдаңыз: әлем, тілдер, фактілер, цитаталар, тарих.',
        },
        {
          title: 'Микро-әдеттер',
          subtitle: 'Су ішу, денені түзеу, тереж тыныс алу еске салғыштары. Біртіндеп әл-ауқатты жақсартатын кішкентай әрекеттер.',
        },
        {
          title: 'Оқиғалар күнтізбесі',
          subtitle: 'Маңызды күндерді сақтаңыз. MicroStep бірнеше күн бұрын және оқиға күні еске салады — туған күн, мерзім немесе кез келген маңызды оқиға.',
        },
        {
          title: 'Күнделік және есептер',
          subtitle: 'Таңғы жоспарлар, кешкі қорытындылар, апталық есептер. Прогресті байқаңыз: қанша әрекет орындалды, не үйренілді, қандай әдеттер сақталды.',
        },
      ],
    },
    // How It Works
    howItWorks: {
      title: 'Қалай жұмыс істейді',
      subtitle: 'Күрделі жүйелер мен күйзеліссіз әр күні өнімді сезінуге көмектесетін қарапайым процесс',
      steps: [
        {
          title: 'Орнату және баптау',
          subtitle: 'MicroStep-ті жүктеп алып, хабарлама санаттарын таңдаңыз: файлдарды тазалау, микро-оқу, әдеттер, күнтізбе. Жиілікті реттеңіз — күніне 3 хабарламаға дейін.',
        },
        {
          title: 'Ақылды хабарламалар',
          subtitle: 'Қолданба күн бойы хабарламалар жібереді. Әрқайсысы бір минуттан аз уақыт алады: файл көшірмесін жою, сөз үйрену, су ішу.',
        },
        {
          title: 'Микро-оқу',
          subtitle: 'Аударма және мысалдар бар сөздер, фактілер, цитаталар дайын форматта пайда болады. Жүйе ұмыту қисығы мен аралық қайталауға негізделген.',
        },
        {
          title: 'Прогрес күнделігі',
          subtitle: 'Таңғы сұрақтар жоспарлар туралы, кешкі — нәтижелер туралы. Кішкентай жеңістерді байқаңыз: не істелді, не үйренілді, қандай әдеттер сақталды.',
        },
        {
          title: 'Апталық есептер',
          subtitle: 'Апта соңында MicroStep қорытынды көрсетеді: қанша әрекет орындалды, қанша жаңа нәрсе үйренілді, қандай әдеттер сақталды. Прогрес көрінетін болады.',
        },
      ],
    },
    // Pricing
    pricing: {
      title: 'Қарапайым баға',
      subtitle: '3 күн тегін, содан кейін бір реттік төлем',
      actionText: 'Қолданбаны жүктеу',
      free: {
        title: 'Тегін сынақ',
        price: 'Тегін',
        features: [
          '3 күн тегін',
          'Барлық мүмкіндіктер қолжетімді',
          'Барлық мүмкіндіктерге толық қолжетімділік',
          'Содан кейін бір реттік төлем',
        ],
      },
      pro: {
        title: 'Толық нұсқа',
        price: '₸4,490',
        features: [
          'Бір реттік төлем',
          'Өмір бойы қолжетімділік',
          'Барлық қолданба мүмкіндіктері',
          'Жаңартулар қосылған',
          'Әзірлеушілерді қолдау',
        ],
      },
    },
    // Testimonials
    testimonials: {
      title: 'Қолданушы пікірлері',
      subtitle: 'MicroStep-тің басқаларға өнімді сезінуге қалай көмектесетінін көріңіз',
    },
    // FAQ
    faq: {
      title: 'Жиі қойылатын сұрақтар',
      qa: [
        {
          question: 'MicroStep қалай жұмыс істейді?',
          answer: 'MicroStep күн бойы ақылды хабарламалар жібереді. Әр хабарлама бір минуттан аз уақыт алады: файлды тазалау, сөз үйрену, микро-әрекет жасау. Біртіндеп кішкентай әрекеттер ұйымдасқандығыңызды, біліміңізді және әл-ауқатыңызды өзгертеді.',
        },
        {
          question: 'Қанша хабарлама аламын?',
          answer: 'Хабарлама жиілігін реттей аласыз — күніне 1-ден 3-ке дейін. Қолданба сізді жүктемейді, әр хабарлама қолайлы сәтте пайда болады және минималды уақытты қажет етеді.',
        },
        {
          question: 'Қандай оқу санаттары қолжетімді?',
          answer: 'Таңдай аласыз: Әлем, Тілдер, Фактілер, Цитаталар, Тарих. Сондай-ақ өз карточкаларыңызды қоса аласыз — сөздер, фактілер, цитаталар. Жүйе Эббингауз ұмыту қисығы мен аралық қайталауға негізделген.',
        },
        {
          question: 'Деректерім қауіпсіз бе?',
          answer: 'Барлық деректер тек құрылғыңызда сақталады. MicroStep ақпаратты серверлерге жібермейді. Біз Privacy First принципінен бас тартамыз — құпиялылығыңыз қорғалған.',
        },
        {
          question: 'Тегін сынақ пен толық нұсқаның айырмашылығы неде?',
          answer: '3 күндік тегін сынақтан кейін қолданбаны пайдалануды жалғастыру үшін бір реттік төлем қажет. Төлемнен кейін сіз қолданбаның барлық мүмкіндіктеріне өмір бойы қолжетімділік аласыз.',
        },
        {
          question: 'Қолданба офлайн жұмыс істей ме?',
          answer: 'Иә, MicroStep интернетсіз толық жұмыс істейді. Файлдарды тазалау, микро-оқу және еске салғыштар сияқты барлық мүмкіндіктер офлайн қолжетімді.',
        },
        {
          question: 'Pro нұсқасын сатып алуды қайтара аламын ба?',
          answer: 'Иә, қолданба күткеніңізді ақтамаса, сатып алғаннан кейін 14 күн ішінде қайтаруды сұрай аласыз. Қолданба баптаулары арқылы қолдау қызметіне хабарласыңыз.',
        },
      ],
    },
    // App Banner
    appBanner: {
      title: 'Бүгін кішкентай қадамнан бастаңыз!',
      subtitle: 'MicroStep-ті жүктеп алып, кішкентай әрекеттерді тұрақты нәтижелерге айналдырыңыз. Ақылды хабарламалар, файлдарды тазалау және оқу — бәрі бір қолданбада.',
    },
    // Footer
    footer: {
      privacyPolicy: 'Құпиялылық саясаты',
      termsAndConditions: 'Пайдалану шарттары',
      cookiesPolicy: 'Cookies саясаты',
      allRightsReserved: 'Барлық құқықтар қорғалған',
    },
    // Legal pages
    legal: {
      privacyTitle: 'Құпиялылық саясаты — MicroStep',
      privacyDesc: 'MicroStep құпиялылық саясаты',
      termsTitle: 'Пайдалану шарттары — MicroStep',
      termsDesc: 'MicroStep пайдалану шарттары',
      cookiesTitle: 'Cookies саясаты — MicroStep',
      cookiesDesc: 'MicroStep cookies саясаты',
    },
    // Language switcher
    lang: {
      ru: 'Орысша',
      en: 'Ағылшын',
      kz: 'Қазақша',
    },
  },
} as const;

export type TranslationKey = keyof typeof translations.ru;
