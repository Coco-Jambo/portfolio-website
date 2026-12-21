// =====================================================================
//  MAIN.JS: where everything starts
//
//  index.html loads only this file. The "import" lines make the browser
//  load the files this one needs (and, in turn, the files THEY need); the
//  lines after them switch each part of the site on, in order.
//  See docs/how-it-works.md for a map of all the files.
//
//  To change the website's TEXT you don't need any of this: edit js/content.js.
// =====================================================================

// Each line borrows things another file "exported".
//   { setupKeyboard }  takes that one function from keyboard.js
//   * as Scene         takes everything scene.js exports, grouped under the
//                      name Scene, so it's used as Scene.start(...)
// './' means "in the same folder as this file".
import { reducedMotion } from './utils.js';
import * as Scene from './scene/scene.js';
import { setupKeyboard } from './keyboard.js';
import { setupGamepad } from './gamepad.js';
import { setupMusicPlayer } from './music-player.js';
import { setupCrtButton } from './crt.js';
import { startNavigation } from './navigation.js';


// Calling a function = its name followed by ( ). Each of these runs once,
// right now, and gets one part of the site ready.
setupKeyboard();       // keyboard controls                              (keyboard.js)
setupGamepad();        // controller support, uses the keyboard controls (gamepad.js)
setupMusicPlayer();    // the moon easter egg and the music player       (music-player.js)

// The animated beach, drawn on <canvas id="scene">. The second value says
// whether to animate it. "!" means "not": visitors who asked their system
// for less motion get a still picture.
Scene.start(document.querySelector('#scene'), !reducedMotion);

// The CRT ON / OFF setting (crt.js). It must come before the first page is
// shown, because each page writes "CRT ON" or "CRT OFF" on its button.
setupCrtButton();

// Show the page from the address, and follow link clicks from now on (navigation.js)
startNavigation();
