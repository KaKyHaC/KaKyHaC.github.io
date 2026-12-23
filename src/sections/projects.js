import { $, $$, safe } from '../utils/dom.js';
import { copy } from '../modules/copy.js';
import { getLang } from '../i18n/index.js';
import { getCompanyConfig } from '../companies.js';
import { trackProjectView } from '../analytics.js';
import { DOMAIN_META, projectUrl } from '../project-data.js';
import { observeReveals } from '../modules/reveals.js';
import { getActiveDomain, setGlobalDomain, subscribeDomain, initDomain } from '../modules/domain.js';

let projects = [];
let activeCompany = null;
let searchQuery = '';
let isSubscribed = false;

export function initProjectsState() {
  initDomain();
  const params = new URLSearchParams(location.search);
  if (params.has('company')) {
    activeCompany = params.get('company');
  }
  if (params.has('q')) {
    searchQuery = params.get('q') || '';
  }

  if (!location.search && location.hash === '#projects') {
    try {
      const state = JSON.parse(sessionStorage.getItem('portfolioFilters') || '{}');
      activeCompany = state.company || null;
      searchQuery = state.query || '';
    } catch {}
  }

  const searchInput = $('#project-search');
  if (searchInput) searchInput.value = searchQuery;

  document.addEventListener('click', event => {
    if (event.target.closest('[data-project]')) {
      sessionStorage.setItem('portfolioFilters', JSON.stringify({
        domain: getActiveDomain(),
        company: activeCompany,
        query: searchQuery
      }));
    }
  });

  if (!isSubscribed) {
    subscribeDomain(renderProjects);
    isSubscribed = true;
  }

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
    activeCompany = company.dataset.company;
    searchInput.value = searchQuery = '';
    setActiveDomain('all');
    syncUrl();
    $('#projects').scrollIntoView();
  });
}

export function setProjects(list) {
  projects = list;
  $('#work-total').textContent = projects.length;
}

export function getProjects() {
  return projects;
}

export { getActiveDomain };

export function setActiveDomain(domain) {
  setGlobalDomain(domain, { source: 'projects' });
}

export function getActiveCompany() {
  return activeCompany;
}

export function setActiveCompany(company) {
  activeCompany = company;
}

export function getSearchQuery() {
  return searchQuery;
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
    (!activeCompany || getCompanyConfig(p.company).shortName === getCompanyConfig(activeCompany).shortName) &&
    (!q || [p.title, p.company, p.summary, p.description, p.role, ...p.technologies, ...p.tags].join(' ').toLowerCase().includes(q))
  );
}

export function renderProjects() {
  const c = copy();
  const activeDomain = getActiveDomain();
  const list = filteredProjects();
  const countEl = $('#project-count');
  if (countEl) countEl.textContent = [activeCompany, c.filters.found(list.length)].filter(Boolean).join(' · ');

  const clearBtn = $('#clear-filter-btn');
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', activeDomain === 'all' && !activeCompany && !searchQuery);
  }

  const container = $('#projects-container');
  if (!container) return;

  container.innerHTML = list.length ? list.map(p => `
    <a class="project-card reveal" href="${projectUrl(p)}" data-project="${safe(p.title)}">
      <div class="project-cover" data-id="${p.id}">
        ${p.banner ? `<img src="/${p.banner}" alt="" loading="lazy">` : `<div class="project-fallback" style="background:${p.imageColor}">${safe(p.title)}</div>`}
      </div>
      <div class="project-body">
        <span class="project-meta">${safe(p.date)}</span>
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
  `).join('') : `
    <div class="empty-state">${c.filters.empty}<br><a href="#contact" class="text-link">${c.nav.contact} →</a></div>
  `;

  $$('#projects-container [data-project]').forEach(a => a.addEventListener('click', () => {
    trackProjectView(a.dataset.project);
    sessionStorage.setItem('portfolioScroll', String(scrollY));
  }));

  observeReveals();
}
