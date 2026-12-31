// film.js — turns a timeline file plus its sets into: placed sets, clips, a camera path per aspect, time of day.
import { K } from './core.js';
import { WorldSet, VIEW } from './world.js';

// used where a set does not define a shot (set-local cameras)
const DEFAULTS = {
  out: { d: { in: { x: -60, y: -170, z: -1300 }, hero: { x: 60, y: 60, z: 420 }, out: { x: 160, y: -240, z: 1500 } }, m: { in: { x: 0, y: -190, z: -1300 }, hero: { x: 120, y: 60, z: 420 }, out: { x: 160, y: -250, z: 1500 } } },
  room: { d: { in: { x: 0, y: 0, z: 90 }, hero: { x: 30, y: 30, z: 330 }, out: { x: 200, y: 0, z: 900 } }, m: { in: { x: 0, y: 0, z: 90 }, hero: { x: 120, y: 60, z: 330 }, out: { x: 200, y: 0, z: 900 } } },
};

// a stand-in for a set file that does not exist yet (or does not load), so the whole film can always be flown
export function placeholder(id, interior) {
  const S = new WorldSet(id), r = K.rng(K.seedOf(id));
  S.placeholder = true;
  const arch = (x, y, w, h) => { const p = new Path2D(); p.moveTo(x - w / 2, y); p.lineTo(x - w / 2, y - h + w / 2); p.arc(x, y - h + w / 2, w / 2, Math.PI, 0); p.lineTo(x + w / 2, y); p.closePath(); return p; };
  const rect = () => { const p = new Path2D(); p.rect(1060, 260, 360, 300); return p; };
  if (interior) {
    S.haze = 0;
    S.layer(1700, 'back', (ctx, P) => K.wall(ctx, P, { hole: rect(), color: '#F4D08C' }), { hole: rect });
    S.layer(1300, 'floor', (ctx, P) => K.ground(ctx, P, [[0, 800], [1920, 800]], 0, '#D9A765', { color2: '#B98048' }));
    S.portal('window', { z: 1700, path: rect, at: [1240, 410] });
    return S;
  }
  for (const z of [4600, 3200, 2100, 1300]) {
    const base = 540 + 215 * (1 - z / 5600), ridge = []; for (let x = -1500; x <= 3500; x += 420) ridge.push([x, base + r.range(-44, 34)]);
    S.layer(z, 'ph' + z, (ctx, P) => {
      const q = K.rng(z);
      for (let i = 0; i < 9; i++) { const x = q.range(-900, 2900); K.teardrop(ctx, P, x, K.ridgeY(ridge, x) + 6, q.range(70, 150), { seed: i + z }); }
      K.ground(ctx, P, ridge, 0, K.mix('#B5DE6E', '#5DB04C', 1 - z / 5200), { color2: '#4FAA49' });
    });
  }
  S.layer(1290, 'phHouse', (ctx, P) => { K.house(ctx, P, 900, 800, 420, 270, { seed: 5, door: null }); ctx.fillStyle = '#9C5E2E'; ctx.fill(arch(1110, 800, 110, 200)); }, { wall: true });
  S.portal('door', { z: 1290, path: () => arch(1110, 800, 110, 200), at: [1110, 700] });
  return S;
}

// monotone cubic interpolation (Fritsch–Carlson): passes through every key, continuous velocity, never overshoots
function pchip(T, Y) {
  const n = T.length;
  if (n === 1) return () => Y[0];
  const h = [], m = [], D = [];
  for (let i = 0; i < n - 1; i++) { h[i] = T[i + 1] - T[i]; m[i] = (Y[i + 1] - Y[i]) / h[i]; }
  D[0] = 0; D[n - 1] = 0;                                    // the film starts and ends at rest
  for (let i = 1; i < n - 1; i++) D[i] = m[i - 1] * m[i] <= 0 ? 0 : (3 * (h[i - 1] + h[i])) / ((2 * h[i] + h[i - 1]) / m[i - 1] + (h[i] + 2 * h[i - 1]) / m[i]);
  return (t) => {
    if (t <= T[0]) return Y[0]; if (t >= T[n - 1]) return Y[n - 1];
    let i = 0; while (t > T[i + 1]) i++;
    const u = (t - T[i]) / h[i], a = u * u * (3 - 2 * u), b = u * (1 - u) * (1 - u), c = u * u * (u - 1);
    return Y[i] + (Y[i + 1] - Y[i]) * a + h[i] * (D[i] * b + D[i + 1] * c);
  };
}

export class Film {
  /** def: the default export of a timeline file; built: { id: WorldSet } for the sets that loaded */
  constructor(def, built) {
    this.def = def; this.fps = def.fps || 24; this.warnings = [];
    const byId = (this.byId = {});
    this.sets = []; this.portals = [];
    let space = 0;
    def.sets.forEach((e, i) => {
      const S = built[e.id] || placeholder(e.id, !!e.through);
      if (S.placeholder) this.warnings.push(`set "${e.id}" is a placeholder (no set file loaded)`);
      if (byId[e.id]) throw new Error(`timeline: set "${e.id}" is listed twice`);
      byId[e.id] = S; S.index = i; S.entry = e;
      let o = [0, 0, 0];
      const from = e.through || e.from || (i ? def.sets[i - 1].id : null);
      if (from) { const p = from.includes('.') ? this.portal(from) : null; o = p ? this.portalAt(p) : this.set(from).origin; }
      const at = e.at || [0, 0, 0];
      S.origin = [o[0] + at[0], o[1] + at[1], o[2] + at[2]];
      if (e.through) { const p = this.portal(e.through); p.from = space; p.to = ++space; this.portals.push(p); }
      S.space = space;
      // a place without a section rises from behind the hills instead of fading in (world.js); the room behind its door goes with it
      S.rises = e.through ? this.portal(e.through).set.rises : i && !def.sections.some((s) => s.id === e.id) ? S : null;
      this.sets.push(S);
    });
    // ---- clips ----
    if (def.connectors.length !== def.sections.length - 1) throw new Error(`timeline: ${def.sections.length} sections need ${def.sections.length - 1} connectors, found ${def.connectors.length}`);
    this.clips = []; let f = 0;
    const two = (n) => String(n).padStart(2, '0');
    def.sections.forEach((s, i) => {
      this.set(s.id);
      if (i) { const c = def.connectors[i - 1], n = Math.round(c.dur * this.fps); this.clips.push({ kind: 'connector', name: 'c' + two(i), f0: f, n, def: c, i }); f += n; }
      const n = Math.round(s.dur * this.fps);
      this.clips.push({ kind: 'section', name: 's' + two(i), id: s.id, f0: f, n, def: s, i, still: f + Math.round(n * (s.still == null ? 0.55 : s.still)) });
      f += n;
    });
    this.frames = f; this.duration = f / this.fps;
    for (const c of this.clips) { c.t0 = c.f0 / this.fps; c.t1 = (c.f0 + c.n) / this.fps; c.dur = c.n / this.fps; }
    this.section = {}; for (const c of this.clips) if (c.kind === 'section') this.section[c.id] = c;
    // ---- keyed values ----
    const tk = (def.tod || [[0, 'morning']]).map(([w, v]) => [this.time(w), K.timeIndex(v)]).sort((a, b) => a[0] - b[0]);
    this.tod = pchip(tk.map((q) => q[0]), tk.map((q) => q[1]));
    this.lookKeys = (def.look || []).map(([w, v]) => [this.time(w), v]).sort((a, b) => a[0] - b[0]);
    this.paths = { d: this.buildPath('d'), m: this.buildPath('m') };
  }
  set(id) { const S = this.byId[id]; if (!S) throw new Error(`timeline: there is no set "${id}" before this point`); return S; }
  portal(ref) {
    const [id, name] = ref.split('.'), S = this.set(id);
    if (!S.portals[name]) {
      if (S.placeholder) return S.portals[name] || S.portals[Object.keys(S.portals)[0]];
      throw new Error(`timeline refers to portal "${ref}", but set "${id}" has ${Object.keys(S.portals).map((k) => '"' + k + '"').join(', ') || 'no portals'}`);
    }
    return S.portals[name];
  }
  portalAt(p) { const o = p.set.origin; return [o[0] + ((p.at[0] - 960) * p.dist) / 1000, o[1] + ((p.at[1] - 540) * p.dist) / 1000, o[2] + p.z]; }
  // "church:0.4" section progress, "c03:0.5" connector progress, "s02:0", or seconds → seconds
  time(w) {
    if (typeof w === 'number') return w;
    const [name, u] = String(w).split(':');
    if (!u && /^[\d.]+$/.test(name)) return parseFloat(name);
    const c = this.clips.find((q) => q.id === name || q.name === name);
    if (!c) throw new Error(`"${w}" is not a time: use seconds, "<section id>:<0..1>", "c03:<0..1>" (clips: ${this.clips.map((q) => q.id || q.name).join(' ')})`);
    return c.t0 + c.dur * (u == null ? 0 : parseFloat(u));
  }
  // progress of a set at film time t: p section progress 0..1, s seconds since its section began,
  // into / away: progress of the connector before / after the section
  progress(id, t) {
    const c = this.section[id]; if (!c) return { p: 0, s: t, into: 1, away: 0 };
    const i = this.clips.indexOf(c), a = this.clips[i - 1], b = this.clips[i + 1];
    return { p: K.clamp((t - c.t0) / c.dur), s: t - c.t0, into: a ? K.clamp((t - a.t0) / a.dur) : 1, away: b ? K.clamp((t - b.t0) / b.dur) : 0 };
  }
  look(t) {
    const q = this.lookKeys; if (!q.length) return {};
    let i = 0; while (i < q.length - 1 && q[i + 1][0] <= t) i++;
    const a = q[i], b = q[i + 1]; if (!b || t <= a[0]) return a[1];
    const u = K.smooth(a[0], b[0], t), out = {};
    for (const k of new Set([...Object.keys(a[1]), ...Object.keys(b[1])])) {
      const x = a[1][k] == null ? b[1][k] : a[1][k], y = b[1][k] == null ? x : b[1][k];
      out[k] = Array.isArray(x) ? x.map((v, j) => K.lerp(v, y[j], u)) : K.lerp(x, y, u);
    }
    return out;
  }
  shotsOf(S, aspect) {
    const own = S.shots[aspect], def = DEFAULTS[S.haze ? 'out' : 'room'][aspect], std = { in: 0, hero: 0.36, hold: 0.74, out: 1 }, out = {};
    const full = (c) => ({ x: 0, y: 0, z: 0, f: 1000, sx: 0, sy: 0, ...c });
    for (const k of ['in', 'hero', 'out']) out[k] = own[k] || { ...full(def[k]), u: std[k] };
    // hold: unless the set gives one, a slow push of 4 % toward where the hero shot looks
    out.hold = own.hold || (() => { const h = out.hero, o = out.out, dz = 0.045 * 700; return { ...h, u: std.hold, z: h.z + dz, x: h.x + K.clamp(o.x - h.x, -14, 14), y: h.y + K.clamp(o.y - h.y, -5, 5) }; })();
    for (const k in own) if (!out[k]) out[k] = own[k];
    // a stand-in house that the next set is entered through: stop in front of its door
    const nx = S.placeholder && this.def.sets[S.index + 1], ref = nx && (nx.through || nx.from);
    if (ref && ref.startsWith(S.id + '.')) { const p = this.portal(ref); out.out = { ...full({ x: ((p.at[0] - 960) * p.dist) / 1000, y: ((p.at[1] - 540) * p.dist) / 1000 - 20, z: p.z - 420 }), u: 1 }; }
    return out;
  }
  buildPath(aspect) {
    const keys = [];
    const world = (S, c) => ({ x: c.x + S.origin[0], y: c.y + S.origin[1], z: c.z + S.origin[2], f: c.f, sx: c.sx || 0, sy: c.sy || 0 });
    for (const c of this.clips) if (c.kind === 'section') {
      const S = this.byId[c.id], sh = this.shotsOf(S, aspect);
      for (const k in sh) keys.push({ t: c.t0 + c.dur * sh[k].u, tag: c.id + '.' + k, ...world(S, sh[k]) });
    }
    keys.sort((a, b) => a.t - b.t);
    // connectors: explicit via keys, and a crossing point for every doorway or window on the way
    this.arcs = this.arcs || {}; const arcs = (this.arcs[aspect] = []);
    const lerpAt = (t, q) => { let i = 0; while (i < keys.length - 2 && keys[i + 1].t < t) i++; const a = keys[i], b = keys[i + 1]; return K.lerp(a[q], b[q], K.clamp((t - a.t) / (b.t - a.t))); };
    const extra = [];
    for (const c of this.clips) if (c.kind === 'connector') {
      const D = c.def, next = this.byId[this.def.sections[c.i].id];
      const via = (D.via || []).map((v) => (v[aspect] ? { ...v, ...v[aspect] } : v)).slice();
      const e = next.entry, ref = e.through || (e.from && e.from.includes('.') ? e.from : null);
      if (ref && !via.some((v) => v.through)) via.push({ through: ref, u: D.cross });
      for (const v of via) {
        let pos;
        if (v.through) {
          const p = this.portal(v.through), w = this.portalAt(p);
          const za = keys.filter((q) => q.t <= c.t0 + 1e-6).pop(), zb = keys.find((q) => q.t >= c.t1 - 1e-6);
          const u = v.u != null ? v.u : K.clamp((w[2] - za.z) / (zb.z - za.z), 0.15, 0.85);
          pos = { t: c.t0 + c.dur * u, x: w[0], y: w[1], z: w[2], tag: v.through, cross: p };
          if (zb.z <= w[2] || za.z >= w[2]) this.warnings.push(`${c.name} ${aspect}: the camera does not travel through "${v.through}" (z ${Math.round(za.z)} → ${Math.round(zb.z)}, wall at ${Math.round(w[2])})`);
        } else {
          const S = v.set ? this.set(v.set) : null, o = S ? S.origin : [0, 0, 0];
          if (v.u == null) throw new Error(`${c.name}: a via key needs u`);
          pos = { t: c.t0 + c.dur * v.u, tag: c.name };
          for (const [i, q] of ['x', 'y', 'z'].entries()) pos[q] = v[q] == null ? lerpAt(pos.t, q) : v[q] + o[i];
          if (v.f) pos.f = v.f; if (v.sy != null) pos.sy = v.sy;
        }
        for (const q of ['f', 'sx', 'sy']) if (pos[q] == null) pos[q] = lerpAt(pos.t, q);
        extra.push(pos);
      }
      if (D.arc) arcs.push({ t0: c.t0, t1: c.t1, h: typeof D.arc === 'object' ? D.arc[aspect] || 0 : D.arc });
    }
    const all = keys.concat(extra).sort((a, b) => a.t - b.t);
    for (let i = 1; i < all.length; i++) if (all[i].t - all[i - 1].t < 1e-3) throw new Error(`camera path ${aspect}: keys "${all[i - 1].tag}" and "${all[i].tag}" are at the same time`);
    const T = all.map((q) => q.t), fn = {};
    for (const q of ['x', 'y', 'z', 'sx', 'sy']) fn[q] = pchip(T, all.map((k) => k[q]));
    const lf = pchip(T, all.map((k) => Math.log(k.f)));
    return { keys: all, at: (t) => {
      const c = { x: fn.x(t), y: fn.y(t), z: fn.z(t), f: Math.exp(lf(t)), sx: fn.sx(t), sy: fn.sy(t) };
      for (const a of arcs) if (t > a.t0 && t < a.t1) { const s = Math.sin((Math.PI * (t - a.t0)) / (a.t1 - a.t0)); c.y += a.h * s * s; }
      return c;
    } };
  }
  camera(aspect, t) { return this.paths[aspect].at(t); }
  info() {
    return { fps: this.fps, frames: this.frames, duration: this.duration, warnings: this.warnings, clips: this.clips.map(({ def, ...c }) => c),
      sets: this.sets.map((s) => ({ id: s.id, origin: s.origin.map(Math.round), space: s.space, layers: s.layers.length, placeholder: !!s.placeholder })),
      keys: { d: this.paths.d.keys.map(({ cross, ...k }) => k), m: this.paths.m.keys.map(({ cross, ...k }) => k) } };
  }
  /**
   * check(world): fly both cameras and report what would look wrong: ghosts (a half-faded layer that covers more
   * than 3 % of the frame for more than 3 frames), missed doorways, backward flight, sudden changes of speed.
   */
  check(world) {
    const out = [...this.warnings];
    const used = this.portals.concat(this.sets.filter((s) => !s.entry.through && s.entry.from && s.entry.from.includes('.')).map((s) => this.portal(s.entry.from)));
    for (const aspect of ['d', 'm']) {
      const V = VIEW[aspect], half = [V.W / 2, V.H / 2], run = {};
      let prev = null, pv = null, speeds = [];
      for (let i = 0; i < this.frames; i++) {
        const t = i / this.fps, c = this.camera(aspect, t), clip = this.clips.find((q) => i >= q.f0 && i < q.f0 + q.n);
        if (prev) {
          const v = [c.x - prev.x, c.y - prev.y, c.z - prev.z];
          if (v[2] < -0.5) (run.back = run.back || []).push(t);
          if (pv) { const jerk = Math.hypot(v[0] - pv[0], v[1] - pv[1], v[2] - pv[2]); speeds.push([jerk, t, clip.name]); }
          for (const p of used) {
            const z = p.set.origin[2] + p.z;
            if (prev.z < z && c.z >= z) {
              // last frame in front of the wall: does the opening cover the frame when the wall is dropped (2 units)?
              const b = p.path().bb, w = (q, o, h) => o + ((q - h) * p.dist) / 1000, k = 2 / c.f;
              const need = [c.x - half[0] * k, c.y - half[1] * k, c.x + half[0] * k, c.y + half[1] * k], hav = [w(b[0], p.set.origin[0], 960), w(b[1], p.set.origin[1], 540), w(b[2], p.set.origin[0], 960), w(b[3], p.set.origin[1], 540)];
              if (need[0] < hav[0] || need[1] < hav[1] || need[2] > hav[2] || need[3] > hav[3]) out.push(`${aspect} ${t.toFixed(2)}s: the camera hits the wall beside "${p.set.id}.${p.name}" (camera ${c.x.toFixed(0)},${c.y.toFixed(0)}; opening x ${hav[0].toFixed(0)}..${hav[2].toFixed(0)} y ${hav[1].toFixed(0)}..${hav[3].toFixed(0)})`);
            }
          }
          // walls that are not a doorway on the way: is the camera inside the painted wall when it gets there?
          for (const S of this.sets) for (const L of S.layers) if (L.wall || L.hole) {
            const z = S.origin[2] + L.z; if (!(prev.z < z && c.z >= z) || used.some((p) => p.set === S && Math.abs(p.z - L.z) < 6)) continue;
            const u = (z - 3 - prev.z) / (c.z - prev.z), at = { ...c, x: K.lerp(prev.x, c.x, u), y: K.lerp(prev.y, c.y, u), z: z - 3 };
            if (world.coverage(S, L, aspect, t, at) > 0.02) out.push(`${aspect} ${t.toFixed(2)}s: the camera flies into the wall layer ${S.id}.${L.name}`);
          }
          pv = v;
        }
        for (const S of this.sets) for (const L of S.layers) {
          if (L.wall || L.hole) continue;
          const near = L.near || NEAR_, d = S.origin[2] + L.z - c.z, a = K.smooth(near, near * (L.fade || 2.6), d), key = S.id + '.' + L.name;
          if (a > 0.04 && a < 0.96 && world.coverage(S, L, aspect, t, c) > 0.03) (run[key] = run[key] || []).push(t);
        }
        prev = c;
      }
      // mountains must run past everything that can be seen of them; no single bare slope over a third of the picture
      const cut = [], bare = {};
      for (let i = 0; i < this.frames; i += 6) {
        const t = i / this.fps, q = world.probe(aspect, t);
        if (q.ridges.some((r) => r[0] > -4 || r[1] > -4)) cut.push(t);
        if (q.bare.share > 0.3) { const b = (bare[q.bare.name] = bare[q.bare.name] || { t: [], m: 0, at: 0 }); b.t.push(t); if (q.bare.share > b.m) { b.m = q.bare.share; b.at = t; } }
      }
      if (cut.length) out.push(`${aspect}: a mountain range of the backdrop ends inside the picture (${cut[0].toFixed(2)}s to ${cut[cut.length - 1].toFixed(2)}s)`);
      for (const n in bare) { const b = bare[n]; if (b.t.length > 1) out.push(`${aspect}: empty ground: ${n} is bare over ${Math.round(b.m * 100)} % of the picture at ${b.at.toFixed(2)}s (more than 30 % from ${b.t[0].toFixed(2)}s to ${b.t[b.t.length - 1].toFixed(2)}s); add K.foreground, a path or people, or lower the camera`); }
      for (const key in run) {
        const r = run[key]; if (r.length > 3) out.push(key === 'back' ? `${aspect}: the camera flies backwards for ${r.length} frames from ${r[0].toFixed(2)}s` : `${aspect}: layer ${key} is a see-through ghost for ${r.length} frames (${r[0].toFixed(2)}s to ${r[r.length - 1].toFixed(2)}s); steer so it has left the frame by then, or cross it faster`);
      }
      const med = speeds.map((q) => q[0]).sort((a, b) => a - b)[Math.floor(speeds.length * 0.9)] || 1;
      for (const [j, t, n] of speeds) if (j > 12 * Math.max(med, 0.5)) out.push(`${aspect}: sudden change of camera speed at ${t.toFixed(2)}s (${n})`);
    }
    return out;
  }
}
const NEAR_ = 45;
