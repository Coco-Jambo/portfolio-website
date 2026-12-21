// =====================================================================
//  KEYBOARD.JS: keyboard controls
//
//    Menu:            ↑ ↓ to choose, Enter to open
//    Any page:        Esc (or Backspace) back to the menu
//    Projects:        ← → for images, Q / E for the previous / next project
//    Experience,
//    Volunteering:    ↑ ↓ to switch entry
//
//  Moving between pages is done by changing the address (location.hash);
//  navigation.js then shows the right page.
//
//  A game controller uses these same controls: gamepad.js turns its
//  buttons into these key presses.
// =====================================================================

import { CONTENT } from './content.js';
import { $, wrapIndex } from './utils.js';
import { PAGES } from './pages/page-list.js';
import { selectMenu, currentMenuIndex, focusSelectedMenuItem } from './pages/menu.js';
import { readAddress } from './navigation.js';


// Called once by main.js
export function setupKeyboard() {
  // "keydown" happens on every key press. The browser hands the function an
  // "event" object (named e here) describing it: e.key says which key it was
  // ('ArrowUp', 'Escape', 'q'...).
  document.addEventListener('keydown', e => {
    // Leave browser shortcuts (Ctrl+C, Alt+←...) alone: "return" stops the function here.
    if (e.altKey || e.ctrlKey || e.metaKey) return;

    const { page, index } = readAddress();   // which page are we on?
    if (page) {
      pageKeys(e, page, index);
    } else {
      menuKeys(e);   // no page in the address = the main menu
    }
  });
}


// Keys on the main menu
function menuKeys(e) {
  // ↑ / ↓ : move the highlight up or down
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();   // cancel what the browser would do by itself (scroll the page)
    const step = e.key === 'ArrowDown' ? 1 : -1;
    selectMenu(currentMenuIndex() + step);
    focusSelectedMenuItem();
  }

  // Enter: open the highlighted page.
  // When a link or button has the keyboard focus, Enter already clicks it by
  // itself, so this is only for when nothing is focused.
  // (document.activeElement is the focused element; closest('a, button') looks
  // at it and the elements around it for a link or a button.)
  if (e.key === 'Enter' && !document.activeElement.closest('a, button')) {
    location.hash = `#/${PAGES[currentMenuIndex()].id}`;   // navigation.js does the rest
  }
}


// Keys on a section page. index = the number at the end of the address (#/projects/2 -> 2)
function pageKeys(e, page, index) {
  // Esc or Backspace: back to the menu
  if (e.key === 'Escape' || e.key === 'Backspace') {
    location.hash = '#/';
    return;
  }

  if (page.id === 'projects') {
    // ← → : previous / next image. The page's arrow buttons already know how,
    // so we click them. ("?." = only if the button exists: a project with
    // 0 or 1 image has no arrows.)
    if (e.key === 'ArrowLeft') $('#prevImg')?.click();
    if (e.key === 'ArrowRight') $('#nextImg')?.click();

    // Q / E : previous / next project, going round at the ends
    const count = CONTENT.projects.length;
    const key = e.key.toLowerCase();   // so that Q works with Caps Lock on too
    if (key === 'q') location.hash = `#/projects/${wrapIndex(index - 1, count)}`;
    if (key === 'e') location.hash = `#/projects/${wrapIndex(index + 1, count)}`;
  }

  // Experience / Volunteering: ↑ ↓ to switch entry, going round at the ends
  const hasEntries = page.id === 'experience' || page.id === 'volunteering';
  if (hasEntries && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
    e.preventDefault();
    // The page's id is also the name of its list in content.js, so
    // CONTENT[page.id] is CONTENT.experience or CONTENT.volunteering.
    const count = CONTENT[page.id].length;
    const step = e.key === 'ArrowDown' ? 1 : -1;
    location.hash = `#/${page.id}/${wrapIndex(index + step, count)}`;
  }
}
