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
  const sync = () => rotate(2 * Math.min(1, Math.max(0, scrollY / innerHeight)));
  window.addEventListener('scroll', sync, {passive:true});
  window.addEventListener('resize', sync);
  sync();
}
