/**
 * Projects data — Ukrainian
 * Fields NOT translated: id, company, tags, technologies, imagePlaceholder,
 *   imageColor, icon, banner, playStoreLink, githubLink
 * Fields translated: title, role, date, description, tasks[]
 */
export default [
    {
        id: 'ai-quota-monitor',
        domain: 'web',
        title: 'AI Quotas: Codex & Antigravity',
        role: 'Автор та розробник',
        company: 'Solo Project',
        date: 'Грудень 2026',
        description: 'Компактне розширення для VS Code та Antigravity IDE без сторонніх рантайм-залежностей для моніторингу квот OpenAI Codex і Antigravity. Показує тижневі та 5-годинні ліміти з таймерами скидання, розраховує денний бюджет із перенесенням залишку та сповіщає про витрати. Open-source (MIT), 15 мов інтерфейсу, понад 11 000 завантажень на Open VSX.',
        tasks: [
            'Реалізував опитування локальних CLI OpenAI Codex та Antigravity (agy) з автовизначенням джерел, ручним режимом та індикаторами актуальності.',
            'Створив алгоритм денного бюджету з перенесенням невикористаної квоти та закріплювані індикатори у статус-барі зі сповіщеннями.',
            'Побудував легку архітектуру на VS Code Extension API без зовнішніх залежностей із картками у сайдбарі та локалізацією на 15 мов.',
            'Опублікував та підтримую open-source реліз (MIT) на Open VSX із понад 11 000 завантажень.'
        ],
        technologies: ['TypeScript', 'VS Code Extension API', 'Antigravity IDE', 'OpenAI Codex CLI', 'Open VSX', 'i18n (15 Languages)', 'MIT License'],
        tags: ['Open VSX · 11K+ Downloads', 'TypeScript', 'AI Dev Tooling', 'VS Code API', '15 Languages'],
        imagePlaceholder: 'AQ',
        imageColor: 'linear-gradient(135deg, #10B981, #059669)',
        icon: 'images/projects/ai_quotas_icon.png',
        banner: 'images/projects/ai_quotas_banner.png',
        liveLink: 'https://open-vsx.org/extension/kakyhac/ai-quota-monitor',
        githubLink: 'https://github.com/KaKyHaC/ai-quota-monitor'
    },
    {
        id: 'esmee-bionics',
        domain: 'web',
        title: 'ESMEE — Платформа біонічного протезування',
        role: 'Провідний веб-архітектор та UI/UX інженер',
        company: 'Solo Project',
        date: 'Жовтень 2026',
        description: 'Сучасна цифрова платформа та портал підтримки для виробника біонічних протезів верхніх кінцівок, кисті та пальців у Куала-Лумпурі. Реалізована на Next.js та Cloudflare Pages з інтерактивною екосистемою співфінансування 1:1, клінічними маршрутами підбору та суворими стандартами медичної доступності.',
        tasks: [
            'Спроєктував та розробив високонадійний веб-додаток на базі Next.js із розгортанням на Cloudflare Pages, забезпечивши миттєве завантаження та бездоганний рендеринг без зсувів макета.',
            'Розробив інтерактивні маршрути рішень для біонічної кисті myHand 1.0 (міоелектричні сенсори, мультихват), активного протеза пальця myFinger та артикульованих систем Multi-Finger.',
            'Спроєктував інтерактивну модель співфінансування 1:1 (Co-Funding Map) із прозорим розрахунком грантів від виробника ($8,800 за повний цикл) та трекінгом етапів протезування.',
            'Реалізував захищені форми подання заявок для пацієнтів із дотриманням конфіденційності, структуровані медичні мікродані (JSON-LD) та повну доступність інтерфейсу за стандартом WCAG 2.1 AA.'
        ],
        technologies: ['Next.js', 'React', 'JavaScript', 'CSS3', 'Cloudflare Pages', 'Medical Schema / JSON-LD', 'a11y (WCAG 2.1 AA)', 'UI/UX Design'],
        tags: ['Next.js', 'Біоніка та MedTech', 'Cloudflare Pages', 'UI/UX та CSS3', 'WCAG a11y'],
        imagePlaceholder: 'E',
        imageColor: 'linear-gradient(135deg, #c7ff4a, #8ebd1a)',
        icon: 'images/projects/esmee_icon.png',
        banner: 'images/projects/esmee_banner.jpg',
        liveLink: 'https://esmee-site.pages.dev/'
    },
    {
        id: 'pro-klimat',
        domain: 'web',
        title: 'ProKlimat — Кліматичний сервіс',
        role: 'Провідний фронтенд-інженер та UI/UX архітектор',
        company: 'Solo Project',
        date: 'Жовтень 2026',
        description: 'Комерційна високопродуктивна веб-платформа та сервісний портал повного циклу для інжинірингової компанії у сфері кліматичних систем (монтаж, промислове обслуговування, комплексна діагностика та автоклімат). Спроєктована на базі сучасного фреймворку Astro з акцентом на бездоганні показники Core Web Vitals (LCP < 1с, нульовий CLS), компонентну архітектуру та високу конверсію замовлень.',
        tasks: [
            'Спроєктував та впровадив повноцінну фронтенд-архітектуру на базі концепції Astro Islands, досягнувши показників Google Lighthouse близьких до 100 (Performance, SEO, Best Practices) при мінімальному навантаженні на клієнтський рантайм.',
            'Розробив безшовний механізм адаптивного перемикання темної та світлої тем без мерехтіння (FOUC) на основі дизайн-токенів, CSS Custom Properties та локального збереження стану користувача.',
            'Реалізував високоефективні векторні мікро-анімації з апаратним GPU-прискоренням (включаючи інтерактивний аеродинамічний SVG-вентилятор та лічильники метрик) без підключення сторонніх важких бібліотек.',
            'Спроєктував інтерактивні сценарії підбору послуг і калькуляції вартості, оптимізувавши конверсійну воронку із прямою інтеграцією лідогенерації в Telegram, Viber та телефонні канали.',
            'Здійснив комплексну інженерну SEO-оптимізацію: впровадив структуровані мікродані JSON-LD (LocalBusiness, OfferCatalog), протоколи OpenGraph, динамічну генерацію sitemap і автоматизований CI/CD деплой на Cloudflare Pages.'
        ],
        technologies: ['Astro', 'JavaScript', 'CSS3', 'HTML5', 'Cloudflare Pages', 'SVG Animation', 'SEO / Schema.org', 'i18n'],
        tags: ['Astro', 'Architecture', 'UI/UX & CSS3', 'Cloudflare Pages', 'SEO & i18n'],
        imagePlaceholder: 'P',
        imageColor: 'linear-gradient(135deg, #0284C7, #0369A1)',
        icon: 'images/projects/proklimat_icon.png',
        banner: 'images/projects/proklimat_banner.jpg',
        liveLink: 'https://pro-klimat.pages.dev/'
    },
    {
        id: 'klinik-bangsar-south',
        domain: 'web',
        title: 'Klinik Bangsar South — Медичний портал',
        role: 'Провідний фронтенд-інженер та UI/UX архітектор',
        company: 'Solo Project',
        date: 'Вересень 2026',
        description: 'Комплексна цифрова платформа та двомовний пацієнтський веб-портал для ліцензованого приватного медичного центру в Куала-Лумпурі (Малайзія). Спроєктована з дотриманням найвищих вимог конфіденційності медичних даних, міжнародних стандартів веб-доступності (WCAG 2.1 AA), багатомовності та оптимізованих сценаріїв запису на клінічний прийом.',
        tasks: [
            'Спроєктував масштабовану модульну багатосторінкову архітектуру на базі Vite та сучасного ECMAScript, що забезпечує ультрашвидке завантаження та безшовну навігацію на глобальному CDN Cloudflare.',
            'Розробив конфіденційні та захищені сценарії запису пацієнтів і форми екстреного звернення (зокрема протокол невідкладної допомоги HIV PEP <72 год) з інтеграцією прямих захищених каналів зв\'язку.',
            'Реалізував продуктивну систему динамічної інтернаціоналізації (i18n) без зайвого навантаження на рантайм із миттєвою зміною мов (English / Bahasa Melayu) для складних медичних каталогів і гайдів.',
            'Забезпечив суворе дотримання міжнародних стандартів веб-доступності (WCAG 2.1 AA): доступний колірний контраст, повне керування з клавіатури, ARIA-атрибути для скрінрідерів та оптимізацію для мобільних пристроїв.',
            'Впровадив розширену семантичну розмітку Schema.org (MedicalClinic, Physician, MedicalProcedure) за стандартом JSON-LD, багатомовні OpenGraph-протоколи та оптимізацію індексації для пошукових систем.'
        ],
        technologies: ['Vite', 'JavaScript', 'CSS3', 'HTML5', 'Cloudflare Pages', 'SEO / Schema.org', 'i18n (EN/BM)', 'a11y'],
        tags: ['Vite', 'Architecture', 'UI/UX & CSS3', 'Cloudflare Pages', 'Healthcare Portal'],
        imagePlaceholder: 'K',
        imageColor: 'linear-gradient(135deg, #FF6B35, #D84315)',
        icon: 'images/projects/klinik_icon.png',
        banner: 'images/projects/klinik_banner.jpg',
        liveLink: 'https://klinik-bangsar-south.pages.dev/'
    },
    {
        id: 'libpolycodec',
        domain: 'systems',
        title: 'LibPolyCodec: Бібліотека стиснення даних',
        role: 'Архітектор C++ програмного забезпечення',
        company: 'MITI',
        date: 'Червень 2026 – дотепер',
        description: 'Високопродуктивна кросплатформна C++ бібліотека для статичної та потокової обробки зображень (стиснення, криптографія, стеганографія). Розроблена для максимальної швидкості та ефективності на різних архітектурах — від десктоп/мобільних платформ до мікроконтролерів БПЛА — з використанням поліадичного алгоритму кодування (OPC).',
        tasks: [
            'Спроєктовано 4-рівневий конвеєр з управлінням даними (Data, Pipeline, Modules, Session) з незалежними модулями та симетричними ланцюжками кодування/декодування.',
            'Розроблено модель пам\'яті «Абсолютний нульовий розподіл» та «Без виключень» з використанням AllocPolicy під час компіляції (HeapAllocPolicy для загального використання, StaticPoolPolicy для вбудованих систем).',
            'Реалізовано алгоритм OPC3 (поліадичне кодування) з підтримкою BigInteger та гібридним апаратним прискоренням (SIMD AVX/SSE для десктоп, NEON для мобільних).',
            'Розроблено уніфікований фасад CodecSession, що підтримує пакетну обробку без розподілу пам\'яті, «гарячу» реконфігурацію та адаптивний ROI через InformativenessMap.'
        ],
        technologies: ['C++20', 'CMake', 'Polyadic Coding', 'SIMD (AVX/NEON)', 'Data-Driven Pipeline', 'Zero-Allocation', 'Android NDK'],
        tags: ['C++20', 'Architecture', 'Compression', 'SIMD', 'Cross-platform'],
        imagePlaceholder: 'L',
        imageColor: 'linear-gradient(135deg, #1565C0, #0D47A1)',
        icon: 'images/projects/libpolycodec_icon.png',
        banner: 'images/projects/libpolycodec_banner.jpg',
        githubLink: 'https://github.com/dvbarannik/libpolycodec'
    },
    {
        id: 'lucky-loot-boxes',
        domain: 'mobile',
        title: 'Lucky Loot Boxes',
        role: 'Самостійний Android-розробник',
        company: 'Solo Project',
        date: 'Травень 2026',
        description: 'Захоплюючий симулятор відкриття скринь, де гравці збирають колекції рідкісних предметів. Особливості: рівні рідкісності (від звичайного до легендарного), тематичні сезони (Космічні чудеса, Дикі тварини), бонуси за щоденну серію, системи крафтингу та плавні анімації відкриття.',
        tasks: [
            'Розроблено алгоритми ймовірностей для симуляції збалансованої та захоплюючої економіки рідкісності.',
            'Спроєктовано плавні анімації відкриття скринь та реалізовано систему авторолу для швидкого прогресу.',
            'Додано тематичні сезонні оновлення та нову механіку «Вибери 1 з 3» разом з AdMob та Google Play Billing.'
        ],
        technologies: ['Kotlin', 'Jetpack Compose', 'Android SDK', 'AdMob', 'Google Play Billing'],
        tags: ['Kotlin', 'Jetpack Compose', 'Casual Game', 'AdMob'],
        imagePlaceholder: 'L',
        imageColor: 'linear-gradient(135deg, #FFCA28, #F57F17)',
        icon: 'images/projects/lucky_icon.png',
        banner: 'images/projects/lucky_banner.jpg',
        playStoreLink: 'https://play.google.com/store/apps/details?id=com.dvbarannik.luckylootbox'
    },
    {
        id: 'lora-iot-network',
        domain: 'iot',
        title: 'Розподілена IoT LoRa сенсорна мережа',
        role: 'Інженер вбудованого ПЗ IoT',
        company: 'MITI',
        date: 'Вересень 2025 – Грудень 2025',
        description: 'Розробка та розгортання розподіленої низькоенергетичної сенсорної мережі на основі плат ESP32 (LilyGO LoRa32). Проєкт охоплює весь стек: від оптимізації низькорівневих параметрів радіо та інтеграції сенсорів (DHT22, PIR, вібрація) до захищеної зашифрованої передачі телеметрії та візуалізації даних в реальному часі через MQTT та Node-RED.',
        tasks: [
            'Спроєктовано розподілені сенсорні вузли для моніторингу навколишнього середовища (температура/вологість) та периметральної безпеки (рух/вібрація).',
            'Налаштовано фізичні параметри LoRa (SF, BW, CR, Preamble) для досягнення балансу між дальністю, енергоефективністю та надійністю.',
            'Реалізовано захищений канал зв\'язку з шифруванням AES-128 та кастомними протоколами надійної доставки пакетів.',
            'Розроблено масштабований конвеєр даних на основі Mosquitto MQTT брокера та Node-RED для візуалізації, виявлення аномалій та сповіщень.'
        ],
        technologies: ['C++', 'Arduino Framework', 'ESP32', 'LoRa (SX1276)', 'MQTT', 'Node-RED', 'AES-128'],
        tags: ['IoT', 'Embedded Systems', 'Telecommunications', 'LoRaWAN', 'Firmware'],
        imagePlaceholder: 'L',
        imageColor: 'linear-gradient(135deg, #FF6F00, #BF360C)',
        icon: 'images/projects/lora_iot_icon.png',
        banner: 'images/projects/lora_iot_banner.jpg',
        githubLink: 'https://github.com/dvbarannik/lora-iot-system'
    },
    {
        id: 'megogo',
        domain: 'mobile',
        title: 'Megogo Mobile/ATV застосунок',
        role: 'Android-розробник',
        company: 'Megogo',
        date: 'Березень 2025 – Листопад 2025',
        description: 'Масштабний сервіс потокового відео для Android-телефонів та Android TV. Застосунок надає Live TV та VOD з величезним каталогом, профілями користувачів, батьківським контролем та якісним відтворенням через ExoPlayer (Leanback для TV).',
        tasks: [
            'Міграція застарілих XML-екранів на Jetpack Compose зі значним покращенням продуктивності рендерингу UI.',
            'Реалізація логіки доступності каналів та відтворення з обробкою покупок у застосунку та батьківського контролю.',
            'Розробка складної обробки deep link за допомогою Install Referrer та кастомних URI-схем для маркетингу.',
            'Покращення навігаційних потоків, обробки помилок та збільшення покриття юніт-тестами.'
        ],
        technologies: ['Kotlin', 'Java', 'Jetpack Compose', 'RxJava', 'Dagger 2', 'Android TV (Leanback)', 'ExoPlayer', 'Retrofit', 'OkHttp', 'Glide', 'WorkManager', 'Navigation Component', 'JUnit', 'Mockito', 'Robolectric'],
        tags: ['Kotlin', 'Jetpack Compose', 'Android TV', 'ExoPlayer', 'Retrofit', 'Dagger 2'],
        imagePlaceholder: 'M',
        imageColor: 'linear-gradient(135deg, #43A047, #2E7D32)',
        banner: 'images/projects/megogo_banner.jpg'
    },
    {
        id: 'tic-tac-toe',
        domain: 'mobile',
        title: 'Tic-Tac-Toe: Гра для 3 гравців',
        role: 'Самостійний Android-розробник',
        company: 'Solo Project',
        date: 'Березень 2025 – дотепер',
        description: 'Інноваційна багатокористувацька версія класичних хрестиків-нуликів для 3 гравців (X, O, ∆) з понад 10,000+ завантажень та бездоганним рейтингом 5.0★. Містить масштабоване поле (від 3x3 до 7x7), 5 рівнів складності ШІ, рейтингові онлайн-матчі, динамічні анімовані фони та тактильний відгук.',
        tasks: [
            'Спроєктовано унікальне ігрове поле для 3 гравців з кастомною логікою виграшу/блокування та 5 рівнями складності для ШІ.',
            'Інтегровано Google Play Games Services для системи досягнень, таблиць лідерів та автентифікації.',
            'Спроєктовано локальний, рейтинговий та онлайн-мультиплеєр в реальному часі з Firebase Firestore.',
            'Розроблено анімований UI з кастомними тінями, плавними переходами, щоденними місіями та рейтинговою системою матчмейкінгу.'
        ],
        technologies: ['Kotlin', 'Jetpack Compose', 'Firebase Firestore', 'Google Play Games Services', 'Hilt', 'Coroutines', 'Flow', 'Material 3', 'Navigation Component', 'AdMob', 'JUnit', 'Robolectric'],
        tags: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Google Play Games', 'Hilt'],
        imagePlaceholder: 'T',
        imageColor: 'linear-gradient(135deg, #8E24AA, #6A1B9A)',
        icon: 'images/projects/tictactoe_icon.png',
        banner: 'images/projects/tictactoe_banner.jpg',
        playStoreLink: 'https://play.google.com/store/apps/details?id=com.dvbarannik.tictactoy'
    },
    {
        id: 'people-notes',
        domain: 'mobile',
        title: 'People Notes: AI Agent CRM',
        role: 'Самостійний Android-розробник',
        company: 'Solo Project',
        date: 'Січень 2025 – дотепер',
        description: 'Комплексний персональний CRM-застосунок для керування контактами з ідеальним рейтингом 5.0/5. Дозволяє формувати детальні профілі, відстежувати важливі дати, контролювати спільні фінанси та структурувати соціальні зв\'язки у зручному кастомізованому дашборді.',
        tasks: [
            'Спроєктовано та розроблено архітектуру застосунку з нуля на основі сучасних принципів Jetpack Compose.',
            'Реалізовано надійний шар бази даних з Firebase Firestore для безперебійної синхронізації між пристроями.',
            'Розроблено надійну систему сповіщень для нагадувань про дні народження та події через Android WorkManager.',
            'Інтегровано Google Play Billing та AdMob для можливості придбання преміум-функцій або відключення реклами.'
        ],
        technologies: ['Kotlin', 'Jetpack Compose', 'Firebase Firestore', 'Firebase Storage', 'Hilt', 'Coroutines', 'Flow', 'WorkManager', 'Navigation Component', 'Material 3', 'Google Play Billing', 'AdMob'],
        tags: ['Kotlin', 'Jetpack Compose', 'Firebase', 'WorkManager', 'Billing'],
        imagePlaceholder: 'P',
        imageColor: 'linear-gradient(135deg, #00ACC1, #00838F)',
        icon: 'images/projects/peoplenotes_icon.png',
        banner: 'images/projects/peoplenotes_banner.png',
        playStoreLink: 'https://play.google.com/store/apps/details?id=com.dvbarannik.peoplenotes'
    },
    {
        id: 'portfolio-showcase',
        title: 'Дмитро Баранник — Портфоліо та вітрина',
        role: 'Продуктовий архітектор та Lead Engineer',
        company: 'Solo Project',
        domain: 'web',
        date: 'Січень 2025 – дотепер',
        description: 'Високопродуктивне персональне портфоліо та інтерактивна інженерна вітрина на базі Vite та сучасних веб-стандартів. Спроєктоване з використанням гласморфізму, сітки Bento Grid, надшвидкого завантаження, динамічної нульової i18n-локалізації (EN/UK) та безшовного перемикання тем.',
        tasks: [
            'Спроєктував модульний клієнтський рушій динамічної інтернаціоналізації (i18n) з чанкуванням просторів імен, кешуванням та автовизначенням мови без сторонніх залежностей.',
            'Розробив гласморфічну дизайн-систему Bento Grid з персистентною темною/світлою темою без мерехтіння (FOUC) та GPU-прискореними мікро-анімаціями.',
            'Досягнув максимального показника Google Lighthouse 100 у категоріях Performance, Accessibility та Best Practices без зсувів макета (zero CLS).',
            'Реалізував багаторівневу клієнтську фільтрацію за доменами та компаніями, уніфіковані модальні вікна та трекінг користувацьких подій через Firebase Analytics.'
        ],
        technologies: ['Vite', 'JavaScript (ES6+)', 'CSS3 Custom Tokens', 'HTML5', 'i18n Engine', 'Firebase Analytics', 'GitHub Pages'],
        tags: ['Vite', 'Architecture', 'UI/UX & CSS3', 'i18n Engine', 'Performance 100'],
        imagePlaceholder: 'D',
        imageColor: 'linear-gradient(135deg, #FFD700, #FFA000)',
        banner: 'images/projects/portfolio_showcase_banner.jpg',
        icon: 'images/favicon.png',
        liveLink: 'https://dvbarannik.github.io/',
        githubLink: 'https://github.com/KaKyHaC/KaKyHaC.github.io'
    },
    {
        id: 'resistance-multiplayer',
        domain: 'mobile',
        title: 'Resistance: Мультиплеєр',
        role: 'Самостійний Android-розробник',
        company: 'Solo Project',
        date: 'Грудень 2024 – дотепер',
        description: 'Онлайн-гра в жанрі соціальної дедукції у стилі «Холодної війни», натхненна The Resistance: Avalon. Гравці отримують секретні ролі (Детектив, Кілер, Крот) та мають використовувати стратегію, обман та чат у реальному часі для виконання або зриву місій.',
        tasks: [
            'Розроблено ігрову логіку онлайн-мультиплеєра та синхронізацію станів у реальному часі через Firebase Firestore.',
            'Реалізовано анонімну безпечну автентифікацію через Firebase Auth.',
            'Спроєктовано ефектний кіберпанк UI в стилі «тактичного термінала» повністю на Jetpack Compose та Material 3.',
            'Розроблено складні рольові взаємодії, включаючи механіку «Фінального пострілу Вбивці», та оптимізовано процедурне аудіо.'
        ],
        technologies: ['Kotlin', 'Jetpack Compose', 'Firebase Firestore', 'Firebase Authentication', 'Hilt', 'Coroutines', 'Flow', 'Navigation Component', 'Material 3', 'Timber', 'JUnit', 'Mockk'],
        tags: ['Kotlin', 'Jetpack Compose', 'Firestore', 'Auth', 'Hilt'],
        imagePlaceholder: 'R',
        imageColor: 'linear-gradient(135deg, #E53935, #C62828)',
        icon: 'images/projects/resistance_multiplayer_icon.png',
        banner: 'images/projects/resistance_multiplayer_banner.jpg',
        playStoreLink: 'https://play.google.com/store/apps/details?id=com.dvbarannik.operation.nightfall'
    },
    {
        id: 'symmetry',
        domain: 'mobile',
        title: 'Symmetry',
        role: 'Android-розробник',
        company: 'CHI Software',
        date: 'Вересень 2024 – Березень 2025',
        description: 'Корпоративний застосунок для інспекторів безпеки та їхніх клієнтів. Інспектори використовують інструменти камери для виявлення витоків газу, автоматично позначаючи медіафайли геолокацією. Клієнти можуть переглядати результати та відстежувати небезпечні ділянки на карті.',
        tasks: [
            'Інтегровано CameraX для захоплення та обробки медіа під час польових інспекцій зі збереженням метаданих у Room.',
            'Реалізовано Google Maps SDK для точної геопросторової візуалізації місць інспекцій та витоків газу.',
            'Налаштовано безпечну автентифікацію та синхронізацію даних через AWS Cognito та Retrofit.'
        ],
        technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'AWS Cognito', 'Retrofit', 'Google Maps', 'CameraX', 'Coil', 'Hilt', 'Coroutines', 'Flow', 'Navigation Component'],
        tags: ['CameraX', 'Google Maps', 'AWS Cognito', 'Room', 'Retrofit'],
        imagePlaceholder: 'S',
        imageColor: 'linear-gradient(135deg, #4CAF50, #2E7D32)',
        banner: 'images/projects/symmetry_banner.jpg'
    },
    {
        id: 'epic-clicker',
        domain: 'mobile',
        title: 'Brainrot Clicker: Aura Farming',
        role: 'Самостійний Android-розробник',
        company: 'Solo Project',
        date: 'Лютий 2024 – дотепер',
        description: 'Вірусний idle-клікер із понад 10,000+ завантажень та рейтингом 5.0★, де гравці відкривають персонажів, накопичують повагу (Respect) та змагаються у глобальних сезонних лідербордах. Містить офлайн-прогрес, систему унікальних здібностей, синергії та мультиязичну локалізацію.',
        tasks: [
            'Провів проєкт через повний цикл: від дизайну гри та балансу до розробки та публікації у Google Play.',
            'Побудовано модульну систему героїв та скінів з унікальними здібностями (авто-тап, x10 критичних тапів, інвестиційне масштабування).',
            'Автоматизовано локалізацію застосунку на 15+ мов за допомогою кастомного Python-скрипта та Gemini API зі збереженням XML-тегів.',
            'Налаштовано аналітику, A/B-тести через Remote Config та звіти про збої для оптимізації утримання.'
        ],
        technologies: ['Kotlin', 'Jetpack Compose', 'Firebase Firestore', 'Remote Config', 'Firebase Analytics', 'Crashlytics', 'Hilt', 'Coroutines', 'Flow', 'Material 3', 'Navigation Component', 'AdMob'],
        tags: ['Kotlin', 'Jetpack Compose', 'Firebase', 'AdMob', 'Game Dev'],
        imagePlaceholder: 'E',
        imageColor: 'linear-gradient(135deg, #FFB300, #F39C12)',
        icon: 'images/projects/brainrotclicker_icon.png',
        banner: 'images/projects/brainrotclicker_banner.jpg',
        playStoreLink: 'https://play.google.com/store/apps/details?id=com.dvbarannik.brainrotclicker2'
    },
    {
        id: 'smart-home',
        domain: 'mobile',
        title: 'Розумний Дім',
        role: 'Lead Android Developer',
        company: 'CHI Software',
        date: 'Грудень 2022 – Серпень 2024',
        description: 'Централізований хаб для управління системами розумного будинку. Користувачі можуть налаштовувати кімнати, управляти освітленням, термостатами, живими камерами безпеки та автоматизованими шторами з мобільних пристроїв, планшетів та спеціальних панелей (TSW, TST, TSR).',
        tasks: [
            'Керував командою Android-розробників, проводячи суворий code review з акцентом на безпеку, продуктивність та управління пам\'яттю.',
            'Менторив молодших розробників, встановлюючи найкращі практики та культуру безперервного технічного вдосконалення.',
            'Спроєктував та впровадив функції інтеграції нового заліза зі стабільною взаємодією з legacy API автоматизації будинку.',
            'Автоматизував процеси збірки та розгортання шляхом налаштування надійних CI/CD-пайплайнів.'
        ],
        technologies: ['Kotlin', 'MVP', 'Koin', 'RxJava2', 'Room', 'Glide', 'JUnit', 'CI/CD pipelines'],
        tags: ['Kotlin', 'MVP', 'Koin', 'RxJava2', 'CI/CD'],
        imagePlaceholder: 'S',
        imageColor: 'linear-gradient(135deg, #3949AB, #283593)',
        banner: 'images/projects/smarthome_banner.jpg'
    },
    {
        id: 'healthcare',
        domain: 'mobile',
        title: 'Healthcare',
        role: 'Android-розробник',
        company: 'CHI Software',
        date: 'Червень 2021 – Листопад 2022',
        description: 'Комплексний B2B/B2C медичний портал для пацієнтів та лікарів. Функції: управління особистим кабінетом, інтегрована телемедицина (текстові, аудіо та відеоконсультації), онлайн-маркетплейс медичних препаратів та медичний форум.',
        tasks: [
            'Спроєктовано та інтегровано складні телемедичні функції у рамках MVVM та Clean Architecture.',
            'Проведено ретельне тестування нових медичних функцій з документуванням тест-планів для відповідності стандартам медичного ПЗ.',
            'Регулярне технічне обслуговування та виправлення критичних помилок для максимальної стабільності при взаємодії лікар-пацієнт.'
        ],
        technologies: ['Kotlin', 'MVVM', 'Dagger-Android', 'RxJava2', 'Room', 'Navigation Component'],
        tags: ['Kotlin', 'MVVM', 'Dagger-Android', 'RxJava2', 'Room'],
        imagePlaceholder: 'H',
        imageColor: 'linear-gradient(135deg, #00897B, #00695C)',
        banner: 'images/projects/healthcare_banner.jpg'
    },
    {
        id: 'car-plate',
        domain: 'systems',
        title: 'Розпізнавання автомобільних номерів',
        role: 'Android-розробник',
        company: 'CHI Software',
        date: 'Вересень 2020 – Травень 2021',
        description: 'Інструмент розпізнавання автономерів в реальному часі на базі ШІ. Застосунок аналізує швидкісні відеопотоки з камери, зберігає розпізнані номерні знаки з фото, дозволяє пошук по локальній базі даних та синхронізує дані з серверами.',
        tasks: [
            'Інтегровано нативну C++ ALPR (Automatic License Plate Recognition) OCR бібліотеку в екосистему Android через JNI.',
            'Побудовано міст між Java та нативним C++ кодом для оптимізації обробки відеопотоку з великою частотою кадрів через Camera 2 API.',
            'Оптимізовано споживання пам\'яті для запобігання витокам під час тривалих безперервних операцій з камерою та локальне кешування через Room.'
        ],
        technologies: ['Kotlin', 'C++', 'NDK', 'Dagger 2', 'Retrofit 2', 'Room', 'RxJava', 'Jetpack', 'Camera 2', 'JNI'],
        tags: ['Kotlin', 'C++', 'NDK', 'Camera 2', 'JNI'],
        imagePlaceholder: 'C',
        imageColor: 'linear-gradient(135deg, #607D8B, #455A64)',
        banner: 'images/projects/carplate_banner.jpg'
    },
    {
        id: 'music-streaming-2020',
        domain: 'mobile',
        title: 'Music Streaming',
        role: 'Android-розробник',
        company: 'Nitrix Studio',
        date: 'Квітень 2020 – Серпень 2020',
        description: 'Преміальна платформа потокової музики, орієнтована на покращений аудіо досвід. Можливості: повне фонове відтворення, завантаження треків для прослуховування офлайн, управління плейлистами та глибока інтеграція з Android Auto.',
        tasks: [
            'Розроблено складні мікросервіси для підтримки модульної та масштабованої бекенд-архітектури.',
            'Спроєктовано та реалізовано нові UI-компоненти для зручної навігації.',
            'Налаштовано медіавідтворення через ExoPlayer та управління офлайн-завантаженням через бібліотеку Fetch 2.',
            'Оптимізовано збережені процедури локальної бази даних для блискавичного завантаження треків.'
        ],
        technologies: ['Java', 'ExoPlayer', 'Android Auto', 'Dagger 2', 'Fetch 2', 'RxJava'],
        tags: ['Java', 'ExoPlayer', 'Android Auto', 'Dagger 2'],
        imagePlaceholder: 'M',
        imageColor: 'linear-gradient(135deg, #EC407A, #C2185B)',
        banner: 'images/projects/musicstreaming2020_banner.jpg'
    },
    {
        id: 'image-compression',
        domain: 'systems',
        title: 'Стиснення та стеганографія зображень',
        role: 'Android-розробник',
        company: 'Nitrix Studio',
        date: 'Листопад 2019 – Березень 2020',
        description: 'Спеціалізована утиліта безпеки для стиснення та кодування зображень із застосуванням передових технік стеганографії. Дозволяє таємно вбудовувати та витягувати приховані дані зі звичайних файлів зображень на мобільних та десктопних платформах.',
        tasks: [
            'Спроєктовано та розроблено застосунок з нуля на Kotlin та Spring Framework для обробки на бекенді.',
            'Реалізовано складні алгоритми обробки зображень для безпечного маніпулювання даними пікселів без пошкодження прихованого вмісту.',
            'Написано детальну технічну документацію та проведено комплексні тест-плани для перевірки цілісності логіки шифрування.'
        ],
        technologies: ['Kotlin', 'Spring Framework', 'Custom Image Processing Algorithms'],
        tags: ['Kotlin', 'Spring Framework', 'Steganography'],
        imagePlaceholder: 'I',
        imageColor: 'linear-gradient(135deg, #7E57C2, #512DA8)',
        banner: 'images/projects/imagecompression_banner.jpg'
    },
    {
        id: 'music-platform-2019',
        domain: 'mobile',
        title: 'Платформа потокової музики',
        role: 'Android-розробник',
        company: 'Nitrix Studio',
        date: 'Червень 2019 – Жовтень 2019',
        description: 'Надійна цифрова стрімінгова екосистема, що дозволяє відкривати музику, організовувати великі плейлисти, кешувати треки для офлайн-використання та нативно ділитися контентом через динамічні посилання.',
        tasks: [
            'Побудовано застосунок строго за Clean Architecture та MVVM для підтримуваної кодової бази.',
            'Управляли складними ієрархіями ін\'єкції залежностей через Dagger 2.',
            'Розроблено багатофункціональний аудіоплеєр на ExoPlayer та надійна офлайн-синхронізація файлів через Fetch.',
            'Інтегровано Firebase Dynamic Links для безперебійного обміну контентом та залучення нових користувачів.'
        ],
        technologies: ['Kotlin', 'ExoPlayer', 'Dagger 2', 'Fetch 2', 'Retrofit 2', 'Room', 'RxJava', 'Jetpack', 'Firebase Dynamic Links'],
        tags: ['Kotlin', 'Clean Architecture', 'ExoPlayer', 'MVVM'],
        imagePlaceholder: 'M',
        imageColor: 'linear-gradient(135deg, #AB47BC, #7B1FA2)',
        banner: 'images/projects/musicplatform2019_banner.jpg'
    },
    {
        id: 'card-game-calculator',
        domain: 'mobile',
        title: 'Калькулятор очок карткових ігор',
        role: 'Flutter-розробник',
        company: 'Nitrix Studio',
        date: 'Січень 2019 – Травень 2019',
        description: 'Кросплатформна Flutter-утиліта для підрахунку очок у популярних карткових іграх. Декілька режимів гри, детальна історія рахунків, анімації UI, преміальні підписки та двомовна локалізація.',
        tasks: [
            'Спроєктовано та реалізовано нові функції на Dart для покращення досвіду відстеження.',
            'Інтегровано Firebase AdMob для монетизації та Flutter In-App Purchases для преміальних підписок.',
            'Написано комплексні юніт-тести для Dart бізнес-логіки та рефакторинг для плавних 60fps анімацій.'
        ],
        technologies: ['Dart', 'Flutter', 'flutter_svg', 'vibration', 'shared_preferences', 'json_serializable', 'firebase_admob', 'package_info', 'firebase_core', 'firebase_crashlytics', 'flutter_inapp_purchase'],
        tags: ['Dart', 'Flutter', 'Cross-Platform', 'Firebase'],
        imagePlaceholder: 'C',
        imageColor: 'linear-gradient(135deg, #26A69A, #00695C)',
        banner: 'images/projects/cardgame_banner.jpg'
    },
    {
        id: 'media-streaming-2018',
        domain: 'mobile',
        title: 'Сервіс медіастрімінгу',
        role: 'Android-розробник',
        company: 'Nitrix Studio',
        date: 'Серпень 2018 – Грудень 2018',
        description: 'Комплексний медіапортал для перегляду фільмів, серіалів та прямих трансляцій у високій якості. Застосунок оптимізовано для великих екранів із використанням бібліотек Android TV для зручного перегляду з дивана.',
        tasks: [
            'Реалізовано Single Activity Architecture на основі Clean Architecture та управління UI-станами через MVVM/LiveData.',
            'Розроблено універсальний медіаплеєр на основі ExoPlayer та VLC для декодування складних форматів відео (наприклад, AVI).',
            'Адаптовано UI для Android TV за допомогою бібліотеки Leanback для навігації з пульта.'
        ],
        technologies: ['Kotlin', 'ExoPlayer', 'VLC', 'Dagger 2', 'Fetch 2', 'Retrofit 2', 'Room', 'RxJava', 'Jetpack', 'Android Leanback'],
        tags: ['Kotlin', 'ExoPlayer', 'VLC', 'Android TV'],
        imagePlaceholder: 'M',
        imageColor: 'linear-gradient(135deg, #5C6BC0, #283593)',
        banner: 'images/projects/mediastreaming2018_banner.jpg'
    },
    {
        id: 'liftapp-remote',
        domain: 'iot',
        title: 'LiftApp Дистанційне налаштування',
        role: 'Android-розробник',
        company: 'IT Company',
        date: 'Квітень 2018 – Червень 2018',
        description: 'Спеціалізована утиліта дистанційного конфігурування для техніків ліфтів. Дозволяє технічному персоналу бездротово підключатися до головних панелей LiftApp та оновлювати параметри конфігурації без фізичного доступу до портів пристрою.',
        tasks: [
            'Розроблено надійний протокол локального бездротового з\'єднання через Wi-Fi Direct для безпечної передачі конфігурацій.',
            'Рефакторинг застарілого коду обробки мережі для суттєвого покращення стабільності з\'єднання та швидкості передачі даних.'
        ],
        technologies: ['Java', 'Wi-Fi Direct'],
        tags: ['Java', 'Wi-Fi Direct', 'Networking'],
        imagePlaceholder: 'L',
        imageColor: 'linear-gradient(135deg, #8D6E63, #5D4037)',
        banner: 'images/projects/liftapp_remote_banner.jpg'
    },
    {
        id: 'liftapp-bootloader',
        domain: 'iot',
        title: 'LiftApp Завантажувач',
        role: 'Android-розробник',
        company: 'IT Company',
        date: 'Січень 2018 – Березень 2018',
        description: 'Фоновий системний застосунок з root-правами для управління життєвим циклом основного ПЗ LiftApp. Виступає як OTA-менеджер оновлень, що автоматично виявляє, безшумно встановлює та запускає нові версії застосунку.',
        tasks: [
            'Реалізовано процедури беззвучного автоматизованого встановлення ПЗ шляхом виконання низькорівневих root-команд в Android OS.',
            'Налаштовано broadcast-ресивери для подій завантаження системи для управління пристроєм та миттєвого запуску LiftApp після перезавантаження.'
        ],
        technologies: ['Java', 'Root Access', 'Android System Permissions'],
        tags: ['Java', 'Root Access', 'System Administration'],
        imagePlaceholder: 'L',
        imageColor: 'linear-gradient(135deg, #424242, #212121)',
        banner: 'images/projects/liftapp_bootloader_banner.jpg'
    },
    {
        id: 'resistance-local',
        domain: 'mobile',
        title: 'Resistance: Локальна гра',
        role: 'Flutter-розробник / Самостійний розробник',
        company: 'DᎥᗰᗩᒪᎥᑎᗩ',
        date: 'Вересень 2017 – Січень 2018',
        description: 'Цифрова кросплатформна адаптація знаменитої настільної гри в жанрі соціальної дедукції. Розроблена для локальної гри 5-10 гравців на одному пристрої. Сучасний UI в стилі глазоморфізму, детальна історія місій та динамічні теми оформлення.',
        tasks: [
            'Спроєктовано стан застосунку та ігровий цикл за патерном BLoC на Dart.',
            'Розроблено відполіровані темну та світлу теми з сучасними принципами UI-дизайну та плавними анімаціями.',
            'Регулярна підтримка проєкту: повна міграція кодової бази на Null Safety та виправлення вузьких місць продуктивності.'
        ],
        technologies: ['Dart', 'Flutter', 'BLoC', 'firebase_admob', 'shared_preferences', 'flutter_html', 'flutter_socket_io', 'firebase_core', 'firebase_crashlytics'],
        tags: ['Dart', 'Flutter', 'BLoC', 'Party Game'],
        imagePlaceholder: 'R',
        imageColor: 'linear-gradient(135deg, #D32F2F, #B71C1C)',
        icon: 'images/projects/resistance_icon.png',
        banner: 'images/projects/resistance_banner.jpg',
        playStoreLink: 'https://play.google.com/store/apps/details?id=com.divan.theresistance'
    },
    {
        id: 'liftapp',
        domain: 'systems',
        title: 'LiftApp',
        role: 'Android-розробник',
        company: 'IT Company',
        date: 'Вересень 2017 – Грудень 2017',
        description: 'Апаратно-інтегрований цифровий дашборд для ліфтів. Відображає динамічну інформацію для пасажирів: номер поверху в реальному часі, напрямок руху, стрічку новин та рекламні зображення на планшетах, встановлених у кабіні ліфта.',
        tasks: [
            'Нативна C++ SerialPort бібліотека для прямого моніторингу, декодування та обробки апаратних сигналів порту FT232 ліфта.',
            'Адаптовано UI та оптимізовано продуктивність для безперервної цілодобової роботи на Android-планшетах.'
        ],
        technologies: ['Java', 'Android NDK', 'C++', 'SerialPort library'],
        tags: ['Java', 'Android NDK', 'C++', 'Hardware Integration'],
        imagePlaceholder: 'L',
        imageColor: 'linear-gradient(135deg, #FF7043, #D84315)',
        banner: 'images/projects/liftapp_banner.jpg'
    }
];
