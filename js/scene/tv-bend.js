// =====================================================================
//  SCENE/TV-BEND.JS: copies the picture to the canvas, like an old TV would
//
//  Two old-console tricks happen while copying:
//    1. the picture is bent like the curved glass of a CRT TV
//    2. colours are cut down to 32 levels (steps of 8), with a dither
//       pattern to hide the steps (like the PS1)
// =====================================================================

import { W, H, CURVE } from './settings.js';
import { dither } from './color-math.js';
import { pixels } from './pixels.js';


// For every pixel of the final picture, a "bend table" says which pixel of
// our drawing to show there. Near the edges it reads from further out,
// which bends the picture like a curved screen.
// There's one table per colour; red and blue bend very slightly
// differently, which adds a little colour fringing at the edges.
function makeBendTable(strength) {
  // Int32Array: a fixed-size list of whole numbers, one per pixel
  const table = new Int32Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      // u, v: position from -1 (left / top) to 1 (right / bottom), 0 = centre
      const u = (x + .5) / W * 2 - 1;
      const v = (y + .5) / H * 2 - 1;
      // u*u + v*v grows from 0 at the centre to 2 in the corners, so pixels
      // far from the centre read from further out (docs/background.md)
      const stretch = (1 + strength * (u * u + v * v)) / (1 + strength);
      // back from -1..1 to a pixel number, kept inside the picture
      const fromX = pixelIndex((u * stretch + 1) / 2 * W, W);
      const fromY = pixelIndex((v * stretch + 1) / 2 * H, H);
      // store where that pixel's numbers start in "pixels" (3 numbers per pixel)
      table[y * W + x] = (fromY * W + fromX) * 3;
    }
  }
  return table;
}

// A position rounded down to a whole pixel, kept between 0 and size - 1
function pixelIndex(position, size) {
  return Math.min(size - 1, Math.max(0, Math.floor(position)));
}

// The three tables, made once when the page loads (they never change)
const BEND = [
  makeBendTable(CURVE + .0016),   // red
  makeBendTable(CURVE),           // green
  makeBendTable(CURVE - .0016),   // blue
];


// Copy "pixels" into the canvas image (an ImageData: 4 numbers per pixel:
// red, green, blue, opacity). curved = false skips the bending (CRT OFF).
export function copyToImage(image, curved) {
  // p goes through every pixel, numbered 0, 1, 2... row after row
  for (let p = 0; p < W * H; p++) {
    const x = p % W;               // the column: the remainder after removing full rows
    const y = Math.floor(p / W);   // the row: how many full rows come before it
    // the dither pattern nudges each pixel up or down by up to 4 before rounding
    const offset = (dither(x, y) - .5) * 8;

    for (let k = 0; k < 3; k++) {  // k = 0, 1, 2: red, green, blue
      const from = curved ? BEND[k][p] : p * 3;   // which pixel of our drawing to read
      // round to the nearest multiple of 8 (only 32 levels, like the PS1)
      const value = Math.round((pixels[from + k] + offset) / 8) * 8;
      image.data[p * 4 + k] = Math.max(0, Math.min(255, value));   // kept between 0 and 255
    }
    image.data[p * 4 + 3] = 255;   // opacity: fully opaque
  }
}
