// =====================================================================
//  SCENE/SCENE.JS: the animated night beach behind the whole site
//
//  How it works:
//    1. About 15 times per second, the whole scene is drawn into a small
//       480x300 picture (pixels.js), one part at a time:
//       sky.js -> ground.js (sea + sand) -> palms.js
//    2. tv-bend.js copies that picture onto the <canvas id="scene">, and
//       the CSS (css/base.css) stretches the canvas over the window with
//       big, sharp pixels.
//
//  docs/background.md explains every step, and the maths, in detail.
//
//  Other files use these four functions:
//    start(canvas, animate)   start drawing                       (main.js)
//    hitsMoon(canvas, x, y)   was this click on the moon?         (music-player.js)
//    flashMoon()              make the moon glow for a moment     (music-player.js)
//    setCurved(on)            turn the TV bending on / off        (crt.js)
// =====================================================================

import { W, H, MOON } from './settings.js';
import { drawSky, drawStars, drawMoon, drawIsland } from './sky.js';
import { drawGround } from './ground.js';
import { drawPalm } from './palms.js';
import { copyToImage } from './tv-bend.js';


let ctx;                 // the canvas "drawing context" (what we use to put pixels on it)
let image;               // the canvas-sized image we copy our picture into
let flash = 0;           // moon glow boost (1 right after a click, fades to 0)
let animating = false;   // false = draw one still frame only
let curved = true;       // bend the picture like a TV?


// Draw one frame. t = time in seconds (makes the waves, stars and palms move)
function draw(t) {
  // 1. draw the scene, back to front
  drawSky(flash);
  drawStars(t);
  drawMoon();
  drawIsland(20, 90, 14);
  drawIsland(380, 70, 9);
  drawGround(t);
  drawPalm(38, 300, 120, 34, t, 0);
  drawPalm(88, 300, 84, -22, t, 1.7);
  drawPalm(452, 300, 105, -36, t, .8);

  // 2. copy it to the canvas (bent + dithered)
  copyToImage(image, curved);
  ctx.putImageData(image, 0, 0);

  // 3. the moon flash fades out a bit every frame
  flash = Math.max(0, flash - .12);
}


// Start drawing. animate = false draws a single still frame
// (for visitors who turned on "reduce motion").
export function start(canvas, animate = true) {
  canvas.width = W;
  canvas.height = H;
  ctx = canvas.getContext('2d');
  image = ctx.createImageData(W, H);

  draw(0);
  animating = animate;
  if (!animate) return;

  // requestAnimationFrame(loop) asks the browser to call loop() before its
  // next screen refresh (about 60 times per second). We only redraw when 66ms
  // have passed: about 15 frames per second, choppy on purpose like old consoles.
  let lastFrame = 0;
  function loop(now) {
    if (now - lastFrame > 66) {
      draw(now / 1000);
      lastFrame = now;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}


// Was the click at (clientX, clientY) on the moon?
// The CSS crops the canvas to fill the window ("object-fit: cover"),
// so first convert the click back into a position in our 480x300 picture.
export function hitsMoon(canvas, clientX, clientY) {
  const box = canvas.getBoundingClientRect();   // where the canvas is on screen, and its size
  const scale = Math.max(box.width / W, box.height / H);
  const cropX = (box.width - W * scale) / 2;
  const cropY = (box.height - H * scale) / 2;
  const x = (clientX - box.left - cropX) / scale;
  const y = (clientY - box.top - cropY) / scale;
  return Math.hypot(x - MOON.x, y - MOON.y) < MOON.r + 5;   // hypot = distance between two points
}


// Make the moon glow brighter for a moment (feedback for the easter egg)
export function flashMoon() {
  flash = 1;
  if (!animating) {
    draw(0);
    setTimeout(() => {
      flash = 0;
      draw(0);
    }, 250);
  }
}


// Turn the TV bend on or off (the CRT ON/OFF button)
export function setCurved(on) {
  curved = on;
  if (ctx && !animating) draw(0);
}
