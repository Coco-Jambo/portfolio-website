// =====================================================================
//  SCENE/COLOR-MATH.JS: small maths helpers for colours and randomness
//
//  A colour is a list of 3 numbers: [red, green, blue], each from 0 to 255.
// =====================================================================


// '#ff8800' -> [255, 136, 0]
// A colour code is three 2-letter numbers written in hexadecimal (base 16).
// slice(1, 3) cuts out letters 1 and 2 ('ff'), and parseInt(text, 16) reads
// it as a base-16 number (255).
export function rgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}


// Blend two colours: t = 0 gives a, t = 1 gives b, t = 0.5 gives halfway.
// Each channel moves from a's value towards b's by the fraction t.
export function mix(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}


// Keep a number between 0 and 1
export function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}


// A "random-looking" number between 0 and 1 that is always the same for the
// same (a, b). Used for sand grains and sparkles, so they don't jump around.
// sin() of a big number, times a big number, changes wildly for tiny changes
// in a and b; s - Math.floor(s) keeps only the part after the decimal point.
export function noise(a, b) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}


// A random number generator with a fixed starting point (the "seed"), so the
// stars are in the same place on every visit. Each call multiplies the seed
// and keeps the remainder: a classic recipe (the "Park-Miller" generator)
// whose results look random but always come in the same order.
let seed = 3;
export function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;   // between 0 and 1
}


// A 4x4 dithering pattern (old consoles used this to fake more colours):
// gives each pixel a value between 0 and 15/16, repeating every 4 pixels.
// The numbers 0 to 15 are spread so that neighbours are never close in value.
const BAYER = [
   0,  8,  2, 10,
  12,  4, 14,  6,
   3, 11,  1,  9,
  15,  7, 13,  5,
];
export function dither(x, y) {
  // x % 4 and y % 4 give the column and row inside the 4x4 pattern;
  // the list is stored row after row, so the item is at row * 4 + column
  return BAYER[(y % 4) * 4 + (x % 4)] / 16;
}
