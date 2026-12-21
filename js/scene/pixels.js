// =====================================================================
//  SCENE/PIXELS.JS: the picture we draw into, and how to draw triangles
//
//  "pixels" holds 3 numbers (red, green, blue) for every pixel of the
//  480x300 picture, row after row. Pixel (x, y) starts at (y * W + x) * 3:
//  skip y full rows of W pixels, then x pixels, and each pixel is 3 numbers.
//  The other scene files draw into it; scene.js copies it to the canvas.
// =====================================================================

import { W, H } from './settings.js';


// A Float32Array is a list of numbers with a fixed size (fast for big pictures)
export const pixels = new Float32Array(W * H * 3);


export function setPixel(x, y, color) {
  const i = (y * W + x) * 3;   // where this pixel's 3 numbers start
  pixels[i] = color[0];        // red
  pixels[i + 1] = color[1];    // green
  pixels[i + 2] = color[2];    // blue
}


// Which side of the line going from a to b is the point (px, py)?
// The answer is positive on one side, negative on the other, and 0 right
// on the line. Its size is twice the area of the triangle (a, b, point).
// (This is the "cross product" of the vectors a->b and a->point.)
function edge(a, b, px, py) {
  return (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]);
}


// Fill a triangle with corners p0, p1, p2 (each [x, y]).
// Each corner can have its own colour, blended across the triangle
// (called "Gouraud shading", like on the PS1). "c1 = c0" means: if no
// second colour is given, use the first one (a plain, one-colour triangle).
// For each pixel in the triangle's bounding box, w0 / w1 / w2 say how close
// the pixel is to each corner; if one of them is negative, the pixel is outside.
// (docs/background.md explains this with a drawing.)
export function triangle(p0, p1, p2, c0, c1 = c0, c2 = c0) {
  const area = edge(p0, p1, p2[0], p2[1]);
  if (area === 0) return;          // the 3 corners are on one line: nothing to draw
  const sign = Math.sign(area);    // corners listed clockwise or not: flip so "inside" is positive
  const size = Math.abs(area);     // Math.abs drops the minus sign

  // the smallest rectangle around the triangle (kept inside the picture)
  const minX = Math.max(0, Math.floor(Math.min(p0[0], p1[0], p2[0])));
  const maxX = Math.min(W - 1, Math.floor(Math.max(p0[0], p1[0], p2[0])));
  const minY = Math.max(0, Math.floor(Math.min(p0[1], p1[1], p2[1])));
  const maxY = Math.min(H - 1, Math.floor(Math.max(p0[1], p1[1], p2[1])));

  // go through every pixel of that rectangle, row by row
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const px = x + .5;   // the centre of the pixel
      const py = y + .5;
      // each w is the area of the small triangle made by the pixel and the
      // OPPOSITE side: the closer the pixel is to a corner, the bigger its w
      const w0 = sign * edge(p1, p2, px, py);
      const w1 = sign * edge(p2, p0, px, py);
      const w2 = sign * edge(p0, p1, px, py);
      if (w0 < 0 || w1 < 0 || w2 < 0) continue;   // outside: "continue" skips to the next pixel

      // w0 + w1 + w2 = size, so dividing by size gives three shares that add
      // up to 1: the pixel's colour is that much of each corner's colour
      const i = (y * W + x) * 3;
      for (let k = 0; k < 3; k++) {   // k = 0, 1, 2: red, green, blue
        pixels[i + k] = (c0[k] * w0 + c1[k] * w1 + c2[k] * w2) / size;
      }
    }
  }
}


// A 4-sided shape = 2 triangles (corners a, b, c, d in order around the shape)
export function quad(a, b, c, d, color) {
  triangle(a, b, c, color);
  triangle(a, c, d, color);
}
