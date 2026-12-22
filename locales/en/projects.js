/**
 * Projects data — English
 * Fields NOT translated: id, company, tags, technologies, imagePlaceholder,
 *   imageColor, icon, banner, playStoreLink, githubLink
 * Fields translated: title, role, date, description, tasks[]
 */
export default [
    {
        id: 'ai-quota-monitor',
        domain: 'web',
        title: 'AI Quotas: Codex & Antigravity',
        role: 'Creator & Solo Developer',
        company: 'Solo Project',
        date: 'Dec 2026',
        description: 'A compact, zero-dependency VS Code & Antigravity IDE extension for tracking OpenAI Codex and Antigravity AI quotas. Displays weekly and five-hour limits with reset countdowns, calculates a carry-over daily usage budget, and alerts on budget depletion. Open-source (MIT), localized in 15 languages, with 11,000+ downloads on Open VSX.',
        tasks: [
            'Implemented local CLI quota polling for OpenAI Codex and Antigravity (agy) with automatic source detection, manual fallback, and freshness indicators.',
            'Built a carry-over daily usage budget calculator and status bar pin indicators with hover details and threshold notifications.',
            'Engineered a zero-runtime-dependency VS Code Extension API architecture with sidebar webview cards and 15-language localization.',
            'Published and maintained the open-source MIT release on Open VSX, reaching 11,000+ developer downloads.'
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
        title: 'ESMEE — Bionic Prosthetics Platform',
        role: 'Lead Web Architect & UI/UX Engineer',
        company: 'Solo Project',
        date: 'Oct 2026',
        description: 'An advanced digital platform and patient portal for a Kuala Lumpur-based medical manufacturer of powered upper-limb, hand, and finger bionic prosthetics. Built on Next.js and Cloudflare Pages with an interactive 1:1 matching sponsorship ecosystem, specialized clinical fitting pathways, and strict healthcare accessibility standards.',
        tasks: [
            'Architected and engineered a high-performance, modular Next.js web application with edge deployment on Cloudflare Pages, delivering sub-second page loads and zero layout shifts.',
            'Designed interactive product pathways for myHand 1.0 (multi-grip bionic hand), myFinger (active single-digit mechanical prosthesis), and Multi-Finger articulated solutions.',
            'Engineered an interactive 1:1 Co-Funding matching model and sponsorship ecosystem map, visualizing transparent manufacturer co-sponsorship ($8,800 total pathway) and zero-deduction grants.',
            'Developed privacy-first, secure patient support application workflows with confidential intake triage, structured medical organization schema (JSON-LD), and full WCAG 2.1 AA accessibility compliance.'
        ],
        technologies: ['Next.js', 'React', 'JavaScript', 'CSS3', 'Cloudflare Pages', 'Medical Schema / JSON-LD', 'a11y (WCAG 2.1 AA)', 'UI/UX Design'],
        tags: ['Next.js', 'Bionics & MedTech', 'Cloudflare Pages', 'UI/UX & CSS3', 'WCAG a11y'],
        imagePlaceholder: 'E',
        imageColor: 'linear-gradient(135deg, #c7ff4a, #8ebd1a)',
        icon: 'images/projects/esmee_icon.png',
        banner: 'images/projects/esmee_banner.jpg',
        liveLink: 'https://esmee-site.pages.dev/'
    },
    {
        id: 'pro-klimat',
        domain: 'web',
        title: 'ProKlimat — HVAC Platform',
        role: 'Lead Frontend Engineer & UI/UX Architect',
        company: 'Solo Project',
        date: 'Oct 2026',
        description: 'An enterprise-grade commercial web platform and multi-service portal for a climate engineering company providing HVAC installation, industrial maintenance, complex diagnostics, and automotive climate systems. Built on the modern Astro framework with a strong emphasis on Core Web Vitals (sub-second LCP, zero CLS), modular component-driven architecture, and conversion-optimized user flows.',
        tasks: [
            'Architected and engineered the end-to-end frontend architecture using Astro Islands, delivering a near-perfect Google Lighthouse score (100 in Performance, SEO, and Best Practices) with minimal JavaScript runtime footprint.',
            'Architected a reactive multi-theme engine (Dark/Light mode) with zero-flash rendering (FOUC prevention) powered by CSS Custom Properties, semantic design tokens, and persistent state synchronization.',
            'Engineered high-performance GPU-accelerated SVG interactive animations and kinetic UI elements (including an aerodynamic airflow simulator and dynamic animated metric counters) without external heavyweight animation libraries.',
            'Developed interactive multi-step service configuration and dynamic quote calculators, streamlining lead generation and direct conversion through Telegram, Viber, and telephony integrations.',
            'Implemented enterprise-level Technical SEO: structured JSON-LD data (LocalBusiness, AggregateRating, OfferCatalog), strict OpenGraph/Twitter Card protocols, dynamic XML sitemaps, canonical link management, and edge deployment on Cloudflare Pages.'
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
        title: 'Klinik Bangsar South — Medical Portal',
        role: 'Lead Frontend Engineer & UI/UX Architect',
        company: 'Solo Project',
        date: 'Sep 2026',
        description: 'A comprehensive, highly secure, bilingual patient portal and digital service platform for a licensed private medical and sexual health clinic in Kuala Lumpur, Malaysia. Engineered with strict adherence to patient confidentiality, healthcare accessibility standards (WCAG 2.1 AA), multi-tier internationalization, and high-conversion clinical appointment workflows.',
        tasks: [
            'Architected a scalable, modular multi-page frontend architecture using Vite and modern ECMAScript, ensuring high throughput, lightning-fast edge delivery, and sub-second navigation.',
            'Designed and implemented privacy-first, HIPAA/GDPR-aligned confidential inquiry and doctor visit booking flows with encrypted payload dispatch and one-tap emergency triage pathways (including critical HIV PEP <72h rapid response).',
            'Engineered a robust, zero-runtime-overhead internationalization (i18n) system supporting instant client-side switching between English and Bahasa Melayu across complex medical guides and clinical testing directories.',
            'Ensured rigorous accessibility compliance (WCAG 2.1 AA) with accessible color contrast, keyboard-navigable multi-level clinical service menus, ARIA live announcements, and responsive mobile-first UI components.',
            'Structured comprehensive medical schema (MedicalClinic, MedicalCondition, Physician) via JSON-LD, multi-lingual OpenGraph metadata, and optimized static asset delivery via Cloudflare global CDN.'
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
        title: 'LibPolyCodec: Data Compression Library',
        role: 'C++ Software Architect',
        company: 'MITI',
        date: 'Jun 2026 – Present',
        description: 'A high-performance, cross-platform C++ library for static and streaming image processing (compression, cryptography, steganography). Designed for maximum speed and efficiency across diverse architectures, from Desktop/Mobile to UAV microcontrollers, leveraging the Polyadic Coding Algorithm (OPC).',
        tasks: [
            'Architected a 4-layer Data-Driven Pipeline (Data, Pipeline, Modules, Session) with independent black-box modules and symmetric encoding/decoding chains.',
            'Engineered an "Absolute Zero-Allocation" & "No-Exceptions" memory model using a compile-time AllocPolicy (HeapAllocPolicy for general use, StaticPoolPolicy for embedded systems).',
            'Implemented the OPC3 (Polyadic Coding) algorithm with BigInteger support and hybrid hardware acceleration (SIMD AVX/SSE for Desktop, NEON for Mobile).',
            'Designed a unified CodecSession facade supporting zero-allocation batch processing, hot reconfiguration, and adaptive ROI via InformativenessMap.'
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
        role: 'Solo Android Developer',
        company: 'Solo Project',
        date: 'May 2026',
        description: 'A highly engaging drop simulator game where players open loot boxes to build collections of rare items. Features include distinct rarity tiers (Common to Legendary), themed seasons (Cosmic Wonders, Wild Animals), daily streak bonuses, crafting systems, and smooth unboxing animations.',
        tasks: [
            'Engineered the underlying probability algorithms to simulate a balanced and exciting rarity economy.',
            'Designed fluid, satisfying animations for box-opening sequences and implemented an auto-roll system for fast progression.',
            'Added themed seasonal updates and integrated a new "Pick 1 of 3" mechanic alongside AdMob and Google Play Billing.'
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
        title: 'Distributed IoT LoRa Sensor Network',
        role: 'IoT Firmware Engineer',
        company: 'MITI',
        date: 'Sep 2025 – Dec 2025',
        description: 'Development and deployment of a distributed, low-power sensor network based on ESP32 (LilyGO LoRa32) boards. The project encompasses the entire stack from low-level radio parameter optimization and sensor integration (DHT22, PIR, Vibration) to secure encrypted telemetry transmission and real-time data visualization using MQTT and Node-RED.',
        tasks: [
            'Architected distributed sensor nodes for environmental monitoring (temperature/humidity) and perimeter security (motion/vibration detection).',
            'Configured LoRa physical layer parameters (SF, BW, CR, Preamble) to achieve a robust balance between transmission range, power efficiency, and data reliability.',
            'Implemented a secure communication layer using AES-128 encryption and custom ACK-based reliability protocols for packet delivery in unreliable radio environments.',
            'Developed a scalable data pipeline utilizing Mosquitto MQTT broker and Node-RED for real-time visualization, anomaly detection, and automated alert notifications.'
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
        title: 'Megogo Mobile/ATV App',
        role: 'Android Developer',
        company: 'Megogo',
        date: 'Mar 2025 – Nov 2025',
        description: 'A large-scale video streaming service for Android phones and Android TV. The application delivers Live TV and VOD with a massive catalog, user profiles, parental controls, and fast, high-quality playback via ExoPlayer (Leanback for TV).',
        tasks: [
            'Migrated legacy XML-based screens to Jetpack Compose, significantly improving UI rendering performance and long-term code maintainability.',
            'Implemented channel availability and playback entry logic, handling in-app purchases and secure parental controls.',
            'Developed complex deep link handling capabilities using Install Referrer and custom URI schemes to boost marketing and user acquisition.',
            'Strengthened navigation flow, improved error handling across multiple modules, and increased overall unit test coverage.'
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
        title: 'Tic-Tac-Toe: 3 Player Game',
        role: 'Solo Android Developer',
        company: 'Solo Project',
        date: 'Mar 2025 – Present',
        description: 'An innovative multiplayer twist on classic tic-tac-toe designed for 3 players (X, O, ∆) with 10,000+ downloads and a 5.0★ rating. Features a scalable board (from 3x3 up to 7x7), 5 difficulty levels of AI opponents, ranked online matchmaking, custom dynamic backgrounds, and immersive haptics.',
        tasks: [
            'Designed a unique 3-player game board with custom winning/blocking logic and developed 5 difficulty levels for AI opponents.',
            'Integrated Google Play Games Services to power the achievement system, leaderboards, and user authentication.',
            'Architected local, ranked, and real-time online multiplayer modes utilizing Firebase Firestore.',
            'Created an animated UI with custom shadows, seamless screen transitions, daily missions, and a session-based matchmaking rating system.'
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
        role: 'Solo Android Developer',
        company: 'Solo Project',
        date: 'Jan 2025 – Present',
        description: 'A comprehensive personal CRM and contact management application with a perfect 5.0/5 rating. It enables users to organize detailed profiles, track important dates and events, monitor shared finances, and categorize social connections using a clean, customizable dashboard.',
        tasks: [
            'Designed and developed the entire application architecture from scratch using modern Jetpack Compose principles.',
            'Implemented a robust database layer with Firebase Firestore to ensure seamless cross-device data synchronization.',
            'Developed a custom, reliable notification system for birthdays and event reminders via Android WorkManager.',
            'Integrated Google Play Billing and AdMob, allowing users to purchase premium features or remove advertisements.'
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
        title: 'Dmytro Barannik — Portfolio & Showcase',
        role: 'Product Architect & Lead Engineer',
        company: 'Solo Project',
        domain: 'web',
        date: 'Jan 2025 – Present',
        description: 'A high-performance personal portfolio and interactive engineering showcase built with Vite and modern vanilla web standards. Engineered with a glassmorphic Bento UI, sub-second edge delivery, dynamic zero-dependency internationalization (EN/UK), and persistent zero-FOUC theming.',
        tasks: [
            'Architected a modular client-side internationalization (i18n) engine with dynamic namespace chunking, caching, and automatic locale detection without third-party runtime overhead.',
            'Engineered a glassmorphic Bento Grid design system with persistent Dark/Light theming, zero FOUC, and GPU-accelerated micro-interactions.',
            'Achieved a perfect 100 Google Lighthouse score across Performance, Accessibility, and Best Practices with zero layout shifts (zero CLS).',
            'Implemented client-side multi-tier project filtering by engineering domain and affiliated company, unified modal overlays, and custom analytics event tracking via Firebase.'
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
        title: 'Resistance: Multiplayer Game',
        role: 'Solo Android Developer',
        company: 'Solo Project',
        date: 'Dec 2024 – Present',
        description: 'A high-stakes Cold War-era online multiplayer social deduction game inspired by The Resistance: Avalon. Players are secretly assigned roles (e.g., Detective, Hitman, Mole) and must use strategy, deception, and real-time chat to succeed or sabotage missions.',
        tasks: [
            'Developed real-time online multiplayer game logic and state synchronization using Firebase Firestore.',
            'Implemented anonymous secure authentication via Firebase Auth.',
            'Designed a stunning cyberpunk "tactical terminal" aesthetic UI entirely with Jetpack Compose and Material 3.',
            'Engineered complex role-based interactions, including a "Final Assassin Shot" mechanic, and optimized procedural audio handling.'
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
        role: 'Android Developer',
        company: 'CHI Software',
        date: 'Sep 2024 – Mar 2025',
        description: "An enterprise application for safety inspectors and their customers. Inspectors use the app's camera tools to detect gas leaks, automatically tagging media with geolocation data. Customers can view the results, track meta-data, and monitor danger spots via a map interface.",
        tasks: [
            'Integrated CameraX for capturing and processing high-quality media during field inspections, saving metadata directly into Room.',
            'Implemented Google Maps SDK for accurate geospatial visualization of inspection spots and gas leaks.',
            'Configured secure user authentication, identity management, and server data syncing through AWS Cognito and Retrofit.'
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
        role: 'Solo Android Developer',
        company: 'Solo Project',
        date: 'Feb 2024 – Present',
        description: 'A viral idle clicker game with 10,000+ downloads and a 5.0★ rating, where players tap to unlock characters, earn Respect, and climb seasonal leaderboards. Features offline progress, modular hero abilities, combo synergies, and multi-lingual localization.',
        tasks: [
            'Drove the project through the full lifecycle: from core game design, balance, and UI/UX to engineering and Google Play publishing.',
            'Built a modular hero and skin system with unique abilities (e.g., hold-to-auto-tap, x10 critical taps, investment scaling).',
            'Automated app localization into 15+ languages using a custom Python script and the Gemini API, maintaining XML tags and adapting slang.',
            'Instrumented analytics, Remote Config A/B tests, and crash reporting to optimize performance and retention.'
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
        title: 'Smart Home',
        role: 'Lead Android Developer',
        company: 'CHI Software',
        date: 'Dec 2022 – Aug 2024',
        description: 'A centralized control hub application for smart house systems. Users can configure rooms, manage lighting, adjust climate thermostats, monitor live security cameras, and control automated shades across mobile devices, tablets, and dedicated smart panels (TSW, TST, TSR).',
        tasks: [
            'Led the Android development team, conducting strict code reviews with a primary focus on app security, performance, and memory management.',
            'Mentored junior developers, establishing best practices and fostering a culture of continuous technical improvement.',
            'Architected and deployed new hardware integration features, ensuring stable communication with legacy home automation APIs.',
            'Automated the build and deployment processes by setting up robust CI/CD pipelines.'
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
        role: 'Android Developer',
        company: 'CHI Software',
        date: 'Jun 2021 – Nov 2022',
        description: 'A comprehensive B2B/B2C medical portal tailored for patients and doctors. Features include personal account management, integrated telemedicine (secure text, audio, and video consultations), an online marketplace for medical preparations, and a medical forum.',
        tasks: [
            'Designed and integrated complex telehealth features within a robust MVVM and Clean Architecture framework.',
            'Conducted thorough testing of new healthcare features, documenting extensive test plans to meet medical software compliance standards.',
            'Handled regular maintenance and resolved critical bugs to maximize app stability for crucial doctor-patient communications.'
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
        title: 'Car Plate Recognition',
        role: 'Android Developer',
        company: 'CHI Software',
        date: 'Sep 2020 – May 2021',
        description: 'An AI-driven real-time car plate recognition tool. The app analyzes high-speed live camera streams, stores recognized license plates with accompanying photos, allows local database searching, and synchronizes data with remote servers.',
        tasks: [
            'Integrated a native C++ ALPR (Automatic License Plate Recognition) OCR library into the Android ecosystem using JNI.',
            'Bridged Java and native C++ code to optimize high-framerate real-time video processing via the Camera 2 API.',
            'Optimized memory consumption to prevent leaks during continuous long-term camera operations and handled local caching with Room.'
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
        role: 'Android Developer',
        company: 'Nitrix Studio',
        date: 'Apr 2020 – Aug 2020',
        description: 'A premium music streaming platform focused on delivering an enhanced audio experience. Capabilities include full background playback, downloading tracks for offline listening, comprehensive playlist management, and deep integration with Android Auto.',
        tasks: [
            'Developed complex microservices to support a modular and highly scalable backend architecture.',
            'Designed and implemented fresh UI components for intuitive user navigation.',
            'Configured media playback using ExoPlayer and managed offline downloading logic utilizing the Fetch 2 library.',
            'Optimized local database stored procedures to guarantee lightning-fast track retrieval.'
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
        title: 'Image Compression & Steganography',
        role: 'Android Developer',
        company: 'Nitrix Studio',
        date: 'Nov 2019 – Mar 2020',
        description: 'A specialized security utility designed to compress and encode images while applying advanced steganography techniques. This allows users to secretly embed and extract hidden data within standard image files across both mobile and desktop platforms.',
        tasks: [
            'Architected and engineered the application from scratch using Kotlin and Spring Framework for the backend processing.',
            'Implemented complex image processing algorithms to safely manipulate pixel data without corrupting the hidden payload.',
            'Authored detailed technical documentation and executed comprehensive test plans to ensure encryption logic integrity.'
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
        title: 'Music Streaming Platform',
        role: 'Android Developer',
        company: 'Nitrix Studio',
        date: 'Jun 2019 – Oct 2019',
        description: 'A robust digital streaming ecosystem enabling users to discover music, organize extensive playlists, cache tracks for offline use, and natively share content with friends through dynamic links.',
        tasks: [
            'Built the application adhering strictly to Clean Architecture and MVVM patterns to ensure a maintainable codebase.',
            'Managed complex dependency injection hierarchies with Dagger 2.',
            'Engineered a feature-rich audio player using ExoPlayer and programmed reliable offline file synchronization with Fetch.',
            'Integrated Firebase Dynamic Links to facilitate seamless content sharing and user onboarding.'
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
        title: 'Card Game Score Calculator',
        role: 'Flutter Developer',
        company: 'Nitrix Studio',
        date: 'Jan 2019 – May 2019',
        description: 'A versatile cross-platform Flutter utility for tracking scores in popular card games. The app features multiple distinct game modes, detailed score history logs, engaging UI animations, premium subscription models, and dual-language localization.',
        tasks: [
            'Designed and implemented new features in Dart to meet core player needs and improve the tracking experience.',
            'Integrated Firebase AdMob for monetization and Flutter In-App Purchases for premium subscriptions.',
            'Wrote comprehensive unit tests for Dart business logic and refactored the codebase to ensure smooth 60fps animations.'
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
        title: 'Media Streaming Service',
        role: 'Android Developer',
        company: 'Nitrix Studio',
        date: 'Aug 2018 – Dec 2018',
        description: 'A comprehensive media portal delivering high-quality streaming for movies, TV series, and live broadcasting. The app is highly optimized for large screens, utilizing Android TV libraries to ensure a seamless couch-viewing experience.',
        tasks: [
            'Executed a Single Activity Architecture based on Clean Architecture principles and managed UI states with MVVM/LiveData.',
            'Developed a universal media player bridging ExoPlayer and VLC to natively decode varied and complex video formats (e.g., AVI).',
            'Adapted the user interface specifically for Android TV using the Leanback library to support remote-control navigation.'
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
        title: 'LiftApp Remote Setup',
        role: 'Android Developer',
        company: 'IT Company',
        date: 'Apr 2018 – Jun 2018',
        description: 'A specialized remote configuration utility for elevator technicians. Allows maintenance workers to wirelessly connect to the main LiftApp panels and update configuration parameters safely without needing physical access to the device ports.',
        tasks: [
            'Engineered a reliable local wireless connection protocol utilizing Wi-Fi Direct to securely transmit configuration payloads.',
            'Refactored legacy network-handling code to dramatically improve connection stability, maintainability, and data transfer speeds.'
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
        title: 'LiftApp Bootloader',
        role: 'Android Developer',
        company: 'IT Company',
        date: 'Jan 2018 – Mar 2018',
        description: 'A background system application requiring root privileges, designed to manage the lifecycle of the main LiftApp software. It acts as an OTA update manager that automatically detects, silently installs, and launches new application versions.',
        tasks: [
            'Implemented silent, automated software installation routines by executing low-level root commands within the Android OS.',
            'Configured broadcast receivers for boot events to manage the device lifecycle and ensure the main LiftApp launches instantly upon system boot.'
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
        title: 'Resistance: Local Game',
        role: 'Flutter Developer / Solo Developer',
        company: 'DᎥᗰᗩᒪᎥᑎᗩ',
        date: 'Sep 2017 – Jan 2018',
        description: 'A digital, cross-platform adaptation of the famous social deduction board game. Designed to be played locally by 5 to 10 players on a single device. Features a modern glassmorphism UI, detailed mission tracking histories, and dynamic visual theming.',
        tasks: [
            'Architected the application state and core game loop logic using the BLoC pattern in Dart.',
            'Developed highly polished dark and light themes utilizing modern UI design principles and smooth slide animations.',
            'Continually maintained the project, completely migrating the codebase to Null Safety and addressing performance bottlenecks.'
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
        role: 'Android Developer',
        company: 'IT Company',
        date: 'Sep 2017 – Dec 2017',
        description: "A hardware-integrated digital dashboard for elevators. Renders dynamic information to passengers, including real-time floor numbers, traffic direction, news feeds, and promotional images directly on tablet displays installed in the elevator cab.",
        tasks: [
            "Utilized a native C++ SerialPort library to directly monitor, decode, and process physical hardware signals from the elevator's FT232 port.",
            'Adapted the UI layer and optimized performance specifically for continuous, 24/7 operation on Android tablet devices.'
        ],
        technologies: ['Java', 'Android NDK', 'C++', 'SerialPort library'],
        tags: ['Java', 'Android NDK', 'C++', 'Hardware Integration'],
        imagePlaceholder: 'L',
        imageColor: 'linear-gradient(135deg, #FF7043, #D84315)',
        banner: 'images/projects/liftapp_banner.jpg'
    }
];
