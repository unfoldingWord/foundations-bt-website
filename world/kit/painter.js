// painter.js — the Painter: procedural grain / mottle / streak tiles generated once from a seeded noise
// function, and composited INSIDE each shape (clip) in the shape's own coordinate space, so texture sticks
// to the art. Tiles are applied as two cross-faded power-of-two octaves chosen from the current canvas
// scale, so on screen a texel is always ~1 px: nothing blurs or aliases at any camera distance.
import { K } from './core.js';
import { G, attachGrade } from './grade.js';

// Overall texture strengths. GRAIN is the one number that sets how speckled the film is
// (measured with `node render.mjs grain`; target 2 to 2.5 levels rms on a flat area at 1080p).
const GRAIN_D = 0.10, GRAIN_L = 0.13;
export const TUNE = { grain: 0.4, mottle: 0.85, streak: 0.55 };
const TS = 512;

function vnoise(size, cx, cy, seed) {
  // periodic value noise, cx*cy lattice cells across the tile
  const r = K.rng(seed);
  const lat = new Float32Array(cx * cy);
  for (let i = 0; i < lat.length; i++) lat[i] = r();
  const out = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const fy = (y / size) * cy, iy = Math.floor(fy), ty = fy - iy;
    const sy = ty * ty * (3 - 2 * ty);
    const y0 = iy % cy, y1 = (iy + 1) % cy;
    for (let x = 0; x < size; x++) {
      const fx = (x / size) * cx, ix = Math.floor(fx), tx = fx - ix;
      const sx = tx * tx * (3 - 2 * tx);
      const x0 = ix % cx, x1 = (ix + 1) % cx;
      const a = lat[y0 * cx + x0], b = lat[y0 * cx + x1], c = lat[y1 * cx + x0], d = lat[y1 * cx + x1];
      out[y * size + x] = a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    }
  }
  return out;
}
function tile(fn) {
  const c = document.createElement('canvas');
  c.width = c.height = TS;
  const x = c.getContext('2d');
  const im = x.createImageData(TS, TS);
  fn(im.data);
  x.putImageData(im, 0, 0);
  return c;
}
const ss = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

class Painter {
  constructor(seed = 7) {
    const r = K.rng(seed);
    const N = TS * TS;
    const white = new Float32Array(N); for (let i = 0; i < N; i++) white[i] = r();
    const white2 = new Float32Array(N); for (let i = 0; i < N; i++) white2[i] = r();
    const n2 = vnoise(TS, 256, 256, seed + 1), n2b = vnoise(TS, 256, 256, seed + 11);
    const n8 = vnoise(TS, 64, 64, seed + 2), n8b = vnoise(TS, 64, 64, seed + 12);
    const n16 = vnoise(TS, 32, 32, seed + 3), n32 = vnoise(TS, 16, 16, seed + 4), n64 = vnoise(TS, 8, 8, seed + 5);
    const n32b = vnoise(TS, 6, 24, seed + 14);
    const n128 = vnoise(TS, 4, 4, seed + 6);
    const sA = vnoise(TS, 4, 128, seed + 7), sB = vnoise(TS, 12, 256, seed + 8), sC = vnoise(TS, 2, 32, seed + 9);
    this.tiles = {
      // dark dry-brush specks (alpha)
      grainD: tile((d) => {
        for (let i = 0; i < N; i++) {
          const v = 0.8 * white[i] + 0.2 * n2[i];
          const a = ss(0.6, 0.9, v) * (0.35 + 0.9 * n8[i]);
          d[i * 4] = 18; d[i * 4 + 1] = 20; d[i * 4 + 2] = 46; d[i * 4 + 3] = Math.min(255, a * 255);
        }
      }),
      // light specks (alpha) — the pale "paper showing through" flecks
      grainL: tile((d) => {
        for (let i = 0; i < N; i++) {
          const v = 0.8 * white2[i] + 0.2 * n2b[i];
          const a = ss(0.62, 0.9, v) * (0.3 + 0.9 * n8b[i]);
          d[i * 4] = 255; d[i * 4 + 1] = 250; d[i * 4 + 2] = 228; d[i * 4 + 3] = Math.min(255, a * 255);
        }
      }),
      // soft blotchy tonal variation, grey-centred, for soft-light / overlay
      mottle: tile((d) => {
        for (let i = 0; i < N; i++) {
          let v = 0.34 * n128[i] + 0.3 * n64[i] + 0.2 * n32[i] + 0.1 * n16[i] + 0.06 * n8[i];
          v = 0.5 + (v - 0.5) * 2.0;
          const c = Math.max(0, Math.min(255, v * 255));
          d[i * 4] = c; d[i * 4 + 1] = c; d[i * 4 + 2] = c; d[i * 4 + 3] = 255;
        }
      }),
      // directional dry-brush streaks (run along x), grey-centred
      streak: tile((d) => {
        for (let i = 0; i < N; i++) {
          let v = 0.45 * sA[i] + 0.3 * sB[i] + 0.25 * sC[i];
          v = 0.5 + (v - 0.5) * 2.1 * ss(0.42, 0.66, 0.6 * n64[i] + 0.4 * n32b[i]);   // only in short patches, with calm paint between them
          const c = Math.max(0, Math.min(255, v * 255));
          d[i * 4] = c; d[i * 4 + 1] = c; d[i * 4 + 2] = c; d[i * 4 + 3] = 255;
        }
      }),
    };
    this.pat = {};
    this.W = 0; this.H = 0; this.res = 1;
    this.cull = [0, 0, 0, 0];                            // device-pixel rectangle that is visible right now
    this.textured = true;                                // false = flat fills only (fast drafts)
    this.grainGain = 1;                                  // per-frame gain, set by the world (night is a little lower)
    this.stats = { fills: 0, culled: 0 };
  }
  // called by the world before anything is painted on a canvas of this size
  bind(ctx, W, H, res = 1) {
    attachGrade(ctx);
    if (this.W !== W || this.H !== H || !this.pat.grainD) {
      this.pat = {};
      for (const k in this.tiles) this.pat[k] = ctx.createPattern(this.tiles[k], 'repeat');
    }
    this.W = W; this.H = H; this.res = res; this.cull = [0, 0, W, H];
  }
  // device-space bounds of a path under the current transform, or null when they are unknown
  bounds(ctx, path) {
    const b = path.bb;
    if (!b || path.open || !(b[0] <= b[2])) return null;
    const m = ctx.getTransform();
    const x = [m.a * b[0] + m.c * b[1], m.a * b[2] + m.c * b[1], m.a * b[0] + m.c * b[3], m.a * b[2] + m.c * b[3]];
    const y = [m.b * b[0] + m.d * b[1], m.b * b[2] + m.d * b[1], m.b * b[0] + m.d * b[3], m.b * b[2] + m.d * b[3]];
    return [Math.min(...x) + m.e, Math.min(...y) + m.f, Math.max(...x) + m.e, Math.max(...y) + m.f];
  }
  // current scale: device pixels per local unit. Use it to simplify things that are tiny on screen.
  px(ctx) { const m = ctx.getTransform(); return Math.hypot(m.a, m.b); }
  // Fill the current clip with a texture tile. px = on-screen texel size target, rot = radians (local space).
  tex(ctx, name, alpha, mode = 'source-over', px = 1, rot = 0) {
    if (alpha <= 0.003 || !this.textured) return;
    const pat = this.pat[name];
    const m = ctx.getTransform();
    const eff = Math.hypot(m.a, m.b) || 1e-6;
    const u = Math.log2(eff / px);
    const L = Math.floor(u), t = u - L;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = mode;
    ctx.fillStyle = pat;
    for (let o = 0; o < 2; o++) {
      const w = o === 0 ? Math.cos((t * Math.PI) / 2) : Math.sin((t * Math.PI) / 2);
      if (w < 0.02) continue;
      const k = Math.pow(2, -(L + o));       // local units per texel for this octave
      const mm = new DOMMatrix([m.a, m.b, m.c, m.d, m.e, m.f]);
      mm.rotateSelf((rot * 180) / Math.PI);
      mm.scaleSelf(k, k);
      mm.translateSelf(((L + o) * 173) % TS, ((L + o) * 311) % TS);
      pat.setTransform(mm);
      ctx.globalAlpha = Math.min(1, alpha * w);
      ctx.fillRect(0, 0, this.W, this.H);
    }
    ctx.restore();
  }
  // Paint a shape: flat/gradient base, optional inner painting (clipped), then mottle, streak and grain.
  //   o.grad   : {c, x0,y0,x1,y1} linear gradient from `color` to c   (or o.stops: [[t,color],...])
  //   o.inner  : (ctx) => {...} extra painting clipped to the shape
  //   o.grain  : speck strength (default 1) ; o.mottle (default .35) ; o.streak (default 0) ; o.rot streak angle
  //   o.rule   : fill rule
  //   o.emissive : skip the time-of-day grade for this shape (fire, lamp glass, lit windows)
  fill(ctx, path, color, o = {}) {
    if (o.emissive) { const { emissive, ...rest } = o; K.emissive(() => this.fill(ctx, path, color, rest)); return; }
    if (color == null) throw new Error('P.fill got no colour (misspelt PAL name or option?)');
    this.stats.fills++;
    const bb = this.bounds(ctx, path);
    let tk = 1;                                          // texture strength: 0 for specks, 1 above about 16 px
    if (bb) {
      const c = this.cull;
      if (bb[2] < c[0] || bb[0] > c[2] || bb[3] < c[1] || bb[1] > c[3]) { this.stats.culled++; return; }
      const size = Math.max(bb[2] - bb[0], bb[3] - bb[1]) / this.res;
      tk = K.smooth(4, 16, size);
      if (size < 2.5 && !o.flat) o = { flat: true, alpha: o.alpha, grad: o.grad, rule: o.rule };
    }
    const rule = o.rule || 'nonzero';
    let style = color;
    if (o.grad) {
      const G = o.grad;
      const gr = ctx.createLinearGradient(G.x0, G.y0, G.x1, G.y1);
      if (G.stops) for (const s of G.stops) gr.addColorStop(s[0], s[1]);
      else { gr.addColorStop(0, color); gr.addColorStop(1, G.c); }
      style = gr;
    }
    ctx.fillStyle = style;
    const ga = ctx.globalAlpha;                          // multiplies with an alpha the caller has set
    if (o.alpha != null) ctx.globalAlpha = ga * o.alpha;
    ctx.fill(path, rule);
    ctx.globalAlpha = ga;
    if (o.flat) return;
    ctx.save();
    ctx.clip(path, rule);
    if (o.inner) o.inner(ctx);
    const mot = (o.mottle == null ? 0.35 : o.mottle) * TUNE.mottle * tk;
    const gq = (o.grain == null ? 1 : o.grain) * this.grainGain * TUNE.grain * tk;
    if (mot > 0) this.tex(ctx, 'mottle', mot, 'soft-light', (o.mottlePx || 2.5) * this.res);
    if (o.streak) this.tex(ctx, 'streak', o.streak * TUNE.streak * tk * (1 - 0.6 * G.T.n), 'soft-light', (o.streakPx || 1.5) * this.res, o.rot || 0);
    if (gq > 0) {
      this.tex(ctx, 'grainD', GRAIN_D * gq, 'source-over', 0.8);
      this.tex(ctx, 'grainL', GRAIN_L * gq * G.speck, 'source-over', 0.8);
    }
    ctx.restore();
  }
  // soft tonal blob (radial gradient ellipse); use inside `inner`
  blob(ctx, x, y, rx, ry, color, alpha = 0.5, rot = 0) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, ry / rx);
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    gr.addColorStop(0, K.rgba(color, alpha));
    gr.addColorStop(0.55, K.rgba(color, alpha * 0.55));
    gr.addColorStop(1, K.rgba(color, 0));
    ctx.fillStyle = gr;
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // soft round light: like blob, but it eases out to nothing with no kink on the way and no edge at the rim. For anything that glows
  // in the air or on a dark ground, where the rim of a blob can be seen. pow: 2 wide, 3 closer to the middle.
  glow(ctx, x, y, rx, ry, color, alpha = 0.5, pow = 2) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(1, ry / rx);
    ctx.fillStyle = this.falloff(ctx.createRadialGradient(0, 0, 0, 0, 0, rx), color, alpha, pow);
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // colour stops along (1 - u²)^pow: flat in the middle and flat again at the rim
  falloff(gr, color, alpha, pow = 2) {
    for (let i = 0; i <= 20; i++) { const u = i / 20; gr.addColorStop(u, K.rgba(color, +(alpha * Math.pow(1 - u * u, pow)).toFixed(5))); }
    return gr;
  }
  // linear tonal wash across the current clip
  wash(ctx, x0, y0, x1, y1, color, a0, a1) {
    const gr = ctx.createLinearGradient(x0, y0, x1, y1);
    gr.addColorStop(0, K.rgba(color, a0)); gr.addColorStop(1, K.rgba(color, a1));
    ctx.save();
    const m = ctx.getTransform();
    ctx.fillStyle = gr;
    // cover everything: big rect in local space
    const big = 1e5;
    ctx.fillRect(-big, -big, big * 2, big * 2);
    ctx.restore();
  }
  // simple un-textured stroke / flat helpers
  line(ctx, pts, color, w, alpha = 1, closed = false) {
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.globalAlpha = alpha;
    ctx.stroke(K.spline(pts, closed));
    ctx.restore();
  }
}
K.Painter = Painter;
export { Painter };
