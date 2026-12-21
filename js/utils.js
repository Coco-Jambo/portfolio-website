// =====================================================================
//  UTILS.JS: small helper functions used by many other files
//
//  Nothing here is specific to one page. Each function is "exported",
//  which means another file can use it by importing it, for example:
//      import { esc, twoDigits } from './utils.js';
// =====================================================================


// The <main id="app"> element from index.html: every page is drawn inside it.
// (document.querySelector finds the first element matching a CSS selector.)
export const app = document.querySelector('#app');


// Shortcut: $('#player') is the same as document.querySelector('#player')
export function $(selector) {
  return document.querySelector(selector);
}


// Makes text safe to put inside HTML.
// Without this, a "<" in content.js could be read as the start of an HTML tag.
export function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}


// 1 -> "01", 12 -> "12"
export function twoDigits(n) {
  return String(n).padStart(2, '0');
}


// Keeps a number inside a list's range: -1 -> 0, 99 -> the last index
export function clampIndex(i, length) {
  return Math.min(Math.max(0, i), length - 1);
}


// Remembering things between visits (the CRT setting, the hidden intro...).
// "localStorage" is a small storage space the browser keeps for each website.
// Some browsers block it (private mode), so errors are simply ignored.
export function load(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // saving is blocked: nothing to do
  }
}


// true if the visitor turned on "reduce motion" in their system settings
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
