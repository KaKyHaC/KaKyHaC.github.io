import { safe } from '../utils/dom.js';

const number = n => String(n).padStart(2,'0');
const hues = [271,155,206,34,337,185,24,220,167,302,200,42,178,340,267,145];

export function skillViews(groups, categories, labels, work, icon, ui) {
  const node = name => {
    return `<button class="skill-node" data-tech="${safe(name)}" aria-haspopup="dialog">${icon(name)}<span>${safe(name)} <small>${work.get(name).length}</small></span></button>`;
  };
  const rows = groups.map((key,i)=> {
    const names = categories[key];
    const common = `data-group="${key}" style="--hue:${hues[i]};--ordinal:${i};--delay:${i%8*42}ms"`;
    const title = safe(labels[key]);
    return `<div class="spectrum-line" ${common}>
        <button class="line-toggle" aria-controls="line-${key}" aria-expanded="false">
          <small>${number(i+1)}</small><strong>${title}</strong><span>${number(names.length)}</span>
        </button>
        <div class="dock" id="line-${key}" role="group" aria-label="${title}">
          <div class="dock-label" aria-hidden="true"><strong>${number(i+1)} · ${title}</strong><small>${ui.projects}</small></div>${names.map(n=>node(n)).join('')}</div></div>`;
  });
  return `<div id="spectrum" class="skill-view">
    <p class="spectrum-help">${ui.lineHelp}</p>
    <div class="spectrum-scroll"><div class="spectrum-lines">${rows.slice(0,8).map((r,i)=>`<div class="spectrum-pair">${r}${rows[i+8]}</div>`).join('')}</div></div>
  </div>
  <div class="skill-tip" hidden></div>`;
}

export function bindSkillViews(root, work, ui) {
  const tip = root.querySelector('.skill-tip');
  const motion = matchMedia('(prefers-reduced-motion:no-preference)');
  let active;
  function hide() {
    tip.hidden = true;
    active?.classList.remove('magnified');
    active = null;
  }
  function inspect(event) {
    const node = event.target.closest('.skill-node');
    if (!node || root.classList.contains('project-mode') || active===node || event.pointerType==='touch') return;
    hide();
    active = node;
    node.classList.add('magnified');
    const name = node.dataset.tech;
    tip.textContent = `${name} · ${ui.projects} ${work.get(name).length}`;
    tip.hidden = false;
    const box = node.getBoundingClientRect();
    const x = box.left+(box.width-tip.offsetWidth)/2;
    tip.style.left = Math.max(6,Math.min(x,innerWidth-tip.offsetWidth-6))+'px';
    tip.style.top = (box.top>tip.offsetHeight+18?box.top-tip.offsetHeight-12:box.bottom+10)+'px';
  }
  const controller = new AbortController();
  const leave = e=>{ if (active && !active.contains(e.relatedTarget)) hide(); };
  root.onpointerover = inspect;
  root.onpointerout = leave;
  root.addEventListener('focusin',inspect,{signal:controller.signal});
  root.addEventListener('focusout',leave,{signal:controller.signal});
  root.onpointermove = e=>{ if (!active) inspect(e); };
  root.onkeydown = e=>{ if (e.key==='Escape') hide(); };
  let width = innerWidth;
  window.addEventListener('resize',()=>{
    if (innerWidth!==width) hide();
    width = innerWidth;
  },{signal:controller.signal});
  window.addEventListener('scroll',()=>{
    hide();
    const target = document.activeElement;
    if (!root.querySelector('dialog[open]') && target?.matches('.skill-node:focus-visible')) inspect({target});
  },{passive:true,signal:controller.signal});
  function toggle(button) {
    hide();
    if (button.matches('.line-toggle')) {
      const other = button.closest('.spectrum-pair').querySelector('.expanded');
      if (other && other!==button.parentElement && matchMedia('(min-width:981px)').matches) {
        other.classList.remove('expanded');
        other.querySelector('.line-toggle').setAttribute('aria-expanded','false');
      }
      const open = button.parentElement.classList.toggle('expanded');
      button.setAttribute('aria-expanded',String(open));
    }
  }
  const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{
    if (!entry.isIntersecting) return;
    entry.target.classList.add('entered');
    if (motion.matches && !root.classList.contains('project-mode')) {
      const stats = root.querySelector('.expert-stats');
      const values = [...stats.querySelectorAll('b')].map(b=>[b,Number(b.textContent)]);
      const start = performance.now();
      stats.setAttribute('aria-busy','true');
      function tick(now) {
        const t = Math.min(1,Math.max(0,(now-start)/580));
        values.forEach(([b,n])=>b.textContent=Math.round(n*(1-(1-t)**3)));
        if (t<1) requestAnimationFrame(tick);
        else stats.removeAttribute('aria-busy');
      }
      requestAnimationFrame(tick);
    }
    observer.unobserve(entry.target);
  }));
  root.querySelectorAll('.skill-view').forEach(el=>observer.observe(el));
  return {hide,toggle,dispose(){controller.abort();observer.disconnect();}};
}
