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
//    hitsMoon(x, y)           was this click on the moon?         (music-player.js)
//    flashMoon()              make the moon glow for a moment     (music-player.js)
//    setCurved(on)            turn the TV bending on / off        (crt.js)
// =====================================================================

import { W, H, MOON } from './settings.js';
import { drawSky, drawStars, drawMoon, drawIsland } from './sky.js';
import { drawGround } from './ground.js';
import { drawPalm } from './palms.js';
import { copyToImage } from './tv-bend.js';


// Redraw at most every 66 milliseconds: about 15 frames per second, choppy
// on purpose like old consoles (screens refresh about 60 times per second).
const FRAME_MS = 66;

let canvas;              // the <canvas id="scene"> element (given to start)
let ctx;                 // its "drawing context": the object that puts pixels on the canvas
let image;               // a canvas-sized block of pixels: we fill it, then hand it to ctx
let flash = 0;           // moon glow boost (1 right after a click, fades to 0)
let animating = false;   // false = draw one still frame only
let curved = true;       // bend the picture like a TV?


// Draw one frame. t = time in seconds (makes the waves, stars and palms move)
function draw(t) {
  // 1. Draw the scene, back to front: each part paints over what's behind it.
  //    The numbers are positions and sizes in the 480x300 picture.
  drawSky(flash);
  drawStars(t);
  drawMoon();
  drawIsland(20, 90, 14);              // left, width, height
  drawIsland(380, 70, 9);
  drawGround(t);
  drawPalm(38, 300, 120, 34, t, 0);    // x, y, height, lean, time, sway offset
  drawPalm(88, 300, 84, -22, t, 1.7);
  drawPalm(452, 300, 105, -36, t, .8);

  // 2. Copy it to the canvas (bent + dithered)
  copyToImage(image, curved);
  ctx.putImageData(image, 0, 0);       // put the block of pixels on the canvas, from its top-left corner

  // 3. The moon flash fades out a bit every frame (but never below 0)
  flash = Math.max(0, flash - .12);
}


// Start drawing. animate = false draws a single still frame
// (for visitors who turned on "reduce motion").
export function start(sceneCanvas, animate = true) {
  canvas = sceneCanvas;
  canvas.width = W;    // the canvas holds 480x300 real pixels; the CSS stretches it over the window
  canvas.height = H;
  ctx = canvas.getContext('2d');
  image = ctx.createImageData(W, H);

  draw(0);             // the first frame, right away
  animating = animate;
  if (!animate) return;

  // requestAnimationFrame(loop) asks the browser to call loop() just before
  // its next screen refresh, and gives it the time in milliseconds (now).
  // loop asks for the next one each time, so it runs on every refresh, and
  // only redraws when FRAME_MS have passed since the last drawing.
  let lastFrame = 0;
  function loop(now) {
    if (now - lastFrame > FRAME_MS) {
      draw(now / 1000);   // milliseconds -> seconds
      lastFrame = now;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}


// Was the click at (clientX, clientY) on the moon?
// The CSS scales the canvas up until it covers the window, and crops what
// sticks out ("object-fit: cover" in css/base.css). So first, turn the click
// back into a position in our 480x300 picture.
export function hitsMoon(clientX, clientY) {
  const box = canvas.getBoundingClientRect();   // where the canvas is on screen, and its size
  // the picture is scaled by the same amount in both directions, enough to
  // cover the window: the bigger of the two ratios
  const scale = Math.max(box.width / W, box.height / H);
  // half of what sticks out past the window (0, or negative)
  const cropX = (box.width - W * scale) / 2;
  const cropY = (box.height - H * scale) / 2;
  // the click, in pixels of our picture
  const x = (clientX - box.left - cropX) / scale;
  const y = (clientY - box.top - cropY) / scale;
  // Math.hypot = the distance between the click and the moon's centre;
  // +5 makes the target a little more forgiving
  return Math.hypot(x - MOON.x, y - MOON.y) < MOON.r + 5;
}


// Make the moon glow brighter for a moment (feedback for the easter egg)
export function flashMoon() {
  flash = 1;   // draw() fades it back to 0 over the next frames
  if (!animating) {
    // still picture (reduce motion): nothing redraws by itself, so draw the
    // glow now, and the normal moon again 250 ms later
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
  // A still picture needs redrawing to show the change (an animated one
  // picks it up at the next frame). "ctx &&" = only if start() has run.
  if (ctx && !animating) draw(0);
}
