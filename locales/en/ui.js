/** UI strings for English */
export default {
    meta: {
        lang: 'en',
        description: 'Dmytro Barannik - Senior / Staff Software Engineer | Tech Lead | PhD',
        ogTitle: 'Dmytro Barannik - Senior / Staff Software Engineer | Tech Lead | PhD',
        ogDescription: 'Senior / Staff Software Engineer | Tech Lead | PhD with 9+ years of commercial experience.',
    },
    profile: {
        role: 'Senior / Staff Software Engineer',
        subRole: 'Tech Lead | PhD',
        tagline: '9+ years of crafting high-performance, scalable software experiences.',
        downloadCV: 'Download CV',
    },
    cvModal: {
        "closeLabel": "Close dialog",
        "kicker": "PDF RESUME",
        "directLabel": "Android CV · Direct download",

        "title": "Download CV",
        "subtitle": "Choose the focus that matches the role:",
        "staffBadge": "Mobile, web, systems & research",
        "staffTitle": "Software Engineer",
        "staffDesc": "Production mobile experience plus shipped web, C++ and IoT work, consumer products, PhD research and a patent.",
        "staffBtn": "Download Software Engineer CV",
        "aiBadge": "1-page · AI & Vibe-Coding",
        "aiTitle": "AI-First Product Engineer",
        "aiDesc": "Production Next.js/Astro web platforms, Gemini AI CRM, 15,000+ Open VSX extension, MCP/Skills & spec-driven delivery.",
        "aiBtn": "Download AI-First CV",
        "androidBadge": "Primary CV · Hands-on development",
        "androidTitle": "Senior Android Developer",
        "androidDesc": "Kotlin, Compose, streaming and device integration, with 25,000+ Google Play downloads and a shipped Gemini feature.",
        "androidBtn": "Download Android CV",
        "footerNote": "ATS-friendly PDFs in English with selectable text. Direct download opens the Android CV.",
        "format": "2 pages · English",
        "format1p": "1 page · English",
        "textFormat": "Selectable text"
},
    nav: {
        about: 'About',
        skills: 'Skills',
        experience: 'Experience',
        projects: 'Projects',
        research: 'Research & Education',
    },
    sections: {
        about: 'About Me',
        skills: 'Skills',
        experience: 'Experience',
        projects: 'Projects',
        research: 'Research & Education',
    },
    about: {
        title1: 'Senior / Staff Software Engineer | Tech Lead | PhD',
        bio1: 'I am a Senior / Staff Software Engineer and Tech Lead with over 9 years of commercial experience architecting and delivering high-load, resilient software systems. My foundation is built on deep technological maturity: from high-throughput mobile streaming architectures (Kotlin, Clean Architecture, Coroutines) and low-level algorithmic engines (C++20, SIMD vectorization, zero-allocation memory models) to distributed IoT firmware and modern edge web platforms.',
        bio4: 'Across these domains, I work beyond implementation: I translate product and operational constraints into technical decisions, connect application, backend, hardware and delivery concerns, and stay accountable for maintainability after release. The technology changes with the problem; the standard of ownership does not.',
        bio2: '<strong>Agentic Software Engineering:</strong> AI orchestration is a central pillar of my engineering workflow. Operating as a Tech Lead over autonomous coding agents (Google Antigravity with Gemini, GPT/Codex), I drive spec-driven development, define strict architectural guardrails, and enforce zero-trust test-driven verification loops.',
        bio3: '<i>I champion product craftsmanship, pragmatic system design, and transparent Agile/Scrum cultures that foster rapid innovation, healthy peer reviews, and engineering excellence.</i>',
        title2: 'Product & Leadership',
        leadership1: '<strong>Indie Development (DᎥᗰᗩᒪᎥᑎᗩ):</strong> Built and published multiple commercial products with <strong>25,000+ total downloads</strong> and an exceptional <strong>5.0★ rating</strong>. Highlights include <em>Tic-Tac-Toe: 3 Player Game</em> (10,000+ downloads, 5.0★), <em>Brainrot Clicker: Aura Farming</em> (10,000+ downloads, 5.0★), and <em>People Notes: AI Agent CRM</em> (5.0★). Managed full product lifecycles, real-time multiplayer backends (Firestore), and monetization.',
        leadership2: '<strong>Technical Leadership & Mentorship:</strong> Extensive experience steering engineering teams, conducting rigorous architecture and code reviews, establishing CI/CD quality gates, and coaching engineers toward technical autonomy.',
        title3: 'Research & Academic',
        research1: '<strong>Academic Status:</strong> PhD in Electronic Communications and Radio Engineering (NURE, 2025). Associate Professor at the Department of Combating Cybercrime at Kharkiv National University of Internal Affairs (KhNUIA).',
        research2: '<strong>Achievements:</strong> Holder of a patent for non-equilibrium positional video stream coding. Author of multiple peer-reviewed publications in Scopus-indexed journals (Q3). Recipient of the Cabinet of Ministers of Ukraine Scholarship for Young Scientists (2025).',
    },
    approach: {
        "details": "Technical details",
        "choose": "Select a stage",
        "scenes": [
            {
                "kind": "scope",
                "tab": "Architecture",
                "title": "Separation of concerns",
                "steps": [
                    {
                        "label": "Presentation",
                        "text": "The player screen sends a play request to a use case and displays the resulting state. Network retries stay out of the UI."
                    },
                    {
                        "label": "Application",
                        "text": "The playback use case checks access and requests a stream through a port. The application owns that interface, so it can work with different providers."
                    },
                    {
                        "label": "Domain",
                        "text": "A playback policy decides whether a subscription grants access at a given time. I can test that rule without a player, network or database."
                    },
                    {
                        "label": "Infrastructure",
                        "text": "An adapter implements the application’s port using HTTP or a local cache. For tests I can substitute an in-memory implementation."
                    }
                ],
                "details": [
                    {
                        "lead": "Release quality",
                        "text": "I automate builds and tests in CI/CD and investigate crashes after release."
                    },
                    {
                        "lead": "Single Source of Truth (KMP & C++)",
                        "text": "I estimate potential savings of up to 40% when several clients can reuse the same business logic. The actual share depends on the platform-specific work."
                    },
                    {
                        "lead": "Offline-First Resilience",
                        "text": "The interface reads from SQLite or Room while background jobs synchronize pending changes."
                    },
                    {
                        "lead": "End-to-End Scalability",
                        "text": "Seamless telemetry pipeline from low-level hardware (ESP32/BLE) to high-load Ktor cloud microservices."
                    },
                    {
                        "lead": "Client platforms",
                        "text": "Android · iOS · 60/120 FPS · Compose Multiplatform · macOS · Windows · React · Astro · Edge SSR"
                    },
                    {
                        "lead": "Data transport",
                        "text": "REST · WebSockets · gRPC · Event Bus · HAL · BLE 5.0 · LoRaWAN"
                    },
                    {
                        "lead": "Clients",
                        "text": "I use Jetpack Compose on Android, Compose Multiplatform for shared interfaces and MVI to make state changes predictable."
                    },
                    {
                        "lead": "Shared logic",
                        "text": "I keep business rules in Kotlin Multiplatform modules so each platform can change its interface independently."
                    },
                    {
                        "lead": "Native SDK",
                        "text": "For video processing, I move the most time-sensitive operations into C++ and use SIMD instructions on ARM and x86."
                    },
                    {
                        "lead": "Infrastructure",
                        "text": "I connect ESP32 and BLE devices to cloud APIs and use Room and SQLite for offline access."
                    }
                ],
                "caption": "Arrows show code dependencies",
                "principles": "SOLID · Dependency inversion · Modularity · Testability",
                "example": "Example · Video playback"
            },
            {
                "kind": "agentic",
                "tab": "AI orchestration",
                "title": "How I coordinate AI agents",
                "steps": [
                    {
                        "label": "Specification",
                        "text": "I define API contracts, failure cases and acceptance criteria before generating code."
                    },
                    {
                        "label": "Delegation",
                        "text": "I split a change into independent tasks and set ownership boundaries for Codex, Claude, Gemini and Antigravity."
                    },
                    {
                        "label": "Validation",
                        "text": "I run static analysis and contract tests to catch incompatible changes across parallel tasks."
                    },
                    {
                        "label": "My review",
                        "text": "I review test failures, edge cases and architectural changes before merging."
                    }
                ],
                "details": [
                    {
                        "lead": "Review",
                        "text": "I check proposed changes against the specification, run static analysis and contract tests, and review the final diff myself."
                    },
                    {
                        "lead": "Parallel execution",
                        "text": "My 8× speed estimate applies to parallel tasks only. It does not predict delivery time for a whole product."
                    }
                ],
                "diagram": [
                    "API · Tests",
                    "CI · Contract tests",
                    "Dmytro · Code review"
                ]
            },
            {
                "kind": "product",
                "tab": "Product",
                "title": "From idea to ongoing support",
                "steps": [
                    {
                        "label": "Understand",
                        "text": "I start with one action a user needs to complete. In People Notes, that means finding a detail about someone in a collection of personal notes."
                    },
                    {
                        "label": "Design",
                        "text": "I map the main flow in Figma and design the screen states a user will encounter, including what happens offline."
                    },
                    {
                        "label": "Build",
                        "text": "Integrated real-time Cloud Firestore backends, offline-first synchronization, Google Play In-App Purchases, and optimized AdMob mediation."
                    },
                    {
                        "label": "Verify",
                        "text": "I test changes before publishing to Google Play and check crash reports once the release reaches users."
                    },
                    {
                        "label": "Support",
                        "text": "I ship updates, fix issues and refine the store listings. My six independent apps have reached 25,000+ downloads on Google Play."
                    }
                ],
                "details": [
                    {
                        "lead": "DᎥᗰᗩᒪᎥᑎᗩ Studio",
                        "text": "Bootstrapped and shipped 6 independent Android products with 25,000+ total downloads on Google Play, owning product design, architecture, and deployment."
                    },
                    {
                        "lead": "End-to-End Execution",
                        "text": "Owned complete product lifecycles solo: UX/UI Figma design, Kotlin/Android architecture, Google Play store deployment, and ASO optimization."
                    },
                    {
                        "lead": "Stability & ASO",
                        "text": "Zero crash rate, rapid OTA releases, and organic store discovery."
                    }
                ],
                "apps": [
                    {
                        "id": "tictactoe",
                        "name": "Tic-Tac-Toe 3P",
                        "tag": "10K+ DL · Multiplayer",
                        "icon": "images/projects/tictactoe_icon.png",
                        "playUrl": "https://play.google.com/store/apps/details?id=com.dvbarannik.tictactoy"
                    },
                    {
                        "id": "peoplenotes",
                        "name": "People Notes AI",
                        "tag": "Gemini AI · Offline CRM",
                        "icon": "images/projects/peoplenotes_icon.png",
                        "playUrl": "https://play.google.com/store/apps/details?id=com.dvbarannik.peoplenotes"
                    },
                    {
                        "id": "lucky",
                        "name": "Lucky Loot Boxes",
                        "tag": "Loot Box Simulator",
                        "icon": "images/projects/lucky_icon.png",
                        "playUrl": "https://play.google.com/store/apps/details?id=com.dvbarannik.luckylootbox"
                    },
                    {
                        "id": "brainrot",
                        "name": "Brainrot Clicker",
                        "tag": "Arcade Clicker",
                        "icon": "images/projects/brainrotclicker_icon.png",
                        "playUrl": "https://play.google.com/store/apps/details?id=com.dvbarannik.brainrotclicker2"
                    },
                    {
                        "id": "nightfall",
                        "name": "Operation Nightfall",
                        "tag": "Tactical Action",
                        "icon": "images/projects/resistance_multiplayer_icon.png",
                        "playUrl": "https://play.google.com/store/apps/details?id=com.dvbarannik.operation.nightfall"
                    },
                    {
                        "id": "resistance",
                        "name": "The Resistance",
                        "tag": "Social Deduction",
                        "icon": "images/projects/resistance_icon.png",
                        "playUrl": "https://play.google.com/store/apps/details?id=com.divan.theresistance"
                    }
                ],
                "store": "https://play.google.com/store/apps/dev?id=7572188664286438813"
            },
            {
                "kind": "research",
                "tab": "Research",
                "title": "From hypothesis to LibPolyCodec",
                "steps": [
                    {
                        "label": "Hypothesis",
                        "text": "Can a video stream take up less space if the encoding adapts to the structure of each segment?"
                    },
                    {
                        "label": "Model",
                        "text": "I use non-equilibrium positional coding with an adaptive basis for transformed video segments."
                    },
                    {
                        "label": "Experiment",
                        "text": "I compare compressed size, throughput and memory use. A smaller stream is only useful if the device can process it in time."
                    },
                    {
                        "label": "Patent",
                        "text": "I co-authored Ukrainian utility model patent UA 144599 for a method of reducing the amount of data in a video stream."
                    },
                    {
                        "label": "Library",
                        "text": "In LibPolyCodec I implement the method in C++20 with AVX2 and ARM NEON. A static pool keeps heap allocations out of the hot path."
                    }
                ],
                "details": [
                    {
                        "lead": "SIMD Hardware Acceleration",
                        "text": "4.2x throughput speedup via AVX2 and ARM NEON for 60+ FPS video streams"
                    },
                    {
                        "lead": "Absolute Zero-Allocation",
                        "text": "0 bytes heap allocation on hot path, 64KB static memory pool for UAV avionics"
                    },
                    {
                        "lead": "State Patent & Reliability",
                        "text": "State Patent of Ukraine, zero C++ exceptions (poly::Status), secure .BAR stream"
                    },
                    {
                        "lead": "Teaching",
                        "text": "I earned my PhD at NURE in 2025 and teach cybersecurity as an associate professor at KhNUIA."
                    },
                    {
                        "lead": "Publications",
                        "text": "The archive includes 68 publications on data compression, information security and streaming protocols, including articles in Scopus Q3 journals."
                    },
                    {
                        "lead": "Recognition",
                        "text": "In 2025 I received a Cabinet of Ministers of Ukraine scholarship for young scientists."
                    },
                    {
                        "lead": "Radio link compression",
                        "text": "Reported improvement in compression ratio of 28%."
                    }
                ],
                "diagram": [
                    "Video",
                    "Model",
                    "Tests"
                ]
            }
        ]
    },
    skills: {
        programming_languages: 'Languages',
        android_core_and_ui: 'Android & Mobile',
        architecture_and_design: 'Architecture & Design',
        asynchrony_and_networking: 'Network & Concurrency',
        databases_and_local_storage: 'Data Storage',
        cloud_and_backend: 'Cloud & Auth',
        dependency_injection: 'Dependency Injection',
        multimedia_hardware_and_camera: 'Media & Hardware',
        testing_and_debugging: 'Testing & Profiling',
        monetization_analytics_and_devops: 'DevOps & Product Growth',
        systems_and_cpp: 'Systems & C++20',
        modern_web_and_edge: 'Modern Web & Edge',
        iot_and_embedded: 'IoT & Embedded',
        cybersecurity_and_research: 'Cybersecurity & R&D',
        inferred_game_dev_and_publishing: 'Game Dev & Publishing',
        ai_orchestration_and_agentic_engineering: 'AI Orchestration & Agents',
    },
    expertise: {
        shortSearch: 'Search',
        projectLabel: 'Project', previousProject: 'Previous project', nextProject: 'Next project',
        stack: 'Project stack', used: 'Related skills', open: 'Open case study',
        lineHelp: 'Expand a category or select an icon to explore a skill.',
        bySkill: 'By technology', byProject: 'By project', selectProject: 'Select project',
        search: 'Search skills or projects', filter: 'Engineering disciplines', all: 'All',
        skills: 'Skills', groups: 'Categories', projects: 'Projects', related: 'Related projects',
        empty: 'No matches with these filters.', reset: 'Clear filters', close: 'Close',
        nearby: 'Related skills', about: 'Technology overview', ble: 'BLE integration at CHI Software',
        example: 'Example: a streaming app can share subscription checks and use native players for playback.'
    },
    skillsGroups: {
        core: 'Core & Leadership',
        platforms: 'Platforms & Ecosystem',
        foundation: 'Engineering Foundation',
        quality: 'Quality & Delivery',
    },
    directionsUi: {
        activeFilter: 'Active filter · Click to reset',
        clickToFilter: 'Filter portfolio by this direction',
    },
    skillsUi: {
        allDomains: 'All Specializations',
        filterDomainAria: 'Filter competencies by technical domain',
        overviewTitle: 'Chapter at a Glance',
        overviewHint: 'Click any skill to jump to production dossier',
        skillsCount: 'Skills in chapter',
        projectsCount: 'Connected projects',
        categoryDossier: 'Dossier chapter',
        totalCategories: 'Categories',
        skillsUnit: 'skills',
        projectsUnit: 'projects',
    },
    experience: {
        projectsBtn: 'Projects',
        present: 'Present',
    },
    projects: {
        sectionTitle: 'Projects',
        clearFilter: 'Clear Filter',
        domainFilters: {
            all: 'All',
            mobile: 'Mobile',
            systems: 'Systems & C++',
            web: 'Modern Web',
            iot: 'IoT & Embedded',
        },
        keyAchievements: 'Key Achievements',
        technologies: 'Technologies',
        openLink: 'Open Link',
        googlePlay: 'Google Play',
        github: 'GitHub',
        website: 'Visit Website',
        noProjects: 'No projects found matching the selected filter.',
    },
    research: {
        patents: 'Patents',
        publications: 'Scientific Publications',
        conferences: 'Conference Proceedings',
        awards: 'Awards & Activities',
    },
    education: {
        researchFocus: 'Research Focus:',
    },
};
