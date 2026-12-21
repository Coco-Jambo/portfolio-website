// =====================================================================
//  CRT.JS: the "CRT ON / OFF" button
//
//  Turns the old-TV effect on or off, and remembers the choice for the
//  next visit. The effect itself is drawn by css/crt.css (the overlay)
//  and js/scene/ (the bent picture).
// =====================================================================

import { load, save } from './utils.js';
import * as Scene from './scene/scene.js';


export function setCRT(on) {
  document.body.classList.toggle('no-crt', !on);   // css/crt.css hides the overlay with this class
  Scene.setCurved(on);                             // the beach stops bending
  save('crt', on ? 'on' : 'off');

  // update the text of every CRT button on screen
  document.querySelectorAll('[data-crt]').forEach(button => {
    button.textContent = `CRT ${on ? 'ON' : 'OFF'}`;
    button.setAttribute('aria-pressed', on);
  });
}


// Called once by main.js: apply the saved choice, and make the buttons work
export function setupCrtButton() {
  setCRT(load('crt') !== 'off');   // on by default

  // The buttons are redrawn with every page, so instead of attaching a click
  // handler to each one, we listen to all clicks and check if it was a CRT button.
  document.addEventListener('click', e => {
    if (e.target.closest('[data-crt]')) {
      const isOff = document.body.classList.contains('no-crt');
      setCRT(isOff);   // flip it
    }
  });
}
