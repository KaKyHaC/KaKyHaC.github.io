import { $, safe } from '../utils/dom.js';
import { getLang } from '../i18n/index.js';
import { DOMAIN_META, projectUrl } from '../project-data.js';
import { companyName, teamKey } from '../cases.js';
import { teamLogo } from '../companies.js';
import { getProjectsForSkill } from './skills.js';
import { skillViews, bindSkillViews } from './skill-views.js';
import { SKILL_ITEM_ICONS } from './skill-icons.js';
import { getProjects } from './projects.js';

const aliases = {
  'Astro Islands':'Astro', 'ESP32 (LilyGO)':'ESP32', 'MQTT Broker':'MQTT',
  'SIMD (AVX2 / NEON)':'SIMD', 'Polyadic Coding (OPC)':'Polyadic Coding',
  'Google Antigravity & Gemini':'Antigravity IDE', 'GPT / Codex Integration':'OpenAI Codex CLI',
  'Semantic CSS3 & Tokens':'CSS3', 'Technical SEO & Schema.org JSON-LD':'Schema',
  'Web Accessibility (WCAG 2.1 AA)':'a11y', 'Zero-Allocation Architecture':'Zero-Allocation',
  'Remote Config (A/B Testing)':'Remote Config', 'Google Play Billing (In-App Purchases)':'Google Play Billing',
  'RxJava / RxKotlin':'RxJava', 'SerialPort API':'SerialPort', 'Camera 2 API':'Camera 2',
  'Android NDK':'NDK', 'JNI (Java Native Interface)':'JNI'
};

// These are browsing topics, independent of which projects document a skill.
const topics = {
  programming_languages: '',
  android_core_and_ui: 'android',
  architecture_and_design: 'android flutter kmp web',
  systems_and_cpp: 'embedded',
  modern_web_and_edge: 'web',
  iot_and_embedded: 'iot embedded',
  cybersecurity_and_research: 'research',
  asynchrony_and_networking: 'android',
  multimedia_hardware_and_camera: 'android',
  databases_and_local_storage: 'android',
  dependency_injection: 'android',
  cloud_and_backend: 'android flutter web',
  testing_and_debugging: 'android',
  monetization_analytics_and_devops: 'android flutter',
  inferred_game_dev_and_publishing: 'android flutter',
  ai_orchestration_and_agentic_engineering: 'research web'
};
const specific = {
  Kotlin:'android kmp', Java:'android', 'C++':'embedded iot research android',
  Python:'iot research', JavaScript:'web', Dart:'flutter', Flutter:'flutter',
  'Kotlin Multiplatform':'kmp', 'Jetpack Compose':'android kmp',
  'Android NDK':'android embedded', BLoC:'flutter', Redux:'flutter web',
  Coroutines:'android kmp', Flow:'android kmp', Koin:'android kmp',
  WebSockets:'android flutter web iot', Room:'android kmp', SQLite:'android kmp flutter',
  'Firebase Firestore':'android flutter web', 'Firebase Realtime Database':'android flutter web',
  'SerialPort API':'android embedded iot', 'Wi-Fi Direct':'android iot',
  'JNI (Java Native Interface)':'android embedded', 'Git Flow':Object.keys(DOMAIN_META).join(' '),
  'CI/CD Pipelines':'android flutter kmp web embedded',
  'C++20':'embedded iot research', 'SIMD (AVX2 / NEON)':'embedded research',
  'Polyadic Coding (OPC)':'embedded research', 'Data Compression Algorithms':'embedded research'
};
const icon = name => {
  const cls = SKILL_ITEM_ICONS[name] || 'fas fa-code';
  return `<i class="${cls}${cls.startsWith('devicon') ? ' colored' : ''}" aria-hidden="true"></i>`;
};
const fold = s => s.toLowerCase().replace(/[‐‑–-]/g,' ').replace(/\s+/g,' ').trim();
let topic = 'all', query = '', projectId = '';
let views;

export function renderSkillMap(details, categories, labels, ui) {
  const root = $('#skill-map');
  const lang = getLang();
  const uk = lang === 'uk';
  const projects = getProjects();
  const byName = new Map(details.map(item => [item.skill, item]));
  const work = new Map(details.map(d => [d.skill, getProjectsForSkill(aliases[d.skill] || d.skill, d.usage)]));
  const button = name => `<button type="button" class="tech-tag" data-tech="${safe(name)}" aria-haspopup="dialog">${icon(name)}<span>${safe(name)}</span></button>`;
  const groups = Object.keys(topics);
  views?.dispose();
  const saved = history.state?.portfolioReturn?.skills;
  if (saved) {
    topic = saved.topic || 'all';
    query = saved.query;
    projectId = saved.projectId || '';
  }
  root.innerHTML = `<div class="expert-tools">
    <div class="expert-stats" role="status" aria-atomic="true"></div>
    <div class="view-modes"><button data-mode="skill">${ui.bySkill}</button><button data-mode="project">${ui.byProject}</button></div>
    <div class="view-options">
      <select class="domain-picker" aria-label="${ui.filter}">${['all',...Object.keys(DOMAIN_META)].map(id =>
        `<option value="${id}">${id==='all'?ui.all:DOMAIN_META[id][lang]}</option>`).join('')}</select>
      <label class="expert-search"><i class="fas fa-search" aria-hidden="true"></i>
        <input type="search" placeholder="${ui.shortSearch}" aria-label="${ui.search}" autocomplete="off" value="${safe(query)}">
      </label>
      <button class="step-project" data-direction="-1" aria-label="${ui.previousProject}" hidden>←</button>
      <select class="project-picker" hidden aria-label="${ui.selectProject}">${projects.map(p =>
        `<option value="${p.id}">${safe(p.title)}</option>`).join('')}</select>
      <button class="step-project" data-direction="1" aria-label="${ui.nextProject}" hidden>→</button>
    </div>
  </div>
  <div class="expert-results"></div>
  ${skillViews(groups,categories,labels,work,icon,ui)}
  <dialog id="tech-panel" aria-labelledby="tech-name">
    <div class="tech-sheet"><header><span class="eyebrow"></span>
      <button class="tech-close" aria-label="${ui.close}"><i class="fas fa-times" aria-hidden="true"></i></button>
    </header><div class="tech-content"></div></div>
  </dialog>`;
  const input = root.querySelector('input');
  const panel = $('#tech-panel');
  const domain = root.querySelector('.domain-picker');
  const picker = root.querySelector('.project-picker');
  const domains = new Map(groups.flatMap(key=>categories[key].map(name=>
    [name,(specific[name] || topics[key]).split(' ')])));
  views = bindSkillViews(root,work,ui);
  const results = root.querySelector('.expert-results');
  const stats = root.querySelector('.expert-stats');
  const projectLink = p => {
    const logo = teamLogo(teamKey(p)) || p.icon;
    return `<a class="tech-case" href="${projectUrl(p)}" data-project="${safe(p.title)}">
      <img loading="lazy" src="/${p.banner}" alt=""><span><small>${logo?`<img src="/${logo}" alt="">`:''}${safe(companyName(p,uk))}</small>
      <b>${safe(p.title)} ↗</b></span></a>`;
  };

  function filter() {
    views.hide();

    const selected = projects.find(p=>p.id===projectId);
    root.classList.toggle('project-mode',!!selected);
    root.querySelectorAll('.step-project').forEach(b=>b.hidden=!selected);
    domain.value = topic;
    picker.hidden = !selected;
    if (selected) picker.value = selected.id;
    domain.hidden = input.parentElement.hidden = !!selected;
    root.querySelectorAll('[data-mode]').forEach(btn=>btn.setAttribute('aria-pressed',
      String((btn.dataset.mode==='project')===!!selected)));
    const q = selected ? '' : fold(query);
    const bluetooth = ['ble','bluetooth','bluetooth low energy'].includes(q);
    const matches = text => bluetooth ? /\b(ble|bluetooth)\b/i.test(text) : fold(text).includes(q);
    const visible = new Set();
    const hits = new Set();
    const matching = new Set();
    for (const key of groups) {
      for (const name of categories[key]) {
        if (selected) {
          if (!work.get(name).includes(selected)) continue;
        } else {
          if (topic !== 'all' && !domains.get(name).includes(topic)) continue;
          if (q && !matches(name) && !matches(labels[key]) &&
            !(name==='Kotlin Multiplatform' && matches('kmp')) &&
            !(name==='ESP32 (LilyGO)' && matches('bluetooth ble'))) continue;
        }
        matching.add(key);
        visible.add(name);
        if (!bluetooth) work.get(name).forEach(p=>hits.add(p));
      }
    }
    for (const group of root.querySelectorAll('.spectrum-line')) {
      group.hidden = !matching.has(group.dataset.group);
      let count = 0;
      for (const node of group.querySelectorAll('.skill-node')) {
        node.hidden = !visible.has(node.dataset.tech);
        if (!node.hidden) node.setAttribute('aria-label',selected ? node.dataset.tech :
          `${node.dataset.tech} ${work.get(node.dataset.tech).length} · ${ui.projects}`);
        if (!node.hidden) count++;
      }
      group.querySelector('.line-toggle span').textContent = String(count).padStart(2,'0');
      group.classList.toggle('searching',!!q || !!selected);
      const toggle = group.querySelector('.line-toggle');
      toggle.disabled = !!q || !!selected;
      toggle.setAttribute('aria-expanded',String(toggle.disabled || group.classList.contains('expanded')));
    }
    if (q) {
      projects.filter(p => (topic==='all' || p.domains.includes(topic)) &&
        [...p.technologies,...p.tags,p.title].some(matches)).forEach(p => hits.add(p));
    }
    const count = !q && topic==='all' ? projects.length : hits.size;
    stats.innerHTML = selected
      ? `<span>${ui.projectLabel} <b>${picker.selectedIndex+1}</b> / ${projects.length}</span>`
      : [[visible.size,ui.skills],[matching.size,ui.groups],[count,ui.projects]]
        .map(([n,label])=>`<span><b>${n}</b>${label}</span>`).join('');
    root.querySelectorAll('.skill-view').forEach(view=>view.hidden=!visible.size);
    if (selected) {
      results.innerHTML = `<article class="stack-overview">
        <img src="/${safe(selected.banner)}" alt="">
        <div>
          <p class="stack-caption">${safe(companyName(selected,uk))} · ${safe(selected.date)}</p>
          <h3><a href="${projectUrl(selected)}" data-project="${safe(selected.title)}" aria-label="${safe(selected.title)} · ${ui.open}">${safe(selected.title)} <span aria-hidden="true">↗</span></a></h3>
          <p>${safe(selected.summary)}</p>
          <p class="stack-tools"><strong>${ui.stack}</strong> ${selected.technologies.map(safe).join(' · ')}</p>
        </div>
      </article>
      <h4 class="stack-title">${ui.used} <span>${visible.size}</span></h4>`;
      return;
    }
    const ble = bluetooth && ['all','android','iot','embedded'].includes(topic);
    results.innerHTML = `${ble?`<button class="ble-experience">${ui.ble} ↑</button>`:''}
      ${q && hits.size ? `<details class="expert-hits" ${matching.size?'':'open'}><summary>${ui.related} (${hits.size})</summary>
        <div>${[...hits].map(projectLink).join('')}</div></details>`:''}
      ${!matching.size && !hits.size && !ble ? `<p>${ui.empty} <button class="tech-reset">${ui.reset}</button></p>`:''}`;
  }

  function show(name) {
    views.hide();
    if (!panel.open) panel.dataset.origin = name;
    panel.dataset.name = name;
    const item = byName.get(name);
    const examples = [...work.get(name)].sort((a,b)=>Number(b.id===projectId)-Number(a.id===projectId));
    const others = details.filter(d => d.skill !== name).map(d=>({
      name:d.skill, common:work.get(d.skill).filter(p=>examples.includes(p)).length,
      same:d.category===item.category
    })).filter(d=>d.common || d.same).sort((a,b)=>b.common-a.common || Number(b.same)-Number(a.same));
    panel.querySelector('.eyebrow').textContent = labels[item.category];
    panel.querySelector('.tech-content').innerHTML = `<h2 tabindex="-1" id="tech-name">${icon(name)}${safe(name)}</h2>
      <p>${safe(item.usage)}</p>
      <details><summary>${ui.about}</summary><p>${safe(item.description)}</p></details>
      ${name==='Kotlin Multiplatform'?`<p>${ui.example}</p>`:''}
      <h3>${ui.nearby}</h3><div class="tech-tags">${others.slice(0,5).map(d=>button(d.name)).join('')}</div>
      ${examples.length?`<h3>${ui.related} · ${examples.length}</h3>${examples.map(projectLink).join('')}`:''}`;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    $('#tech-name').focus({preventScroll:true});
  }

  domain.onchange = () => { topic = domain.value; filter(); };
  function selectProject(id) {
    const scrolled = root.getBoundingClientRect().top < root.querySelector('.expert-tools').getBoundingClientRect().top - 1;
    projectId = id;
    filter();
    if (scrolled) root.scrollIntoView({behavior:'instant',block:'start'});
  }
  picker.onchange = () => selectProject(picker.value);
  input.oninput = () => { query = input.value; filter(); };
  root.onclick = e => {
    const target = e.target.closest('button');
    if (e.target === panel || target?.matches('.tech-close')) panel.close();
    if (!target) return;
    if (target.dataset.tech) show(target.dataset.tech);
    if (target.matches('.line-toggle')) views.toggle(target);
    if (target.dataset.direction) {
      const next = (picker.selectedIndex + Number(target.dataset.direction) + projects.length) % projects.length;
      selectProject(projects[next].id);
    }
    if (target.dataset.mode) selectProject(target.dataset.mode==='project' ? picker.value : '');
    if (target.matches('.tech-reset')) {
      topic='all';
      query=input.value='';
      filter();
      input.focus();
    }
    if (target.matches('.ble-experience')) {
      const row = $('.career-row[data-company-key="CHI Software"]');
      if (row) {
        row.open = true;
        row.querySelector('summary').focus({preventScroll:true});
        row.querySelector('summary').scrollIntoView();
      }
    }
  };
  filter();
  if (saved?.name && byName.has(saved.name)) {
    const origin = [...root.querySelectorAll('.skill-node')].find(b=>b.dataset.tech===saved.origin);
    if (saved.expanded && origin?.closest('.spectrum-line:not(.expanded)')) views.toggle(origin.closest('.spectrum-line').querySelector('button'));
    origin?.focus({preventScroll:true});
    show(saved.name);
    panel.dataset.origin = saved.origin;
  } else if (saved && results.querySelector('details')) results.querySelector('details').open = true;
}
