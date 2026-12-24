import { $, safe } from '../utils/dom.js';
import '../project-gallery.css';

const clamp = (n, max) => Math.max(0, Math.min(n, max));
const digits = n => String(n).padStart(2, '0');

export function initGallery() {
  const catalogue = $('#catalogue');
  const pin = $('#catalogue-pin');
  const rail = $('#projects-container');
  const nav = $('#gallery-nav');
  const track = $('#gallery-track');
  const range = $('#gallery-range');
  const prev = $('#gallery-prev');
  const next = $('#gallery-next');
  const desktop = matchMedia('(min-width: 841px) and (prefers-reduced-motion: no-preference)');
  const views = ['gallery','grid','list'];
  let cards = [], segments = [], ids = '';
  let stride = 0, width = 0, gutter = 0, limit = 0, travel = 0, inset = 0, visible = 1;
  let active = false, position = 0, frame = 0, drag = null;
  let easing = 0;
  function aligned(x) {
    if (!limit || !cards.length) return 0;
    const index = clamp(Math.round(x / stride), cards.length - visible);
    return index === cards.length - visible ? limit : cards[index].offsetLeft - cards[0].offsetLeft;
  }
  function stopMotion() {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(easing);
    frame = easing = 0;
  }
  const offset = () => inset - catalogue.getBoundingClientRect().top;

  function paint() {
    if (!active || !cards.length) return;
    const x = rail.scrollLeft;
    const viewport = rail.clientWidth;
    const first = clamp(Math.round(x / stride), cards.length - visible);
    // Fade partial cards while keeping aligned cards fully legible.
    const progress = clamp((Math.abs(x - first*stride) - 1) / stride, .5);
    rail.style.setProperty('--edge-alpha', (1 - .8*Math.sin(Math.PI*progress)).toFixed(3));
    const label = (visible > 1 ? digits(first+1)+'–'+digits(first+visible) : digits(first+1)) + ' / ' + digits(cards.length);
    if (range.textContent !== label) range.textContent = label;
    prev.disabled = x <= 1;
    next.disabled = x >= limit - 1;
    const trackFocused = track.contains(document.activeElement);
    segments.forEach((s,i) => {
      s.classList.toggle('in-view',i>=first && i<first+visible);
      if (!trackFocused && (s.tabIndex===0)!==(i===first)) s.tabIndex = i===first ? 0 : -1;
    });
    if (!desktop.matches) return;
    cards.forEach((card,i) => {
      const left = gutter + i*stride - x;
      // Fade the neighbouring cover out before it peeks into the end gutter.
      const fadeDistance = width - gutter;
      const exit = clamp(-left / fadeDistance,1);
      const enter = clamp((left + width - viewport) / fadeDistance,1);
      const edge = Math.max(enter,exit);
      const side = edge===1 ? (exit ? 'left' : 'right') : '';
      if (side && card.dataset.away===side) return;
      card.dataset.away = side;
      card.style.setProperty('--edge',edge.toFixed(3));
      card.style.setProperty('--shift',((exit-enter)*10*(1-edge)).toFixed(2)+'%');
      card.style.setProperty('--tilt',((exit-enter)*8).toFixed(2)+'deg');
      card.style.setProperty('--pan',((exit-enter)*4).toFixed(2)+'%');
      card.style.zIndex = String(Math.round(10*(1-edge)));
    });
  }

  // Remember writes so the rail's own scroll event cannot feed back into page scrolling.
  function write(x) {
    rail.scrollLeft = clamp(x,limit);
    position = rail.scrollLeft;
    paint();
  }

  function syncPage(x) {
    if (!travel || (x===0 && offset()<0) || (x===limit && offset()>travel)) return;
    const dy = travel * x / limit - offset();
    if (Math.abs(dy) > .5) window.scrollBy({top:dy,behavior:'instant'});
  }

  function followPage() {
    cancelAnimationFrame(easing);
    if (!travel || drag || frame) return;
    const target = clamp(offset()/travel,1)*limit;
    const distance = target-position;
    // Page scrolling can round a horizontal gesture to the nearest vertical pixel.
    if (Math.abs(distance) <= limit / travel * .5 && target > 0 && target < limit) return;
    if (!distance) return;
    if (Math.abs(distance)<2) {
      write(target);
      return;
    }
    // Ease coarse mouse-wheel steps. Large jumps (e.g. anchors) go directly to the destination.
    if (Math.abs(distance)>stride*2) write(target);
    else {
      write(position+distance*.32);
      easing = requestAnimationFrame(followPage);
    }
  }

  function measure() {
    if (!active) return;
    stopMotion();
    const oldOffset = offset();
    const pinned = travel && oldOffset >= -1 && oldOffset <= travel+1;
    const nearby = !travel && Math.abs(oldOffset)<80 && position>0;
    const ratio = limit ? position/limit : 0;
    // Exclude the browser scrollbar from the full-width rail.
    rail.style.setProperty('--page-width', document.documentElement.clientWidth+'px');
    width = cards[0]?.offsetWidth || 1;
    const style = getComputedStyle(rail);
    gutter = parseFloat(style.paddingLeft);
    stride = width + parseFloat(style.columnGap);
    if (cards.length > 1) stride = (cards.at(-1).offsetLeft-cards[0].offsetLeft)/(cards.length-1);
    visible = Math.min(cards.length,Number(style.getPropertyValue('--shown')));
    limit = Math.max(0,rail.scrollWidth-rail.clientWidth);
    nav.hidden = !cards.length;
    nav.classList.toggle('single-page',!limit);
    inset = $('.masthead').offsetHeight;
    const room = innerHeight-inset-pin.offsetHeight;
    const fits = desktop.matches && room>=8;
    if (fits && limit) inset += Math.min(60,Math.floor(room*.33));
    travel = fits && limit ? Math.round(limit/stride*145) : 0;
    catalogue.classList.toggle('pinned',!!travel);
    catalogue.style.setProperty('--travel',travel+'px');
    catalogue.style.setProperty('--inset',inset+'px');
    if (pinned && !travel) window.scrollBy({top:-oldOffset,behavior:'instant'});
    write(ratio*limit);
    if ((pinned || nearby) && travel) syncPage(position);
    else followPage();
  }

  function move(x) {
    stopMotion();
    const target = aligned(x);
    if (!desktop.matches) {
      rail.scrollTo({left:target,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      return;
    }
    const start = rail.scrollLeft, time = performance.now();
    function tick(now) {
      const t = clamp((now-time)/340,1);
      write(start+(target-start)*(1-(1-t)**3));
      syncPage(position);
      frame = t<1 ? requestAnimationFrame(tick) : 0;
    }
    frame = requestAnimationFrame(tick);
  }

  function advance(direction) {
    const index = direction > 0 ? Math.floor(position/stride+.01)+1 : Math.ceil(position/stride-.01)-1;
    move(index*stride);
  }

  prev.onclick = () => advance(-1);
  next.onclick = () => advance(1);
  track.onfocusin = event => {
    segments.forEach(s=>s.tabIndex = s===event.target ? 0 : -1);
  };
  track.onclick = event => {
    const button = event.target.closest('button');
    if (button) move(segments.indexOf(button)*stride);
  };
  catalogue.addEventListener('keydown', e => {
    if (!active || !limit || !e.target.closest('#projects-container,#gallery-nav') || e.altKey || e.metaKey || e.ctrlKey) return;
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    e.preventDefault();
    const card = e.target.closest('.case-shell');
    const index = card ? cards.indexOf(card) : segments.indexOf(e.target);
    const dir = e.key === 'ArrowLeft' ? -1 : 1;
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? cards.length-1 : clamp(index+dir,cards.length-1);
    if (index >= 0) {
      const control = card ? cards[to].querySelector('.project-card') : segments[to];
      control.focus({preventScroll:true});
      if (!card) move(to*stride);
    } else if (e.key.startsWith('Arrow')) advance(dir);
    else move(to*stride);
  });
  rail.addEventListener('focusin',e=>{
    if (!active || drag || !limit) return;
    const i = cards.indexOf(e.target.closest('.case-shell'));
    if (i<0) return;
    if (i*stride < position-1 || i*stride+width > position+rail.clientWidth-2*gutter+1) {
      stopMotion();
      write(i*stride);
      syncPage(position);
    }
  });
  rail.addEventListener('scroll',()=>{
    if (!active || rail.scrollLeft === position) return;
    stopMotion();
    position = rail.scrollLeft;
    paint();
    syncPage(position);
  },{passive:true});

  // Touch uses native horizontal scrolling. Mouse dragging
  // takes over only after a threshold so links and previews remain clickable.
  rail.addEventListener('dragstart',e=>{ if (active) e.preventDefault(); });
  rail.addEventListener('pointerdown',e=>{
    if (!active || !limit || e.pointerType!=='mouse' || e.button!==0) return;
    stopMotion();
    drag = {x:e.clientX,from:rail.scrollLeft,id:e.pointerId};
  });
  rail.addEventListener('pointermove',e=>{
    if (!drag || e.pointerId!==drag.id || !e.buttons) return;
    const dx = drag.x-e.clientX;
    if (!drag.moved && Math.abs(dx)<6) return;
    drag.moved = true;
    rail.setPointerCapture(e.pointerId);
    rail.classList.add('dragging');
    write(drag.from+dx);
    syncPage(position);
  });
  function release(e) {
    if (drag?.id!==e.pointerId) return;
    rail.classList.remove('dragging');
    drag = null;
  }
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  window.addEventListener('wheel',()=>{
    if (frame && travel) {
      stopMotion();
      followPage();
    }
  },{passive:true});
  window.addEventListener('scroll',followPage,{passive:true});
  window.addEventListener('resize',measure);
  desktop.addEventListener('change',measure);
  new ResizeObserver(measure).observe(pin);

  function setView(mode) {
    const wasPinned = travel && offset()>0 && offset()<=travel+1;
    if (wasPinned) window.scrollBy({top:-offset(),behavior:'instant'});
    stopMotion();
    active = mode === 'gallery';
    travel = 0;
    position = 0;
    catalogue.classList.remove('pinned');
    catalogue.classList.toggle('gallery',active);
    rail.classList.toggle('compact',mode==='list');
    nav.hidden = !active;
    for (const view of views) $('#'+view+'-view').setAttribute('aria-pressed',String(view===mode));
    if (active) measure();
    else {
      rail.scrollLeft = 0;
      cards.forEach(card=>card.style.removeProperty('z-index'));
    }
  }
  views.forEach(mode=>$('#'+mode+'-view').onclick=()=>{
    if ($('#'+mode+'-view').ariaPressed==='true') return;
    setView(mode);
    localStorage.setItem('projectView',mode);
  });
  const preference = localStorage.getItem('projectView');
  setView(views.includes(preference) ? preference : 'gallery');

  return {
    get active() { return active; },
    update(list) {
      stopMotion();
      const key = list.map(p=>p.id).join(',');
      if (ids!==key) position = 0;
      ids = key;
      cards = [...rail.querySelectorAll('.case-shell')];
      track.innerHTML = list.map(p=>`<button type="button" class="domain-${p.domains[0]}" aria-label="${safe(p.title)}"></button>`).join('');
      segments = [...track.children];
      measure();
    },
    snapshot:()=> active ? {x:rail.scrollLeft,facets:!$('#facets').hidden} : null,
    restore(state) {
      if (!active || !state) return;
      $('#facets').hidden = !state.facets;
      $('#refine').setAttribute('aria-expanded',String(state.facets));
      measure();
      write(state.x);
    }
  };
}
