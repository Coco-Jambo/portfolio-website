// Retro-console night beach (PS1 / Saturn feel).
// Draws a tiny 3D scene at 480x300 into a <canvas>; CSS scales it up with
// "pixelated" filtering. Tricks used:
//  - sea: per-pixel "infinite plane" (like the Saturn/SNES water floors) with
//    pixel-art wave lines + per-row sway (like Genesis water)
//  - sand, moon, islands, palms: low-poly polygons, Gouraud-shaded
//  - 15-bit colour with ordered dithering, like the PS1 GPU
const Scene = (() => {
  const W = 480, H = 300;           // internal resolution
  const HORIZON = 172;              // screen y of the horizon
  const F = 260;                    // focal length in pixels
  const CAM_H = 3;                  // camera height above the sea
  const MOON = { x: 214, y: 128, r: 20 };

  const C = {                       // palette
    sky:   [[0, '#0b0a26'], [0.5, '#251a52'], [0.85, '#5a2d63'], [1, '#a24d5c']],
    glow:  '#ffb27a', moon: '#ffe8c0', moonEdge: '#f5b98a',
    sea:   ['#201a4a', '#2b2358', '#43397a', '#6d5fa0'],   // base, wave back, crest, crest highlight
    seaFar: '#4a2a5e', spec: '#ffd9a8', specHot: '#fff4dc', foam: '#cdb4d8',
    sand: '#9a6258', sandDark: '#3b2433', sandWet: '#4a2c45', palm: '#120a1c', island: '#2a1840',
  };

  // ---------- helpers ----------
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const grad = (stops, t) => {
    t = clamp01(t);
    for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) {
      const [a, ca] = stops[i - 1], [b, cb] = stops[i];
      return lerp(hex(ca), hex(cb), (t - a) / (b - a));
    }
    return hex(stops[stops.length - 1][1]);
  };
  const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  let seed = 3; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const STARS = Array.from({ length: 140 }, () => [rand() * W | 0, rand() * (HORIZON - 40) | 0, rand() * 6]);
  const SEA = C.sea.map(hex), SEA_AVG = lerp(SEA[0], SEA[1], .35);

  let ctx, img, buf, flash = 0, animating = false, curved = true;
  const put = (x, y, c) => { const i = (y * W + x) * 3; buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; };

  // ---------- triangle rasteriser with per-vertex colours (Gouraud) ----------
  function tri(p0, p1, p2, c0, c1 = c0, c2 = c0) {
    const area = (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]);
    if (!area) return;
    const minX = Math.max(0, Math.min(p0[0], p1[0], p2[0]) | 0), maxX = Math.min(W - 1, Math.max(p0[0], p1[0], p2[0]) | 0);
    const minY = Math.max(0, Math.min(p0[1], p1[1], p2[1]) | 0), maxY = Math.min(H - 1, Math.max(p0[1], p1[1], p2[1]) | 0);
    const a = Math.abs(area), s = Math.sign(area);
    for (let y = minY; y <= maxY; y++) for (let x = minX; x <= maxX; x++) {
      const px = x + .5, py = y + .5;
      const w0 = s * ((p2[0] - p1[0]) * (py - p1[1]) - (p2[1] - p1[1]) * (px - p1[0]));
      const w1 = s * ((p0[0] - p2[0]) * (py - p2[1]) - (p0[1] - p2[1]) * (px - p2[0]));
      const w2 = s * ((p1[0] - p0[0]) * (py - p0[1]) - (p1[1] - p0[1]) * (px - p0[0]));
      if (w0 < 0 || w1 < 0 || w2 < 0) continue;
      const i = (y * W + x) * 3;
      for (let k = 0; k < 3; k++) buf[i + k] = (c0[k] * w0 + c1[k] * w1 + c2[k] * w2) / a;
    }
  }
  const quad = (a, b, c, d, col) => { tri(a, b, c, col); tri(a, c, d, col); };
  // project a 3D point and snap to whole pixels (PS1 had no sub-pixel precision)
  const project = (x, y, z) => [Math.round(W / 2 + x * F / z), Math.round(HORIZON + (CAM_H - y) * F / z)];
  const shoreZ = x => 9 + 2.5 * Math.sin(x * .15) + 1.5 * Math.sin(x * .37 + 1);

  // ---------- sky, stars, moon, islands ----------
  function drawSky(t) {
    const glowAmt = .5 + flash * .35;
    for (let y = 0; y < HORIZON + 12; y++) {
      const base = grad(C.sky, y / HORIZON);
      for (let x = 0; x < W; x++) {
        const d = Math.hypot(x - MOON.x, (y - MOON.y) * 1.1);
        put(x, y, lerp(base, hex(C.glow), Math.max(0, 1 - d / (150 + flash * 40)) ** 2 * glowAmt));
      }
    }
    for (const [x, y, ph] of STARS) {
      if (Math.hypot(x - MOON.x, y - MOON.y) < 40) continue;
      const b = 140 + 115 * Math.max(0, Math.sin(t * 1.5 + ph * 7));
      put(x, y, [b, b * .93, b * .8]);
    }
    const n = 12, ring = [];
    for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + .3; ring.push([Math.round(MOON.x + Math.cos(a) * MOON.r), Math.round(MOON.y + Math.sin(a) * MOON.r)]); }
    for (let k = 0; k < n; k++) tri([MOON.x, MOON.y], ring[k], ring[(k + 1) % n], hex(C.moon), hex(C.moonEdge), hex(C.moonEdge));
    const isl = (x0, w, h) => {
      const pk = [[x0, HORIZON + 1], [x0 + w * .3, HORIZON - h * .7], [x0 + w * .5, HORIZON - h], [x0 + w * .75, HORIZON - h * .5], [x0 + w, HORIZON + 1]];
      for (let k = 1; k < pk.length - 1; k++) tri(pk[0], pk[k], pk[k + 1], lerp(hex(C.island), hex(C.sky[3][1]), .15 * k));
    };
    isl(20, 90, 14); isl(380, 70, 9);
  }

  // ---------- ground: sea + sand, one pixel at a time, as a flat plane seen in perspective ----------
  function drawGround(t) {
    const P = 3.2;                                    // distance between wave crests (world units)
    const spec = hex(C.spec), hot = hex(C.specHot), foam = hex(C.foam), far = hex(C.seaFar), glow = hex(C.glow);
    const sand = hex(C.sand), sandDark = hex(C.sandDark), wet = hex(C.sandWet);
    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let y = HORIZON + 1; y < H; y++) {
      const z = CAM_H * F / (y + .5 - HORIZON);       // depth of this screen row
      const cov = z * z / (CAM_H * F) / P;            // how many wave periods one row covers
      const detail = clamp01(1.8 - cov * 3);          // fade wave lines out when they get too dense
      const fog = clamp01((z / 90) ** .6);
      const sway = Math.sin(z * .45 + t * 2.4) * .35; // per-row wobble, like old raster effects
      const halfW = 5 + (y - HORIZON) * .7;           // width of the moon's reflection path
      for (let x = 0; x < W; x++) {
        const bx = (x - W / 2) * z / F;               // world x without the sway
        const g = Math.exp(-(((x - MOON.x) / halfW) ** 2));
        // the waterline washes in and out; the sand behind it stays wet for a bit
        const shore = shoreZ(bx), wash = .45 * Math.sin(t * 1.1 + bx * .25);
        const edge = z - (shore + wash);              // < 0: sand, > 0: water
        if (edge < 0) {
          const dith = BAYER[(y & 3) * 4 + (x & 3)] / 16;
          let col = lerp(sandDark, sand, clamp01((z - 2) / 9));
          const grain = hash(Math.floor(bx * 7), Math.floor(z * 5));
          if (grain > .93) col = lerp(col, [255, 220, 190], .12);
          else if (grain < .05) col = lerp(col, sandDark, .25);
          const wetAmt = clamp01(1 - (shore + .45 - z) / .9);     // how far the waves can reach
          if (wetAmt > dith) col = lerp(col, wet, .55);           // dithered wet-sand band
          put(x, y, lerp(col, glow, g * .08));
          continue;
        }
        if (edge < .22) { put(x, y, lerp(foam, [255, 255, 255], .15)); continue; }   // bright foam line
        const wx = bx + sway;
        const ph = (z + t * 1.3 + .9 * Math.sin(wx * .7 + z * .2) + .4 * Math.sin(wx * 1.9 - t * .8)) / P;
        const f = ph - Math.floor(ph), crestW = Math.max(.07, cov);
        let lvl = 0;
        if (f < crestW) lvl = Math.sin(wx * 2.1 + Math.floor(ph) * 2.7) > -.35 ? 2 : 1;   // broken crest dashes
        else if (f < crestW + .16) lvl = 1;
        if (lvl === 2 && Math.sin(wx * 4.3 + Math.floor(ph) * 5.1 + t) > .55) lvl = 3;
        let col = lerp(SEA_AVG, SEA[lvl], detail);
        // moon reflection: a soft column plus bright glints on the wave crests
        col = lerp(col, glow, g * .14);
        if (lvl >= 2) col = lerp(col, lvl === 3 ? hot : spec, g * (.6 + .4 * hash(Math.floor(ph), Math.floor(t * 4))));
        else if (lvl === 1) col = lerp(col, spec, g * .25);
        col = lerp(col, far, fog * (1 - g * .5));
        // thin, dithered foam trailing behind the waterline
        const trail = .9 + .3 * Math.sin(t * 1.7 + bx * .6);
        if (edge < trail && (edge - .22) / (trail - .22) < BAYER[(y & 3) * 4 + (x & 3)] / 16) col = lerp(col, foam, .5);
        put(x, y, col);
      }
    }
  }

  function palm(x, y, h, lean, t, ph) {
    const col = hex(C.palm), segs = 6; let px = x, py = y;
    const sway = Math.sin(t * .8 + ph) * 2;
    for (let i = 0; i < segs; i++) {
      const w = 5 - 3 * i / segs, k = (i + 1) / segs;
      const nx = Math.round(x + (lean + sway) * k * k), ny = Math.round(y - h * k);
      quad([px - w, py], [px + w, py], [nx + w * .8, ny], [nx - w * .8, ny], i % 2 ? col : lerp(col, [40, 25, 50], .3));
      px = nx; py = ny;
    }
    for (const [dx, dy] of [[-50, 14], [-38, -10], [-12, -24], [14, -22], [40, -6], [52, 16], [-24, 28], [28, 30]]) {
      const s = Math.sin(t * 1.1 + ph + dx) * 2;
      const tip = [Math.round(px + dx + s), Math.round(py + dy + s)], mid = [px + dx * .5, py + dy * .5 - 7];
      tri([px, py], mid, tip, lerp(col, [50, 30, 60], .25));
      tri([px, py], [mid[0], mid[1] + 14], tip, col);
    }
  }

  // ---------- one frame ----------
  function draw(t) {
    drawSky(t);
    drawGround(t);
    palm(38, 300, 120, 34, t, 0); palm(88, 300, 84, -22, t, 1.7); palm(452, 300, 105, -36, t, .8);
    // output: CRT barrel warp (red/blue sampled slightly apart at the edges),
    // then 15-bit colour + 4x4 ordered dither
    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let p = 0; p < W * H; p++) {
      const x = p % W, y = (p / W) | 0, o = p * 4, d = (BAYER[(y & 3) * 4 + (x & 3)] / 16 - .5) * 8;
      for (let k = 0; k < 3; k++) {
        const src = curved ? WARP[k][p] : p * 3;
        img.data[o + k] = Math.max(0, Math.min(255, Math.round((buf[src + k] + d) / 8) * 8));
      }
      img.data[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    flash = Math.max(0, flash - .12);
  }

  // lookup table: for each output pixel, which source pixel to read (one table per colour channel)
  const CURVE = .07;                                  // how strongly the "glass" bulges
  const WARP = [CURVE + .0016, CURVE, CURVE - .0016].map(k => {
    const t = new Int32Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const u = (x + .5) / W * 2 - 1, v = (y + .5) / H * 2 - 1, s = (1 + k * (u * u + v * v)) / (1 + k);
      const sx = Math.min(W - 1, Math.max(0, Math.floor((u * s + 1) / 2 * W)));
      const sy = Math.min(H - 1, Math.max(0, Math.floor((v * s + 1) / 2 * H)));
      t[y * W + x] = (sy * W + sx) * 3;
    }
    return t;
  });

  // ---------- public ----------
  // animate = false draws a single still frame (for people who prefer reduced motion)
  function start(canvas, animate = true) {
    canvas.width = W; canvas.height = H;
    ctx = canvas.getContext('2d'); img = ctx.createImageData(W, H); buf = new Float32Array(W * H * 3);
    draw(0);
    animating = animate;
    if (!animate) return;
    let last = 0;
    const loop = now => { if (now - last > 66) { draw(now / 1000); last = now; } requestAnimationFrame(loop); }; // ~15 fps
    requestAnimationFrame(loop);
  }
  // Is a click on the moon? The canvas is shown with CSS "object-fit: cover",
  // so undo that scaling/cropping first.
  function hitsMoon(canvas, clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    const scale = Math.max(r.width / W, r.height / H);
    const x = (clientX - r.left - (r.width - W * scale) / 2) / scale;
    const y = (clientY - r.top - (r.height - H * scale) / 2) / scale;
    return Math.hypot(x - MOON.x, y - MOON.y) < MOON.r + 5;
  }
  // make the moon glow brighter for a moment (feedback for the easter egg clicks)
  function flashMoon() {
    flash = 1;
    if (!animating) { draw(0); setTimeout(() => { flash = 0; draw(0); }, 250); }
  }
  // turn the CRT screen curvature on/off
  function setCurved(on) { curved = on; if (ctx && !animating) draw(0); }
  return { start, hitsMoon, flashMoon, setCurved };
})();
