/** UI strings — Ukrainian */
export default {
    meta: {
        lang: 'uk',
        description: 'Дмитро Баранник — Senior / Staff інженер-програміст · Техлід · PhD',
        ogTitle: 'Дмитро Баранник — Senior / Staff інженер-програміст · Техлід · PhD',
        ogDescription: 'Senior / Staff інженер-програміст · Техлід · PhD. 9+ років комерційного досвіду.',
    },
    profile: {
        role: 'Senior / Staff інженер-програміст',
        subRole: 'Техлід · PhD',
        tagline: '9+ років створення високопродуктивного та масштабованого програмного забезпечення.',
        downloadCV: 'Завантажити CV',
    },
    cvModal: {
        "closeLabel": "Закрити діалог",
        "kicker": "РЕЗЮМЕ PDF",
        "directLabel": "Android CV · Пряме завантаження",

        "title": "Завантажити CV",
        "subtitle": "Оберіть напрям відповідно до вакансії:",
        "staffBadge": "Mobile, web, системи та дослідження",
        "staffTitle": "Software Engineer",
        "staffDesc": "Комерційний mobile-досвід, випущені web, C++ та IoT-проєкти, власні продукти, PhD-дослідження і патент.",
        "staffBtn": "Завантажити Software Engineer CV",
        "androidBadge": "Основне CV · Практична розробка",
        "androidTitle": "Android Developer",
        "androidDesc": "Kotlin, Compose, стрімінг та інтеграція пристроїв, 25 000+ завантажень у Google Play і випущена Gemini-функція.",
        "androidBtn": "Завантажити Android CV",
        "footerNote": "Двосторінкові PDF англійською з текстом, який можна виділити. Пряме завантаження відкриває Android CV.",
        "format": "2 сторінки · Англійською",
        "textFormat": "Текст можна виділити"
},
    nav: {
        about: 'Про мене',
        skills: 'Компетенції',
        experience: 'Досвід',
        projects: 'Проєкти',
        education: 'Освіта',
        research: 'Дослідження та R&D',
    },
    sections: {
        about: 'Про мене',
        skills: 'Компетенції',
        experience: 'Досвід',
        projects: 'Проєкти',
        education: 'Освіта',
        research: 'Дослідження та R&D',
    },
    about: {
        title1: 'Senior / Staff інженер-програміст · Техлід · PhD',
        bio1: 'Старший / Staff інженер-програміст і техлід з понад 9 роками комерційного досвіду проектування та створення високонавантажених, відмовостійких систем. Мій інженерний фундамент базується на глибокій технологічній зрілості: від масштабованих мобільних стрімінгових архітектур (Kotlin, Clean Architecture, Coroutines) і низькорівневих алгоритмічних рушіїв (C++20, SIMD-векторизація, zero-allocation пам\'ять) до розподілених IoT-прошивок і сучасних веб-платформ.',
        bio4: 'У цих напрямах моя робота не обмежується реалізацією: я перетворюю продуктові й операційні обмеження на технічні рішення, узгоджую застосунок, бекенд, обладнання та процес доставки й залишаюся відповідальним за підтримуваність після релізу. Технології змінюються разом із задачею, стандарт відповідальності — ні.',
        bio2: '<strong>Agentic Software Engineering:</strong> ШІ-оркестрація — ключова складова мого інженерного процесу. Працюючи в ролі техліда над автономними кодуючими агентами (Google Antigravity з Gemini, GPT/Codex), я керую розробкою на основі специфікацій (spec-driven development), задаю суворі архітектурні обмеження та впроваджую верифікаційні цикли тестування.',
        bio3: '<i>Ціную продуктову майстерність, прагматичний системний дизайн та прозору Agile/Scrum-культуру, що заохочує швидкі інновації, здоровий зворотний зв\'язок та інженерну досконалість.</i>',
        title2: 'Продукт та лідерство',
        leadership1: '<strong>Інді-розробка (DᎥᗰᗩᒪᎥᑎᗩ):</strong> Створив та опублікував низку комерційних продуктів із сумарним обсягом понад <strong>25,000+ завантажень</strong> та відмінним рейтингом <strong>5.0★</strong>. Серед флагманів: <em>Tic-Tac-Toe: 3 Player Game</em> (10,000+ завантажень, 5.0★), <em>Brainrot Clicker: Aura Farming</em> (10,000+ завантажень, 5.0★) та <em>People Notes: AI Agent CRM</em> (5.0★). Керував повним продуктовим циклом, бекендом реального часу (Firestore) та монетизацією.',
        leadership2: '<strong>Технічне лідерство та менторство:</strong> Практичний досвід керівництва командами інженерів, проведення архітектурних рев\'ю та code review, налаштування пайплайнів контролю якості (CI/CD) та наставництва інженерів.',
        title3: 'Дослідження та академічна діяльність',
        research1: '<strong>Академічний статус:</strong> Кандидат наук за спеціальністю «Електронні комунікації та радіотехніка» (НУРЕ, 2025). Доцент кафедри протидії кіберзлочинності Харківського національного університету внутрішніх справ (ХНУВС).',
        research2: '<strong>Досягнення:</strong> Власник патенту на метод нерівноважного позиційного кодування для зменшення інтенсивності відеопотоку. Автор наукових публікацій у виданнях Scopus (Q3). Стипендіат Кабінету Міністрів України для молодих вчених (2025).',
        bento: [
            {
                kind: 'scope',
                index: '01',
                isWide: true,
                color: 'var(--accent)',
                rgb: 'var(--accent-rgb)',
                icon: 'fas fa-sitemap',
                metric: '9+',
                metricLabel: 'років у розробці',
                title: 'Архітектура для різних платформ',
                points: [
                    {
                        lead: 'Клієнтські застосунки',
                        text: 'Використовую Jetpack Compose на Android, Compose Multiplatform для спільних інтерфейсів і MVI для передбачуваних змін стану.'
                    },
                    {
                        lead: 'Спільний код',
                        text: 'Спільні бізнес-правила виношу в модулі Kotlin Multiplatform, а критичні для швидкодії обчислення в бібліотеки C++.'
                    },
                    {
                        lead: 'Дані та пристрої',
                        text: 'Підключаю пристрої ESP32 та BLE до хмарних API. Для роботи без мережі використовую Room і SQLite.'
                    },
                    {
                        lead: 'Якість релізів',
                        text: 'Автоматизую збірку й тести в CI/CD та аналізую збої після релізу.'
                    }
                ],
                tags: ['Enterprise Architecture', 'Mobile · Desktop · Web', 'KMP & SDK Core', 'Cloud & IoT'],
                back: {
                    badge: 'АРХІТЕКТУРА СИСТЕМИ',
                    flipLabel: '3D Екосистема',
                    flipAria: 'Перевернути картку для перегляду 360-градусної карти архітектури цифрових продуктів',
                    frontHint: 'Переглянути схему клієнтів, SDK та хмарних сервісів',
                    icon: 'fas fa-network-wired',
                    title: 'Від пристрою до хмари',
                    subtitle: 'Від користувацьких інтерфейсів та спільного SDK-ядра до хмарних сервісів та IoT',
                    callouts: [
                        {
                            lead: 'Єдине джерело правди (KMP & C++)',
                            text: 'Оцінюю потенційну економію до 40% за умови повторного використання спільної логіки. Результат залежить від обсягу платформного коду.'
                        },
                        {
                            lead: 'Offline-First надійність',
                            text: 'Інтерфейс читає локальні дані з SQLite або Room, а фонові завдання синхронізують зміни.'
                        },
                        {
                            lead: 'End-to-End масштабування',
                            text: 'Єдина звʼязка від апаратних датчиків (ESP32/BLE) до високонавантажених хмарних API та мікросервісів.'
                        }
                    ],
                    diagramLabels: {
                        title: '360° Архітектурна карта цифрових продуктів',
                        swipeHint: 'Свайпайте схему по горизонталі для деталей',
                        mobileHeader: '📱 МОБІЛЬНІ (ANDROID & iOS)',
                        mobileTech: 'Jetpack Compose · Flutter',
                        mobileSub1: '60/120 FPS Плавні інтерфейси',
                        mobileSub2: 'Offline-First та реактивний стан',
                        desktopHeader: '💻 ДЕСКТОП (macOS & WIN)',
                        desktopTech: 'Compose Multiplatform · C++',
                        desktopSub1: 'Високопродуктивний нативний софт',
                        desktopSub2: 'Прямий доступ до OS та памʼяті',
                        webHeader: '🌐 СУЧАСНИЙ ВЕБ ТА ПОРТАЛИ',
                        webTech: 'React · Astro · Edge SSR',
                        webSub1: 'SaaS-дашборди та B2B-портали',
                        webSub2: 'Миттєвий LCP · Нульовий CLS',
                        flowMvi: '▲▼ ЄДИНИЙ MVI-СТАН ТА РЕАКТИВНИЙ ПОТІК ДАНИХ',
                        coreHeader: '⚡ СПІЛЬНЕ БІЗНЕС-ЯДРО ТА REUSABLE SDKs',
                        coreTruth: '✓ 100% ЄДИНЕ ДЖЕРЕЛО ПРАВДИ',
                        kmpTitle: 'Чистий KMP Domain Engine',
                        kmpSub1: 'Повна ізоляція від платформ',
                        kmpSub2: 'Детермінована бізнес-логіка',
                        sdkTitle: 'Кросплатформні Client SDKs',
                        sdkSub1: 'Спільні для всіх фронтендів',
                        sdkSub2: 'Вдвічі швидший Time-to-Market',
                        cppTitle: 'Алгоритмічне C++20 ядро',
                        cppSub1: 'SIMD та Zero-Alloc пули памʼяті',
                        cppSub2: 'Максимальна швидкість обробки',
                        flowTransport: '🔒 ЗАХИЩЕНИЙ REST · WEBSOCKETS · GRPC · EVENT BUS · HAL',
                        cloudHeader: '☁️ ХМАРНИЙ BACKEND ТА APIs',
                        cloudTech: 'Serverless · Ktor · Microservices',
                        cloudSub1: 'Високонавантажена архітектура',
                        cloudSub2: 'Розподілена Auth та Edge Gateways',
                        dataHeader: '🗄️ OFFLINE-FIRST СИНХРОНІЗАЦІЯ',
                        dataTech: 'Room · SQLite · Realtime DB',
                        dataSub1: 'Гарантія збереження даних',
                        dataSub2: 'Автоматичне вирішення конфліктів',
                        iotHeader: '📡 ПІДКЛЮЧЕНИЙ IOT ТА EDGE',
                        iotTech: 'ESP32 · BLE 5.0 · LoRaWAN',
                        iotSub1: 'Сенсори телеметрії та мікроцикли',
                        iotSub2: 'Hardware Abstraction Layer (HAL)'
                    }
                }
            },
            {
                kind: 'agentic',
                index: '02',
                isWide: false,
                color: 'var(--domain-iot)',
                rgb: 'var(--domain-iot-rgb)',
                icon: 'fas fa-robot',
                metric: '4',
                metricLabel: 'паралельні завдання',
                title: 'Керування розробкою з ШІ',
                points: [
                    {
                        lead: 'Розподіл роботи',
                        text: 'Ділю зміни на незалежні завдання й визначаю межі відповідальності для Codex, Claude, Gemini та Antigravity.'
                    },
                    {
                        lead: 'Перед реалізацією',
                        text: 'Перед генерацією коду описую контракти API, можливі помилки та критерії приймання.'
                    },
                    {
                        lead: 'Перевірка',
                        text: 'Зіставляю зміни зі специфікацією, запускаю статичний аналіз та контрактні тести й особисто перевіряю фінальну версію коду.'
                    }
                ],
                tags: ['Codex · Claude · Gemini', 'AST', 'TDD', 'CI/CD'],
                back: {
                    badge: 'ПРОЦЕС РОЗРОБКИ',
                    flipLabel: 'Процес',
                    flipAria: 'Показати схему паралельної роботи',
                    frontHint: 'Як я перевіряю паралельні зміни',
                    icon: 'fas fa-network-wired',
                    title: 'Одна специфікація, чотири завдання',
                    subtitle: 'Реалізацію, тести, аналіз AST та безперервну інтеграцію перевіряю разом.',
                    callouts: [
                        {
                            lead: 'Межі завдань',
                            text: 'Кожне завдання має контракт типів і критерії приймання.'
                        },
                        {
                            lead: 'Паралельне виконання',
                            text: 'Моя оцінка прискорення у 8 разів стосується паралельних завдань. За нею не можна прогнозувати строк розробки всього продукту.'
                        },
                        {
                            lead: 'Перевірка інженером',
                            text: 'Перед злиттям коду перевіряю причини невдалих тестів, граничні випадки й зміни архітектури.'
                        }
                    ],
                    diagramLabels: {
                        title: 'Паралельні перевірки',
                        verified: 'Перевірка коду'
                    }
                }
            },
            {
                kind: 'product',
                index: '03',
                isWide: false,
                color: 'var(--domain-android)',
                rgb: 'var(--domain-android-rgb)',
                icon: 'fas fa-rocket',
                metric: 'завантажень шести застосунків',
                metricLabel: 'Власні продукти в Google Play',
                title: 'Продуктовий цикл & Інді-масштаб',
                points: [
                    {
                        lead: 'Студія DᎥᗰᗩᒪᎥᑎᗩ',
                        text: 'Створення та реліз 6 комерційних Android-додатків із 25,000+ сумарних завантажень у Google Play з повним володінням архітектурою та релізом.'
                    },
                    {
                        lead: 'Повний життєвий цикл',
                        text: 'Повний цикл solo-розробки: дизайн інтерфейсів у Figma, нативна Android-архітектура, публікація в Google Play Console та ASO-оптимізація.'
                    },
                    {
                        lead: 'Хмара & Монетизація',
                        text: 'Інтеграція бекенду реального часу (Firestore), офлайн-синхронізації, платіжних систем Google Play (IAP) та оптимізації монетизації AdMob.'
                    }
                ],
                tags: ['DᎥᗰᗩᒪᎥᑎᗩ Studio', '6 додатків Google Play', '25,000+ завантажень'],
                back: {
                    badge: 'ПОРТФОЛІО GOOGLE PLAY (6 ДОДАТКІВ)',
                    flipLabel: '3D Додатки',
                    flipAria: 'Перевернути картку для перегляду опублікованих додатків Google Play',
                    frontHint: '3D-вітрина: 6 комерційних додатків Google Play',
                    icon: 'fab fa-google-play',
                    title: 'DᎥᗰᗩᒪᎥᑎᗩ Studio: Опубліковані додатки',
                    subtitle: 'Повний solo-цикл: від UI/UX концепту у Figma до релізу в Google Play',
                    apps: [
                        {
                            id: 'tictactoe',
                            name: 'Tic-Tac-Toe 3P',
                            tag: '10K+ DL · Мультиплеєр',
                            icon: 'images/projects/tictactoe_icon.png',
                            playUrl: 'https://play.google.com/store/apps/details?id=com.dvbarannik.tictactoy'
                        },
                        {
                            id: 'peoplenotes',
                            name: 'People Notes AI',
                            tag: 'Gemini AI · Офлайн CRM',
                            icon: 'images/projects/peoplenotes_icon.png',
                            playUrl: 'https://play.google.com/store/apps/details?id=com.dvbarannik.peoplenotes'
                        },
                        {
                            id: 'lucky',
                            name: 'Lucky Loot Boxes',
                            tag: 'Симулятор лутбоксів',
                            icon: 'images/projects/lucky_icon.png',
                            playUrl: 'https://play.google.com/store/apps/details?id=com.dvbarannik.luckylootbox'
                        },
                        {
                            id: 'brainrot',
                            name: 'Brainrot Clicker',
                            tag: 'Аркадний клікер',
                            icon: 'images/projects/brainrotclicker_icon.png',
                            playUrl: 'https://play.google.com/store/apps/details?id=com.dvbarannik.brainrotclicker2'
                        },
                        {
                            id: 'nightfall',
                            name: 'Operation Nightfall',
                            tag: 'Тактичний екшен',
                            icon: 'images/projects/resistance_multiplayer_icon.png',
                            playUrl: 'https://play.google.com/store/apps/details?id=com.dvbarannik.operation.nightfall'
                        },
                        {
                            id: 'resistance',
                            name: 'The Resistance',
                            tag: 'Соціальна дедукція',
                            icon: 'images/projects/resistance_icon.png',
                            playUrl: 'https://play.google.com/store/apps/details?id=com.divan.theresistance'
                        }
                    ],
                    callouts: [
                        {
                            lead: 'Solo-розробка',
                            text: 'UI/UX дизайн у Figma, нативна архітектура, Firestore та Google Play IAP.'
                        },
                        {
                            lead: 'Стабільність & ASO',
                            text: '0% крашів, регулярні OTA-оновлення та високий рейтинг у сторі.'
                        }
                    ],
                    primaryAction: {
                        label: 'Профіль розробника у Google Play',
                        href: 'https://play.google.com/store/apps/dev?id=7572188664286438813',
                        icon: 'fab fa-google-play',
                        external: true
                    }
                }
            },
            {
                kind: 'research',
                index: '04',
                isWide: true,
                color: 'var(--domain-research)',
                rgb: 'var(--domain-research-rgb)',
                icon: 'fas fa-microscope',
                metric: 'PhD',
                metricLabel: '1 патент · 68 публікацій',
                title: 'Прикладні дослідження й викладання',
                points: [
                    {
                        lead: 'Викладання',
                        text: 'У 2025 році здобув ступінь доктора філософії в ХНУРЕ. Викладаю кібербезпеку на посаді доцента ХНУВС.'
                    },
                    {
                        lead: 'Стиснення відео',
                        text: 'Я співавтор патенту України на корисну модель UA 144599 щодо способу кодування відеопотоків.'
                    },
                    {
                        lead: 'Публікації',
                        text: 'В архіві 68 праць зі стиснення даних, інформаційної безпеки та потокових протоколів, зокрема статті в журналах Scopus Q3.'
                    },
                    {
                        lead: 'Відзнаки',
                        text: 'У 2025 році отримав стипендію Кабінету Міністрів України для молодих вчених.'
                    }
                ],
                tags: ['PhD у телекомі', 'Патент на відеокодек', 'Scopus Q3', 'Кафедра кіберзлочинності'],
                back: {
                    badge: 'ПАТЕНТ ТА БЕНЧМАРК ПРОДУКТИВНОСТІ',
                    flipLabel: '3D Радар',
                    flipAria: 'Перевернути картку для перегляду радарної діаграми бенчмарку LibPolyCodec',
                    frontHint: '3D-радар: бенчмарк продуктивності та надійності LibPolyCodec',
                    icon: 'fas fa-certificate',
                    title: 'LibPolyCodec vs. Графічні кодеки',
                    subtitle: 'Показники проєкту для окремих конфігурацій. Швидкодія залежить від процесора, даних і політики керування пам’яттю.',
                    callouts: [
                        {
                            lead: 'Апаратне прискорення SIMD',
                            text: '4.2x прискорення обробки завдяки AVX2 та ARM NEON для 60+ FPS потоків'
                        },
                        {
                            lead: 'Абсолютний Zero-Allocation',
                            text: '0 байт динамічного heap на гарячому шляху, 64KB статичний пул для БПЛА'
                        },
                        {
                            lead: 'Патент та Надійність',
                            text: 'Державний патент України, нуль C++ exceptions (poly::Status), захищений .BAR'
                        }
                    ],
                    primaryAction: {
                        label: 'Кейс дослідження та репозиторій LibPolyCodec',
                        href: '/projects/libpolycodec/',
                        icon: 'fas fa-arrow-right',
                        external: false
                    },
                    radarLabels: {
                        title: 'LibPolyCodec проти стандартних кодеків (5-осьовий радар)',
                        legendLib: 'LibPolyCodec (C++20)',
                        legendGen: 'Стандартні (JPEG / HEVC Intra)',
                        axis1: 'Швидкість (SIMD)',
                        axis2: 'Стиснення',
                        axis3: 'Zero-Alloc',
                        axis4: 'БПЛА / Авіоніка',
                        axis5: 'Надійність',
                        metric1Label: '⚡ Пропускна здатність',
                        metric1Val: '4.2x (60+ FPS)',
                        metric2Label: '📦 Коефіцієнт стиснення',
                        metric2Val: '+28% (Радіоканал)',
                        metric3Label: '🧠 Детермінізм пам\'яті',
                        metric3Val: '0B Heap (Zero-Alloc)',
                        metric4Label: '🛸 Авіоніка та БПЛА',
                        metric4Val: '64KB Статичний пул',
                        metric5Label: '🔒 Надійність та Захист',
                        metric5Val: 'poly::Status / .BAR'
                    }
                }
            }
        ],
    },
    skills: {
        programming_languages: 'Мови',
        android_core_and_ui: 'Android та Mobile',
        architecture_and_design: 'Архітектура та дизайн',
        asynchrony_and_networking: 'Мережа та асинхронність',
        databases_and_local_storage: 'Сховища даних',
        cloud_and_backend: 'Хмара та авторизація',
        dependency_injection: 'Dependency Injection',
        multimedia_hardware_and_camera: 'Медіа та залізо',
        testing_and_debugging: 'Тестування та профілювання',
        monetization_analytics_and_devops: 'DevOps та розвиток продукту',
        systems_and_cpp: 'Системи та C++20',
        modern_web_and_edge: 'Веб та Edge',
        iot_and_embedded: 'IoT та Embedded',
        cybersecurity_and_research: 'Кібербезпека та R&D',
        inferred_game_dev_and_publishing: 'Гейм Дев та публікація',
        ai_orchestration_and_agentic_engineering: 'ШІ-оркестрація та агенти',
    },
    expertise: {
        shortSearch: 'Пошук',
        projectLabel: 'Проєкт', previousProject: 'Попередній проєкт', nextProject: 'Наступний проєкт',
        stack: 'Стек проєкту', used: 'Пов’язані навички', open: 'Відкрити проєкт',
        lineHelp: 'Розгорніть категорію або виберіть значок навички.',
        bySkill: 'За технологією', byProject: 'За проєктом', selectProject: 'Вибрати проєкт',
        search: 'Пошук навичок і проєктів', filter: 'Напрями інженерії', all: 'Усі',
        skills: 'Навички', groups: 'Категорії', projects: 'Проєкти', related: 'Пов’язані проєкти',
        empty: 'За цими фільтрами збігів немає.', reset: 'Скинути фільтри', close: 'Закрити',
        nearby: 'Пов’язані навички', about: 'Опис технології', ble: 'Інтеграція BLE у CHI Software',
        example: 'Наприклад, застосунок для стримінгу може перевіряти підписку в спільному модулі й використовувати нативні програвачі.'
    },
    skillsGroups: {
        core: 'Стратегічні драйвери',
        platforms: 'Платформи та екосистема',
        foundation: 'Інженерне ядро',
        quality: 'Якість та реліз',
    },
    directionsUi: {
        activeFilter: 'Активний фільтр · Клікніть для скидання',
        clickToFilter: 'Фільтрувати портфоліо за цим напрямом',
    },
    skillsUi: {
        allDomains: 'Усі спеціалізації',
        filterDomainAria: 'Фільтрувати компетенції за доменом',
        overviewTitle: 'Швидкий огляд розділу',
        overviewHint: 'Клікніть на навичку для переходу до досьє',
        skillsCount: 'Навичок у розділі',
        projectsCount: 'Задіяно в проєктах',
        categoryDossier: 'Розділ досьє',
        totalCategories: 'Категорії',
        skillsUnit: 'навичок',
        projectsUnit: 'проєктів',
    },
    experience: {
        projectsBtn: 'Проєкти',
        present: 'дотепер',
    },
    projects: {
        sectionTitle: 'Проєкти',
        clearFilter: 'Скинути фільтр',
        domainFilters: {
            all: 'Усі',
            mobile: 'Mobile',
            systems: 'Системи та C++',
            web: 'Веб-платформи',
            iot: 'IoT та Embedded',
        },
        keyAchievements: 'Ключові досягнення',
        technologies: 'Технології',
        openLink: 'Відкрити',
        googlePlay: 'Google Play',
        github: 'GitHub',
        website: 'Перейти на сайт',
        noProjects: 'Не знайдено проєктів за вибраним фільтром.',
    },
    research: {
        patents: 'Патенти',
        publications: 'Наукові публікації',
        conferences: 'Конференції',
        awards: 'Нагороди та діяльність',
    },
    education: {
        researchFocus: 'Напрям досліджень:',
    },
};
