import { $, $$ } from '../utils/dom.js';
import { trackNavigationClick } from '../analytics.js';

export function initNavigation() {
  const menu = $('#menu-toggle');
  const nav = $('#navigation');
  function toggle(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.firstElementChild.className = open ? 'fas fa-times' : 'fas fa-bars';
    if (open) nav.firstElementChild.focus();
  }
  menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggle(false);
      menu.focus();
    }
  });
  const dismiss = e => {
    if (nav.classList.contains('open') && !menu.contains(e.target) && !nav.contains(e.target)) toggle(false);
  };
  document.addEventListener('click', dismiss);
  document.addEventListener('focusin', dismiss);
  const links = $$('.masthead a[href^="#"]');
  links.forEach(link => link.addEventListener('click', () => {
    toggle(false);
    trackNavigationClick(link.hash.slice(1));
  }));

  const sections = $$('main > section');
  const progress = $('.reading-progress');
  let current;
  function update() {
    const fraction = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, fraction)) + ')';
    const active = fraction >= .999 ? sections.at(-1) :
      sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * .32);
    if (active === current) return;
    current = active;
    links.forEach(link => {
      if (link.hash === '#' + active?.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  new ResizeObserver(update).observe(document.body);
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);

  // A family of Bézier curves evokes a radio signal across the portrait.
  $('.signal').innerHTML = Array.from({ length: 36 }, (_, i) =>
    `<path d="M0 ${120+i} C160 ${-80+7*i} 260 ${310-6*i} 420 ${153+i}
      S655 ${-40+6*i} 800 ${106-2*i}"/>`
  ).join('');
}
