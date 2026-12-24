import './style.css';
import './portfolio.css';
import './explore.css';
import './expertise.css';
import { connectHighlights } from './sections/highlights.js';
import { loadNamespace, getLang, setLang } from './i18n/index.js';
import { $, $$ } from './utils/dom.js';
import { trackSocialClick } from './analytics.js';
import { enrichProject } from './project-data.js';
import { applyCopy, observeSearchFields } from './modules/copy.js';
import { observeReveals } from './modules/reveals.js';
import { initCvModal } from './modules/cv-modal.js';
import { initHeroRibbon } from './modules/ribbon.js';
import { initNavigation } from './modules/navigation.js';
import { initTheme } from './modules/theme.js';
import { renderContact } from './sections/contact.js';
import { renderApproach } from './sections/profile.js';
import { renderDirections } from './sections/directions.js';
import {
  initProjectsState,
  restoreGallery,
  setProjects,
  renderProjects,
  syncUrl,
  setActiveDomain,
  resetFacets,
  setSearchQuery
} from './sections/projects.js';
import { renderExperience, renderTimelineIntro } from './sections/experience.js';
import { renderSkillMap } from './sections/skill-map.js';
import { renderResearch } from './sections/research.js';

async function renderAll() {
  const names = ['ui', 'projects', 'experience', 'education', 'research', 'skills', 'skillsDetails'];
  const loaded = await Promise.allSettled(names.map(name => loadNamespace(name)));
  const data = Object.fromEntries(names.map((name, index) => [
    name,
    loaded[index].status === 'fulfilled' ? loaded[index].value : null
  ]));

  loaded.forEach((result, index) => {
    if (result.status === 'rejected') {
      console.error('[Portfolio] Failed to load ' + names[index], result.reason);
    }
  });

  if (data.projects) {
    const projects = data.projects.map(enrichProject).sort((a, b) => b.sortDate - a.sortDate || a.id.localeCompare(b.id));
    setProjects(projects);
  }

  const renderers = [
    ['copy', () => applyCopy()],
    ['contact', renderContact],
    ['approach', () => data.ui && renderApproach(data.ui.approach)],
    ['directions', () => renderDirections()],
    ['projects', () => renderProjects()],
    ['experience', () => data.experience && renderExperience(data.experience)],
    ['timeline intro', () => data.experience && renderTimelineIntro(data.experience)],
    ['skills', () => data.skills && data.skillsDetails && data.ui &&
      renderSkillMap(data.skillsDetails, data.skills.skills_profile.categories, data.ui.skills, data.ui.expertise)],
    ['research', () => data.research && renderResearch(data.research, data.education)]
  ];

  renderers.forEach(([name, render]) => {
    try {
      render();
    } catch (error) {
      console.error('[Portfolio] Failed to render ' + name, error);
    }
  });

  observeSearchFields();
  connectHighlights();
  observeReveals();
}

document.addEventListener('DOMContentLoaded', async () => {
  initProjectsState();
  initNavigation();
  initHeroRibbon($('.portrait .signal'));
  initTheme();
  initCvModal();

  $('#lang-toggle')?.addEventListener('click', async () => setLang(getLang() === 'en' ? 'uk' : 'en', renderAll));

  $('#project-search')?.addEventListener('input', e => {
    setSearchQuery(e.target.value);
    syncUrl();
    renderProjects();
  });

  $('#clear-filter-btn')?.addEventListener('click', () => {
    resetFacets();
    setSearchQuery('');
    const input = $('#project-search');
    if (input) input.value = '';
    sessionStorage.removeItem('portfolioFilters');
    setActiveDomain('all');
    syncUrl();
  });

  $$('.social-links a').forEach(a => a.addEventListener('click', () => trackSocialClick(a.title.toLowerCase())));
  $('#skill-dialog .dialog-close')?.addEventListener('click', () => $('#skill-dialog')?.close());
  $('#skill-dialog')?.addEventListener('click', e => {
    if (e.target === $('#skill-dialog')) $('#skill-dialog')?.close();
  });

  await renderAll();

  function restoreCatalogue(cached = false) {
    const { portfolioReturn, ...state } = history.state || {};
    if (!portfolioReturn) return false;
    // A cached document may reload immediately after pageshow (e.g. Vite reconnecting).
    // Keep the return position through that reload, until the next interaction.
    if (cached && portfolioReturn.gallery) {
      const controller = new AbortController();
      const consume = () => {
        controller.abort();
        if (history.state?.portfolioReturn?.href === portfolioReturn.href) history.replaceState(state, '');
      };
      for (const type of ['pointerdown','keydown','wheel']) {
        window.addEventListener(type, consume, {signal:controller.signal, passive:true});
      }
    } else history.replaceState(state, '');
    requestAnimationFrame(() => {
      if (portfolioReturn.skills) {
        const selector = portfolioReturn.skills.name ? '#tech-panel a' : '.expert-results a';
        const link = $$(selector).find(a => a.href === portfolioReturn.href);
        scrollTo({ top: portfolioReturn.y, behavior: 'instant' });
        link?.focus({preventScroll:true});
        link?.scrollIntoView({block:'nearest', behavior:'instant'});
        return;
      }
      restoreGallery(portfolioReturn.gallery);
      const card = $$('.project-card').find(a => a.href === portfolioReturn.href);
      const control = portfolioReturn.preview ? card?.parentElement.querySelector('.quick') : card;
      scrollTo({ top: portfolioReturn.y, behavior: 'instant' });
      control?.focus({ preventScroll: true });
    });
    return true;
  }
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreCatalogue(true);
  });
  if (!restoreCatalogue() && location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) {
      requestAnimationFrame(() => {
        document.documentElement.style.scrollBehavior = 'auto';
        target.scrollIntoView();
        requestAnimationFrame(() => document.documentElement.style.removeProperty('scroll-behavior'));
      });
    }
  }
});
