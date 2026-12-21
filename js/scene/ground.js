// =====================================================================
//  SCENE/GROUND.JS: the sea and the sand
//
//  Each screen row below the horizon is one distance away from the
//  camera (rows near the horizon are far, rows at the bottom are close).
//  For every pixel we work out where it is on the beach, then whether
//  that spot is sand, foam or water, and pick its colour.
//  (Like the "infinite floors" of the Sega Saturn and the SNES.)
// =====================================================================

import {
  W, H, HORIZON, FOCAL, CAM_HEIGHT, MOON, WAVE_SPACING,
  GLOW, SEA, SEA_AVERAGE, SEA_FAR, SPARKLE, SPARKLE_HOT, FOAM, SAND, SAND_DARK, SAND_WET,
} from './settings.js';
import { mix, clamp01, noise, dither } from './color-math.js';
import { setPixel } from './pixels.js';


// The shoreline: how far away the sand ends, for each sideways position x.
// Two sine waves added together make a natural-looking wavy line.
function shoreDistance(x) {
  return 9 + 2.5 * Math.sin(x * .15) + 1.5 * Math.sin(x * .37 + 1);
}


// t = time in seconds (the waves move)
export function drawGround(t) {
  for (let y = HORIZON + 1; y < H; y++) {
    // How far away the ground seen in this row is. The further below the
    // horizon a row is, the closer to the camera (the same "similar
    // triangles" rule as a real camera lens; docs/background.md has a drawing).
    const distance = CAM_HEIGHT * FOCAL / (y + .5 - HORIZON);
    // how many waves fit in this one row (far away, many waves squeeze into one row)
    const wavesPerRow = distance * distance / (CAM_HEIGHT * FOCAL) / WAVE_SPACING;

    // everything that's the same for the whole row, worked out once
    const row = {
      y,
      distance,
      wavesPerRow,
      detail: clamp01(1.8 - wavesPerRow * 3),            // when waves get too small, fade them into a plain colour
      fog: clamp01((distance / 90) ** .6),               // far away, everything fades towards the horizon colour
      sway: Math.sin(distance * .45 + t * 2.4) * .35,    // each row wobbles sideways a little, like water in old games
      reflectionWidth: 5 + (y - HORIZON) * .7,           // the moon's reflection gets wider closer to the camera
    };

    for (let x = 0; x < W; x++) {
      setPixel(x, y, groundColor(x, row, t));
    }
  }
}


// Sand, foam or water?
function groundColor(x, row, t) {
  const side = (x - W / 2) * row.distance / FOCAL;   // sideways position on the beach (0 = straight ahead)
  // 1 right under the moon, fading to 0 away from it. Math.exp(-(d²)) is a
  // smooth bell-shaped curve.
  const moonlight = Math.exp(-(((x - MOON.x) / row.reflectionWidth) ** 2));

  // the waterline moves in and out over time
  const shore = shoreDistance(side);
  const wash = .45 * Math.sin(t * 1.1 + side * .25);
  const edge = row.distance - (shore + wash);   // below 0: sand, above 0: water

  if (edge < 0) {
    return sandColor(x, row, side, shore, moonlight);
  }
  if (edge < .22) {
    return mix(FOAM, [255, 255, 255], .15);   // bright foam line right at the water's edge
  }
  return seaColor(x, row, t, side, edge, moonlight);
}


function sandColor(x, row, side, shore, moonlight) {
  // darker close to the camera
  let color = mix(SAND_DARK, SAND, clamp01((row.distance - 2) / 9));

  // a few lighter and darker grains
  const grain = noise(Math.floor(side * 7), Math.floor(row.distance * 5));
  if (grain > .93) color = mix(color, [255, 220, 190], .12);
  else if (grain < .05) color = mix(color, SAND_DARK, .25);

  // wet sand where the waves reach, fading out with a dither pattern:
  // a pixel is wet if its wetness beats its value in the dither pattern
  const wetness = clamp01(1 - (shore + .45 - row.distance) / .9);
  if (wetness > dither(x, row.y)) color = mix(color, SAND_WET, .55);

  return mix(color, GLOW, moonlight * .08);   // a touch of moonlight
}


function seaColor(x, row, t, side, edge, moonlight) {
  const s = side + row.sway;

  // two slow sine waves bend the crests, so they aren't perfectly straight lines
  const bend = .9 * Math.sin(s * .7 + row.distance * .2) + .4 * Math.sin(s * 1.9 - t * .8);
  // "wave" counts how many crests away this spot is; the decimals say where between two crests.
  // Adding time (t * 1.3) shifts every crest a little closer each frame: the waves roll in.
  const wave = (row.distance + t * 1.3 + bend) / WAVE_SPACING;
  const waveNumber = Math.floor(wave);
  const betweenCrests = wave - waveNumber;   // from 0 (on a crest) to almost 1 (just before the next)
  const crestWidth = Math.max(.07, row.wavesPerRow);

  // 0 = water, 1 = back of a wave, 2 = crest, 3 = bright crest
  let level = 0;
  if (betweenCrests < crestWidth) {
    level = Math.sin(s * 2.1 + waveNumber * 2.7) > -.35 ? 2 : 1;   // crests are broken into dashes
  } else if (betweenCrests < crestWidth + .16) {
    level = 1;
  }
  if (level === 2 && Math.sin(s * 4.3 + waveNumber * 5.1 + t) > .55) {
    level = 3;
  }

  // far away (low detail), the colour slides towards the average sea colour
  let color = mix(SEA_AVERAGE, SEA[level], row.detail);

  // moon reflection: a soft glow, plus sparkles on the crests
  color = mix(color, GLOW, moonlight * .14);
  if (level >= 2) {
    const twinkle = .6 + .4 * noise(waveNumber, Math.floor(t * 4));   // changes 4 times per second
    color = mix(color, level === 3 ? SPARKLE_HOT : SPARKLE, moonlight * twinkle);
  } else if (level === 1) {
    color = mix(color, SPARKLE, moonlight * .25);
  }

  // fade into the distance (but less inside the moon's reflection)
  color = mix(color, SEA_FAR, row.fog * (1 - moonlight * .5));

  // thin dotted foam trailing behind the waterline
  const trail = .9 + .3 * Math.sin(t * 1.7 + side * .6);
  if (edge < trail && (edge - .22) / (trail - .22) < dither(x, row.y)) {
    color = mix(color, FOAM, .5);
  }
  return color;
}
