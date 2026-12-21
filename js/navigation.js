// =====================================================================
//  NAVIGATION.JS: moving between pages
//
//  Every link on the site looks like  href="#/projects/2".  Clicking one
//  changes the address (the part after # is called the "hash"). The
//  browser then fires a "hashchange" event, and route() puts the matching
//  page on screen. Because the page is in the address, the browser's back
//  button and direct links work for free.
//
//  Styled by: css/animations.css (the red sweep and the entrance animations)
// =====================================================================

import { CONTENT } from './content.js';
import { $, app, reducedMotion } from './utils.js';
import { PAGES } from './pages/page-list.js';
import { menuPage, setupMenuPage, selectMenu } from './pages/menu.js';


let currentPage = null;   // id of the page on screen ('' = the menu, null = nothing yet)


// Start listening for address changes, and show the first page
export function startNavigation() {
  window.addEventListener('hashchange', route);
  route();
}


// Reads the address:  "#/projects/2"  ->  { page: the "projects" entry of PAGES, index: 2 }
// On the menu ("#/" or no hash), page is undefined.
export function readAddress() {
  const parts = location.hash.split('/');   // "#/projects/2" -> ['#', 'projects', '2']
  const id = parts[1] || '';
  const index = parseInt(parts[2], 10) || 0;
  return { page: PAGES.find(p => p.id === id), index };
}


// Puts the page from the address on screen
function route() {
  const { page, index } = readAddress();
  const newPage = page ? page.id : '';
  const firstLoad = currentPage === null;
  const samePage = newPage === currentPage;   // e.g. switching project with Q / E
  currentPage = newPage;

  function show() {
    // 1. put the new page's HTML on screen
    app.innerHTML = page ? page.render(index) : menuPage();

    // 2. play the entrance animations (css/animations.css), but only when arriving on a different page
    app.classList.toggle('enter', !samePage);
    app.scrollTop = 0;

    // 3. the browser tab's title
    const fullName = `${CONTENT.name.first} ${CONTENT.name.last}`;
    document.title = page ? `${page.label} · ${fullName}` : fullName;

    // 4. remember which menu item to highlight when going back to the menu
    if (page) selectMenu(PAGES.indexOf(page));

    // 5. make the new page interactive
    const moveFocus = !firstLoad && !samePage;
    if (page) {
      if (moveFocus) app.querySelector('.page-title')?.focus({ preventScroll: true });
      if (page.setup) page.setup(index);
    } else {
      setupMenuPage(moveFocus);
    }
  }

  // The red sweep only plays when changing page
  if (firstLoad || samePage || reducedMotion) {
    show();
  } else {
    playWipe(show);
  }
}


// The red sweep: start the CSS animation, and swap the page halfway,
// while the red band is covering the whole screen.
function playWipe(swapPage) {
  const wipe = $('#wipe');
  wipe.classList.remove('go');
  void wipe.offsetWidth;   // makes the browser notice the removal, so the animation can restart
  wipe.classList.add('go');
  setTimeout(swapPage, 270);   // run swapPage after 270 milliseconds
}
