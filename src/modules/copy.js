import enPortfolio from '../../locales/en/portfolio.js';
import ukPortfolio from '../../locales/uk/portfolio.js';
import enUi from '../../locales/en/ui.js';
import ukUi from '../../locales/uk/ui.js';
import { getLang } from '../i18n/index.js';
import { $, $$ } from '../utils/dom.js';

export const COPY = {
  en: {
    language: 'Українська',
    light: 'Light theme',
    dark: 'Dark theme',
    nav: {
      about: 'About',
      directions: 'Directions',
      projects: 'Projects',
      experience: 'Experience',
      approach: 'Approach',
      skills: 'Skills',
      research: 'Research & Education',
      contact: 'Contact'
    },
    hero: enPortfolio,
    sections: {
      projects: ['Engineering portfolio', 'Projects'],
      approach: ['Engineering approach', 'How I engineer'],
      experience: ['Experience', 'Career & leadership', 'I led Android development at CHI Software, worked on streaming at MEGOGO and published my own apps through Dimalina Studio.'],
      skills: ['Competencies', 'Engineering expertise', 'Choose a skill to explore how I use it.'],
      research: ['Applied science', 'Research & Education'],
      contact: ['Let’s work together', 'Let’s build something exceptional.', 'Tell me what you are building and what makes it difficult. I will be glad to discuss where my experience can help.']
    },
    filters: {
      all: 'All',
      compactSearch: 'Projects or technologies…',
      search: 'Search projects and technologies…',
      reset: 'Reset filters',
      found: n => `${n} project${n === 1 ? '' : 's'}`,
      empty: 'No projects match these filters.'
    },
    directionText: {
      android: 'Native mobile products, TV experiences and platform integrations.',
      kmp: 'Shared Kotlin foundations for products across platforms.',
      flutter: 'Cross-platform apps, product UI and application architecture.',
      web: 'Fast, accessible platforms deployed at the edge.',
      iot: 'Connected devices, telemetry and reliable radio communication.',
      embedded: 'Native libraries, hardware integration, and resource-constrained systems.',
      research: 'Applied algorithms, publications, patents, grants and technical competitions.'
    },
    project: 'View project',
    companyProjects: 'Related projects',
    skillProjects: 'Related projects',
    current: 'Current',
    educationHigher: 'Higher education',
    educationFoundation: 'Secondary education',
    educationProgram: 'Programme',
    educationDiploma: 'Diploma',
    educationHonours: 'With honours',
    educationCertificate: 'Certificate',
    researchLabels: {
      patents: 'Patents',
      publications: 'Scientific publications',
      conferences: 'Conference proceedings',
      awards: 'Awards & activities'
    },
    researchHub: {
      phdBadge: 'PhD Dissertation',
      patentBadge: 'Utility Model Patent',
      monographBadge: 'Academic Monograph',
      coreMilestones: 'Core Research Milestones',
      archiveTitle: 'Scientific Publications Archive',
      archiveSubtitle: '68 peer-reviewed publications and conference proceedings across 12 years of research.',
      searchPlaceholder: 'Search publications, topics, authors, or venues…',
      allYears: 'All years',
      allPublishers: 'All venues',
      copyCitation: 'Copy citation',
      copied: 'Copied!',
      viewDoi: 'Open DOI',
      publications: 'publications',
      empty: 'No publications match your search criteria.',
      awardsTitle: 'Academic Honors & Activities'
    },
    educationFocus: 'Research focus:',
    cvModal: enUi.cvModal
  },
  uk: {
    language: 'English',
    light: 'Світла тема',
    dark: 'Темна тема',
    nav: {
      about: 'Про мене',
      directions: 'Напрями',
      projects: 'Проєкти',
      experience: 'Досвід',
      approach: 'Підхід',
      skills: 'Компетенції',
      research: 'Дослідження та освіта',
      contact: 'Контакти'
    },
    hero: ukPortfolio,
    sections: {
      projects: ['Інженерне портфоліо', 'Проєкти'],
      approach: ['Інженерний підхід', 'Як я працюю'],
      experience: ['Досвід', 'Кар’єра та лідерство', 'Керував Android-розробкою у CHI Software, працював над стримінгом у MEGOGO та публікував власні застосунки в Dimalina Studio.'],
      skills: ['Компетенції', 'Інженерні навички', 'Оберіть навичку, щоб побачити, як я її застосовую.'],
      research: ['Прикладна наука', 'Дослідження та освіта'],
      contact: ['Поговорімо про співпрацю', 'Створімо щось особливе.', 'Розкажіть, що ви створюєте і в чому складність. Обговоримо, як мій досвід може допомогти.']
    },
    filters: {
      all: 'Усі',
      compactSearch: 'Проєкти чи технології…',
      search: 'Пошук за проєктами й технологіями…',
      reset: 'Скинути фільтри',
      found: n => `${n} ${({ one: 'проєкт', few: 'проєкти' })[new Intl.PluralRules('uk').select(n)] || 'проєктів'}`,
      empty: 'За цими фільтрами проєктів не знайдено.'
    },
    directionText: {
      android: 'Нативні мобільні продукти, TV-досвід та інтеграції з платформою.',
      kmp: 'Спільна Kotlin-основа для продуктів на різних платформах.',
      flutter: 'Кросплатформні застосунки, продуктовий UI та архітектура.',
      web: 'Високошвидкісні доступні (a11y) веб-платформи з edge-розгортанням.',
      iot: 'Підключені пристрої, телеметрія та надійний радіозв’язок.',
      embedded: 'Нативні бібліотеки, інтеграція з апаратним забезпеченням та системи з обмеженими ресурсами.',
      research: 'Прикладні алгоритми, публікації, патенти, гранти й технічні конкурси.'
    },
    project: 'Відкрити проєкт',
    companyProjects: 'Пов’язані проєкти',
    skillProjects: 'Пов’язані проєкти',
    current: 'Зараз',
    educationHigher: 'Вища освіта',
    educationFoundation: 'Середня освіта',
    educationProgram: 'Освітня програма',
    educationDiploma: 'Диплом',
    educationHonours: 'З відзнакою',
    educationCertificate: 'Атестат',
    researchLabels: {
      patents: 'Патенти',
      publications: 'Наукові публікації',
      conferences: 'Матеріали конференцій',
      awards: 'Нагороди та діяльність'
    },
    researchHub: {
      phdBadge: 'Дисертація PhD',
      patentBadge: 'Патент на корисну модель',
      monographBadge: 'Академічна монографія',
      coreMilestones: 'Ключові наукові досягнення',
      archiveTitle: 'Реєстр наукових праць',
      archiveSubtitle: '68 рецензованих публікацій у наукових журналах та матеріалах конференцій за 12 років досліджень.',
      searchPlaceholder: 'Пошук публікацій, тем, авторів або видань…',
      allYears: 'Усі роки',
      allPublishers: 'Усі видання',
      copyCitation: 'Скопіювати цитування',
      copied: 'Скопійовано!',
      viewDoi: 'Відкрити DOI',
      publications: 'публікацій',
      empty: 'За цим запитом публікацій не знайдено.',
      awardsTitle: 'Відзнаки та академічна діяльність'
    },
    educationFocus: 'Напрям досліджень:',
    cvModal: ukUi.cvModal
  }
};

export const copy = () => COPY[getLang()];

const searchSizes = new ResizeObserver(entries => {
  const { filters, researchHub } = copy();
  for (const { target, contentRect } of entries) {
    const projects = target.id === 'project-search';
    const full = projects ? filters.search : researchHub.searchPlaceholder;
    const compact = projects ? filters.compactSearch : target.getAttribute('aria-label') + '…';
    target.placeholder = contentRect.width < (projects ? 310 : 390) ? compact : full;
  }
});

export function observeSearchFields() {
  searchSizes.disconnect();
  $$('#project-search, #research-search-input').forEach(input => searchSizes.observe(input));
}

export function updateThemeLabel() {
  const light = document.documentElement.dataset.theme === 'light';
  const label = $('#theme-label');
  const icon = $('#theme-icon');
  if (label) label.textContent = light ? copy().dark : copy().light;
  if (icon) icon.className = light ? 'fas fa-moon' : 'fas fa-sun';
}

export function applyCopy() {
  const c = copy();
  document.documentElement.lang = getLang();
  
  $('#lang-toggle').textContent = getLang() === 'en' ? 'UA' : 'EN';
  $('#lang-toggle').setAttribute('aria-label', $('#lang-toggle').textContent + ' · ' + c.language);
  $('.skip-link').textContent = c.hero.skip;
  $('#menu-toggle').setAttribute('aria-label', c.hero.menu);
  $('#navigation').setAttribute('aria-label', c.hero.menu);
  for (const mode of ['gallery','grid','list']) {
    const button = $('#' + mode + '-view');
    button.title = c.hero[mode];
    button.setAttribute('aria-label', button.title);
  }
  $('#gallery-prev').setAttribute('aria-label',c.hero.previous);
  $('#gallery-next').setAttribute('aria-label',c.hero.next);
  $('#gallery-skip').textContent = c.hero.skipProjects + ' ↓';
  $('#search-label').textContent = c.filters.search;
  $('#skill-dialog button').setAttribute('aria-label', c.hero.close);
  Object.entries(c.nav).forEach(([k, v]) => {
    const el = $(`[data-nav="${k}"]`);
    if (el) el.textContent = v;
  });

  [
    ['hero-kicker', 'kicker'],
    ['first-name', 'first'], ['last-name', 'last'],
    ['hero-lead', 'lead'],
    ['proof-years', 'years'],
    ['proof-projects', 'total'], ['proof-downloads', 'downloads'],
    ['employers-label', 'companies'],
    ['proof-research', 'research'],
    ['portrait-caption', 'place']
  ].forEach(([id, k]) => {
    const el = $('#' + id);
    if (el) el.textContent = c.hero[k];
  });

  const heroProjects = $('#hero-projects');
  if (heroProjects?.childNodes[0]) heroProjects.childNodes[0].textContent = c.hero.projects + ' ';
  
  $('#hero-cv').innerHTML = c.hero.cv + ' <i class="fas fa-download" aria-hidden="true"></i>';

  ['projects', 'experience', 'approach', 'skills', 'research'].forEach(section => {
    const values = c.sections[section];
    if (!values) return;
    const kicker = $(`#${section}-kicker`);
    if (kicker) kicker.textContent = values[0];
    const title = $(`#${section}-title`);
    if (title) title.textContent = values[1];
    const intro = $(`#${section}-intro`);
    if (intro && values[2]) intro.textContent = values[2];
  });

  const contactKicker = $('#contact-kicker');
  if (contactKicker) contactKicker.textContent = c.sections.contact[0];
  const contactTitle = $('#contact-title');
  if (contactTitle) contactTitle.textContent = c.sections.contact[1];
  const contactCopy = $('#contact-copy');
  if (contactCopy) contactCopy.textContent = c.sections.contact[2];

  const searchInput = $('#project-search');
  if (searchInput) searchInput.placeholder = c.filters.search;
  
  const clearBtn = $('#clear-filter-btn span');
  if (clearBtn) clearBtn.textContent = c.filters.reset;

  if ($('#cv-dialog-title') && c.cvModal) {
    $('#cv-dialog-title').textContent = c.cvModal.title;
    $('#cv-dialog-subtitle').textContent = c.cvModal.subtitle;
    $('#cv-staff-badge').textContent = c.cvModal.staffBadge;
    $('#cv-staff-title').textContent = c.cvModal.staffTitle;
    $('#cv-staff-desc').textContent = c.cvModal.staffDesc;
    $('#cv-staff-btn').textContent = c.cvModal.staffBtn;
    if ($('#cv-ai-badge')) $('#cv-ai-badge').textContent = c.cvModal.aiBadge;
    if ($('#cv-ai-title')) $('#cv-ai-title').textContent = c.cvModal.aiTitle;
    if ($('#cv-ai-desc')) $('#cv-ai-desc').textContent = c.cvModal.aiDesc;
    if ($('#cv-ai-btn')) $('#cv-ai-btn').textContent = c.cvModal.aiBtn;
    $('#cv-android-badge').textContent = c.cvModal.androidBadge;
    $('#cv-android-title').textContent = c.cvModal.androidTitle;
    $('#cv-android-desc').textContent = c.cvModal.androidDesc;
    $('#cv-android-btn').textContent = c.cvModal.androidBtn;
    $('#cv-dialog-footer-note').textContent = c.cvModal.footerNote;
    $('#cv-dialog-close')?.setAttribute('aria-label', c.cvModal.closeLabel);
    const kickerLabel = $('#cv-kicker-label');
    if (kickerLabel) kickerLabel.textContent = c.cvModal.kicker;
    const directLink = $('.cv-direct-link');
    if (directLink) {
      directLink.textContent = c.cvModal.directLabel;
      directLink.title = c.cvModal.directLabel;
    }
    $$('[data-cv-format]').forEach(el => el.textContent = c.cvModal.format);
    $$('[data-cv-format-1p]').forEach(el => el.textContent = c.cvModal.format1p);
    $$('[data-cv-text-format]').forEach(el => el.textContent = c.cvModal.textFormat);
  }

  updateThemeLabel();
}
