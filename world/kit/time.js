// time.js — animation helpers. Every one is a pure function of time, so the film can be scrubbed backwards.
// t is always film time in seconds (env.t) unless said otherwise. phase is in cycles (0..1).
import { K } from './core.js';

const TAU = Math.PI * 2;
// position inside a repeating cycle, 0..1
K.loop = (t, period = 1, phase = 0) => { const v = t / period + phase; return v - Math.floor(v); };
// gentle sine, -amp..amp
K.sway = (t, period = 3, amp = 1, phase = 0) => amp * Math.sin(TAU * (t / period + phase));
// up-and-down float (a boat, a breathing chest): 0..amp, eased at both ends
K.bob = (t, period = 3, amp = 1, phase = 0) => amp * (0.5 - 0.5 * Math.cos(TAU * (t / period + phase)));
// irregular fire flicker, about 0.72..1. Same seed = same fire.
K.flicker = (t, seed = 1, speed = 1) => 0.72 + 0.28 * (0.6 * K.noise1(t * 3.1 * speed, seed) + 0.4 * K.noise1(t * 7.3 * speed, seed + 9));
// slow irregular drift, -amp..amp
K.wander = (t, seed = 1, period = 4, amp = 1) => amp * (K.noise1(t / period, seed) * 2 - 1);
// 0 → 1 between t0 and t1, eased; stays 0 before and 1 after
K.ramp = (t, t0, t1) => K.smooth(t0, t1, t);
// a gesture: rises over `a` seconds from t0, holds, falls over `a` seconds ending at t1
K.gesture = (t, t0, t1, a = 0.6) => K.smooth(t0, t0 + a, t) * (1 - K.smooth(t1 - a, t1, t));
// point at fraction u (0..1, by arc length) of a polyline/spline [[x,y],...] → {x, y, ang, len}
const tables = new WeakMap();
K.along = (pts, u) => {
  let T = tables.get(pts);
  if (!T) {
    const s = [], n = pts.length, at = (i) => pts[K.clamp(i, 0, n - 1)];
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < 12; j++) {
      const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), q = j / 12;
      const f = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * q + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * q * q + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * q * q * q);
      s.push([f(0), f(1)]);
    }
    s.push(pts[n - 1].slice(0, 2));
    const L = [0]; for (let i = 1; i < s.length; i++) L.push(L[i - 1] + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]));
    tables.set(pts, (T = { s, L }));
  }
  const len = T.L[T.L.length - 1], d = K.clamp(u) * len;
  let i = 1; while (i < T.L.length - 1 && T.L[i] < d) i++;
  const a = T.s[i - 1], b = T.s[i], q = K.clamp((d - T.L[i - 1]) / (T.L[i] - T.L[i - 1] || 1));
  return { x: K.lerp(a[0], b[0], q), y: K.lerp(a[1], b[1], q), ang: Math.atan2(b[1] - a[1], b[0] - a[0]), len };
};
// something moving along pts at `speed` local px per second, at pts[0] when t = t0 → {x, y, ang, u, dist}
K.travel = (pts, t, speed, t0 = 0) => { const len = K.along(pts, 0).len, dist = (t - t0) * speed; return { ...K.along(pts, dist / len), u: dist / len, dist }; };
