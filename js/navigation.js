// =====================================================================
//  NAVIGATION.JS: moving between pages
//
//  Every link on the site looks like  href="#/projects/2".  Clicking one
//  changes the address (the part after # is called the "hash") without
//  reloading anything. The browser then fires a "hashchange" event, and
//  route() puts the matching page on screen. Because the page is in the
//  address, the browser's back button and direct links work for free.
//
//  Styled by: css/animations.css (the red sweep and the entrance animations)
// =====================================================================

import { CONTENT } from './content.js';
import { $, app, reducedMotion } from './utils.js';
import { PAGES } from './pages/page-list.js';
import { menuPage, setupMenuPage, selectMenu } from './pages/menu.js';


// The red sweep lasts 0.55 seconds (css/animations.css). The new page is put
// in at its middle, while the red band covers the whole screen.
const WIPE_HALFWAY_MS = 270;

// The id of the page on screen: '' = the menu, null = nothing shown yet.
// "let" (instead of const) because it changes every time the page changes.
let currentPage = null;


// Called once by main.js
export function startNavigation() {
  // addEventListener(event, fn) asks the browser to run fn every time that
  // event happens. Here: every time the hash changes (a link click, the back
  // button, someone typing an address...).
  window.addEventListener('hashchange', route);
  route();   // and once now, for the address the site was opened with
}


// Reads the address and says which page it points to:
//   "#/projects/2"   ->  { page: the "projects" entry of PAGES, index: 2 }
//   "#/" or nothing  ->  { page: undefined, index: 0 }   (the menu)
export function readAddress() {
  // location.hash is the end of the address, e.g. "#/projects/2".
  // split('/') cuts it at every "/":  ['#', 'projects', '2']
  const parts = location.hash.split('/');

  // "||" means "or else": if there's no parts[1], use '' (empty text) instead
  const id = parts[1] || '';

  // parseInt turns the text '2' into the number 2 (the 10 means "in base 10").
  // With no number it gives NaN ("not a number"), and || 0 replaces that with 0.
  const index = parseInt(parts[2], 10) || 0;

  // PAGES.find(...) goes through the list of pages and returns the first one
  // for which the small function answers true (or undefined if none does).
  // "{ page: ..., index }" builds an object; "index" alone is short for "index: index".
  return { page: PAGES.find(p => p.id === id), index };
}


// Puts the page from the address on screen
function route() {
  // unpack the two values readAddress() returns into two names
  const { page, index } = readAddress();
  const newPage = page ? page.id : '';       // "a ? b : c" = b if a has a value, otherwise c
  const firstLoad = currentPage === null;    // "===" compares two values: true if they're equal
  const samePage = newPage === currentPage;  // e.g. switching project with Q / E
  currentPage = newPage;

  // show() does the actual swap. It's a function of its own so it can run
  // either right away, or halfway through the red sweep (at the bottom of route).
  function show() {
    // 1. Put the new page inside <main id="app">. page.render(index) calls that
    // page's function (e.g. projectsPage(2)), which returns its HTML as text;
    // setting innerHTML makes the browser turn that text into real elements.
    app.innerHTML = page ? page.render(index) : menuPage();

    // 2. The class "enter" plays the entrance animations (css/animations.css).
    // toggle(name, true) adds a class and toggle(name, false) removes it, so
    // they only play when arriving from a different page.
    app.classList.toggle('enter', !samePage);
    app.scrollTop = 0;   // back to the top, in case the previous page was scrolled down

    // 3. The browser tab's title, e.g. "Projects · Réda Alidrissi-Omari"
    const fullName = `${CONTENT.name.first} ${CONTENT.name.last}`;
    document.title = page ? `${page.label} · ${fullName}` : fullName;

    // 4. Count this page view (the visitor counter at the end of index.html).
    // Not on the first load: the counter counts that one by itself.
    // "?." means "only if it exists": if the counter didn't load (blocked, or
    // removed from index.html), this line quietly does nothing.
    if (!firstLoad) window.goatcounter?.count?.();

    // 5. Remember which menu item to highlight when going back to the menu
    // (indexOf gives the position of the page in the PAGES list)
    if (page) selectMenu(PAGES.indexOf(page));

    // 6. Make the new page interactive.
    // Moving the keyboard focus to the new page helps keyboard and
    // screen-reader users; it's skipped on the first load and when staying
    // on the same page.
    const moveFocus = !firstLoad && !samePage;
    if (page) {
      if (moveFocus) app.querySelector('.page-title')?.focus({ preventScroll: true });
      if (page.setup) page.setup(index);   // only some pages have a setup function
    } else {
      setupMenuPage(moveFocus);
    }
  }

  // The red sweep only plays when changing page. "||" in a condition means "or".
  if (firstLoad || samePage || reducedMotion) {
    show();
  } else {
    playWipe(show);
  }
}


// The red sweep: start its CSS animation, and run swapPage halfway through.
function playWipe(swapPage) {
  const wipe = $('#wipe');
  // A CSS animation starts when its class is ADDED. To play it again, remove
  // the class, make the browser notice (reading offsetWidth forces it to
  // update the page right now), then add the class back.
  wipe.classList.remove('go');
  void wipe.offsetWidth;   // "void" = read the value and throw it away
  wipe.classList.add('go');
  setTimeout(swapPage, WIPE_HALFWAY_MS);   // run swapPage once, 270 milliseconds from now
}
