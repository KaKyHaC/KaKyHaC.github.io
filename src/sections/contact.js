import { $ } from '../utils/dom.js';
import { getLang } from '../i18n/index.js';

let selected = 0;
let timer;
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
  $('.reprise').innerHTML = $('.portrait .signal').innerHTML;
  group.innerHTML = choices.map(([label],i)=>`<button data-index="${i}">${label}</button>`).join('');
  function choose(index) {
    selected = index;
    group.querySelectorAll('button').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(index===i)));
    $('#contact-copy').textContent = choices[index][1];
    link.href = 'mailto:'+address+'?subject='+encodeURIComponent(choices[index][2]);
  }
  group.onclick = e=>{if(e.target.matches('button')) choose(Number(e.target.dataset.index));};
  choose(selected);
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
