import './project.css';
import './case-art.css';
import { companyName, caseArt, teamKey } from './cases.js';
import { caseMedia, decisionPanel, bindDecisions } from './sections/case-art.js';
import { loadNamespace, getLang, setLang } from './i18n/index.js';
import { DOMAIN_META, enrichProject, projectUrl } from './project-data.js';
import { trackProjectLinkClick, trackProjectView, trackThemeSwitch } from './analytics.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const safe = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const id = location.pathname.match(/\/projects\/([^/]+)/)?.[1] || new URLSearchParams(location.search).get('id');

const labels = {
  en: {
    back: 'All projects',
    context: 'Context',
    work: 'Work & decisions',
    website: 'Website',
    tech: 'Technologies',
    links: 'Links',
    role: 'Role',
    period: 'Period',
    directions: 'Directions',
    next: 'Continue exploring',
    contact: 'Discuss a project',
    notFound: 'Project not found'
  },
  uk: {
    back: 'Усі проєкти',
    context: 'Контекст',
    work: 'Робота та рішення',
    website: 'Сайт',
    tech: 'Технології',
    links: 'Посилання',
    role: 'Роль',
    period: 'Період',
    directions: 'Напрями',
    next: 'Продовжити перегляд',
    contact: 'Обговорити проєкт',
    notFound: 'Проєкт не знайдено'
  }
};

function externalLinks(p, l) {
  return [
    ['liveLink', 'fas fa-globe', l.website],
    ['playStoreLink', 'fab fa-google-play', 'Google Play'],
    ['githubLink', 'fab fa-github', 'GitHub']
  ]
    .filter(([key]) => p[key])
    .map(([key, icon, name]) => `<a href="${p[key]}" target="_blank" rel="noopener" data-external><i class="${icon}"></i> ${name} ↗</a>`)
    .join('');
}

let ticking = false;
function updateScrollState() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

  const bar = $('#nav-progress-bar');
  if (bar) {
    bar.style.width = `${progress}%`;
    bar.setAttribute('aria-valuenow', Math.round(progress));
  }

  const heroH1 = $('.project-hero h1');
  const nav = $('#project-nav');
  if (nav) {
    const isPastHero = heroH1 ? heroH1.getBoundingClientRect().top < 36 : scrollTop > 100;
    if (isPastHero) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  }
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateScrollState);
    ticking = true;
  }
}, { passive: true });

window.addEventListener('resize', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateScrollState);
    ticking = true;
  }
}, { passive: true });

function syncThemeIcon() {
  const isLight = document.documentElement.dataset.theme === 'light';
  const icon = $('#theme-toggle i');
  if (icon) {
    icon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
  }
}

async function render() {
  const [raw] = await Promise.all([loadNamespace('projects')]);
  const all = raw.map(enrichProject);
  const p = all.find(x => x.id === id);
  const l = labels[getLang()];

  document.documentElement.lang = getLang();
  const uk = getLang() === 'uk';
  $('#nav-back-link').setAttribute('aria-label', l.back);
  $('#theme-toggle').setAttribute('aria-label', uk ? 'Змінити тему' : 'Toggle theme');
  $('#lang-toggle').setAttribute('aria-label', uk ? 'EN · English' : 'UA · Українська');
  $('#nav-progress-bar').setAttribute('aria-label', uk ? 'Прогрес читання' : 'Reading progress');
  $('#back-label').textContent = l.back;
  $('#footer-contact').textContent = l.contact;
  $('#lang-toggle').textContent = getLang() === 'en' ? 'UA' : 'EN';

  if (!p) {
    $('#project-root').innerHTML = `
      <div class="project-page project-hero">
        <h1>${l.notFound}</h1>
        <a class="text-link" href="/#projects">${l.back} →</a>
      </div>
    `;
    return;
  }

  document.title = `${p.title} — Dmytro Barannik`;
  trackProjectView(p.title);

  // Dynamic scrolled title for desktop center cross-fade
  const scrolledTitleEl = $('#nav-scrolled-title');
  if (scrolledTitleEl) {
    const primaryDomain = p.domains[0];
    const domainName = (DOMAIN_META[primaryDomain] && DOMAIN_META[primaryDomain][getLang()]) || primaryDomain;
    const domainBadge = primaryDomain ? `<span class="project-domain domain-${primaryDomain}">${domainName}</span>` : '';
    scrolledTitleEl.innerHTML = `${domainBadge}<span class="nav-project-name" title="${safe(p.title)}">${safe(p.title)}</span>`;
  }

  // Dynamic mobile title next to back arrow
  const mobileTitleEl = $('#nav-mobile-title');
  if (mobileTitleEl) {
    mobileTitleEl.innerHTML = `<span class="nav-mobile-name" title="${safe(p.title)}">${safe(p.title)}</span>`;
  }

  const next = all[(all.indexOf(p) + 1) % all.length];
  const links = externalLinks(p, l);
  const apps = teamKey(p) === 'Dimalina' ? all.filter(item => teamKey(item) === 'Dimalina') : [];
  $('#project-root').innerHTML = `
    <article class="project-page" style="--case:${caseArt(p).color}">
      <header class="project-hero">
        <div class="project-overview">
          <div class="project-domains">
            ${p.domains.map(d => `<span class="project-domain domain-${d}">${DOMAIN_META[d]?.[getLang()] || d}</span>`).join('')}
          </div>
          <h1>${safe(p.title)}</h1>
          <p class="project-lead">${safe(p.summary || p.description)}</p>
        </div>
        ${caseMedia(p,uk)}
        ${decisionPanel(p,uk)}
        <div class="project-facts">
          <div class="project-fact"><span>${l.role}</span><strong>${safe(p.role)}</strong></div>
          <div class="project-fact"><span>${l.period}</span><strong>${safe(p.date)}</strong></div>
          <div class="project-fact">
            <span>${uk ? 'Команда' : 'Team'}</span>
            <strong>${safe(companyName(p,uk))}</strong>
          </div>
        </div>
      </header>
      <div class="project-content">
        <aside class="project-aside">
          <h3>${l.tech}</h3>
          <div class="tag-list">
            ${p.technologies.map(t => `<span>${safe(t)}</span>`).join('')}
          </div>
          ${links ? `<h3>${l.links}</h3><div class="external-links">${links}</div>` : ''}
        </aside>
        <div>
          <section class="project-section">
            <p class="eyebrow">01</p>
            <h2>${l.context}</h2>
            <p>${safe(p.description)}</p>
          </section>
          <details class="project-section all-decisions">
            <summary>${l.work} · ${p.tasks.length}</summary>
            <ul>${p.tasks.map(t => `<li>${safe(t)}</li>`).join('')}</ul>
          </details>
        </div>
      </div>
      ${apps.length ? `<nav class="app-family" aria-label="Dimalina Studio">
        <h2>Dimalina Studio</h2>
        <div>${apps.map(app=>`<a href="${projectUrl(app)}" ${app.id===p.id?'aria-current="page"':''}>
          <img src="/${app.icon}" loading="lazy" alt="">${safe(app.title)}
        </a>`).join('')}</div>
      </nav>` : ''}
      <aside class="project-next">
        <a href="${projectUrl(next)}">
          <div><p class="eyebrow">${l.next}</p><h2>${safe(next.title)} ↗</h2></div>
          ${next.banner ? `<img src="/${next.banner}" loading="lazy" alt="">` : ''}
        </a>
      </aside>
    </article>
  `;

  bindDecisions(p);
  $$('[data-external]').forEach(a => a.addEventListener('click', () => trackProjectLinkClick(p.title, a.href)));

  updateScrollState();
}

$('#lang-toggle')?.addEventListener('click', () => setLang(getLang() === 'en' ? 'uk' : 'en', render));

$('#theme-toggle')?.addEventListener('click', () => {
  const light = document.documentElement.dataset.theme === 'light';
  if (light) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.dataset.theme = 'light';
    localStorage.setItem('theme', 'light');
  }
  trackThemeSwitch(light ? 'dark' : 'light');
  syncThemeIcon();
});

// Scroll to top when clicking the project title in sticky topbar
$('#nav-scrolled-title')?.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
});

// Smart back-button: return to previous page position if came from home page
$('#nav-back-link')?.addEventListener('click', e => {
  if (document.referrer) {
    try {
      const refUrl = new URL(document.referrer);
      if (refUrl.origin === location.origin && !refUrl.pathname.startsWith('/projects/')) {
        e.preventDefault();
        history.back();
      }
    } catch {}
  }
});

// Clean up invalid lingering hash if present (e.g., #about)
if (location.hash && !document.getElementById(location.hash.slice(1))) {
  history.replaceState(null, '', location.pathname + location.search);
}

syncThemeIcon();
render();
