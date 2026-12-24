// The extra space after the sticky element is the timeline. Native page
// scrolling handles trackpads, touch, keyboard navigation and anchor links.
export function connectApproachScroll(root, tabs, activate) {
  const section = root.closest('section');
  const pin = root.parentElement;
  const media = matchMedia('(min-width: 841px) and (prefers-reduced-motion: no-preference)');
  const controller = new AbortController();
  const {signal} = controller;
  let startOffset, step = 0, reading = false;
  const offset = () => startOffset - section.getBoundingClientRect().top;

  function sync() {
    if (!step) return;
    const position = Math.max(0, Math.min(tabs.length, offset() / step));
    const index = Math.min(tabs.length - 1, Math.floor(position));
    root.style.setProperty('--progress', position - index);
    if (tabs[index].ariaSelected !== 'true') activate(index);
  }

  function measure() {
    const inset = document.querySelector('.masthead').offsetHeight + 12;
    reading = !!root.querySelector('details[open]');
    const fits = media.matches && !reading &&
      pin.offsetHeight + inset + 12 <= innerHeight;
    startOffset = inset - parseFloat(getComputedStyle(section).paddingTop);
    step = fits ? Math.min(260, Math.round(innerHeight * .26)) : 0;
    section.classList.toggle('method-sticky', fits);
    section.style.setProperty('--pin-top', inset+'px');
    section.style.setProperty('--travel', step*tabs.length+'px');
  }

  function select(index) {
    activate(index);
    measure();
    if (step) {
      window.scrollBy({top:(index+.5)*step-offset(),behavior:'instant'});
      sync();
    }
  }

  // Let long notes move with the page. Preserve the visible panel when
  // switching between normal flow and the pinned timeline.
  root.addEventListener('toggle', event => {
    if (!event.target.matches('details') || event.target.closest('[hidden]')) return;
    const shift = step ? Math.max(0, Math.min(step*tabs.length,offset())) : 0;
    const index = tabs.findIndex(tab => tab.ariaSelected === 'true');
    measure();
    if (step) select(index);
    else if (shift) window.scrollBy({top:-shift,behavior:'instant'});
  }, {capture:true,signal});

  const resize = () => {
    // ResizeObserver can run before the queued details toggle event.
    if (reading !== !!root.querySelector('details[open]')) return;
    measure();
    sync();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(pin);
  media.addEventListener('change',resize,{signal});
  window.addEventListener('resize',resize,{signal});
  window.addEventListener('scroll',sync,{passive:true,signal});
  resize();

  return {select, destroy() {
    controller.abort();
    observer.disconnect();
  }};
}
