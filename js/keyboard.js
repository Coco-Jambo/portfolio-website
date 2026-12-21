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
import { $, app } from './utils.js';
import { PAGES } from './pages/page-list.js';
import { selectMenu, currentMenuIndex } from './pages/menu.js';
import { readAddress } from './navigation.js';


// Called once by main.js
export function setupKeyboard() {
  // "keydown" fires every time a key is pressed; e.key says which one ('ArrowUp', 'Escape', 'q'...)
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;   // leave browser shortcuts (Ctrl+C...) alone

    const { page, index } = readAddress();
    if (!page) {
      menuKeys(e);
    } else {
      pageKeys(e, page, index);
    }
  });
}


// On the main menu
function menuKeys(e) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();   // stop the browser from scrolling the page
    const step = e.key === 'ArrowDown' ? 1 : -1;
    selectMenu(currentMenuIndex() + step);
    app.querySelector('.menu-list .sel a')?.focus({ preventScroll: true });
  }

  // (if a link is focused, Enter already opens it by itself)
  if (e.key === 'Enter' && !document.activeElement.closest('a, button')) {
    location.hash = `#/${PAGES[currentMenuIndex()].id}`;
  }
}


// On a section page
function pageKeys(e, page, index) {
  // Esc or Backspace: back to the menu
  if (e.key === 'Escape' || e.key === 'Backspace') {
    location.hash = '#/';
    return;
  }

  // Projects: ← → for images, Q / E for the previous / next project
  if (page.id === 'projects') {
    const count = CONTENT.projects.length;
    const key = e.key.toLowerCase();
    if (key === 'arrowleft') $('#prevImg')?.click();
    if (key === 'arrowright') $('#nextImg')?.click();
    if (key === 'q') location.hash = `#/projects/${(index - 1 + count) % count}`;
    if (key === 'e') location.hash = `#/projects/${(index + 1) % count}`;
  }

  // Experience / Volunteering: ↑ ↓ to switch entry
  const hasEntries = page.id === 'experience' || page.id === 'volunteering';
  if (hasEntries && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
    e.preventDefault();
    const count = app.querySelectorAll('.entry-tab').length;
    const step = e.key === 'ArrowDown' ? 1 : -1;
    location.hash = `#/${page.id}/${(index + step + count) % count}`;
  }
}
