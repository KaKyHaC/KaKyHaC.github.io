import { $, safe } from '../utils/dom.js';
import { copy } from '../modules/copy.js';
import { getLang } from '../i18n/index.js';
import { getProjects, team } from './projects.js';
import { teamKey } from '../cases.js';
import { projectUrl } from '../project-data.js';
import { getCompanyConfig } from '../companies.js';

export const toMonthIndex = value => {
  const match = String(value || '').match(/^(\d{2})\.(\d{4})$/);
  return match ? Number(match[2]) * 12 + Number(match[1]) - 1 : null;
};

export const companyMark = company => company.logoImg
  ? `<img src="/${safe(company.logoImg)}" alt="" loading="lazy">`
  : `<i class="${safe(company.icon || 'fas fa-building')}" aria-hidden="true"></i>`;

export function renderTimelineIntro(experience) {
  const uk = getLang() === 'uk';
  const commercial = experience.filter(item => ['Commercial', 'Комерційна'].includes(item.category)).length;
  const introEl = $('#timeline-intro');
  if (!introEl) return;

  introEl.innerHTML = `
    <div class="timeline-intro-copy">
      <p class="eyebrow">${uk ? 'Кар’єрна хронологія' : 'Career timeline'}</p>
    </div>
    <div class="timeline-stats">
      <div><strong>2017</strong><span>${uk ? 'початок кар’єри' : 'career started'}</span></div>
      <div><strong>${experience.length}</strong><span>${uk ? 'професійних ролей' : 'professional roles'}</span></div>
      <div><strong>${commercial}</strong><span>${uk ? 'комерційні етапи' : 'commercial chapters'}</span></div>
    </div>
  `;
}

export function renderExperience(data) {
  const c = copy();
  const uk = getLang() === 'uk';

  const now = new Date();
  const currentMonth = now.getFullYear() * 12 + now.getMonth();
  const currentBoundary = currentMonth + 1;

  const entries = data.map((exp, index) => {
    const company = getCompanyConfig(exp.company_name);
    const start = toMonthIndex(exp.start_date);
    const parsedEnd = toMonthIndex(exp.end_date);
    const endBoundary = exp.is_current ? currentBoundary : (parsedEnd === null ? null : parsedEnd + 1);
    return { exp, index, company, start, endBoundary };
  });

  const plotted = entries.filter(item => item.start !== null && item.endBoundary !== null);
  const firstMonth = Math.min(...plotted.map(item => item.start));
  const lastBoundary = Math.max(currentBoundary, ...plotted.map(item => item.endBoundary));

  const laneOrder = ['DᎥᗰᗩᒪᎥᑎᗩ', 'IT Co.', 'Nitrix', 'CHI', 'MEGOGO', 'MITI', 'KhNUIA'];
  plotted.sort((a, b) => laneOrder.indexOf(a.company.shortName) - laneOrder.indexOf(b.company.shortName));

  const firstYear = Math.floor(firstMonth / 12);
  const lastYear = Math.floor((lastBoundary - 1) / 12);
  const start = firstYear * 12;
  const span = (lastYear + 1) * 12 - start;
  const years = Array.from({length: span/12}, (_,i)=>firstYear+i);
  const related = exp => getProjects().filter(p=>teamKey(p) === team(exp.company_name));
  const expanded = new Set(Array.from(document.querySelectorAll('.career-row[open]'), row => row.dataset.index));
  const bars = plotted.map(({exp,company,index,start:from,endBoundary}) => {
    const name = company.shortName === 'DᎥᗰᗩᒪᎥᑎᗩ' ? 'Dimalina' : company.shortName;
    const work = related(exp);
    return `<details class="career-row" data-company-key="${safe(exp.company_name)}" data-index="${index}" style="--company-color:${company.color}" ${expanded.has(String(index))?'open':''}>
      <summary class="tenure" data-experience-index="${index}">
        <span class="tenure-team">${companyMark(company)}${safe(name)}</span>
        <span class="tenure-scale"><i style="left:${(from-start)/span*100}%;width:${(endBoundary-from)/span*100}%"></i></span>
        <span class="tenure-date">${safe(exp.start_date)} – ${safe(exp.end_date)}</span>
        <span class="tenure-arrow" aria-hidden="true"></span>
      </summary>
      <div class="career-role">
        <h3>${safe(exp.role)} <span>· ${safe(exp.company_name)}</span></h3>
        <ul>${exp.tasks.map(t => `<li>${safe(t)}</li>`).join('')}</ul>
        <div class="work-links">${work.length ? work.map(p =>
          `<a href="${projectUrl(p)}" data-project="${safe(p.title)}">${safe(p.title)} ↗</a>`).join('') +
          `<button data-company="${safe(exp.company_name)}">${safe(c.companyProjects)} →</button>` :
          `<a href="#research">${safe(c.nav.research)} ↓</a>`}</div>
      </div>
    </details>`;
  }).join('');

  const strip = $('#approach-strip');
  if (strip) {
    strip.innerHTML = c.approach.map((item, i) => `
      <div class="approach-step" data-step="${item.num}">
        <div class="approach-step-top">
          <div class="approach-step-icon"><i class="${item.icon}" aria-hidden="true"></i></div>
          <span class="approach-step-num">${item.num}</span>
        </div>
        <div class="approach-step-bottom">
          <strong class="approach-step-title">${safe(item.title)}</strong>
          ${i < c.approach.length - 1 ? `<span class="approach-step-arrow" aria-hidden="true"><i class="fas fa-arrow-right"></i></span>` : `<span class="approach-step-loop" aria-hidden="true" title="${uk ? 'Безперервний цикл' : 'Continuous cycle'}"><i class="fas fa-redo-alt"></i></span>`}
        </div>
      </div>
    `).join('');
  }

  const chart = $('#career-chart');
  if (chart) {
    chart.innerHTML = `<div class="gantt" style="--years:${years.length}">
      <div class="years" aria-hidden="true">${years.map(y=>`<span>${y}</span>`).join('')}</div>
      ${bars}
    </div>`;
  }
}
