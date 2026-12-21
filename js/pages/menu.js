// =====================================================================
//  PAGES/MENU.JS: the main menu
//
//  Draws your name, the tagline, the intro box and the menu items, and
//  handles which menu item is highlighted.
//  Styled by: css/menu.css
// =====================================================================

import { CONTENT } from '../content.js';
import { $, app, esc, twoDigits, load, save } from '../utils.js';
import { hintsHTML } from '../components.js';
import { PAGES } from './page-list.js';


// Which menu item is highlighted (0 = the first one).
// "let" (instead of "const") means the value can change later.
let menuIndex = 0;

export function currentMenuIndex() {
  return menuIndex;
}


// ---------------------------------------------------------------------
//  The HTML of the menu screen
// ---------------------------------------------------------------------

export function menuPage() {
  const name = CONTENT.name;
  const tagline = CONTENT.tagline.map(esc).join(' <b>//</b> ');
  const items = PAGES.map(menuItemHTML).join('');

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

// One menu item. "--i" is its number: the CSS uses it for the staircase
// shape and for the delay of the entrance animation.
function menuItemHTML(page, i) {
  const selected = i === menuIndex ? 'sel' : '';
  return `<li style="--i:${i}" class="${selected}">
    <a href="#/${page.id}" data-i="${i}"><span class="num">${twoDigits(i + 1)}</span>${esc(page.label)}</a>
  </li>`;
}


// ---------------------------------------------------------------------
//  The intro box
//  The "HELLO!" tag is a button that hides / shows the box. It starts
//  hidden if the visitor hid it before, or if the music player is open
//  (they would overlap).
// ---------------------------------------------------------------------

function introHTML() {
  if (!CONTENT.intro) return '';
  const playerOpen = document.body.classList.contains('player-open');
  const hidden = load('introHidden') === 'yes' || playerOpen;

  return `<div class="intro ${hidden ? 'closed' : ''}" id="intro">
    <button class="intro-label" id="introToggle" aria-expanded="${!hidden}">${introLabel(hidden)}</button>
    <p>${esc(CONTENT.intro)}</p>
  </div>`;
}

function introLabel(hidden) {
  return hidden ? '▶ Hello!' : 'Hello! ✕';
}

// Hide or show the intro box (also used by the music player, see music-player.js)
export function setIntroHidden(hidden) {
  const intro = $('#intro');
  if (!intro) return;   // not on the menu: nothing to do
  intro.classList.toggle('closed', hidden);
  $('#introToggle').textContent = introLabel(hidden);
  $('#introToggle').setAttribute('aria-expanded', !hidden);
}


// ---------------------------------------------------------------------
//  After the menu is on screen: make it react to the mouse and keyboard
//  (called by navigation.js)
// ---------------------------------------------------------------------

export function setupMenuPage(moveFocus) {
  // the highlight follows the mouse and the keyboard focus
  app.querySelectorAll('.menu-list a').forEach(link => {
    const i = Number(link.dataset.i);   // data-i="2" in the HTML -> link.dataset.i is "2"
    link.addEventListener('mouseenter', () => selectMenu(i));
    link.addEventListener('focus', () => selectMenu(i));
  });

  // the intro's "HELLO!" button hides / shows it, and remembers the choice
  const toggle = $('#introToggle');
  if (toggle) {
    toggle.onclick = () => {
      const hidden = !$('#intro').classList.contains('closed');
      setIntroHidden(hidden);
      save('introHidden', hidden ? 'yes' : 'no');
    };
  }

  if (moveFocus) app.querySelector('.menu-list .sel a')?.focus({ preventScroll: true });
}


// Highlight menu item i. This only moves the "sel" class from one item to
// another; the CSS (css/menu.css) does all the visual work.
export function selectMenu(i) {
  menuIndex = (i + PAGES.length) % PAGES.length;   // wraps around: -1 -> the last item
  app.querySelectorAll('.menu-list li').forEach((item, j) => {
    item.classList.toggle('sel', j === menuIndex);
  });
}
