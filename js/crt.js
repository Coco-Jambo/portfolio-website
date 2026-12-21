// =====================================================================
//  CRT.JS: the "CRT ON / OFF" button
//
//  Turns the old-TV effect on or off, and remembers the choice for the
//  next visit. The effect itself is drawn by css/crt.css (the overlay)
//  and js/scene/ (the bent picture).
// =====================================================================

import { load, save } from './utils.js';
import * as Scene from './scene/scene.js';


// Turns the effect on (on = true) or off (on = false)
export function setCRT(on) {
  // toggle('no-crt', true) adds the class, toggle('no-crt', false) removes it.
  // css/crt.css hides the overlay while <body> has that class.
  document.body.classList.toggle('no-crt', !on);
  Scene.setCurved(on);                  // the beach stops (or starts) bending
  save('crt', on ? 'on' : 'off');       // remember it for the next visit (utils.js)

  // Update every CRT button on screen. querySelectorAll returns ALL the
  // matching elements ([data-crt] = elements with a data-crt attribute), and
  // forEach runs the function once for each of them.
  document.querySelectorAll('[data-crt]').forEach(button => {
    button.textContent = `CRT ${on ? 'ON' : 'OFF'}`;   // the text inside the button
    button.setAttribute('aria-pressed', on);           // tells screen readers if it's on
  });
}


// Called once by main.js: apply the saved choice, and make the buttons work
export function setupCrtButton() {
  // On by default: only off if 'off' was saved ("!==" means "is not equal to")
  setCRT(load('crt') !== 'off');

  // The buttons are redrawn with every page, so instead of attaching a click
  // handler to each one, we listen to every click on the page and check
  // whether it landed on a CRT button (or on something inside one).
  document.addEventListener('click', e => {
    if (e.target.closest('[data-crt]')) {   // e.target = the element that was clicked
      const isOff = document.body.classList.contains('no-crt');
      setCRT(isOff);   // off -> turn on, on -> turn off
    }
  });
}
