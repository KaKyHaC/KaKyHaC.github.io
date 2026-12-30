// Editorial content for the four role-specific CVs. Historical employers, roles,
// dates, degree records and project links are resolved from the portfolio data.

export const verifiedMetrics = {
    googlePlayDownloads: {
        display: '25,000+',
        label: 'cumulative Google Play downloads',
        source: 'Candidate-confirmed total across published Dimalina apps',
        checkedAt: '2026-10-24'
    },
    ticTacToeDownloads: {
        display: '10K+',
        label: 'Google Play downloads',
        source: 'https://play.google.com/store/apps/details?id=com.dvbarannik.tictactoy',
        checkedAt: '2026-10-24'
    },
    aiQuotasDownloads: {
        display: '15,000+',
        label: 'Open VSX downloads',
        source: 'https://open-vsx.org/extension/kakyhac/ai-quota-monitor',
        checkedAt: '2026-12-30'
    }
};

export const summaries = {
    ai: 'Software and product engineer delivering production mobile and web applications since 2017, now shipping 0-to-1 production web platforms and AI tools daily. Combines spec-driven prompting, custom skills and MCP workflows with hands-on architecture, security-minded code review and release ownership.',
    androidMiddle: 'Android developer delivering Kotlin and Java applications since 2017 across streaming, healthcare, smart home and Google Play releases. Focused on steady hands-on feature development, Jetpack Compose UI, clean architecture and practical AI-assisted delivery.',
    android: 'Senior Android developer delivering Kotlin and Java applications since 2017 across high-traffic OTT streaming, healthcare, smart home and consumer mobile products. Combines hands-on architecture and Jetpack Compose modernization with code review, mentoring and release ownership.',
    software: 'Software engineer delivering production applications since 2017, with commercial depth in Android and Flutter alongside shipped web platforms, C++20 and IoT. Turns product requirements and research ideas into maintained software from architecture and implementation to review and release.'
};

export const proofPoints = {
    ai: [
        [verifiedMetrics.googlePlayDownloads.display, 'Google Play downloads'],
        [verifiedMetrics.aiQuotasDownloads.display, 'Open VSX installs'],
        ['8+ yrs · PhD', 'Production & security']
    ],
    androidMiddle: [
        [verifiedMetrics.googlePlayDownloads.display, 'Google Play downloads'],
        ['Kotlin · Compose', 'Coroutines · Flow · Room'],
        ['Mobile · Android TV', 'OTT, devices & Play Store']
    ],
    android: [
        [verifiedMetrics.googlePlayDownloads.display, 'Google Play downloads'],
        ['2017–Present', 'Android delivery'],
        ['Mobile · TV · Devices', 'OTT & hardware scale']
    ],
    software: [
        [verifiedMetrics.googlePlayDownloads.display, 'Google Play downloads'],
        [verifiedMetrics.aiQuotasDownloads.display, 'Open VSX · PhD + patent'],
        ['Mobile · Web · C++ · IoT', 'Engineering range']
    ]
};

export const recentIndependent = {
    company: 'Dimalina Studio',
    period: 'Nov 2025 – Present',
    roles: {
        ai: 'Product & AI Engineer',
        androidMiddle: 'Android Developer',
        android: 'Founder & Mobile Engineer',
        software: 'Founder & Software Engineer'
    },
    aiBullets: [
        { lead: 'Delivered production web platforms from spec to launch:', text: 'built ESMEE (React, Next.js), ProKlimat (Astro, JavaScript) and Klinik Bangsar South (REST APIs, WCAG 2.1 AA) on Cloudflare Pages.' },
        { lead: 'Shipped People Notes (AI Agent CRM):', text: 'built an offline-first Android CRM (Kotlin, Compose, Room, Cloud Firestore, Gemini LLM APIs, Play Billing) parsing natural language into structured updates.' },
        { lead: `Released AI Quotas (${verifiedMetrics.aiQuotasDownloads.display} Open VSX downloads):`, text: 'engineered a zero-dependency TypeScript IDE extension tracking Codex and Antigravity usage budgets across 15 languages (MIT).' },
        { lead: 'Built daily AI-first engineering workflows:', text: 'orchestrated AI Agents in Antigravity IDE, OpenAI Codex and Cursor with custom SKILL.md modules, MCP servers, prompt evals, CI/CD and Git Flow.' }
    ],
    androidMiddleBullets: [
        { lead: 'Built and maintained native Android apps in Kotlin & Jetpack Compose', text: `across Dimalina Studio (${verifiedMetrics.googlePlayDownloads.display} Google Play downloads, Tic-Tac-Toe ${verifiedMetrics.ticTacToeDownloads.display}, People Notes CRM with Room, Firebase Firestore, WorkManager, Hilt & Play Billing).` },
        { lead: 'Applied AI coding tools in daily feature work:', text: 'used OpenAI Codex, Cursor and Antigravity IDE for task breakdown, JUnit test drafting and code review before Play Store releases.' }
    ],
    androidBullets: [
        { lead: 'Dimalina Studio product ownership:', text: `built and maintained consumer Android products (${verifiedMetrics.googlePlayDownloads.display} Google Play downloads, Tic-Tac-Toe ${verifiedMetrics.ticTacToeDownloads.display}) using Kotlin, Compose, Firebase, Hilt, AdMob and Play Billing.` },
        { lead: 'Shipped People Notes (AI Agent CRM):', text: 'built an offline-first Android CRM (Kotlin, Compose, Room, Firestore, WorkManager, Play Billing) using Gemini LLM APIs for structured updates.' },
        { lead: 'Applied spec-driven AI-assisted delivery:', text: `used Antigravity IDE, OpenAI Codex and Cursor for feature work and JUnit testing, and released AI Quotas (${verifiedMetrics.aiQuotasDownloads.display} Open VSX downloads).` }
    ],
    softwareBullets: [
        { lead: 'Delivered production web platforms:', text: 'architected ESMEE (Next.js), ProKlimat (Astro) and Klinik Bangsar South (Vite, WCAG 2.1 AA) from specification to Cloudflare Pages production.' },
        { lead: 'Shipped mobile and AI developer products', text: `including Dimalina Studio apps (${verifiedMetrics.googlePlayDownloads.display} Google Play downloads), People Notes (Gemini AI CRM) and AI Quotas (${verifiedMetrics.aiQuotasDownloads.display} Open VSX downloads, MIT).` },
        { lead: 'Integrated daily AI-assisted engineering:', text: 'combined Antigravity IDE, OpenAI Codex and Cursor with custom SKILL.md modules, MCP workflows and build/test verification.' }
    ]
};

export const career = {
    MEGOGO: {
        company: 'MEGOGO',
        compact: [
            { lead: 'Modernized a large OTT streaming service (millions of users)', text: 'migrating legacy XML screens to Jetpack Compose with Kotlin, Coroutines, Flow, Koin/Dagger DI and CI/CD.' },
            { lead: 'Implemented playback, REST APIs and deep-link flows', text: 'using Retrofit/OkHttp, in-app purchases, parental controls, Install Referrer, custom URIs and JUnit/Mockito unit testing.' }
        ],
        middle: [
            { lead: 'Modernized a large OTT streaming service (millions of users)', text: 'migrating legacy XML screens to Jetpack Compose with Kotlin, Coroutines, Flow, Koin/Dagger DI and Android TV support.' },
            { lead: 'Implemented playback, REST APIs and monetization flows', text: 'using Retrofit/OkHttp, in-app purchases, parental controls, Install Referrer and custom URI deep-link routing.' },
            { lead: 'Improved release stability and test coverage', text: 'writing JUnit/Mockito unit tests, maintaining CI/CD pipelines and resolving edge cases with product, QA and backend teams.' }
        ],
        android: [
            { lead: 'Modernized production UI for a large OTT streaming service (millions of users)', text: 'by migrating legacy XML screens to Jetpack Compose with Kotlin, Coroutines and Flow across mobile and Android TV.' },
            { lead: 'Implemented playback entry, REST APIs and access-control flows', text: 'using Retrofit, OkHttp, Koin/Dagger dependency injection, in-app purchases and parental controls.' },
            { lead: 'Built acquisition and multi-module navigation paths', text: 'using Install Referrer, custom URI schemes and structured deep-link routing.' },
            { lead: 'Strengthened navigation stability, unit testing and CI/CD', text: 'covering modules with JUnit/Mockito tests and resolving edge cases with product, QA and backend teams.' }
        ],
        software: [
            { lead: 'Modernized the Android streaming client (millions of users)', text: 'by migrating legacy XML UI to Jetpack Compose across mobile and Android TV applications.' },
            { lead: 'Delivered playback entry, purchase and parental-control flows', text: 'for mobile and Android TV using ExoPlayer playback workflows.' },
            { lead: 'Built acquisition and multi-module navigation paths', text: 'with Install Referrer, custom URI schemes and improved error handling across modules.' }
        ]
    },
    'CHI Software': {
        company: 'CHI Software',
        middleRole: 'Android Developer',
        compactMiddle: [
            { lead: 'Developed Android apps for healthcare, smart home and security products', text: 'using Kotlin, MVVM, Clean Architecture, Coroutines, Flow, Hilt/Dagger 2 DI, Retrofit/OkHttp, Room and Firebase.' },
            { lead: 'Integrated hardware, background sync and testing', text: 'working with CameraX/Camera2, BLE, WorkManager, C++ OCR via JNI/NDK, JUnit/Mockito unit testing, Git Flow and CI/CD.' }
        ],
        middle: [
            { lead: 'Developed healthcare and clinical Android apps', text: 'in cross-functional teams using Kotlin, MVVM, Clean Architecture, Coroutines, Flow, Hilt/Dagger 2 DI, Room and Firebase.' },
            { lead: 'Built Smart Home and security product features', text: 'integrating Retrofit/OkHttp REST APIs, BLE, WebSockets, WorkManager and custom UI flows.' },
            { lead: 'Integrated device hardware and automated testing', text: 'working with CameraX/Camera2, C++ OCR via JNI/NDK, JUnit/Mockito unit tests, code reviews, Git Flow and CI/CD.' }
        ],
        compactAi: [
            { lead: 'Delivered production mobile systems in cross-functional teams', text: 'across healthcare, smart home and security using Kotlin, Clean Architecture, REST APIs, BLE, CameraX and JNI/NDK.' },
            { lead: 'Led technical delivery and quality practices', text: 'conducting code reviews, mentoring developers, writing unit tests (JUnit) and maintaining CI/CD and Git Flow pipelines.' }
        ],
        android: [
            { lead: 'Delivered healthcare and clinical Android systems', text: 'in cross-functional teams using Kotlin, MVVM, Clean Architecture, Coroutines, Flow, Hilt/Dagger 2 DI and Room.' },
            { lead: 'Built Smart Home and connected-device applications', text: 'integrating Retrofit/OkHttp REST APIs, BLE, WebSockets, WorkManager, Firebase and tailored UI animations.' },
            { lead: 'Engineered security and computer-vision field features', text: 'combining CameraX/Camera2, geotagged media and a C++ OCR engine connected through JNI/NDK.' },
            { lead: 'Led Android delivery on Smart Home', text: 'driving architecture, code reviews, JUnit/Mockito unit testing, mentoring, technical interviews, Git Flow and CI/CD.' }
        ],
        software: [
            { lead: 'Delivered healthcare and clinical mobile systems', text: 'in cross-functional teams using Kotlin, Clean Architecture, Coroutines, Flow, Room and Firebase.' },
            { lead: 'Built Smart Home and IoT companion applications', text: 'integrating REST APIs, BLE, WebSockets, WorkManager and responsive UI.' },
            { lead: 'Engineered camera and native C++ integrations', text: 'connecting CameraX/Camera2, maps and an OCR engine through JNI/NDK.' },
            { lead: 'Led technical delivery across teams', text: 'through architecture decisions, code reviews, JUnit unit testing, mentoring, technical interviews and CI/CD.' }
        ]
    },
    'Nitrix Studio': {
        company: 'Nitrix Studio',
        compactMiddle: [
            { lead: 'Built native Android and Flutter apps', text: 'using Kotlin, Java, Dart, MVVM/MVP and BLoC with ExoPlayer playback, offline downloads, Android Auto and Android TV.' }
        ],
        compactAi: [
            { lead: 'Built native Android and Flutter applications', text: 'using Kotlin, Java, Dart, MVVM/MVP and BLoC with REST APIs, WebSockets and local persistence.' },
            { lead: 'Delivered cross-platform media products', text: 'with ExoPlayer playback, offline downloads, Android Auto and Android TV adaptation.' }
        ],
        shared: [
            { lead: 'Built native Android and Flutter applications', text: 'using Kotlin, Java, Dart, MVVM/MVP and BLoC with REST APIs, WebSockets and local persistence.' },
            { lead: 'Delivered media experiences', text: 'with ExoPlayer playback, offline downloads, Android Auto integration and Android TV adaptation.' }
        ]
    },
    'IT Company': {
        company: 'IT Company',
        compact: [
            { lead: 'Developed LiftApp embedded Android dashboards', text: 'in Java with a native C++ SerialPort library (FT232 hardware), Wi-Fi Direct remote configuration and automated tablet updates.' }
        ],
        shared: [
            { lead: 'Developed LiftApp elevator dashboards', text: 'in Java with a native C++ SerialPort library for continuous FT232 hardware communication.' },
            { lead: 'Built device-management workflows', text: 'for Wi-Fi Direct remote configuration, boot handling and automated application updates on installed tablets.' }
        ]
    }
};

export const aiSkills = [
    ['AI & agentic SDLC', 'Google Antigravity IDE, OpenAI Codex, Cursor, OpenAI API, Claude API, Gemini API, Prompt Engineering, Evals, AI Agents, MCP servers, custom skills (SKILL.md)'],
    ['Web & backend', 'TypeScript, JavaScript, Node.js, Next.js, React, Astro, REST APIs, SQL, PostgreSQL, Firebase/Firestore, Cloudflare Pages, CSS3'],
    ['Mobile & releases', 'Kotlin, Jetpack Compose, Android SDK, Flutter/Dart, Room, Google Play Console & Billing'],
    ['Security & quality', 'Human-in-the-loop AI code review, prompt-injection awareness, PhD in info security, JUnit, CI/CD, Git Flow']
];

export const androidMiddleSkills = [
    ['Android & UI', 'Kotlin, Java, Android SDK, Jetpack Compose, Navigation Compose, XML Views, Material 3, Android TV'],
    ['Architecture & async', 'MVVM, MVI, Clean Architecture, Multi-module, Coroutines, Flow, Hilt, Koin, Dagger 2'],
    ['Data & integrations', 'Room, DataStore, Retrofit, OkHttp, REST, WebSockets, WorkManager, Firebase, Crashlytics, Play Billing, ExoPlayer'],
    ['Quality & AI tools', 'Gradle, JUnit, Mockito, MockK, Git Flow, CI/CD, Play Console, OpenAI Codex, Cursor, Antigravity IDE']
];

export const androidSkills = [
    ['Android & UI', 'Kotlin, Java, Android SDK, Jetpack Compose, Navigation Compose, XML Views, Material 3, Android TV, KMP'],
    ['Architecture & async', 'MVVM, MVI, Clean Architecture, Multi-module, Coroutines, Flow, RxJava, Dagger/Hilt, Koin'],
    ['Data & media', 'Room, DataStore, Retrofit, OkHttp, REST, WebSockets, Firebase, Crashlytics, WorkManager, Play Billing, ExoPlayer'],
    ['Devices & quality', 'Gradle, CameraX/Camera2, BLE, Wi-Fi Direct, NDK/JNI, JUnit, Mockito, MockK, Robolectric, CI/CD, Play Console'],
    ['AI-assisted delivery', 'Google Antigravity IDE, OpenAI Codex, Cursor, Gemini, spec-driven decomposition, code review']
];

export const softwareSkills = [
    ['Mobile', 'Kotlin, Java, Jetpack Compose, Android SDK, KMP, Flutter/Dart, Coroutines, Flow'],
    ['Web & edge', 'Next.js, React, Astro, TypeScript, JavaScript, CSS3, Cloudflare Pages, accessibility, JSON-LD'],
    ['Systems & IoT', 'C++20, CMake, Android NDK/JNI, SIMD, ESP32, LoRa, MQTT, BLE, Wi-Fi Direct'],
    ['Architecture & quality', 'Clean Architecture, MVVM/MVI, REST, WebSockets, Room, Firebase, JUnit, CI/CD, mentoring'],
    ['AI-assisted delivery', 'Google Antigravity IDE, OpenAI Codex, Cursor, Gemini, MCP, custom skills, build & test review']
];

export const projects = {
    androidSecondary: [
        {
            id: 'tic-tac-toe',
            roleOverride: 'Android Developer',
            dateOverride: '2025',
            bullets: [
                `Reached ${verifiedMetrics.ticTacToeDownloads.display} Google Play downloads with local, online and ranked multiplayer modes.`,
                'Built real-time Cloud Firestore synchronization, configurable AI opponents and a Jetpack Compose UI.'
            ],
            stack: 'Kotlin, Jetpack Compose, Cloud Firestore, Room, Play Billing'
        },
        {
            id: 'people-notes',
            roleOverride: 'Android Developer',
            dateOverride: '2025',
            bullets: [
                'Shipped an offline-first personal CRM with cloud sync, reminders and Google Play Billing.',
                'Integrated Gemini to parse natural-language requests into structured contact/event updates for user confirmation.'
            ],
            stack: 'Kotlin, Jetpack Compose, Room, Firestore, Gemini API, Play Billing'
        },
        {
            id: 'lucky-loot-boxes',
            roleOverride: 'Android Developer',
            dateOverride: '2026',
            bullets: [
                'Implemented a collection and probability-driven mobile game with custom Compose animations.',
                'Integrated Google Play Games cloud sync, achievements, leaderboards, AdMob and Play Billing.'
            ],
            stack: 'Kotlin, Jetpack Compose, Play Games Services, AdMob, Play Billing'
        }
    ],
    softwareSecondary: [
        {
            id: 'esmee-bionics',
            roleOverride: 'Lead Web Architect',
            bullets: [
                'Architected a modular Next.js medical product platform with interactive fitting pathways and co-funding flows.',
                'Implemented WCAG 2.1 AA accessibility, JSON-LD medical schema and Cloudflare Pages edge delivery.'
            ],
            stack: 'Next.js, React, JavaScript, CSS3, Cloudflare Pages, JSON-LD, WCAG 2.1 AA'
        },
        {
            id: 'libpolycodec',
            roleOverride: 'C++ Software Architect',
            bullets: [
                'Architected a cross-platform C++20 compression library with zero-allocation static-pool and heap policies.',
                'Implemented polyadic coding (OPC) pipelines with CMake toolchains and SIMD (AVX/NEON) acceleration.'
            ],
            stack: 'C++20, CMake, SIMD (AVX/NEON), Zero-Allocation Architecture, Android NDK'
        },
        {
            id: 'lora-iot-network',
            roleOverride: 'IoT Firmware Engineer',
            bullets: [
                'Developed ESP32/LoRa telemetry firmware for sensor acquisition and long-range packet transmission.',
                'Integrated MQTT broker ingestion and embedded C++ processing components.'
            ],
            stack: 'ESP32, LoRa (SX1276), C++, MQTT, Node-RED'
        },
        {
            id: 'ai-quota-monitor',
            roleOverride: 'Creator & Engineer',
            bullets: [
                `Published an open-source IDE extension (${verifiedMetrics.aiQuotasDownloads.display} Open VSX downloads, MIT) for Codex and Antigravity quotas.`,
                'Built a zero-dependency TypeScript architecture with status bar pins, budget carry-over and 15 languages.'
            ],
            stack: 'TypeScript, VS Code Extension API, OpenAI Codex CLI, Antigravity IDE, i18n'
        }
    ]
};

export const additionalEngineering = 'Additional hands-on work: Kotlin Multiplatform, Flutter/Dart, Next.js/Astro, C++20 and ESP32/LoRa.';
export const languages = 'English - B2 (Upper-Intermediate); Ukrainian - native.';
