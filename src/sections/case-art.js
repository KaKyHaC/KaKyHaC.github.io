import { stories, caseArt } from '../cases.js';
import { safe } from '../utils/dom.js';

function device(p) {
  return `<div class="mock-phone"><img src="/${p.banner}" alt="">${p.icon ? `<img class="app-icon" src="/${p.icon}" alt="">` : ''}<b></b></div>`;
}

export function caseMedia(p, uk) {
  const {kind} = caseArt(p);
  const picture = `<img class="case-image" src="/${p.banner}" alt="" fetchpriority="high">`;
  const shot = `<div class="framed">${picture}</div>`;
  const labels = stories[p.id]?.[uk ? 3 : 2].split('|') || [];
  const switcher = (items, name) => `<div class="${name}">${items.map((item,i) =>
    `<button data-step="${i}" aria-pressed="${!i}">${item}</button>`).join('')}</div>`;
  const player = '<span class="player"><i class="fas fa-play"></i><b></b></span>';
  let content;
  switch(kind) {
    case 'cinema':
      content = `<div class="screen">${picture}${player}</div>${device(p)}`;
      break;
    case 'editor':
      content = `<div class="window"><div class="window-bar">● ● ●　 VS Code　 /　 AI Quotas</div>
        <div class="ide"><i class="fas fa-code"></i><div><small>extension.ts</small>
        ${Array.from({length:14},(_,i)=>`<b style="width:${23+i*37%70}%;margin-left:${i%4*4}%"></b>`).join('')}</div>${picture}</div></div>`;
      break;
    case 'browser':
      content = `<div class="window"><div class="window-bar">● ● ●　 ${safe(p.liveLink ? new URL(p.liveLink).hostname : 'dvbarannik.github.io')}</div>${picture}</div>`;
      break;
    case 'medical':
      content = `${shot}<span class="lens" style="background-image:url('/${p.banner}')"></span>`;
      break;
    case 'network':
      content = `${picture}<svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M65 65L200 150L335 65M65 235L200 150L335 235"/><circle cx="200" cy="150" r="12"/>
        </svg>${switcher(['ESP32','LoRa','ACK','MQTT'],'nodes')}`;
      break;
    case 'codec':
      content = `${picture}${switcher(['Pipeline','AllocPolicy','OPC3','CodecSession'],'codec-steps')}`;
      break;
    case 'studio':
      content = `${device(p)}<div class="studio-stats">Dimalina<br>Studio<strong>25K+</strong>${uk?'завантажень студії':'studio downloads'}<b>6 ${uk?'застосунків':'apps'} · Google Play</b>
        ${p.id==='tic-tac-toe'?`<b>10K+ · Tic-Tac-Toe</b>`:''}</div>`;
      break;
    case 'audio':
      content = `${shot}<div class="equalizer">${Array.from({length:48},(_,i)=>`<b style="height:${10+80*Math.abs(Math.sin(i*8.4))}%"></b>`).join('')}</div>${player}`;
      break;
    case 'device':
      content = `${shot}<div class="bus">${labels.map(label=>`<b>${label}</b>`).join('')}</div>`;
      break;
    default:
      content = `${shot}<div class="focus-mark"></div><div class="field-label">${safe(p.technologies.slice(0,2).join(' / '))}</div>`;
  }
  return `<div class="project-media art-${kind}" data-id="${p.id}">${content}</div>`;
}

export function decisionPanel(p, uk) {
  const labels = stories[p.id]?.[uk ? 3 : 2].split('|') || [];
  const steps = p.tasks.map((_,i)=>labels[i] || (uk ? 'Рішення' : 'Decision'));
  return `<section class="decisions">
    <h2>${uk?'Інженерні рішення':'Engineering decisions'}</h2>
    <div class="decision-steps">${steps.map((label,i)=>`<button data-step="${i}" aria-pressed="${!i}"><small>0${i+1}</small>${label}</button>`).join('')}</div>
    <p aria-live="polite">${safe(p.tasks[0])}</p></section>`;
}

export function bindDecisions(p) {
  const controls = document.querySelectorAll('[data-step]');
  const panel = document.querySelector('.decisions p');
  controls.forEach(btn=>btn.onclick=()=>{
    controls.forEach(c=>c.setAttribute('aria-pressed', String(c.dataset.step === btn.dataset.step)));
    panel.textContent = p.tasks[Number(btn.dataset.step)];
    if (panel.getBoundingClientRect().bottom > innerHeight) panel.scrollIntoView({block:'nearest'});
  });
}
