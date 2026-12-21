// =====================================================================
//  SCENE/SKY.JS: the sky, the stars, the moon and the islands
// =====================================================================

import { W, HORIZON, MOON, SKY, HORIZON_SKY, GLOW, MOON_FILL, MOON_EDGE, ISLAND } from './settings.js';
import { mix, clamp01, random } from './color-math.js';
import { setPixel, triangle } from './pixels.js';


// 140 stars, each [x, y, twinkle phase]. Made once, when the page loads.
// Math.floor drops the decimals, so each star sits on a whole pixel.
const STARS = [];
for (let i = 0; i < 140; i++) {
  const x = Math.floor(random() * W);
  const y = Math.floor(random() * (HORIZON - 40));   // not too close to the horizon
  const phase = random() * 6;                        // so they don't all twinkle together
  STARS.push([x, y, phase]);
}


// Sky colour at height t (0 = top of the picture, 1 = horizon).
// Find the two colours of SKY (settings.js) that t falls between, and blend them:
// e.g. t = 0.25 is halfway between the colours at 0 and 0.5.
function skyColor(t) {
  t = clamp01(t);
  for (let i = 1; i < SKY.length; i++) {
    const [startT, startColor] = SKY[i - 1];   // unpack the pair [height, colour]
    const [endT, endColor] = SKY[i];
    if (t <= endT) {
      // how far t is between startT and endT, from 0 to 1
      return mix(startColor, endColor, (t - startT) / (endT - startT));
    }
  }
  return HORIZON_SKY;
}


// The sky, with an orange glow around the moon.
// flash (0 to 1) makes the glow bigger for a moment after a click on the moon.
export function drawSky(flash) {
  const glowStrength = .5 + flash * .35;
  const glowSize = 150 + flash * 40;

  // a few rows past the horizon too, so no gap shows under it
  for (let y = 0; y < HORIZON + 12; y++) {
    const base = skyColor(y / HORIZON);   // the same for the whole row
    for (let x = 0; x < W; x++) {
      // The closer to the moon, the more orange glow. (* 1.1 squashes the
      // glow a little vertically.)
      const distance = Math.hypot(x - MOON.x, (y - MOON.y) * 1.1);
      // 1 at the moon, 0 at glowSize pixels away; "** 2" (squared) makes it fade softly
      const glow = Math.max(0, 1 - distance / glowSize) ** 2 * glowStrength;
      setPixel(x, y, mix(base, GLOW, glow));
    }
  }
}


// t = time in seconds, so the stars can twinkle
export function drawStars(t) {
  for (const [x, y, phase] of STARS) {
    if (Math.hypot(x - MOON.x, y - MOON.y) < 40) continue;   // no stars right next to the moon
    // sin() swings between -1 and 1 over time; below 0 counts as 0, so each
    // star is dim (140) part of the time and peaks at 255
    const brightness = 140 + 115 * Math.max(0, Math.sin(t * 1.5 + phase * 7));
    setPixel(x, y, [brightness, brightness * .93, brightness * .8]);   // slightly warm white
  }
}


// The moon: 12 triangles around its centre, like slices of a pizza,
// bright in the middle and darker at the rim
export function drawMoon() {
  // 12 points on a circle around the moon's centre
  const corners = [];
  for (let k = 0; k < 12; k++) {
    const angle = k / 12 * Math.PI * 2 + .3;   // a full turn is 2π; + .3 turns the shape a little
    corners.push([
      Math.round(MOON.x + Math.cos(angle) * MOON.r),   // cos and sin give the point on the circle
      Math.round(MOON.y + Math.sin(angle) * MOON.r),
    ]);
  }
  // one triangle from the centre to each pair of neighbouring points
  for (let k = 0; k < 12; k++) {
    const next = corners[(k + 1) % 12];   // after the 12th point comes the 1st again
    triangle([MOON.x, MOON.y], corners[k], next, MOON_FILL, MOON_EDGE, MOON_EDGE);
  }
}


// A small mountain-shaped island sitting on the horizon
export function drawIsland(left, width, height) {
  // the outline, from the left foot to the right foot
  const points = [
    [left, HORIZON + 1],
    [left + width * .3, HORIZON - height * .7],
    [left + width * .5, HORIZON - height],         // the peak
    [left + width * .75, HORIZON - height * .5],
    [left + width, HORIZON + 1],
  ];
  // fill it with triangles fanning out from the left foot
  for (let k = 1; k < points.length - 1; k++) {
    const color = mix(ISLAND, HORIZON_SKY, .15 * k);   // each slice a bit lighter
    triangle(points[0], points[k], points[k + 1], color);
  }
}
