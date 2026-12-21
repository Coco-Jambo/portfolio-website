// =====================================================================
//  COMPONENTS.JS: small pieces of HTML used by several pages
//
//  Each function takes some content and returns a piece of HTML as text
//  (a "string"). The pages in js/pages/ glue these pieces together, and
//  navigation.js hands the finished text to the browser to display.
//
//  About the `backtick strings`: text between backticks can contain
//  ${ ... }, which is replaced by the value inside. For example
//      `<li>${name}</li>`   with name = 'Python'   gives   '<li>Python</li>'
// =====================================================================

import { esc } from './utils.js';


// A row of tags (tech stack, skills): ['Python', 'C'] -> two <span class="chip">.
// With highlightFirst = true, the first tag also gets the class "accent" (red).
// "= false" is the value used when the caller leaves it out.
export function chipsHTML(items, highlightFirst = false) {
  // .map() makes a new list by running a function on every item of the old one.
  // The function receives the item and its position i (0, 1, 2...).
  const chips = items.map((item, i) => {
    // "condition ? A : B" is a short if / else: A when the condition is true, otherwise B.
    // "&&" means "and": both parts must be true.
    const accent = highlightFirst && i === 0 ? 'accent' : '';
    return `<span class="chip ${accent}">${esc(item)}</span>`;
  });
  // .join('') glues the list of small strings into one, with nothing in between
  return `<div class="chips">${chips.join('')}</div>`;
}


// A bullet list (the description points of a job or a project)
export function bulletsHTML(items) {
  // "item => `...`" is a short way to write a function (an "arrow function"):
  // it takes item and returns what comes after the arrow
  const lines = items.map(item => `<li>${esc(item)}</li>`);
  return `<ul class="bullets">${lines.join('')}</ul>`;
}


// The big page title. Its middle letter is wrapped in <em> so the CSS can
// colour it red (css/page.css, ".page-title em").
// subtitle is optional: the small red tag next to the title (e.g. "01 / 04").
export function headerHTML(title, subtitle) {
  // The position of the middle letter. Math.floor rounds down: 7 / 2 = 3.5 -> 3.
  // "let" instead of "const" because the next line may change it.
  let middle = Math.floor(title.length / 2);
  // title[middle] is the letter at that position. While it's a space, move one
  // letter to the right ("++" adds 1).
  while (title[middle] === ' ') middle++;

  // slice(a, b) cuts out the letters from position a up to (not including) b;
  // with no b, up to the end
  const before = esc(title.slice(0, middle));
  const letter = esc(title[middle]);
  const after = esc(title.slice(middle + 1));

  // tabindex="-1" lets JavaScript move the keyboard focus to the title (navigation.js).
  // The last line adds the subtitle tag if there is a subtitle, and nothing ('') if not.
  return `<header class="page-head">
    <h1 class="page-title" tabindex="-1">${before}<em>${letter}</em>${after}</h1>
    ${subtitle ? `<div class="page-sub">${esc(subtitle)}</div>` : ''}
  </header>`;
}


// The controller button to show in place of a keyboard key while a controller
// is in use (see gamepad.js). This is an "object": a set of name -> value
// pairs, so PAD_NAMES['Esc'] is 'B'. Keys that aren't listed (the arrows)
// look the same on both.
const PAD_NAMES = { 'Esc': 'B', 'Enter': 'A', 'Q E': 'LB RB' };

// The key hints + the CRT button, e.g.  [ESC] MENU  [↑↓] SWITCH  CRT ON
// hints is a list of [key, label] pairs:  [['↑↓', 'Switch'], ['Esc', 'Menu']]
// A hint can have an address as a third value, e.g. ['Esc', 'Menu', '#/']:
// it is then a link you can click, not just a label.
// Each hint holds both the keyboard name and the controller name; css/base.css
// shows the keyboard one, or the controller one while <body> has the class "pad".
export function hintsHTML(hints) {
  // Is the CRT effect on? crt.js puts the class "no-crt" on <body> when it's off.
  // classList.contains(...) answers true or false, and "!" turns the answer around.
  const crtOn = !document.body.classList.contains('no-crt');

  // ([key, label, href]) unpacks each small list into three names
  // (href is "undefined", meaning "no value", when the hint has only two)
  const keys = hints.map(([key, label, href]) => {
    const padKey = PAD_NAMES[key] || key;   // "||" means "or else": the controller name, or else the key itself
    const inside = `<kbd class="key">${key}</kbd><kbd class="pad-key">${padKey}</kbd>${label}`;
    if (href) return `<a class="hint hint-link" href="${href}">${inside}</a>`;
    return `<span class="hint">${inside}</span>`;
  });

  // data-crt marks the button for crt.js; aria-pressed tells screen readers whether it's on
  return `<div class="hints">
    ${keys.join('')}
    <button class="hint crt-toggle" data-crt aria-pressed="${crtOn}">CRT ${crtOn ? 'ON' : 'OFF'}</button>
  </div>`;
}


// The bottom of every section page: the page's own hints, then "Esc Menu",
// which is also the button back to the menu (the address "#/").
// hints = [] means a page with no hints of its own can just write footerHTML().
export function footerHTML(hints = []) {
  // [...hints, x] is a new list: every item of hints, then x at the end
  const allHints = [...hints, ['Esc', 'Menu', '#/']];
  return `<footer class="page-foot">${hintsHTML(allHints)}</footer>`;
}


// A company or school logo, or nothing ('') if the entry has no logo.
// With logoTile: true in content.js, the class "tile" puts it on a cream square.
// alt="" tells screen readers to skip the picture: the name is written right next to it.
export function logoHTML(entry) {
  if (!entry.logo) return '';   // "!" = not: no logo, so stop here and return nothing
  const tile = entry.logoTile ? 'tile' : '';
  return `<img class="logo ${tile}" src="${esc(entry.logo)}" alt="">`;
}
