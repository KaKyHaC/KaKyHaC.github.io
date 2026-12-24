import { $, $$, safe } from '../utils/dom.js';
import { copy } from '../modules/copy.js';
import { getLang } from '../i18n/index.js';
import { teamLogo, getCompanyConfig } from '../companies.js';
import { caseArt, teamKey, companyName } from '../cases.js';
import { trackProjectView } from '../analytics.js';
import { DOMAIN_META, DOMAIN_ORDER, projectUrl } from '../project-data.js';
import { observeReveals } from '../modules/reveals.js';
import { getActiveDomain, setGlobalDomain, subscribeDomain, initDomain } from '../modules/domain.js';

let projects = [];
let activeCompany = null;
let searchQuery = '';
let technology = '';
let year = '';

export function resetFacets() {
  activeCompany = null;
  technology = year = '';
}

function years(p) {
  const dates = p.date.match(/\d{4}/g)?.map(Number) || [];
  const end = /present|дотепер|нині/i.test(p.date) ? new Date().getFullYear() : dates.at(-1);
  return Array.from({length: end - dates[0] + 1}, (_, i) => String(dates[0] + i));
}

export function team(value) {
  if (!value) return null;
  if (value === 'Solo Project') return 'Independent';
  const name = getCompanyConfig(value).shortName;
  return name === 'DᎥᗰᗩᒪᎥᑎᗩ' ? 'Dimalina' : name === 'CHI' ? 'CHI Software' :
    name === 'Nitrix' ? 'Nitrix Studio' : name === 'IT Co.' ? 'IT Company' : name;
}

function renderFacets() {
  const uk = getLang() === 'uk';
  const groups = [
    ['direction', uk ? 'Напрям' : 'Discipline', DOMAIN_ORDER.slice(1), getActiveDomain()],
    ['company', uk ? 'Команда' : 'Team', projects.map(teamKey), activeCompany],
    ['tech', uk ? 'Технологія' : 'Technology', projects.flatMap(p => p.technologies), technology],
    ['year', uk ? 'Рік' : 'Year', projects.flatMap(years), year]
  ];
  $('#facets').innerHTML = groups.map(([id,label,values,current]) => {
    const sorted = [...new Set(values)].sort((a,b) => id === 'year' ? b-a : a.localeCompare(b));
    return `<label>${label}<select id="filter-${id}" name="${id}">
      <option value="">${copy().filters.all}</option>
      ${sorted.map(v=>`<option value="${safe(v)}" ${current===v?'selected':''}>${id==='direction' ? DOMAIN_META[v][getLang()] : uk && v==='Independent'?'Власний проєкт':safe(v)}</option>`).join('')}
    </select></label>`;
  }).join('');
}

function preview(p) {
  const uk = getLang() === 'uk';
  const dialog = $('#preview');
  dialog.innerHTML = `<button class="close-preview" aria-label="${copy().hero.close}">×</button>
    <img src="/${p.banner}" alt="">
    <div><p class="eyebrow">${safe(companyName(p,uk))} · ${safe(p.date)}</p>
    <h2 id="preview-title">${safe(p.title)}</h2>
    <strong>${safe(p.role)}</strong><p>${safe(p.summary)}</p>
    <div class="project-domains">${p.technologies.map(t=>`<span class="project-domain">${safe(t)}</span>`).join('')}</div>
    <a class="button primary" href="${projectUrl(p)}" data-project="${safe(p.title)}">${uk?'Відкрити проєкт':'Open case study'} ↗</a></div>`;
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.querySelector('a').onclick = () => dialog.close();
  dialog.showModal();
  dialog.scrollTop = 0;
}

export function initProjectsState() {
  initDomain();
  const params = new URLSearchParams(location.search);
  if (params.has('company')) {
    activeCompany = team(params.get('company'));
  }
  technology = params.get('tech') || '';
  year = params.get('year') || '';
  if (params.has('q')) {
    searchQuery = params.get('q') || '';
  }

  if (!location.search && location.hash === '#projects') {
    try {
      const state = JSON.parse(sessionStorage.getItem('portfolioFilters') || '{}');
      activeCompany = team(state.company);
      technology = state.tech || '';
      year = state.year || '';
      searchQuery = state.query || '';
    } catch {}
  }

  const searchInput = $('#project-search');
  if (searchInput) searchInput.value = searchQuery;

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-project]');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.defaultPrevented) {
      const scope = link.closest('#skill-map');
      const panel = link.closest('#tech-panel');
      const skills = scope ? {
        query: scope.querySelector('input').value,
        topic: scope.querySelector('.domain-picker').value,
        projectId: scope.querySelector('.project-picker:not([hidden])')?.value,
        expanded: [...scope.querySelectorAll('.expanded .skill-node')].some(b=>b.dataset.tech===panel?.dataset.origin),
        name: panel?.dataset.name, origin: panel?.dataset.origin
      } : null;
      history.replaceState({ ...history.state, portfolioReturn: {
        skills,
        y: scrollY, href: link.href, preview: !!link.closest('#preview')
      } }, '');
      sessionStorage.setItem('portfolioFilters', JSON.stringify({
        domain: getActiveDomain(),
        company: activeCompany, tech: technology, year,
        query: searchQuery
      }));
    }
  });

  subscribeDomain(renderProjects);
  const panel = $('#facets');
  const refine = $('#refine');
  refine.onclick = () => {
    panel.hidden = !panel.hidden;
    refine.setAttribute('aria-expanded', String(!panel.hidden));
  };
  panel.onchange = () => {
    activeCompany = $('#filter-company').value || null;
    technology = $('#filter-tech').value;
    year = $('#filter-year').value;
    const domain = $('#filter-direction').value || 'all';
    if (domain !== getActiveDomain()) setActiveDomain(domain);
    else renderProjects();
    syncUrl();
  };
  $('#projects-container').onclick = e => {
    const btn = e.target.closest('[data-preview]');
    if (btn) preview(projects.find(p => p.id === btn.dataset.preview));
  };
  $('#preview').onclick = e => {
    if (e.target === $('#preview')) e.target.close();
  };
  const container = $('#projects-container');
  const setView = mode => {
    container.classList.toggle('compact', mode === 'list');
    for (const view of ['list', 'grid']) {
      $('#' + view + '-view').setAttribute('aria-pressed', String(view === mode));
    }
    localStorage.setItem('projectView', mode);
  };
  $('#list-view').addEventListener('click', () => setView('list'));
  $('#grid-view').addEventListener('click', () => setView('grid'));
  setView(localStorage.getItem('projectView') === 'list' ? 'list' : 'grid');

  document.addEventListener('click', event => {
    const company = event.target.closest('button[data-company]');
    if (!company) return;
    resetFacets();
    activeCompany = team(company.dataset.company);
    searchInput.value = searchQuery = '';
    setActiveDomain('all');
    syncUrl();
    $('#projects').scrollIntoView();
  });
}

export function setProjects(list) {
  projects = list;
  renderFacets();
  $('#work-total').textContent = projects.length;
}

export function getProjects() {
  return projects;
}

export { getActiveDomain };

export function setActiveDomain(domain) {
  setGlobalDomain(domain, { source: 'projects' });
}

export function setSearchQuery(query) {
  searchQuery = query;
}

export function syncUrl() {
  const params = new URLSearchParams(location.search);
  const activeDomain = getActiveDomain();
  if (activeDomain !== 'all') params.set('domain', activeDomain);
  else params.delete('domain');
  if (activeCompany) params.set('company', activeCompany);
  else params.delete('company');
  if (searchQuery) params.set('q', searchQuery);
  else params.delete('q');

  for (const [key,value] of Object.entries({tech:technology,year})) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const queryStr = params.toString();
  const hash = location.hash || '';
  const nextUrl = queryStr ? `${location.pathname}?${queryStr}${hash}` : `${location.pathname}${hash}`;
  history.replaceState(null, '', nextUrl);
}

export function filteredProjects() {
  const activeDomain = getActiveDomain();
  const q = searchQuery.trim().toLowerCase();
  return projects.filter(p =>
    (activeDomain === 'all' || p.domains.includes(activeDomain)) &&
    (!activeCompany || teamKey(p) === activeCompany) &&
    (!year || years(p).includes(year)) &&
    (!technology || p.technologies.includes(technology)) &&
    (!q || [p.title, teamKey(p), p.company, p.summary, p.description, p.role, ...p.technologies, ...p.tags].join(' ').toLowerCase().includes(q))
  );
}

export function renderProjects() {
  const c = copy();
  const activeDomain = getActiveDomain();
  const list = filteredProjects();
  const countEl = $('#project-count');
  const uk = getLang() === 'uk';
  countEl.textContent = c.filters.found(list.length);
  const selected = [activeDomain !== 'all', activeCompany, technology, year].filter(Boolean).length;
  $('#refine span').textContent = (uk ? 'Фільтри' : 'Filters') + (selected ? ' · ' + selected : '');
  $('#filter-direction').value = activeDomain === 'all' ? '' : activeDomain;
  $('#filter-company').value = activeCompany || '';
  $('#filter-tech').value = technology;
  $('#filter-year').value = year;

  const clearBtn = $('#clear-filter-btn');
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', activeDomain === 'all' && !selected && !searchQuery);
  }

  const container = $('#projects-container');
  if (!container) return;

  const before = new Map($$('.case-shell').map(el=>[el.dataset.id,el.getBoundingClientRect()]));
  const toolbar = $('.project-toolbar');
  if (container.getBoundingClientRect().top < toolbar.getBoundingClientRect().bottom - 12 &&
      document.activeElement?.closest('.project-toolbar')) {
    toolbar.scrollIntoView({behavior:'instant'});
  }
  container.innerHTML = list.length ? list.map(p => {
    const logo = teamLogo(teamKey(p)) || p.icon;
    const label = uk ? 'Швидкий перегляд' : 'Quick view';
    return `
    <article class="case-shell" data-id="${p.id}" style="--case:${caseArt(p).color}">
    <a class="project-card reveal" href="${projectUrl(p)}" data-project="${safe(p.title)}">
      <div class="project-cover" data-id="${p.id}">
        ${p.banner ? `<img src="/${p.banner}" alt="" loading="lazy">` : `<div class="project-fallback" style="background:${p.imageColor}">${safe(p.title)}</div>`}
      </div>
      <div class="project-body">
        <span class="project-meta"><span>${logo?`<img src="/${logo}" alt="">`:''}${safe(companyName(p,uk))}</span> ${safe(p.date)}</span>
        <h3>${safe(p.title)}</h3>
        <span class="project-role">${safe(p.role)}</span>
        <p>${safe(p.summary || p.description)}</p>
        <span class="stack">${p.technologies.slice(0, 4).map(safe).join(' · ')}</span>
        <div class="project-footer">
          <div class="project-domains">
            ${p.domains.map(d => `<span class="project-domain domain-${d}">${(DOMAIN_META[d] && DOMAIN_META[d][getLang()]) || d}</span>`).join('')}
          </div>
          <span aria-hidden="true">↗</span>
        </div>
      </div>
    </a>
    <button class="quick" data-preview="${p.id}" aria-haspopup="dialog" aria-label="${label} · ${safe(p.title)}" title="${label}"><i class="far fa-eye" aria-hidden="true"></i></button>
    </article>`;
  }).join('') : `
    <div class="empty-state">${c.filters.empty}<br><a href="#contact" class="text-link">${c.nav.contact} →</a></div>
  `;

  $$('#projects-container [data-project]').forEach(a => a.addEventListener('click', () => {
    trackProjectView(a.dataset.project);
  }));

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && before.size) {
    $$('.case-shell').forEach(el => {
      const old = before.get(el.dataset.id);
      const next = el.getBoundingClientRect();
      if (next.top > innerHeight || next.bottom < 0) return;
      const x = old ? old.left - next.left : 0;
      const y = old ? Math.min(100, Math.max(-100, old.top - next.top)) : 14;
      el.animate([{transform:`translate(${x}px,${y}px)`,opacity:.3},{transform:'none',opacity:1}], {duration:280,easing:'ease-out'});
    });
  }
  observeReveals();
}
