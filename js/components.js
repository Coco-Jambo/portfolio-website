// =====================================================================
//  COMPONENTS.JS: small pieces of HTML used by several pages
//
//  Each function takes some content and returns a piece of HTML as a
//  string (text). The pages in js/pages/ glue these pieces together.
//
//  About the `backtick strings`: text between backticks can contain
//  ${ ... }, which is replaced by the value inside. For example
//      `<li>${name}</li>`   with name = 'Python'   gives   '<li>Python</li>'
// =====================================================================

import { esc } from './utils.js';


// A row of tags (tech stack, skills). If firstIsRed is true, the first tag is red.
export function chipsHTML(items, firstIsRed = false) {
  // .map() turns each item of the list into something else (here: one <span> per item)
  const chips = items.map((item, i) => {
    const red = firstIsRed && i === 0 ? 'a' : '';   // "condition ? A : B" means "A if true, else B"
    return `<span class="chip ${red}">${esc(item)}</span>`;
  });
  // .join('') glues the list of pieces into one string
  return `<div class="chips">${chips.join('')}</div>`;
}


// A bullet list (the description points)
export function bulletsHTML(items) {
  const lines = items.map(item => `<li>${esc(item)}</li>`);
  return `<ul class="bullets">${lines.join('')}</ul>`;
}


// The big page title. The middle letter is wrapped in <em> so the CSS can colour it red.
// subtitle is optional: the small red tag next to the title (e.g. "01 / 04").
export function headerHTML(title, subtitle) {
  let k = Math.floor(title.length / 2);
  while (title[k] === ' ') k++;   // don't pick a space

  const before = esc(title.slice(0, k));
  const letter = esc(title[k]);
  const after = esc(title.slice(k + 1));

  return `<header class="page-head">
    <h1 class="page-title" tabindex="-1">${before}<em>${letter}</em>${after}</h1>
    ${subtitle ? `<div class="page-sub">${esc(subtitle)}</div>` : ''}
  </header>`;
}


// The controller button shown instead of a key while a controller is used (see gamepad.js).
// Keys that are not listed here (the arrows) look the same on both.
const PAD_NAMES = { 'Esc': 'B', 'Enter': 'A', 'Q E': 'LB RB' };

// Keyboard hints + the CRT button. hints looks like  [['Esc', 'Menu'], ['↑↓', 'Switch']]
// Each hint holds both names; css/base.css shows the keyboard one or,
// when <body> has the class "pad", the controller one.
export function hintsHTML(hints) {
  const crtOn = !document.body.classList.contains('no-crt');
  const keys = hints.map(([key, label]) => {
    const pad = PAD_NAMES[key] || key;
    return `<span class="hint"><kbd class="key">${key}</kbd><kbd class="pad-key">${pad}</kbd>${label}</span>`;
  });

  return `<div class="hints">
    ${keys.join('')}
    <button class="hint crt-toggle" data-crt aria-pressed="${crtOn}">CRT ${crtOn ? 'ON' : 'OFF'}</button>
  </div>`;
}


// Bottom of every section page: "MENU" button on the left, hints on the right
export function footerHTML(hints) {
  return `<footer class="page-foot"><a class="back-btn" href="#/">◀ MENU</a>${hintsHTML(hints)}</footer>`;
}


// A logo (nothing if the entry has no logo).
// With logoTile: true in content.js, it sits on a cream square.
export function logoHTML(entry) {
  if (!entry.logo) return '';
  const tile = entry.logoTile ? 'tile' : '';
  return `<img class="logo ${tile}" src="${esc(entry.logo)}" alt="">`;
}
