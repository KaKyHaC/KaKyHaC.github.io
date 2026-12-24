// Each tab describes the corresponding entry in the bilingual task list.
export const stories = {
  'ai-quota-monitor': ['b4db68','editor','CLI|Daily budget|VS Code|Open VSX','CLI|Денний бюджет|VS Code|Open VSX'],
  'esmee-bionics': ['72daca','medical','Edge|Prostheses|Co-funding|Patient support','Edge|Протези|Співфінансування|Підтримка пацієнтів'],
  'pro-klimat': ['67bfea','browser','Astro|Themes|Motion|Estimates|SEO','Astro|Теми|Анімація|Кошторис|SEO'],
  'klinik-bangsar-south': ['7ddac8','browser','Vite|Privacy|Languages|Accessibility|Schema.org','Vite|Приватність|Мови|Доступність|Schema.org'],
  libpolycodec: ['5fe3eb','codec','Pipeline|Memory|OPC3|CodecSession','Конвеєр|Пам’ять|OPC3|CodecSession'],
  'lucky-loot-boxes': ['ffae52','studio','Probability|Animation|Seasons','Імовірність|Анімація|Сезони'],
  'lora-iot-network': ['69d9ae','network','Sensors|LoRa|Protection|MQTT','Сенсори|LoRa|Захист|MQTT'],
  megogo: ['ff8768','cinema','Compose|Playback|Deep links|Navigation','Compose|Відтворення|Посилання|Навігація'],
  'tic-tac-toe': ['95adff','studio','Three players|Play Games|Online play|Motion','Три гравці|Play Games|Мережева гра|Анімація'],
  'people-notes': ['91dbca','studio','Compose|Sync|Reminders|Billing','Compose|Синхронізація|Нагадування|Оплата'],
  'portfolio-showcase': ['ffd43b','browser','i18n|Design|Lighthouse|Filters','i18n|Дизайн|Lighthouse|Фільтри'],
  'resistance-multiplayer': ['fb7b93','studio','Game state|Sign-in|Interface|Roles','Стан гри|Вхід|Інтерфейс|Ролі'],
  symmetry: ['67cfff','field','CameraX|Maps|Identity','CameraX|Мапи|Авторизація'],
  'epic-clicker': ['e09aff','studio','Release|Heroes|Localization|Analytics','Реліз|Герої|Локалізація|Аналітика'],
  'smart-home': ['66d9cf','field','Leadership|Mentoring|Devices|CI/CD','Команда|Менторство|Пристрої|CI/CD'],
  healthcare: ['8fd9ef','medical','Telehealth|Testing|Support','Телемедицина|Перевірки|Підтримка'],
  'car-plate': ['ffcc74','field','OCR|Camera2|Memory','OCR|Camera2|Пам’ять'],
  'music-streaming-2020': ['f9a8d4','audio','Services|Navigation|Playback|Database','Сервіси|Навігація|Відтворення|База даних'],
  'image-compression': ['adabff','field','Kotlin|Pixels|Documentation','Kotlin|Пікселі|Документація'],
  'music-platform-2019': ['9ae294','audio','MVVM|Dagger 2|Audio|Links','MVVM|Dagger 2|Аудіо|Посилання'],
  'card-game-calculator': ['ffa678','field','Dart|Subscriptions|Unit tests','Dart|Підписки|Модульні тести'],
  'media-streaming-2018': ['be9cff','cinema','Architecture|Video formats|Android TV','Архітектура|Відеоформати|Android TV'],
  'liftapp-remote': ['71c6ff','device','Wi-Fi Direct|Connection','Wi-Fi Direct|З’єднання'],
  'liftapp-bootloader': ['f9bc6c','device','Installation|Startup','Інсталяція|Запуск'],
  'resistance-local': ['ff928d','studio','BLoC|Themes|Maintenance','BLoC|Теми|Підтримка'],
  liftapp: ['90c9f8','device','FT232|24/7 display','FT232|Дисплей 24/7']
};

export function companyName(p, uk) {
  if (p.playStoreLink || p.company === 'DᎥᗰᗩᒪᎥᑎᗩ') return 'Dimalina';
  if (p.company === 'Solo Project') return uk ? 'Власний проєкт' : 'Independent';
  if (p.company === 'Megogo') return 'MEGOGO';
  return p.company;
}

export function teamKey(p) {
  return companyName(p, false);
}

export function caseArt(p) {
  const [color, kind] = stories[p.id] || ['ffd43b','field'];
  return { color: '#' + color, kind };
}
