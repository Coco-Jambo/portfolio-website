// =====================================================================
//  SCENE/COLOR-MATH.JS: small maths helpers for colours and randomness
//
//  A colour is a list of 3 numbers: [red, green, blue], each from 0 to 255.
// =====================================================================


// '#ff8800' -> [255, 136, 0]
// (parseInt(text, 16) reads a number written in hexadecimal)
export function rgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}


// Blend two colours: t = 0 gives a, t = 1 gives b, t = 0.5 gives halfway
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
export function noise(a, b) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}


// A random number generator with a fixed starting point ("seed"),
// so the stars are in the same place on every visit
let seed = 3;
export function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}


// A 4x4 dithering pattern (old consoles used this to fake more colours):
// gives each pixel a value between 0 and 15/16, repeating every 4 pixels
const BAYER = [
   0,  8,  2, 10,
  12,  4, 14,  6,
   3, 11,  1,  9,
  15,  7, 13,  5,
];
export function dither(x, y) {
  return BAYER[(y % 4) * 4 + (x % 4)] / 16;
}
