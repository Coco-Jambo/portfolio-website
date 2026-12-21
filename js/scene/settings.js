// =====================================================================
//  SCENE/SETTINGS.JS: sizes, positions and colours of the beach
//
//  Change the numbers or colours here to change the scene.
//  Positions are in pixels of the 480x300 picture: x goes from 0 (left) to
//  480 (right), y from 0 (top) to 300 (bottom).
// =====================================================================

import { rgb, mix } from './color-math.js';


// ---- the picture ----
export const W = 480;                            // picture width (pixels)
export const H = 300;                            // picture height (pixels)
export const HORIZON = 172;                      // y of the horizon line
export const FOCAL = 260;                        // camera "zoom"
export const CAM_HEIGHT = 3;                     // camera height above the water
export const MOON = { x: 214, y: 128, r: 20 };   // moon centre and radius

export const WAVE_SPACING = 3.2;                 // distance between two wave crests
export const CURVE = .07;                        // how much the TV glass bends the picture


// ---- colours ----
// rgb('#ff8800') turns a colour code into [red, green, blue] numbers (0–255)

export const SKY = [                             // [height, colour] from the top of the sky (0) to the horizon (1)
  [0, rgb('#0b0a26')],
  [0.5, rgb('#251a52')],
  [0.85, rgb('#5a2d63')],
  [1, rgb('#a24d5c')],
];
export const HORIZON_SKY = SKY[SKY.length - 1][1];   // the sky colour right at the horizon (the colour of the last pair)
export const GLOW        = rgb('#ffb27a');       // moonlight
export const MOON_FILL   = rgb('#ffe8c0');       // the moon's centre
export const MOON_EDGE   = rgb('#f5b98a');       // the moon's rim
export const ISLAND      = rgb('#2a1840');
export const SEA = [                             // 0 = water, 1 = back of a wave, 2 = crest, 3 = bright crest
  rgb('#201a4a'),
  rgb('#2b2358'),
  rgb('#43397a'),
  rgb('#6d5fa0'),
];
export const SEA_FAR     = rgb('#4a2a5e');       // the sea near the horizon
export const SPARKLE     = rgb('#ffd9a8');       // moon reflection on the waves
export const SPARKLE_HOT = rgb('#fff4dc');       // ...on the brightest crests
export const FOAM        = rgb('#cdb4d8');
export const SAND        = rgb('#9a6258');       // dry sand, far away
export const SAND_DARK   = rgb('#3b2433');       // sand close to the camera
export const SAND_WET    = rgb('#4a2c45');
export const PALM        = rgb('#120a1c');

// the average sea colour, used far away where single waves are too small to draw
export const SEA_AVERAGE = mix(SEA[0], SEA[1], .35);
