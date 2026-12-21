// =====================================================================
//  MAIN.JS: where everything starts
//
//  index.html loads only this file. It "imports" the other files (which
//  makes the browser load them too), then switches everything on, in order.
//  See docs/how-it-works.md for a map of all the files.
//
//  To change the website's TEXT you don't need any of this: edit js/content.js.
// =====================================================================

import { reducedMotion } from './utils.js';
import * as Scene from './scene/scene.js';          // "* as Scene" = everything from scene.js, used as Scene.start(...)
import { setupKeyboard } from './keyboard.js';
import { setupGamepad } from './gamepad.js';
import { setupMusicPlayer } from './music-player.js';
import { setupCrtButton } from './crt.js';
import { startNavigation } from './navigation.js';


setupKeyboard();       // keyboard controls                          (keyboard.js)
setupGamepad();        // controller support, uses the keyboard controls (gamepad.js)
setupMusicPlayer();    // the moon easter egg and the music player   (music-player.js)

// the animated beach (a still picture for visitors who prefer less motion)
Scene.start(document.querySelector('#scene'), !reducedMotion);

setupCrtButton();      // the CRT ON / OFF setting                   (crt.js)
startNavigation();     // show the page from the address, and follow link clicks (navigation.js)
