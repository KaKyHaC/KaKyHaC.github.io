import { $, $$, safe } from '../utils/dom.js';
import { copy } from '../modules/copy.js';
import { getLang } from '../i18n/index.js';
import { DOMAIN_META, DOMAIN_ORDER } from '../project-data.js';
import { getProjects, syncUrl } from './projects.js';
import { getActiveDomain, setGlobalDomain, subscribeDomain } from '../modules/domain.js';

// Shared 32-unit grid for the eight catalogue controls.
const symbols = {
  all: 'M3 3h10v10H3z M19 3h10v10H19z M3 19h10v10H3z M19 19h10v10H19z',
  android: 'M6 11l-3-5m23 5 3-5M2 23a14 14 0 0 1 28 0H2z M10 17v1m12-1v1M9 26v3m14-3v3',
  kmp: 'M4 3h24L15 16l13 13H4z M4 16 17 3M4 27l11-11',
  flutter: 'M14 22 8 16 21 3h8L12 20 M14 22l8-8h7l-8 8 7 7h-7z M18 18l4 4',
  web: 'M2 16a14 14 0 1 0 28 0 14 14 0 1 0-28 0M2 16h28M5 8h22M5 24h22M16 2c-8 7-8 21 0 28 8-7 8-21 0-28',
  iot: 'M16 16a3 3 0 1 0 0-6 3 3 0 1 0 0 6v13m-5 0h10M10 7a9 9 0 0 0 0 12m12-12a9 9 0 0 1 0 12M6 3a14 14 0 0 0 0 20M26 3a14 14 0 0 1 0 20',
  embedded: 'M6 6h20v20H6z M11 11h10v10H11z M10 2v4m6-4v4m6-4v4M10 26v4m6-4v4m6-4v4M2 10h4m-4 6h4m-4 6h4M26 10h4m-4 6h4m-4 6h4',
  research: 'M11 2h10m-8 0v10L4 26q-2 4 3 4h18q5 0 3-4l-9-14V2M9 19q4-2 7 0t7 0M13 24h.1m5 2h.1'
};

let subscribed = false;

function selectDomain(domain) {
  $$('#directions-grid [data-domain]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.domain === domain));
  });
}

function showArchitecture() {
  const { hero } = copy();
  $('#skill-dialog-content').innerHTML = `
    <p class="eyebrow">${hero.architecture}</p>
    <h2 id="architecture-title">Kotlin Multiplatform</h2>
    <p>${hero.kmp}</p>
    <div class="layers">${hero.layers.map(layer => `<div>${layer}</div>`).join('')}</div>
    <p>${hero.example}</p>`;
  $('#skill-dialog').showModal();
}

export function renderDirections() {
  const c = copy();
  const projects = getProjects();
  const grid = $('#directions-grid');
  const keys = [...DOMAIN_ORDER];
  keys.splice(2, 0, 'kmp');
  const short = {kmp:'KMP', web:'Web', embedded:'C++', research:'R&D'};
  grid.innerHTML = keys.map(key => {
    const all = key === 'all';
    const count = projects.filter(p => all || p.domains.includes(key)).length;
    const overview = key === 'kmp' && !count;
    const label = all ? c.filters.all : DOMAIN_META[key][getLang()];
    const detail = overview ? c.hero.architecture : c.filters.found(count);
    return `<button type="button" class="discipline domain-${key}"
      ${overview ? 'aria-haspopup="dialog"' : `data-domain="${key}"`}
      aria-label="${safe(label)} · ${safe(detail)}"
      title="${safe(label)} · ${safe(c.directionText[key] || detail)}">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="${symbols[key]}"/></svg>
      <span class="domain-name">${safe(key === 'kmp' ? short.kmp : label)}</span>
      <span class="domain-short">${safe(short[key] || label)}</span>
      <small>${overview ? '↗' : count}</small>
    </button>`;
  }).join('');
  selectDomain(getActiveDomain());
  grid.onclick = event => {
    const btn = event.target.closest('button');
    if (!btn) return;
    if (!btn.dataset.domain) return showArchitecture();
    setGlobalDomain(btn.dataset.domain, { source: 'projects' });
    syncUrl();
  };
  if (!subscribed) {
    subscribeDomain(selectDomain);
    subscribed = true;
  }
}
