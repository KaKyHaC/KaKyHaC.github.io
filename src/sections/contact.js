import { connectRibbon } from '../modules/ribbon.js';
import { $ } from '../utils/dom.js';
import { getLang } from '../i18n/index.js';

let selected = 0;
let timer;
let disconnect;
export function renderContact() {
  const uk = getLang() === 'uk';
  const choices = uk ? [
    ['Запросити в команду','Розкажіть про роль, команду й технічні рішення, за які я відповідатиму.','Запрошення до команди'],
    ['Обговорити продукт','Опишіть користувачів, поточний етап продукту й найближчу ціль. Обговоримо архітектуру та перший реліз.','Розробка продукту'],
    ['Досліджувати разом','Поділіться темою дослідження, гіпотезою та планами щодо прототипу, публікації або грантової заявки.','Наукова співпраця']
  ] : [
    ['Hire me','Tell me about the role, the team and the technical decisions you want me to own.','Engineering role'],
    ['Build a product','Who will use the product, where are you today and what should the first release deliver?','Product development'],
    ['Collaborate on research','Share your research question and plans for a prototype, publication or grant proposal.','Research collaboration']
  ];
  const group = $('.intent');
  const link = $('.contact-actions a');
  const address = link.textContent.trim();
  disconnect?.();
  group.innerHTML = choices.map(([label],i)=>`<button data-index="${i}">${label}</button>`).join('');
  function choose(index) {
    selected = index;
    group.querySelectorAll('button').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(index===i)));
    $('#contact-copy').textContent = choices[index][1];
    link.href = 'mailto:'+address+'?subject='+encodeURIComponent(choices[index][2]);
  }
  choose(selected);
  disconnect = connectContact(group, choose);
  const label = $('.copy-address span');
  const reset = () => {label.textContent = uk?'Копіювати email':'Copy email';};
  clearTimeout(timer);
  reset();
  $('.copy-address').onclick = async () => {
    try {
      await navigator.clipboard.writeText(address);
      label.textContent = uk?'Скопійовано':'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = uk?'Скопіюйте виділене':'Copy selection';
    }
    clearTimeout(timer);
    timer = setTimeout(reset,2600);
  };
}

function connectContact(group, choose) {
  const root = $('#contact');
  const panel = root.querySelector('.contact');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const count = group.children.length;
  const controller = new AbortController();
  const {signal} = controller;
  const rotate = connectRibbon(panel.querySelector('.reprise'), motion, signal);
  let top, step;
  const offset = () => top - root.getBoundingClientRect().top;

  function sync() {
    if (!step) return;
    const progress = Math.max(0, Math.min(count, offset()/step));
    const index = Math.min(count-1, Math.floor(progress));
    if (selected !== index) choose(index);
    rotate(progress);
  }
  function measure() {
    top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const room = innerHeight - top;
    step = motion.matches && panel.offsetHeight <= room ? Math.min(260, Math.round(room*.3)) : 0;
    root.style.setProperty('--contact-top', top+'px');
    root.style.setProperty('--contact-travel', step*count+'px');
    root.classList.toggle('contact-sticky', !!step);
    if (step) sync();
    else rotate(selected);
  }
  group.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    const index = Number(button.dataset.index);
    choose(index);
    if (step) window.scrollBy({top:(index+.5)*step-offset(),behavior:'instant'});
    rotate(index+.5);
  };
  const resize = new ResizeObserver(measure);
  measure();
  resize.observe(panel);
  window.addEventListener('scroll', sync, {passive:true,signal});
  window.addEventListener('resize', measure, {signal});
  motion.addEventListener('change', measure, {signal});
  return () => {
    controller.abort();
    resize.disconnect();
  };
}
