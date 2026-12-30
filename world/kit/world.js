// world.js — sets, layers, lights, portals and the compositor.
// A set is authored in "home px": each layer is a 1920x1080 picture seen by the set's home camera (x0 y0 z0 f1000).
// A home point (X, Y) on a layer at depth z is the set-local world point ((X-960)*z/1000, (Y-540)*z/1000, z).
// Travel art with z <= 200 passes opts.dist: the distance at which its picture is 1:1 (used instead of z).
import { K } from './core.js';
import { G, setTime, attachGrade } from './grade.js';

export const VIEW = { d: { W: 1920, H: 1080 }, m: { W: 1080, H: 1920 } };   // design frames
export const NEAR = 45, FADE = 2.6;                 // layers fade out between NEAR*FADE and NEAR
export const DRAW_FULL = 9500, DRAW_END = 12500;    // a set fades in while its origin is this far ahead of the camera
// A place the camera only passes (no section of its own) lies in open view behind the whole stop before it, where a cross-fade reads as a
// see-through ghost. It is drawn solid instead and comes up from behind the hills in front of it: sunk by RISE units at RISE_FAR, in place at RISE_END.
// Until RISE_DRAW it is wholly hidden and not painted.
export const RISE = 1500, RISE_FAR = 12500, RISE_DRAW = 11000, RISE_END = 7300;
const HAZE0 = 2400, HAZE1 = 7500;

export class WorldSet {
  constructor(id) {
    this.id = id; this.origin = [0, 0, 0]; this.space = 0; this.index = 0;
    this.layers = []; this.lights = []; this.portals = {}; this.shots = { d: {}, m: {} };
    this.haze = 1;                                    // 0 for interiors
  }
  /** layer(z, name, draw(ctx, P, env), opts)  opts: dist, wall, hole, near, fade, haze, lit, when, keep */
  layer(z, name, draw, opts = {}) {
    if (typeof z !== 'number' || typeof name !== 'string' || typeof draw !== 'function') throw new Error(`${this.id}: S.layer(z, name, draw, opts) — wrong arguments for "${name}"`);
    if (z < 200 && !opts.dist) throw new Error(`${this.id}.${name}: a layer nearer than z = 200 needs opts.dist (the distance at which its picture is 1:1)`);
    if (this.layers.some((l) => l.name === name)) throw new Error(`${this.id}: two layers are called "${name}"`);
    this.layers.push(Object.assign({ z, name, draw, dist: z, set: this, n: this.layers.length }, opts));
    return this;
  }
  /** light(name, { at: [X,Y] | env => [X,Y], z, dist, r, color, power, glow, relight, flicker, always, when }) */
  light(name, o) {
    if (!o || !o.at || o.z == null) throw new Error(`${this.id}: S.light("${name}", { at: [X, Y], z, r, ... }) needs at and z`);
    this.lights.push(Object.assign({ name, set: this, dist: o.z, r: 300, color: '#FFB65C', power: 1, glow: 1, relight: false, flicker: K.seedOf(name) % 97, n: 1e4 }, o));
    return this;
  }
  /** portal(name, { z, dist, path: () => Path2D in home px of that wall, at: [X, Y] centre, dim }) */
  portal(name, o) {
    if (!o || !o.path || !o.at || o.z == null) throw new Error(`${this.id}: S.portal("${name}", { z, path, at }) needs z, path and at`);
    this.portals[name] = Object.assign({ name, set: this, dist: o.z }, o);
    return this;
  }
  /** shot('d' | 'm', name, camera or frameOn request, u)  u = section progress; defaults: in 0, hero .36, hold .74, out 1 */
  shot(aspect, name, cam, u) {
    if (!VIEW[aspect]) throw new Error(`${this.id}: S.shot aspect must be "d" or "m"`);
    const c = cam.at ? K.frameOn(cam, aspect) : { x: 0, y: 0, z: 0, f: 1000, sx: 0, sy: 0, ...cam };
    for (const k of ['x', 'y', 'z', 'f', 'sx', 'sy']) if (!Number.isFinite(c[k])) throw new Error(`${this.id}: shot ${aspect} "${name}": ${k} is ${c[k]} (a frame request needs at, z and h with size, or mag)`);
    const std = { in: 0, hero: 0.36, hold: 0.74, out: 1 }[name];
    if (u == null) u = cam.u != null ? cam.u : std;
    if (u == null) throw new Error(`${this.id}: shot "${name}" needs a section progress u`);
    this.shots[aspect][name] = { ...c, u };
    return this;
  }
}

/**
 * K.frameOn({ at: [X, Y], z, dist, mag | h + size, screen: [u, v], f, sy }, aspect) → set-local camera
 * "put home point `at` of the plane at depth z at screen fraction `screen`", by moving the camera (no distortion).
 * Size: mag = magnification against home px, or h + size = "make h home px tall fill `size` of the frame height".
 * f = focal length (default 1000), sy = lens shift: moves the horizon by sy * frame height (negative = up).
 */
K.frameOn = (o, aspect = 'd') => {
  const V = VIEW[aspect]; if (!V) throw new Error('frameOn: aspect must be "d" or "m"');
  const f = o.f || 1000, dist = o.dist || o.z, sx = o.sx || 0, sy = o.sy || 0, scr = o.screen || [0.5, 0.5];
  const mag = o.mag || (o.h ? (o.size * V.H) / o.h : 1);
  const s = (mag * 1000) / dist, d = f / s;                       // s: screen px per world unit at that depth
  const wx = ((o.at[0] - 960) * dist) / 1000, wy = ((o.at[1] - 540) * dist) / 1000;
  return { x: wx - ((scr[0] - 0.5 - sx) * V.W) / s, y: wy - ((scr[1] - 0.5 - sy) * V.H) / s, z: o.z - d, f, sx, sy };
};
// where a home point lands on screen, in fractions of the frame, plus its magnification (for checks and tests)
K.project = (cam, at, z, dist = z, aspect = 'd') => {
  const V = VIEW[aspect], s = cam.f / (z - cam.z);
  return { u: 0.5 + (cam.sx || 0) + ((((at[0] - 960) * dist) / 1000 - cam.x) * s) / V.W, v: 0.5 + (cam.sy || 0) + ((((at[1] - 540) * dist) / 1000 - cam.y) * s) / V.H, mag: (s * dist) / 1000 };
};

const inter = (a, b) => [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])];
// Chromium records canvas calls and paints them when its buffer is full. If that happens in the middle of a clipped shape, a few
// edge pixels come out one level different, and not always at the same place. Painting after every layer keeps frames identical.
const flush = (ctx) => ctx.getImageData(0, 0, 1, 1);
const empty = (r) => r[2] - r[0] < 1 || r[3] - r[1] < 1;

export class World {
  constructor(film, P) { this.film = film; this.P = P; this.pool = []; this.stats = {}; this.errors = {}; }

  off(i, W, H) {
    let c = this.pool[i];
    if (!c || c.width !== W || c.height !== H) { c = this.pool[i] = new OffscreenCanvas(W, H); attachGrade(c.getContext('2d')); }
    const x = c.getContext('2d');
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
    return x;
  }
  // transform of a plane of a set for the current camera
  xf(F, set, z, dist) {
    const d = set.origin[2] + z - F.cam.z, s = (F.cam.f * F.res) / d, zf = dist / 1000, k = s * zf;
    return { d, s, k, e: F.cx - (960 * zf + F.cam.x - set.origin[0]) * s, f: F.cy - (540 * zf + F.cam.y - this.originY(F, set)) * s };
  }
  // height of a set's origin; a place with `rises` (set by Film; the room behind its door shares it) stands lower while it is far away
  originY(F, set) { const S = set.rises; return set.origin[1] + (S ? RISE * K.smooth(RISE_END, RISE_FAR, S.origin[2] - F.cam.z) : 0); }
  hazeAt(F, set, d) {
    if (!set.haze) return 0;
    const h = 1 - Math.exp(-Math.max(0, d - HAZE0) / HAZE1);
    if (set.rises) return h * F.T.hazeK * set.haze;   // solid from the start: only the haze of the air, not the paleness that belongs to a fade
    return K.lerp(h, 1.2, K.smooth(7500, DRAW_END, d)) * F.T.hazeK * set.haze;
  }
  setAlpha(F, set) { if (set.rises === set) return set.origin[2] - F.cam.z < RISE_DRAW ? 1 : 0; return 1 - K.smooth(DRAW_FULL, DRAW_END, set.origin[2] - F.cam.z); }

  /**
   * render(canvas, req)  req: { t, aspect, res, cam?, tod?, only?: [layer names], show?: [set ids], guides?, label? }
   */
  render(canvas, req) {
    const { film, P } = this, aspect = req.aspect || 'd', W = canvas.width, H = canvas.height;
    const res = W / VIEW[aspect].W, t = req.t || 0, cam = req.cam || film.camera(aspect, t);
    const T = K.timeOfDay(req.tod != null ? req.tod : film.tod(t));
    const ctx = canvas.getContext('2d');
    const F = (this.F = { W, H, res, t, cam, aspect, T, cx: W * (0.5 + (cam.sx || 0)), cy: H * (0.5 + (cam.sy || 0)), look: film.look(t), only: req.only, show: req.show });
    edgeLight(this); P.bind(ctx, W, H, res); P.stats.fills = P.stats.culled = 0; P.grainGain = 1 - 0.25 * T.n;
    setTime(T); G.off = 0; G.keep = 0; G.haze = 0; G.lit = null;
    this.stats = { layers: 0, relit: 0 };
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    let space = 0;
    for (const p of film.portals) if (cam.z >= p.set.origin[2] + p.z - 1e-6) space = p.to;
    this.space(ctx, F, space, [0, 0, W, H], 0);
    if (req.guides) guides(ctx, F);
    if (req.label) label(ctx, F, req.label);
    return { space, fills: P.stats.fills, culled: P.stats.culled, ...this.stats, cam };
  }

  // paint one space (all sets reachable without crossing a doorway), clipped to rect
  space(ctx, F, idx, rect, depth) {
    const { film, P } = this;
    const portal = film.portals.find((p) => p.from === idx && F.cam.z < p.set.origin[2] + p.z);
    const seen = portal ? this.setAlpha(F, portal.set) : 0;       // the opening comes into sight together with the house round it
    const inner = portal && seen >= 0.004 && depth < 3 && !(F.only && !film.sets.some((s) => s.space === portal.to && s.layers.some((l) => F.only.includes(l.name)))) && film.sets.some((s) => s.space === portal.to && (!F.show || F.show.includes(s.id)));
    let pm = null, path = null, pr = null;
    if (inner) {
      pm = this.xf(F, portal.set, portal.z, portal.dist); path = portal.path();
      const b = path.bb; pr = inter(rect, [b[0] * pm.k + pm.e, b[1] * pm.k + pm.f, b[2] * pm.k + pm.e, b[3] * pm.k + pm.f]);
      // the opening fills the frame: only what is behind it can be seen
      const q = (x, y) => ctx.isPointInPath(path, x, y);
      ctx.save(); ctx.setTransform(pm.k, 0, 0, pm.k, pm.e, pm.f);
      const all = q(rect[0] + 0.5, rect[1] + 0.5) && q(rect[2] - 0.5, rect[1] + 0.5) && q(rect[2] - 0.5, rect[3] - 0.5) && q(rect[0] + 0.5, rect[3] - 0.5);
      ctx.restore();
      if (all) { this.space(ctx, F, portal.to, rect, depth + 1); return; }
    }
    // collect what is visible, far to near
    const items = [];
    for (const set of film.sets) {
      if (set.space !== idx || (F.show && !F.show.includes(set.id))) continue;
      const a = this.setAlpha(F, set); if (a < 0.004) continue;
      const mine = [];
      for (const L of set.layers) {
        if (F.only && !F.only.includes(L.name)) continue;
        const d = set.origin[2] + L.z - F.cam.z, near = L.near || (L.wall || L.hole ? 2 : NEAR);
        if (d <= near) continue;
        mine.push({ wz: set.origin[2] + L.z, n: L.n, L, d, a: L.wall || L.hole ? 1 : K.smooth(near, near * (L.fade || FADE), d) });
      }
      if (!F.only) for (const Q of set.lights) { const d = set.origin[2] + Q.z - F.cam.z; if (d > NEAR) mine.push({ wz: set.origin[2] + Q.z, n: Q.n, Q, d, a: K.smooth(NEAR, NEAR * FADE, d) }); }
      if (a < 0.996 && mine.length) items.push({ wz: Math.max(...mine.map((m) => m.wz)), n: set.index * 1e5, group: mine, a, set });
      else items.push(...mine);
    }
    if (inner && !empty(pr)) items.push({ wz: portal.set.origin[2] + portal.z, n: 9e3, portal: true });
    const order = (a, b) => b.wz - a.wz || a.n - b.n;
    items.sort(order);
    // walls with a hole hide everything beyond them except through the hole: shrink the clip from near to far
    let r = rect;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i]; it.rect = r;
      if (it.L && it.L.hole) {
        const m = this.xf(F, it.L.set, it.L.z, it.L.dist), b = it.L.hole().bb;
        r = inter(r, [Math.floor(b[0] * m.k + m.e) - 2, Math.floor(b[1] * m.k + m.f) - 2, Math.ceil(b[2] * m.k + m.e) + 2, Math.ceil(b[3] * m.k + m.f) + 2]);
      }
    }
    const clipped = (rc, fn) => {
      if (empty(rc)) return;
      const old = P.cull; P.cull = rc;
      if (rc === rect) fn();
      else { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(rc[0], rc[1], rc[2] - rc[0], rc[3] - rc[1]); ctx.clip(); fn(); ctx.restore(); }
      P.cull = old;
    };
    if (!F.only || F.only.includes('backdrop')) clipped(r, () => { G.haze = 0; if (G.mask) G.mask.layer = 'backdrop'; K.backdrop(ctx, P, F); flush(ctx); });
    for (const it of items) clipped(it.rect, () => {
      if (it.portal) {
        ctx.save(); ctx.setTransform(pm.k, 0, 0, pm.k, pm.e, pm.f); ctx.clip(path); ctx.setTransform(1, 0, 0, 1, 0, 0);
        const old = P.cull, fade = seen < 0.996, o = fade ? this.off(5 + depth, F.W, F.H) : ctx; P.cull = pr; this.space(o, F, portal.to, pr, depth + 1); P.cull = old;
        // a room looks a little darker from outside; the shade lifts as the camera comes to the door
        const dim = (portal.dim == null ? 0.42 : portal.dim) * (0.35 + 0.65 * K.smooth(120, 900, pm.d)) * K.smooth(20, 160, pm.d);
        if (dim > 0.004) { o.save(); o.globalAlpha = dim; o.globalCompositeOperation = 'multiply'; K.emissive(() => { o.fillStyle = '#7B4A3C'; }); o.fillRect(0, 0, F.W, F.H); o.restore(); }
        if (fade) { ctx.globalAlpha = seen; ctx.drawImage(o.canvas, 0, 0); }
        ctx.restore();
      } else if (it.group) {
        const o = this.off(0, F.W, F.H);
        for (const m of it.group.sort(order)) this.item(o, F, m);
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = it.a; ctx.drawImage(o.canvas, 0, 0); ctx.restore();
      } else this.item(ctx, F, it);
    });
  }

  item(ctx, F, it) { if (it.L) this.layer(ctx, F, it); else this.glow(ctx, F, it); }

  layer(ctx, F, it) {
    const { P } = this, L = it.L, set = L.set, m = this.xf(F, set, L.z, L.dist);
    const env = this.env(F, set, L, m);
    if (L.when && !L.when(env)) return;
    this.stats.layers++;
    if (G.mask) G.mask.layer = set.id + '.' + L.name;
    const paint = (c) => {
      c.save(); c.setTransform(m.k, 0, 0, m.k, m.e, m.f);
      const run = () => L.draw(c, P, env), depth = c.depth, off = G.off, keep = G.keep;
      try { if (L.keep != null) K.keep(L.keep, run); else run(); } catch (e) {   // leave the layer out, go on, report it
        while (c.depth > depth) c.restore();
        G.off = off; G.keep = keep;
        const key = set.id + '.' + L.name; if (!this.errors[key]) this.errors[key] = String((e && e.stack) || e);
      }
      c.restore(); flush(c);
    };
    const lights = L.lit === false || G.mask ? [] : this.lightsOn(F, set, L, m);
    G.fire = L.lit === false ? null : this.fireFor(F, set, L, m);
    const direct = it.a > 0.996;
    const dst = direct ? ctx : this.off(1, F.W, F.H);
    G.haze = Math.min(0.97, this.hazeAt(F, set, m.d) * (L.haze == null ? 1 : L.haze));
    paint(dst);
    for (const q of lights) {                         // paint again in warm light, keep it only inside the light's pool
      const o = this.off(2, F.W, F.H), old = P.cull, rc = inter(old, [q.x - q.r, q.y - q.r, q.x + q.r, q.y + q.r].map(Math.round));
      if (empty(rc)) continue;
      this.stats.relit++;
      P.cull = rc; G.lit = q.gain;
      o.save(); o.beginPath(); o.rect(rc[0], rc[1], rc[2] - rc[0], rc[3] - rc[1]); o.clip();
      paint(o); G.lit = null;
      o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'destination-in';
      const gr = o.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r);
      K.emissive(() => P.falloff(gr, '#000000', q.a, 3));
      o.fillStyle = gr; o.fillRect(rc[0], rc[1], rc[2] - rc[0], rc[3] - rc[1]); o.restore();
      P.cull = old;
      dst.save(); dst.setTransform(1, 0, 0, 1, 0, 0); dst.drawImage(o.canvas, 0, 0); dst.restore();
    }
    G.haze = 0; G.fire = null;
    if (!direct) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = it.a; ctx.drawImage(dst.canvas, 0, 0); ctx.restore(); }
  }

  /**
   * probe(aspect, t): paint the whole frame flat and tiny (portals too) and measure two things for the checker:
   * bare: { name, share } of the largest piece of ground that shows nothing but itself; ridges: [[left, right], ...] how far (1080p px) each mountain range runs past what can be seen (negative = it ends in the picture).
   */
  probe(aspect, t) {
    const W = aspect === 'd' ? 192 : 108, H = aspect === 'd' ? 108 : 192, c = (this.tiny = this.tiny || {}), k = W + 'x' + H, cv = c[k] || (c[k] = new OffscreenCanvas(W, H)), { P } = this, tex = P.textured;
    P.textured = false; G.mask = { n: 0, on: false, names: [], layer: '' }; K.ridgeLog = []; let names, ridges;
    try { this.render(cv, { t, aspect }); names = G.mask.names; ridges = K.ridgeLog; } finally { P.textured = tex; G.mask = null; K.ridgeLog = null; setTime(this.F.T); }
    const d = cv.getContext('2d').getImageData(0, 0, W, H).data, n = {}; let best = 0, name = '';
    for (let i = 0; i < d.length; i += 4) if (d[i] > 6 && d[i + 1] < 3) { const q = Math.round((d[i] - 10) / 9); if (Math.abs(d[i] - 10 - 9 * q) < 2) { n[q] = (n[q] || 0) + 1; if (n[q] > best) { best = n[q]; name = names[q] || '?'; } } }
    return { bare: { name, share: best / (W * H) }, ridges };
  }
  // share of the frame that one layer covers for a camera (painted flat and tiny); used by the checker
  coverage(set, L, aspect, t, cam) {
    const W = aspect === 'd' ? 128 : 72, H = aspect === 'd' ? 72 : 128, x = this.off(3, W, H), { P } = this, tex = P.textured;
    const F = { W, H, res: W / VIEW[aspect].W, t, cam, aspect, T: K.timeOfDay(0), cx: W * (0.5 + cam.sx), cy: H * (0.5 + cam.sy) };
    P.textured = false; P.bind(x, W, H, F.res); setTime(F.T); G.haze = G.keep = G.off = 0; G.lit = null;
    const m = this.xf(F, set, L.z, L.dist), env = this.env(F, set, L, m);
    if (!L.when || L.when(env)) { x.save(); x.setTransform(m.k, 0, 0, m.k, m.e, m.f); L.draw(x, P, env); x.restore(); }
    P.textured = tex;
    const d = x.getImageData(0, 0, W, H).data; let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] > 128; return n / (W * H);
  }
  env(F, set, L, m) {
    const sec = this.film.progress(set.id, F.t), c = this.P.cull;
    const view = { x0: (c[0] - m.e) / m.k, y0: (c[1] - m.f) / m.k, x1: (c[2] - m.e) / m.k, y1: (c[3] - m.f) / m.k };
    return {
      t: F.t, p: sec.p, s: sec.s, into: sec.into, away: sec.away, aspect: F.aspect, night: F.T.n, lamp: F.T.lamp, T: F.T,
      W: F.W, H: F.H, res: F.res, cam: F.cam, k: m.k, layer: L, set, view,
      vis: (x, y, r) => x + r > view.x0 && x - r < view.x1 && y + r > view.y0 && y - r < view.y1,
    };
  }
  lightState(F, Q, m) {
    const env = this.env(F, Q.set, Q, m);
    if (Q.when && !Q.when(env)) return null;
    const lamp = Q.always ? 1 : F.T.lamp, a = Q.power * lamp * (Q.flicker === false ? 1 : K.flicker(F.t, Q.flicker));
    if (a < 0.01) return null;
    const at = typeof Q.at === 'function' ? Q.at(env) : Q.at;
    return { a, wx: ((at[0] - 960) * Q.dist) / 1000, wy: ((at[1] - 540) * Q.dist) / 1000 };
  }
  // relighting lights that reach layer L
  lightsOn(F, set, L, m) {
    const out = [];
    for (const Q of set.lights) {
      if (!Q.relight) continue;
      const dz = L.z - Q.z; if (Math.abs(dz) >= Q.r) continue;
      const st = this.lightState(F, Q, m); if (!st) continue;
      const r = Math.sqrt(Q.r * Q.r - dz * dz) * m.s; if (r < 5 * F.res) continue;
      const c = K.rgb(Q.color), g = Math.max(...c);
      out.push({ x: F.cx + (st.wx + set.origin[0] - F.cam.x) * m.s, y: F.cy + (st.wy + this.originY(F, set) - F.cam.y) * m.s, r,
        a: Math.min(1, st.a * (dz < -25 ? 0.3 : 1)),        // things in front of the fire show their dark side
        gain: c.map((v) => 0.62 + 0.5 * (v / g)) });
    }
    return out;
  }
  // the strongest relighting fire that people on layer L stand near: { x, y, r (device px), a, color, front (they stand nearer to us than the fire) }
  fireFor(F, set, L, m) {
    let best = null;
    for (const Q of set.lights) {
      if (!Q.relight || Q.edge === 0) continue;
      const dz = L.z - Q.z, R = Q.r * 1.7; if (Math.abs(dz) >= R) continue;
      const st = this.lightState(F, Q, m); if (!st) continue;
      const a = st.a * (Q.edge == null ? 1 : Q.edge) * (1 - 0.5 * Math.abs(dz) / R);
      if (!best || a > best.a) best = { x: F.cx + (st.wx + set.origin[0] - F.cam.x) * m.s, y: F.cy + (st.wy + this.originY(F, set) - F.cam.y) * m.s, r: R * m.s, a, color: Q.color, front: dz < -25 };
    }
    return best;
  }
  glow(ctx, F, it) {
    const { P } = this, Q = it.Q, m = this.xf(F, Q.set, Q.z, Q.dist), st = this.lightState(F, Q, m);
    if (!st || !Q.glow) return;
    const x = F.cx + (st.wx + Q.set.origin[0] - F.cam.x) * m.s, y = F.cy + (st.wy + this.originY(F, Q.set) - F.cam.y) * m.s, r = Q.r * m.s * (Q.relight ? 0.9 : 1);
    const far = 1 - 0.6 * Math.min(1, this.hazeAt(F, Q.set, m.d)), a = Math.min(1, st.a * it.a * Q.glow * far);
    K.emissive(() => {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      // a warm pool on whatever is already painted there, then a halo in the air
      if (!Q.relight) { ctx.globalCompositeOperation = 'overlay'; P.glow(ctx, x, y, r, r * 0.8, Q.color, 0.6 * a); }
      ctx.globalCompositeOperation = 'screen'; P.glow(ctx, x, y, r, r * 0.86, Q.color, (Q.relight ? 0.2 : 0.3) * a);
      P.glow(ctx, x, y, r * 0.4, r * 0.36, Q.color, (Q.relight ? 0.22 : 0.4) * a);
      ctx.restore();
    });
  }
}

// People near a relighting fire get, by themselves, warm paint on the side that faces it and a bright edge along their outline there
// (not when the call gives `glow` or `flat`). The edge is their silhouette minus the same silhouette moved away from the fire.
export function edgeLight(world) {
  if (K.person.edged) return;
  const person = K.person, amber = '#FFAE58';
  K.person = (ctx, P, x, y, h, o = {}) => {
    const f = G.fire;
    if (!f || G.mask || o.glow !== undefined || o.flat) return person(ctx, P, x, y, h, o);
    const m = ctx.getTransform(), k = Math.hypot(m.a, m.b), X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f, dx = f.x - X, near = 1 - K.smooth(0.1, 1, Math.abs(dx) / f.r), p = f.a * near * (f.front ? 0.75 : 1);
    if (p < 0.04) return person(ctx, P, x, y, h, o);
    const side = dx < 0 ? -1 : 1; person(ctx, P, x, y, h, { ...o, glow: { side: side * (m.a < 0 ? -1 : 1), power: Math.min(1, 1.1 * p), color: '#FF9A44' } });
    const H = h * k; if (H < 40 * P.res) return;
    const F = world.F, b = [X - H * 0.75, Y - H * 1.3, X + H * 0.75, Y + H * 0.2].map(Math.round), r = inter(P.cull, b); if (empty(r)) return;
    const c = world.off(4, F.W, F.H), flat = { ...o, flat: amber, shadow: false }, w = r[2] - r[0], hh = r[3] - r[1];
    for (const [d, a] of [[0.024, 0.24], [0.011, 0.72]]) {
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(r[0] - 2, r[1] - 2, w + 4, hh + 4); c.beginPath(); c.rect(r[0], r[1], w, hh); c.clip();
      const draw = (sx, sy) => { c.setTransform(m.a, m.b, m.c, m.d, m.e + sx, m.f + sy); K.emissive(() => person(c, P, x, y, h, flat)); };
      draw(0, 0); c.globalCompositeOperation = 'destination-out'; draw(-side * H * d, H * d * 0.22); c.restore();
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha *= a * Math.min(1, p * 1.15); ctx.drawImage(c.canvas, r[0], r[1], w, hh, r[0], r[1], w, hh); ctx.restore();
    }
  };
  K.person.edged = true;
}

// ---------- overlays for checking (never part of the film) ----------
function guides(ctx, F) {
  K.emissive(() => {
    const { W, H } = F, d = F.aspect === 'd';
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgba(255,0,120,0.16)';
    d ? ctx.fillRect(0, 0, W * 0.4, H) : ctx.fillRect(0, H * 0.6, W, H * 0.4);
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = Math.max(1, 2 * F.res); ctx.setLineDash([12 * F.res, 10 * F.res]);
    // target zone for the main subject at the hero moment
    d ? ctx.strokeRect(W * 0.52, H * 0.2, W * 0.24, H * 0.68) : ctx.strokeRect(W * 0.12, H * 0.15, W * 0.76, H * 0.4);
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.moveTo(0, F.cy); ctx.lineTo(W, F.cy); ctx.stroke();
    ctx.restore();
  });
}
function label(ctx, F, text) {
  K.emissive(() => {
    const s = Math.max(11, 24 * F.res * (F.aspect === 'd' ? 1 : 1.4));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `600 ${s}px sans-serif`; ctx.textBaseline = 'top';
    ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, ctx.measureText(text).width + s, s * 1.5);
    ctx.fillStyle = '#ffffff'; ctx.fillText(text, s * 0.5, s * 0.28); ctx.restore();
  });
}
