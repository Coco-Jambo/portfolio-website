// =====================================================================
//  UTILS.JS: small helper functions used by many other files
//
//  Nothing here belongs to one page in particular. Everything below starts
//  with "export", which lets another file borrow it with an "import" line:
//      import { esc, twoDigits } from './utils.js';
// =====================================================================


// The <main id="app"> element from index.html: every page is drawn inside it.
// "document" is the whole web page as JavaScript sees it, and
// document.querySelector(...) returns the first element matching a CSS
// selector ('#app' = the element whose id is "app").
// "const" gives a name to a value that will never be replaced.
export const app = document.querySelector('#app');


// A shortcut: $('#player') does exactly the same as document.querySelector('#player').
// ($ is an ordinary function name, chosen because it's short.)
export function $(selector) {
  return document.querySelector(selector);   // "return" hands the result back to the caller
}


// Makes text safe to put inside HTML.
// The pages build their HTML as text, so a "<" in content.js would be read by
// the browser as the start of a tag. esc() swaps each special character for
// its HTML code (&lt; for <...), which the browser shows as the character
// itself instead of acting on it.
export function esc(text) {
  return String(text)                // turn a number (or anything else) into text first
    .replaceAll('&', '&amp;')        // & goes first: the codes added below contain & themselves
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}


// Writes a number with at least two digits: 1 -> "01", 12 -> "12".
// padStart(2, '0') adds '0' in front until the text is 2 characters long.
export function twoDigits(n) {
  return String(n).padStart(2, '0');
}


// Keeps a position inside a list of `length` items, stopping at the ends:
//   clampIndex(-1, 5) -> 0        clampIndex(99, 5) -> 4
// Math.max(0, i) refuses anything below 0, and Math.min(..., length - 1)
// refuses anything past the last item. (The last item is at length - 1,
// because positions are counted from 0.)
export function clampIndex(i, length) {
  return Math.min(Math.max(0, i), length - 1);
}


// Keeps a position inside a list of `length` items by going round in a circle:
//   wrapIndex(5, 5) -> 0   (one past the last item: back to the first)
//   wrapIndex(-1, 5) -> 4  (one before the first: the last item)
// "%" gives the remainder of a division (7 % 5 = 2). For a negative number
// that remainder is negative too (-1 % 5 = -1), so we add `length` and take
// the remainder once more, to always land between 0 and length - 1.
export function wrapIndex(i, length) {
  return ((i % length) + length) % length;
}


// Remembering small things between visits (the CRT setting, the hidden intro).
// localStorage is a small storage space the browser keeps for each website:
// it stores text under a name (a "key") and keeps it after the tab is closed.
// Some browsers block it (in private mode, for example) and raise an error
// instead. "try { ... } catch { ... }" catches that error: the site keeps
// working and simply doesn't remember the setting.
export function load(key) {
  try {
    return localStorage.getItem(key);   // the saved text, or null if nothing was saved
  } catch {
    return null;                        // storage is blocked: act as if nothing was saved
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage is blocked: the setting just won't be remembered
  }
}


// true if the visitor turned on "reduce motion" in their system settings.
// matchMedia asks the browser a CSS "media" question; .matches is the answer (true or false).
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
