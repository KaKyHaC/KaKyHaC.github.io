// Project a twisted ribbon onto the existing 800 × 260 signal canvas.
function createRibbon(svg) {
  const lines = Array.from({length:30}, (_, i) => {
    const path = document.createElementNS(svg.namespaceURI, 'path');
    const radius = 2*i/29 - 1;
    const points = Array.from({length:81}, (_, j) => {
      const angle = j * Math.PI / 30;
      const amplitude = 46 + j * .8;
      // A shallow centre wave carries the rotating cross-section.
      return [
        amplitude * (.35 * Math.sin(angle*.8) + .7 * radius * Math.cos(angle)),
        amplitude * (.35 * Math.cos(angle*.8) - .7 * radius * Math.sin(angle))
      ];
    });
    return {path, points};
  });
  svg.replaceChildren(...lines.map(line => line.path));
  return phase => {
    const sin = Math.sin(phase), cos = Math.cos(phase);
    for (const {path, points} of lines) {
      let d = 'M';
      for (let j=0; j<points.length; j++) {
        const [a,b] = points[j];
        d += j*10 + ' ' + (130 + a*cos + b*sin).toFixed(1) + ' ';
      }
      path.setAttribute('d', d);
    }
  };
}

// Both signals ease towards a scroll position and go idle once they reach it.
export function connectRibbon(svg, motion, signal) {
  const draw = createRibbon(svg);
  let visible = false;
  let frame = 0, phase = 0, goal = 0, last = 0;

  function animate(now) {
    const dt = Math.min(64, now-last);
    last = now;
    phase += (goal-phase)*(1-Math.exp(-dt/420));
    draw(.72 + phase);
    frame = Math.abs(goal-phase) > .002 ? requestAnimationFrame(animate) : 0;
  }

  function update() {
    if (!visible || !motion.matches) {
      cancelAnimationFrame(frame);
      frame = phase = 0;
      if (!motion.matches) draw(.72);
    } else if (!frame && Math.abs(goal-phase) > .002) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }

  draw(.72);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(svg);
  motion.addEventListener('change', update, {signal});
  signal?.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
  });

  return progress => {
    goal = (1 + progress)*Math.PI*.76;
    if (visible && motion.matches) update();
  };
}

export function initHeroRibbon(svg) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const rotate = connectRibbon(svg, motion);
  const hero = svg.closest('#about');
  const pin = hero.querySelector('.hero-pin');
  const evidence = pin.querySelector('.evidence');
  const links = [...evidence.querySelectorAll('a')];
  const header = document.querySelector('.masthead');
  let inset, travel, active, lastProgress;

  function sync() {
    const offset = inset - hero.getBoundingClientRect().top;
    const progress = travel ? Math.max(0, Math.min(1, offset/travel)) : 0;
    const step = progress * links.length;
    if (progress !== lastProgress) {
      links.forEach((link,i) => {
        const fill = Math.max(0, Math.min(1, step-i));
        link.style.setProperty('--proof-fill', fill*100+'%');
      });
      lastProgress = progress;
    }
    const index = Math.min(links.length-1, Math.floor(step));
    const next = travel && offset >= -1 && offset <= travel+1 ? links[index] : null;
    if (next !== active) {
      active?.classList.remove('proof-active');
      active = next;
      active?.classList.add('proof-active');
    }
    rotate(progress + Math.min(1, Math.max(0, scrollY / innerHeight)));
  }

  function measure() {
    // Let a tall portrait scroll up far enough to expose every metric first.
    const bottom = evidence.getBoundingClientRect().bottom - pin.getBoundingClientRect().top;
    inset = Math.min(header.offsetHeight, Math.floor(innerHeight-bottom-12));
    travel = motion.matches && innerHeight-header.offsetHeight > evidence.offsetHeight+100
      ? Math.min(420, Math.round(innerHeight*.48)) : 0;
    hero.style.setProperty('--hero-inset',inset+'px');
    hero.style.setProperty('--hero-travel',travel+'px');
    hero.classList.toggle('hero-sticky',!!travel);
    sync();
  }

  const resize = new ResizeObserver(measure);
  resize.observe(pin);
  resize.observe(header);
  window.addEventListener('scroll', sync, {passive:true});
  window.addEventListener('resize', measure);
  motion.addEventListener('change', measure);
  measure();
}
