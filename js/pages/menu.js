// =====================================================================
//  PAGES/MENU.JS: the main menu
//
//  Draws your name, the tagline, the intro box and the menu items, and
//  handles which menu item is highlighted.
//  Styled by: css/menu.css
// =====================================================================

import { CONTENT } from '../content.js';   // '../' = the folder above this one (js/)
import { $, app, esc, twoDigits, wrapIndex, load, save } from '../utils.js';
import { hintsHTML } from '../components.js';
import { PAGES } from './page-list.js';


// Which menu item is highlighted (0 = the first one).
// "let" (instead of "const") means the value can change later.
let menuIndex = 0;

// Other files can't change menuIndex directly; they read it with this function
export function currentMenuIndex() {
  return menuIndex;
}


// ---------------------------------------------------------------------
//  The HTML of the menu screen
// ---------------------------------------------------------------------

export function menuPage() {
  const name = CONTENT.name;
  // ['Computer Engineer', 'Montreal'] -> 'Computer Engineer <b>//</b> Montreal'
  // (.map(esc) runs esc on every item; join puts the red "//" between them)
  const tagline = CONTENT.tagline.map(esc).join(' <b>//</b> ');
  // one <li> per page. map passes each page and its position to menuItemHTML.
  const items = PAGES.map(menuItemHTML).join('');

  // aria-hidden="true" = screen readers skip it (it's only decoration)
  return `<section class="menu-screen">
    <div class="band" aria-hidden="true"></div>

    <header class="name">
      <h1><span class="first">${esc(name.first)}</span><span class="last">${esc(name.last)}</span></h1>
      <p class="tagline">${tagline}</p>
    </header>

    ${introHTML()}

    <nav class="menu" aria-label="Main menu">
      <ul class="menu-list">${items}</ul>
    </nav>

    <div class="menu-foot">${hintsHTML([['↑↓', 'Select'], ['Enter', 'Confirm']])}</div>
  </section>`;
}

// One menu item, e.g. "02 EXPERIENCE". "--i" is its number: the CSS uses it
// for the staircase shape and for the delay of the entrance animation.
function menuItemHTML(page, i) {
  const selected = i === menuIndex ? 'selected' : '';
  return `<li style="--i:${i}" class="${selected}">
    <a href="#/${page.id}"><span class="num">${twoDigits(i + 1)}</span>${esc(page.label)}</a>
  </li>`;
}


// ---------------------------------------------------------------------
//  The intro box
//  The "HELLO!" tag is a button that hides / shows the box. It starts
//  hidden if the visitor hid it before, or if the music player is open
//  (they would overlap).
// ---------------------------------------------------------------------

function introHTML() {
  if (!CONTENT.intro) return '';   // no intro text in content.js: no box
  const playerOpen = document.body.classList.contains('player-open');
  const hidden = load('introHidden') === 'yes' || playerOpen;

  return `<div class="intro ${hidden ? 'closed' : ''}" id="intro">
    <button class="intro-label" id="introToggle" aria-expanded="${!hidden}">${introLabel(hidden)}</button>
    <p>${esc(CONTENT.intro)}</p>
  </div>`;
}

// The text on the "HELLO!" button
function introLabel(hidden) {
  return hidden ? '▶ Hello!' : 'Hello! ✕';
}

// Hide (hidden = true) or show (false) the intro box.
// Also used by the music player (music-player.js).
export function setIntroHidden(hidden) {
  const intro = $('#intro');
  if (!intro) return;   // not on the menu: nothing to do
  const toggle = $('#introToggle');
  intro.classList.toggle('closed', hidden);       // css/menu.css shrinks it to the button
  toggle.textContent = introLabel(hidden);
  toggle.setAttribute('aria-expanded', !hidden);  // tells screen readers if the box is open
}


// ---------------------------------------------------------------------
//  After the menu is on screen: make it react to the mouse and keyboard
//  (called by navigation.js)
// ---------------------------------------------------------------------

export function setupMenuPage(moveFocus) {
  // The highlight follows the mouse and the keyboard focus.
  // forEach gives each link and its position i (the same order as PAGES).
  app.querySelectorAll('.menu-list a').forEach((link, i) => {
    link.addEventListener('mouseenter', () => selectMenu(i));   // the mouse moves onto it
    link.addEventListener('focus', () => selectMenu(i));        // Tab moves the focus onto it
  });

  // The intro's "HELLO!" button hides / shows it, and remembers the choice
  const toggle = $('#introToggle');
  if (toggle) {   // only if there is an intro box
    toggle.addEventListener('click', () => {
      const hidden = !$('#intro').classList.contains('closed');   // it was open -> hide it
      setIntroHidden(hidden);
      save('introHidden', hidden ? 'yes' : 'no');
    });
  }

  if (moveFocus) focusSelectedMenuItem();
}


// Highlight menu item i. This only moves the "selected" class from one item
// to another; the CSS (css/menu.css) does all the visual work.
export function selectMenu(i) {
  menuIndex = wrapIndex(i, PAGES.length);   // goes round: -1 -> the last item
  app.querySelectorAll('.menu-list li').forEach((item, j) => {
    item.classList.toggle('selected', j === menuIndex);   // add on item number menuIndex, remove on the others
  });
}


// Move the keyboard focus to the highlighted menu item.
// preventScroll: the browser would otherwise scroll to it.
export function focusSelectedMenuItem() {
  app.querySelector('.menu-list .selected a')?.focus({ preventScroll: true });
}
