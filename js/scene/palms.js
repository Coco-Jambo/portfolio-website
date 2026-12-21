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
  const sway = Math.sin(t * .8 + phase) * 2;

  // trunk: 6 stacked pieces, thinner towards the top
  let bottomX = x;
  let bottomY = y;
  for (let i = 0; i < 6; i++) {
    const halfWidth = 5 - 3 * i / 6;
    const k = (i + 1) / 6;   // 0 at the bottom, 1 at the top
    const topX = Math.round(x + (lean + sway) * k * k);
    const topY = Math.round(y - height * k);
    const color = i % 2 ? PALM : mix(PALM, [40, 25, 50], .3);   // stripes (i % 2 = 1 for odd pieces)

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

  // leaves: 8 pointy shapes coming out of the top of the trunk
  const top = [bottomX, bottomY];
  const leafTips = [[-50, 14], [-38, -10], [-12, -24], [14, -22], [40, -6], [52, 16], [-24, 28], [28, 30]];
  for (const [dx, dy] of leafTips) {
    const wiggle = Math.sin(t * 1.1 + phase + dx) * 2;
    const tip = [Math.round(top[0] + dx + wiggle), Math.round(top[1] + dy + wiggle)];
    const middle = [top[0] + dx * .5, top[1] + dy * .5 - 7];
    triangle(top, middle, tip, mix(PALM, [50, 30, 60], .25));   // upper half of the leaf
    triangle(top, [middle[0], middle[1] + 14], tip, PALM);       // lower half
  }
}
