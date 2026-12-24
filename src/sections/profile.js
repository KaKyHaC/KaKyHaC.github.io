import { $, safe } from '../utils/dom.js';
import { connectApproachScroll } from './approach-scroll.js';
import '../approach.css';

const projects = {
  scope: [['MEGOGO','megogo']],
  agentic: [['Portfolio','portfolio-showcase'], ['AI Quotas','ai-quota-monitor']],
  product: [['People Notes','people-notes'], ['Tic-Tac-Toe','tic-tac-toe']],
  research: [['LibPolyCodec','libpolycodec'], ['UA 144599','#research']]
};

const number = i => String(i + 1).padStart(2, '0');
const svg = body => `<svg viewBox="0 0 600 356" aria-hidden="true" class="method-art">${body}</svg>`;

function architecture({steps, caption, principles}) {
  return svg(`
    <defs>
      <pattern id="mesh" width="32" height="12" patternUnits="userSpaceOnUse">
        <path d="M0 6 16 0 32 6 16 12Z" stroke="currentColor" opacity=".28" fill="none"/>
      </pattern>
    </defs>
    <g transform="translate(30 0)">
    <path d="M202 18V220 M354 76V281 M202 134V339" class="guides"/>
    ${steps.map(({label},i)=>`<g transform="translate(0 ${76+i*67})"><g data-node="${i}">
      <g class="layer-slab">
      <path d="M50 0v9l152 58 152-58V0" class="edge"/>
      <path d="M50 0 202-58 354 0 202 58Z" class="plate"/>
      <path d="M50 0 202-58 354 0 202 58Z" fill="url(#mesh)"/>
      <g transform="translate(202 19) scale(.85 .46) rotate(45)">
        <rect x="-31" y="-31" width="62" height="62" rx="9" class="die"/>
        <path d="${['M-17-12h34v24h-34zM-17-4h34M-6-4v16','M-9-13l-11 13 11 13M9-13l11 13-11 13M4-16l-8 32','M-12-12h24v24h-24zM-5-20v8M5-20v8M-5 12v8M5 12v8M-20-5h8M-20 5h8M12-5h8M12 5h8','M0-17v18M-15 16V1h30v15M-7-17h14v9H-7zM-20 10h10v9h-10zM10 10h10v9H10z'][i]}" stroke="currentColor" stroke-width="3" fill="none"/>
      </g>
      </g>
      <path d="M332 0H375" class="wire"/><circle cx="375" r="3"/>
      <text x="387" y="6">${safe(label)}</text>
    </g></g>`).reverse().join('')}
    </g>
    <g class="dependencies">
      ${[[0,1,42],[1,2,42],[3,1,12]].map(([from,to,x])=>{
        const y = 76 + to*67 + (from===3 ? 10 : -5);
        return `<g data-edge="${from} ${to}">
          <path d="M82 ${76+from*67} H${x} V${y} H74" fill="none" stroke="currentColor" stroke-width="2"/>
          <path d="M76 ${y} l-10 -6 v12Z"/>
        </g>`;
      }).join('')}
    </g>`) + `<p class="layer-caption">${safe(caption)}</p><p class="layer-principles">${safe(principles)}</p>`;
}

function orchestration({diagram}) {
  return svg(`
    <g data-node="0"><rect x="207" y="14" width="186" height="44" rx="22"/>
      <text x="300" y="42" text-anchor="middle">${safe(diagram[0])}</text></g>
    <g data-node="1">
      ${['Codex','Claude','Gemini','Antigravity'].map((name,i)=>`
        <path d="M300 58V70 Q300 84 ${290+i*6} 84 H${78+i*148}V115 M${78+i*148} 161V190 H300V216" class="wire"/>
        <rect x="${14+i*148}" y="115" width="128" height="46" rx="8"/>
        <text x="${78+i*148}" y="144" text-anchor="middle">${name}</text>`).join('')}
    </g>
    <g data-node="2"><rect x="181" y="216" width="238" height="44" rx="7"/>
      <text x="300" y="244" text-anchor="middle">${safe(diagram[1])}</text></g>
    <g data-node="3"><path d="M300 260V292" class="wire"/>
      <rect x="184" y="292" width="232" height="48" rx="24"/>
      <text x="300" y="322" text-anchor="middle">${safe(diagram[2])}</text></g>`);
}

function products(scene) {
  return `<div class="app-orbit">
    ${svg(`<ellipse cx="300" cy="178" rx="208" ry="130" class="guides"/>
      ${scene.steps.map((_,i)=>`<g data-node="${i}" transform="rotate(${72*i} 300 178)">
        <path d="M257 98 A91 91 0 0 1 343 98" class="wire" style="stroke-width:5"/>
      </g>`).join('')}
      <text x="300" y="181" text-anchor="middle" class="downloads">25,000+</text>
      <text x="300" y="206" text-anchor="middle">Google Play</text>`)}
    ${scene.apps.map((app,i)=>{
      const angle = i * Math.PI / 3;
      return `<a href="${safe(app.playUrl)}" style="left:${50+34*Math.cos(angle)}%;top:${47+40*Math.sin(angle)}%"
        target="_blank" rel="noopener" title="${safe(app.tag)}"><img src="/${safe(app.icon)}" alt="" loading="lazy"><span>${safe(app.name)}</span></a>`;
    }).join('')}
  </div>`;
}

function research({diagram}) {
  const samples = Array.from({length:64},(_,i)=>Math.sin(i*.33)*Math.sin(i*.12)*57 + Math.cos(i*.8)*15);
  return svg(`
    <g data-node="0"><polyline class="wire" points="${samples.map((v,i)=>[24+i*4,100+v]).join(' ')}"/>
      <text x="150" y="203" text-anchor="middle">01 / ${safe(diagram[0])}</text></g>
    <g data-node="1">${samples.filter((_,i)=>i%2===0).map((v,i)=>`<rect x="${323+i*8}" y="${100-Math.abs(v)}" width="4" height="${2*Math.abs(v)+2}"/>`).join('')}
      <text x="450" y="203" text-anchor="middle">02 / ${safe(diagram[1])}</text></g>
    <path class="wire" d="M282 100h29m-8-8 8 8-8 8 M450 216v22H105v35 M186 300h28 M386 300h28"/>
    ${['03 / '+safe(diagram[2]),'UA 144599','LibPolyCodec'].map((name,i)=>`
      <g data-node="${i+2}"><rect x="${16+200*i}" y="273" width="168" height="54" rx="8"/>
      <text x="${100+200*i}" y="306" text-anchor="middle">${name}</text></g>`).join('')}`);
}

const diagrams = { scope:architecture, agentic:orchestration, product:products, research };
let selected = 0;
let timeline;

export function renderApproach({scenes, details, choose}) {
  timeline?.destroy();
  const root = $('#approach-view');
  root.innerHTML = `
    <div class="method-tabs" role="tablist" aria-labelledby="approach-title">
      ${scenes.map(({kind,tab},i)=>`<button type="button" role="tab" class="${kind}" id="tab-${kind}" aria-controls="panel-${kind}">
        <span>${number(i)}</span> ${safe(tab)}</button>`).join('')}
    </div>
    ${scenes.map(s=>`<div class="method-panel ${s.kind}" role="tabpanel" id="panel-${s.kind}" aria-labelledby="tab-${s.kind}" hidden>
      <div class="method-copy">
        ${s.example ? `<small class="method-example">${safe(s.example)}</small>` : ''}
        <h3>${safe(s.title)}</h3>
        <div class="method-stages" role="group" aria-label="${safe(choose)}">
          ${s.steps.map((step,j)=>`<button type="button" aria-pressed="false" aria-controls="explain-${s.kind}">
            <span>${number(j)}</span>${safe(step.label)}</button>`).join('')}
        </div>
        <p aria-live="polite" id="explain-${s.kind}"></p>
        <div class="method-links">${projects[s.kind].map(([name,path])=>`<a href="${path.startsWith('#') ? path : '/projects/'+path+'/'}">${name} ↗</a>`).join('')}
          ${s.store ? `<a href="${safe(s.store)}" target="_blank" rel="noopener">Google Play ↗</a>` : ''}</div>
      </div>
      <div class="method-scene">${diagrams[s.kind](s)}</div>
      <details><summary>${safe(details)}</summary>
        <div>${s.details.map(d=>`<p><strong>${safe(d.lead)}</strong> ${safe(d.text)}</p>`).join('')}</div>
      </details>
    </div>`).join('')}`;

  const tabs = [...root.querySelectorAll('[role=tab]')];
  const panels = [...root.querySelectorAll('[role=tabpanel]')];
  const activate = index => {
    const previous = panels[selected];
    const moveFocus = previous.contains(document.activeElement);
    if (index !== selected) previous.querySelector('details').open = false;
    selected = index;
    tabs.forEach((tab,i)=>{
      tab.tabIndex = index === i ? 0 : -1;
      tab.setAttribute('aria-selected', String(index === i));
      panels[i].hidden = index !== i;
    });
    if (moveFocus) tabs[index].focus({preventScroll:true});
  };
  tabs.forEach((tab,i)=>{
    tab.onclick = () => timeline.select(i);
    tab.onkeydown = e => {
      const next = {ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1}[e.key];
      if (next === undefined) return;
      e.preventDefault();
      timeline.select(next);
      tabs[next].focus();
    };
    const panel = panels[i];
    const buttons = panel.querySelectorAll('.method-stages button');
    const nodes = panel.querySelectorAll('[data-node]');
    const show = j => {
      buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(j===k)));
      nodes.forEach(n=>n.classList.toggle('lit',Number(n.dataset.node)===j));
      panel.querySelectorAll('[data-edge]').forEach(edge =>
        edge.classList.toggle('lit',edge.dataset.edge.split(' ').includes(String(j))));
      panel.querySelector('[aria-live]').textContent = scenes[i].steps[j].text;
    };
    buttons.forEach((b,j)=>b.onclick = () => show(j));
    nodes.forEach(node=>node.onclick = () => show(Number(node.dataset.node)));
    show(0);
  });
  activate(selected);
  timeline = connectApproachScroll(root,tabs,activate);
}
