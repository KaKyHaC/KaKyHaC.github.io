import '../highlights.css';

let previous;

function careerCursor(panel, rows) {
  const axis = panel.querySelector('.career-axis');
  const label = axis.querySelector('time');
  const start = Number(axis.dataset.start);
  const span = Number(axis.dataset.months);
  let month, position, target, frame;

  function draw() {
    position += (target-position)*.28;
    if (Math.abs(target-position) < .0003) position = target;
    axis.style.setProperty('--cursor', position*100+'%');
    // Bars use half-open month intervals, including the entire final month.
    const next = start + Math.min(span-1, Math.floor(position*span));
    if (next !== month) {
      month = next;
      const year = Math.floor(month/12);
      const mm = String(month%12+1).padStart(2,'0');
      label.dateTime = year+'-'+mm;
      label.textContent = mm+'-'+year;
      for (const row of rows) {
        row.classList.toggle('scroll-current', month >= +row.dataset.from && month < +row.dataset.until);
      }
    }
    frame = position === target ? 0 : requestAnimationFrame(draw);
  }

  return progress => {
    if (progress == null) {
      if (position == null) return;
      cancelAnimationFrame(frame);
      frame = 0;
      position = month = undefined;
      axis.classList.remove('active');
      rows.forEach(row=>row.classList.remove('scroll-current'));
      return;
    }
    target = Math.max(0,Math.min(1,progress));
    if (position == null) {
      position = target;
      axis.classList.add('active');
    }
    if (!frame) draw();
  };
}

// Keep the page's native scroll position as the only timeline.
export function connectHighlights() {
  previous?.abort();
  const controller = previous = new AbortController();
  const { signal } = controller;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const toolbar = document.querySelector('.expert-tools');
  const tracks = [];
  const header = document.querySelector('.masthead');

  function track(selector, itemSelector, fraction, highlight) {
    const panel = document.querySelector(selector);
    if (!panel) return;
    const items = [...panel.querySelectorAll(itemSelector)];
    if (!items.length) return;
    const cursor = panel.matches('.gantt') ? careerCursor(panel, items) : null;
    const host = panel.parentElement;
    const skills = panel.matches('.spectrum-lines');
    const vertical = !panel.matches('.trend-panel');
    let current, top, travel = 0, manual = false;
    let lines = [], lineWidth = 0;

    function show(item) {
      if (cursor) return cursor(item);
      if (current === item) return;
      current?.classList.remove('scroll-current');
      current = item;
      current?.classList.add('scroll-current');
      highlight?.(item);
    }
    function sync() {
      if (!motion.matches || manual) return;
      const box = host.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) {
        show(null);
        return;
      }
      if (cursor) {
        const progress = travel ? (top-box.top)/travel :
          (innerHeight-box.top)/(innerHeight+box.height);
        show(progress);
        return;
      }
      if (!travel && vertical) {
        // On short screens follow the row crossing the reading line.
        if (skills && lines.length) {
          // Use collapsed positions so opening a row cannot change its own trigger.
          const y = innerHeight * .38 - box.top;
          show(lines.findLast(line => line.start <= y)?.row);
          return;
        }
        const rows = skills ? panel.querySelectorAll('.spectrum-line') : items;
        const line = innerHeight * .48;
        show([...rows].find(row => {
          const rect = row.getBoundingClientRect();
          return rect.top <= line && rect.bottom > line;
        }));
        return;
      }
      const progress = travel ? (top-box.top)/travel : (innerHeight-box.top)/(innerHeight+box.height);
      const index = Math.min(items.length-1, Math.max(0,Math.floor(progress*items.length)));
      show(items[index]);
    }
    function measure() {
      const before = host.getBoundingClientRect().top;
      const passed = Math.min(travel, Math.max(0,top-before)) || 0;
      const enabled = motion.matches && !manual;
      const inset = header.offsetHeight + 10 + (skills ? toolbar.offsetHeight : 0);
      const compact = skills && enabled && innerWidth >= 981 && innerHeight-inset >= 580;
      if (skills && compact !== host.classList.contains('scroll-pairs')) show(null);
      host.classList.toggle('scroll-pairs',compact);
      const single = skills && enabled && innerWidth <= 980 && innerHeight >= 620;
      if (single && (!lines.length || lineWidth !== panel.clientWidth)) {
        show(null);
        lineWidth = panel.clientWidth;
        // Keep the next section stable even when a shorter category opens.
        host.style.setProperty('--closed-height',panel.offsetHeight+'px');
        const origin = panel.getBoundingClientRect().top;
        lines = [...panel.querySelectorAll('.spectrum-line')].map(row=>({
          row, start:row.getBoundingClientRect().top-origin
        })).sort((a,b)=>a.start-b.start);
      } else if (!single && lines.length) {
        show(null);
        lines = [];
      }
      host.classList.toggle('scroll-single',single);
      // On small screens the graph stays visible while the lower study rows
      // enter naturally as the pinned interval ends.
      const space = innerHeight-inset-panel.offsetHeight;
      const fits = enabled && (skills ? compact : space >= 0 ||
        (!vertical && panel.firstElementChild.offsetHeight <= innerHeight-inset));
      top = inset + Math.max(0, Math.round(space * (vertical ? .35 : .28)));
      travel = fits ? Math.round(Math.min(960,innerHeight)*fraction) : 0;
      host.classList.toggle('scroll-track',fits);
      host.style.setProperty('--track-top',top+'px');
      host.style.setProperty('--track-length',travel+'px');
      if (passed && !travel) window.scrollBy({top:-passed,behavior:'instant'});
      if (!enabled) show(null);
      else sync();
    }
    function release() {
      if (manual) return;
      manual = true;
      show(null);
      measure();
    }
    // Explicit actions take precedence, including activation from the keyboard.
    const controls = skills ? panel.closest('#skill-map') : panel;
    controls.addEventListener('click', event=>{
      if (!event.target.closest('summary,button,input,select,a')) return;
      const openToggle = event.target.closest('.auto-open .line-toggle');
      release();
      // The existing toggle handler will now close this already visible group.
      openToggle?.parentElement.classList.add('expanded');
    }, {capture:true,signal});
    if (skills) {
      controls.addEventListener('input', release, {capture:true,signal});
      controls.addEventListener('keydown',e=>{
        if (e.key === 'Tab') release();
      },{signal});
      if (controls.matches('.project-mode') || controls.querySelector('.searching,.expanded,.spectrum-line[hidden]')) release();
    }
    if (cursor) {
      panel.addEventListener('toggle',()=>{
        if (panel.querySelector('[open]')) return release();
        manual = false;
        measure();
      },{capture:true,signal});
      if (panel.querySelector('[open]')) release();
    }
    tracks.push({measure,sync,panel});
    signal.addEventListener('abort',()=>show(null));
  }

  track('#career-chart .gantt','.career-row',.8);
  track('.spectrum-lines','.spectrum-pair',.8, pair => {
    document.querySelectorAll('.spectrum-line.auto-open').forEach(row=>{
      row.classList.remove('auto-open');
      row.querySelector('.line-toggle').setAttribute('aria-expanded','false');
    });
    if (!pair) return;
    const rows = pair.closest('.scroll-single') ? [pair] : pair.querySelectorAll('.spectrum-line');
    rows.forEach(row=>{
      row.classList.add('auto-open');
      row.querySelector('.line-toggle').setAttribute('aria-expanded','true');
    });
  });
  track('.trend-panel','.activity button',.68, bar=>{
    const year = Number(bar?.dataset.year);
    document.querySelectorAll('.degree-track button').forEach(button=>{
      button.classList.toggle('scroll-current',year >= +button.dataset.start && year <= +button.dataset.end);
    });
    document.querySelectorAll('.studies .study').forEach(row=>{
      row.classList.toggle('scroll-current',Number(row.querySelector('time').textContent) === year);
    });
  });

  const measure = () => tracks.forEach(track=>track.measure());
  const resize = new ResizeObserver(measure);
  tracks.forEach(track=>resize.observe(track.panel));
  signal.addEventListener('abort',()=>resize.disconnect());
  window.addEventListener('resize',measure,{signal});
  motion.addEventListener('change',measure,{signal});
  window.addEventListener('scroll',()=>tracks.forEach(track=>track.sync()),{passive:true,signal});
  measure();
}
