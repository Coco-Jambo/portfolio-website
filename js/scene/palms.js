// =====================================================================
//  SCENE/PALMS.JS: the palm trees
// =====================================================================

import { PALM } from './settings.js';
import { mix } from './color-math.js';
import { triangle, quad } from './pixels.js';


// (x, y)  = bottom of the trunk
// height  = how tall the tree is
// lean    = how far the top bends sideways
// t       = time in seconds (the tree sways)
// phase   = so the trees don't all sway together
export function drawPalm(x, y, height, lean, t, phase) {
  const sway = Math.sin(t * .8 + phase) * 2;   // goes back and forth between -2 and 2 pixels

  // Trunk: 6 stacked pieces, thinner towards the top. Each piece starts
  // where the previous one ended (bottomX, bottomY).
  let bottomX = x;
  let bottomY = y;
  for (let i = 0; i < 6; i++) {
    const halfWidth = 5 - 3 * i / 6;
    const k = (i + 1) / 6;   // how far up this piece ends: 1/6, 2/6 ... 1 at the top
    // k * k: the bend grows faster near the top, so the trunk curves
    const topX = Math.round(x + (lean + sway) * k * k);
    const topY = Math.round(y - height * k);   // y goes down the screen, so up = minus
    // stripes: i % 2 is 1 for odd pieces (counts as true) and 0 for even ones (false)
    const color = i % 2 ? PALM : mix(PALM, [40, 25, 50], .3);

    // the piece: bottom-left, bottom-right, top-right, top-left
    quad(
      [bottomX - halfWidth, bottomY],
      [bottomX + halfWidth, bottomY],
      [topX + halfWidth * .8, topY],
      [topX - halfWidth * .8, topY],
      color,
    );
    bottomX = topX;
    bottomY = topY;
  }

  // Leaves: 8 pointy shapes coming out of the top of the trunk.
  // leafTips = where each leaf ends, relative to the top of the trunk.
  const top = [bottomX, bottomY];
  const leafTips = [[-50, 14], [-38, -10], [-12, -24], [14, -22], [40, -6], [52, 16], [-24, 28], [28, 30]];
  for (const [dx, dy] of leafTips) {
    const wiggle = Math.sin(t * 1.1 + phase + dx) * 2;   // each leaf moves a little on its own
    const tip = [Math.round(top[0] + dx + wiggle), Math.round(top[1] + dy + wiggle)];
    const middle = [top[0] + dx * .5, top[1] + dy * .5 - 7];   // halfway, lifted 7 pixels: the leaf arches
    triangle(top, middle, tip, mix(PALM, [50, 30, 60], .25));   // upper half of the leaf (a bit lighter)
    triangle(top, [middle[0], middle[1] + 14], tip, PALM);       // lower half
  }
}
