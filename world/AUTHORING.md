# Drawing a place for the film

This is the contract for `sets/NN_id.js`. `sets/demo/` holds three complete examples (outdoors, a room, night).

## 1. The file

```js
import { K, PAL } from '../kit/index.js';

export default function (S) {
  const hill = [[-1500, 850], [600, 776], [1800, 792], [3400, 860]];
  S.layer(1000, 'people', (ctx, P, env) => {
    K.ground(ctx, P, hill, 0, '#8FD24E', { color2: '#4FAA49' });
    K.person(ctx, P, 1100, 806, 130, K.cast('elder', { pose: 'listen' }));
  });
  S.shot('d', 'in',   { x: 0, y: -170, z: -1300 });
  S.shot('d', 'hero', { at: [1100, 742], z: 1000, h: 130, size: 0.3, screen: [0.64, 0.6] });
  S.shot('d', 'out',  { x: 160, y: -240, z: 1500 });
  S.shot('m', 'in',   { x: 0, y: -190, z: -1300 });
  S.shot('m', 'hero', { at: [1100, 742], z: 1000, h: 130, size: 0.18, screen: [0.5, 0.42], sy: -0.08 });
  S.shot('m', 'out',  { x: 160, y: -250, z: 1500 });
}
```

The file name gives the id: `01_church.js` is the set `church`. The id must be in `film/timeline.js`. Nothing else needs
registering. Do not edit the timeline; ask the director for a different position or duration.
For a trial or a variant, put a file of the same name in `world/out/NAME/` (import from `'../../kit/index.js'`) and add `--sets world/out/NAME` to any command.

## 2. Coordinates

- Each layer is a **1920x1080 picture** seen by the set's home camera (x 0, y 0, z 0, focal length 1000). Draw in those
  pixels ("home px"). y points **down**. The horizon (eye height) is y 540.
- `z` is how far the layer is from the home camera. Home point (X, Y) on a layer at depth z is the set-local point
  `((X - 960) * z / 1000, (Y - 540) * z / 1000, z)`. Cameras use these set-local units.
- On screen, 1 home px of a layer is `z / (z - cam.z)` px at 1080p with f 1000.
- The camera flies toward **+z**. Larger z is farther away.

## 3. Layers

`S.layer(z, name, draw, opts)`. Layers are drawn far to near; equal z keeps the order in the file. Names are unique.

| opts | meaning |
| --- | --- |
| `dist` | Distance at which the picture is 1:1, if not `z`. Required when z < 200 (travel art before the set). |
| `wall: true` | A house front or other wall the camera goes through. It never fades. |
| `hole: () => Path2D` | A wall with an opening (a window). Everything beyond is only drawn inside the opening. |
| `near`, `fade` | The layer fades out between `near * fade` and `near` units from the camera (45 and 2.6). |
| `haze` | Multiplier for distance haze (1). |
| `lit: false` | Firelight does not touch this layer. |
| `keep` | 0 to 1: how much of its own colour the layer keeps at night. People already keep 0.6. |
| `when: (env) => bool` | Draw only when true. Switching it while the layer is in view makes it pop. |

**Depth budget.** Use z 200 to about 5000. Beyond that is the shared backdrop (sky, clouds, sun, moon, stars, mountains, far
hills): do not draw your own. By day the mountains are one long joined range; towards night they ease into separate rounded ones. The timeline's `look` changes it per scene: `{ mountains, hills }` (height factors), `mint` (0 to 1: blue-green far hills, for
a bay view; without it the hills are yellow-green by day), `sun`, `moon`. A good set has 6 to 11 layers, for example 4500, 3300, 2100, 1300, 1000 (people), 880, 700, 500.
A layer costs time for every shape on screen, so keep small repeated things simple.

**Ground.** The set is first seen from 9500 units away, so the ground must fill the frame. `K.ground` does this: it runs on
flat past the first and last ridge point and down past the frame. Give ridges points from about x -1500 to 3400. Water and
any ground you draw by hand must reach about x ±6000. Every group of near bushes needs a ground layer to stand on, because the camera
often sees it from above.
A set normally fades in between 12500 and 9500 units. A place without a section (home) lies in open view behind the stop before it, so it
never fades: it is painted solid and rises from behind the hills in front of it between 12500 and 7300 units (`RISE` in `kit/world.js`).
Painting starts at 11000 units (`RISE_DRAW`): there the far hill of the stop before it must still hide it completely.

**Exit lane.** The camera leaves through the set. Keep a clear way out: at the `out` shot and beyond, the camera should be
at least 100 units above the ridges it crosses (y at least 100 less than theirs), or on a path between tall things. Large near objects
should slide off an edge of the frame. No half-faded layer may cover the people for more than about 3 frames; `check` finds
these. It also reports a backdrop mountain range that ends inside the picture (seen through doors and windows too) and *empty ground*: one ground layer that shows
nothing but itself over more than 30 % of the picture. The cure for that is `K.foreground`, a path, people, or a lower camera on arrival. A road, path or patches drawn in the ground's own `inner` do not count: the check still calls that ground bare. If the picture shows them, the warning can be left; a `K.ribbon` or `K.road` drawn after `K.ground` does count. A layer that goes out of frame below the camera can use a smaller `near` (16 to 20) so that it does not fade early.

**Travel art** on the way into your set goes in your file, on layers with z below 0 and `dist`:
`S.layer(-1800, 'road', draw, { dist: 1000 })` stands 1800 units before the set and is 1:1 at 1000 units.

## 4. What a draw function receives

`draw(ctx, P, env)`. `ctx` is already in home px. Leave it as you found it (`save`, `restore`).

| env | meaning |
| --- | --- |
| `t` | film time in seconds. Use it for all movement. |
| `p`, `s` | progress of your section 0 to 1; seconds since it began (negative before) |
| `into`, `away` | progress 0 to 1 of the travel before and after your section |
| `night`, `lamp` | 0 to 1: how dark it is; how strongly lamps show |
| `aspect`, `cam`, `k`, `res`, `W`, `H` | `'d'` or `'m'`; the camera (world); device px per home px; output scale and size |
| `view`, `vis(x, y, r)` | visible rectangle `{x0,y0,x1,y1}` in home px; is this circle in view? |

## 5. Shots

`S.shot(aspect, name, camera, u)`. Define `in`, `hero` and `out` for both `d` and `m`. Without them a default is used.

- `in` is the camera when your clip begins (u 0), `hero` the main picture (u .36), `out` when it ends (u 1).
  Between hero and u .74 the camera drifts slowly by itself (`hold`; define your own if needed). The hero still is u .55.
- u is optional and must increase from shot to shot. Other names are allowed if you give u.
- z must increase from `in` to `out`, or the camera flies backwards.
- A camera is `{ x, y, z, f, sx, sy }` in set-local units (f 1000). `sy` moves the horizon by a share of the
  frame height without distortion (negative is up); it is useful in 9:16.
- Or describe the picture: `{ at: [X, Y], z, h, size, screen: [u, v], f, sy, dist }` puts home point `at` of the layer at depth `z`
  at screen fraction `screen`, so that something `h` home px tall fills `size` of the frame height. `mag` replaces `h` and `size`
  (magnification against home px). `K.frameOn(request, aspect)` returns the same camera, and
  `K.project(cam, [X, Y], z, dist, aspect)` returns `{u, v, mag}`.

Composition: in 16:9 the subject is at 58 to 70 % of the width, the left 40 % is calm, and people are 22 to 40 % of the height. In 9:16 the
subject is in the upper 55 % and the bottom 40 % is calm. Check with `--guides`.

## 6. Doors, windows and rooms

A room is its own set. The timeline says `{ id: 'table', through: 'mai.door' }`.

**House with a door.** Draw the front on a layer with `{ wall: true }`, without a door of its own, then
`S.portal('door', { z, path: () => K.archPath(1210, 793, 70, 140), at: [1210, 728] })`. `z` is the wall's z, `path` the opening in home px and
`at` the point the camera flies through. The room is painted into the opening for you, a little darker (`dim`, default 0.42).
From far away the opening comes into sight together with the house around it.
Make the opening at least about 60 home px wide at z 1000. Put ground in front of the door on a nearer layer. Your `out` shot
must stop before the wall, near door height.

**Room.** The room's home camera stands in the doorway, so local z 0 is the wall you came through. Set `S.haze = 0`. Draw the back
wall with `K.wall(ctx, P, { hole })` and pass the same path function as `hole` in the layer options. Add `S.portal('window', { z, path, at })`
if the camera leaves by it; the next set is then `from: 'table.window'`. The floor is a `K.ground`. Near furniture must not stand
in the line from the door to the hero shot, or from there to the window.

## 7. Time of day, glowing things and lights

Write every colour as it looks in **daylight**. Colours set on `ctx` or passed to `P` are changed for the time of day and distance
while they are painted. Use `#rgb`, `#rrggbb` or `rgba(r,g,b,a)`; other forms are an error. Names: `morning midday
afternoon golden dusk night deepNight` (0 to 6). Check with `--tod`.

- `K.emissive(() => { ... })`, or `P.fill(ctx, path, color, { emissive: true })`: fire, lamp glass, lit windows. Not graded.
  Multiply its alpha by `env.lamp` if it should be off by day.
- `K.keep(k, () => { ... })`: keeps k of its colour at night.
- `S.light(name, { at: [X, Y], z, r, color, power, glow, relight, flicker, always, when, dist })`. `r` is the reach in world units (300).
  `at` may be a function of `env`. Lights follow the time of day; `always: true` keeps one on. `flicker: false` is steady.
  - `relight: true` paints layers within reach again in warm light. Use it for **one** campfire per set: it costs an extra paint per layer.
    In the pool, leaves and grass turn amber; walls and people keep their own colour. People within 1.7 * r get a warm edge on the side of the fire by themselves
    (not with `flat` or their own `glow`; the option `edge` of the light, 0 to 1, sets its strength, 0 = off).
  - Without it, a light is a cheap warm glow over what is behind it. Use this for lanterns and windows.
  - The pool and the glow fade to nothing by themselves. Do not draw discs or rings of light over them: their edges show.

## 8. Movement

The viewer can scroll backwards, so movement must be a pure function of `env.t` (or `p`, `s`). Keep no state between frames.

**Two clocks.** `env.t` counts from the start of the film: use it for what repeats (breathing, water, fire, `t: env.t`). For something that happens once,
count from the start of your section with `env.s`: `K.gesture(env.s, 1, 3)`. With `env.t` it would happen in the first seconds of the film, far from your set. The hero still is at `env.s` = .55 of the section, 3.85 for 7 s.

| helper | result |
| --- | --- |
| `K.sway(t, period, amp, phase)` | sine, -amp to amp |
| `K.bob(t, period, amp, phase)` | 0 to amp and back |
| `K.wander(t, seed, period, amp)` | slow irregular drift |
| `K.flicker(t, seed, speed)` | fire brightness, .72 to 1 |
| `K.loop(t, period, phase)` | 0 to 1, repeating |
| `K.ramp(t, t0, t1)` | 0 to 1 once |
| `K.gesture(t, t0, t1, a)` | rises for a seconds, holds, falls |
| `K.along(pts, u)` | point on a curve: `{x, y, ang, len}`. Define pts outside the draw function. |
| `K.travel(pts, t, speed, t0)` | something moving along pts: `{x, y, ang, u, dist}` |

People move through `t`, `headTurn`, `K.blend` and `K.act` (section 10): `K.cast('curly', { t: env.t, headTurn: 42 + 40 * K.gesture(env.s, 1, 3, 0.6) })`.

## 9. Painting

`P.fill(ctx, path, color, opts)` fills a `Path2D` with textured paint. opts: `inner(ctx)` (paint clipped to the shape), `grad: {c, x0, y0, x1, y1}`,
`alpha`, `mottle` (.35), `mottlePx`, `streak` (0), `streakPx`, `rot` (streak angle), `grain` (1), `flat`, `rule`, `emissive`.
`P.blob(ctx, x, y, rx, ry, color, alpha, rot)` is a soft patch,
`P.glow(ctx, x, y, rx, ry, color, alpha, pow)` a round light without any edge (pow 2 wide, 3 closer to the middle; use it inside `K.emissive` for everything that shines in the dark, because the rim of a blob, and of course of a flat disc, shows there) and `P.wash(ctx, x0, y0, x1, y1, color, a0, a1)` a gradient over the current clip; use both
inside `inner`. `P.line(ctx, pts, color, width, alpha, closed)`. `P.px(ctx)` is device px per unit.

Shapes (return `Path2D`): `K.spline(pts, closed, tension)`, `K.splineTo(path, pts, tension)`, `K.roundPoly(pts, r)`, `K.blob(cx, cy, rx, ry, n, irregularity, seed, rot)`,
`K.taper(pts, maxWidth, pow, startWidth)`, `K.archPath(x, y, w, h)`, `K.rectPath(x, y, w, h, r)` (x, y = bottom centre). `K.capsule(path, x0, y0, r0, x1, y1, r1)` adds to a path.

Numbers and colour: `K.rng(seed)` gives `r()`, `r.range(a, b)`, `r.int(a, b)`, `r.pick(list)`, `r.sign()`. `K.hash(i, j, seed)`, `K.noise1(x, seed)`, `K.noise2(x, y, seed)`,
`K.seedOf(any)`, `K.clamp(v, a, b)`, `K.lerp(a, b, t)`, `K.smooth(a, b, v)`, `K.ease(t)`, `K.rad(deg)`, `K.mix(a, b, t)`, `K.rgba(color, a)`, `K.light(color, t)`, `K.dark(color, t)`.
`PAL` holds the named colours (`kit/palette.js`).

## 10. Things to place

(x, y) is the point on the ground, bottom middle, unless shown. Almost everything takes `seed`. `t: env.t` makes a thing move; without it, it stands still.
Sheets that show every builder: `node world/render.mjs gallery --page env_land` (land and water), `env_plants`, `env_village`, `env_lane`, `env_interior`,
`env_props`, `env_tea`, `env_night` (add `--tod night`). The gallery files are also examples of the calls. `sets/demo/00_demo_village.js` is a complete place.

**Land** (`kit/land.js`, `kit/brush.js`)

| function | options |
| --- | --- |
| `K.ground(ctx, P, ridge, bottom, color, o)` | color2 depth brush (1; dabbed patches, 0 = none) light shade (their colours) brushSize inner extend mottle mottlePx streak grain rot. `extend: false` makes an island down to `bottom`; otherwise `bottom` is ignored. A ridge that moves from frame to frame needs `brush: 0`. The brush patches are placed from `seed`, which defaults to the colour: a ground whose `color` changes over time (a `K.mix` with `env.away`, `env.into` or the time of day) must pass a fixed `seed`, or its patches change place on every frame. |
| `K.ridgeY(ridge, x)` | height of a ridge at x, to stand things on it |
| `K.hillMarks(ctx, P, ridge, o)` | strokes, clumps, grass, trees scattered over a slope, endless in x. Call it after `K.ground`. Chance per cell, 0 to 1: scallop (.6) mound (.5) tuft (.6) tree bush rock flower (0). Also depth (reach under the ridge, 200) cell (150) size (1) color light treeH [min, max] treeColor avoid (x, y) => bool |
| `K.scallop(ctx, x, y, size, color, o)`, `K.mound(ctx, x, y, w, color, alpha)` | single marks. scallop: dir n rot alpha thick |
| `K.road(ctx, P, [[x, y, width], ...], o)` | color grass (true). Winding, narrower with distance. To end it behind a crest, draw it in the ground's `inner` and start above the ridge. |
| `K.ribbon(ctx, P, [[x, y, width], ...], color)` | a plain path |
| `K.cliff(ctx, P, [[x, y, height], ...], o)` | mauve rock face that hangs down from these points. color dark light extend |
| `K.rock(ctx, P, x, y, w, h, seed, o)`, `K.rocks(ctx, P, x, y, w, seed, o)` | one slab with 2 or 3 broad planes (4 forms by seed); a group of three. color light dark shadow grass |
| `K.sponge(ctx, P, x, y, rx, ry, color, alpha, o)` | one sponge patch, for use inside `inner`. rot seed kind ('sponge', 'dry') |

**Water** (`kit/water.js`)

| function | options |
| --- | --- |
| `K.bay(ctx, P, outline, o)` | closed waterline [[x, y, w], ...]; w (optional) makes the beach wider there. Run it out to about x -2600 where the water leaves the picture. t beach (60, 0 = none) shallow (44) far (width of far bands, .25) ripples (1) sand sandShade rim color deep |
| `K.river(ctx, P, far, near, o)` | two waterlines, left to right; runs on to both sides. Give points from about x -600 to 2500. As bay, and bank (colour, or null) bankH, marks (true: small beaches, stones and grass break both banks), size (of these marks, 1) |
| `K.wade(ctx, P, x, y, w, draw, o)` | draws a person or thing standing in water: cut at y, with rings w wide and a reflection. `draw` places the person with the feet below y. t reflect |
| `K.rings(ctx, x, y, rx, t, o)` | rings only. alpha flat color |
| `K.bridge(ctx, P, x, y, w, h, o)` | (x, y) = left foot at the water, w = between the feet. A ramp of .34 w runs into the bank at each end, so it must lie over both banks. arches (2) road (colour of the way over it, or false) color shade lip marks (true: stones and bushes at the ends) t. `K.bridgeY(x, y, w, h, X)` gives the height of the way, ramps included. Example with a road: `gallery/env_land.js` |
| `K.boat(ctx, P, x, y, w, o)` | t people (1) sail color |

**Plants** (`kit/plants.js`)

| function | options |
| --- | --- |
| `K.teardrop(ctx, P, x, y, h, o)` | shape ('single' 'fat' 'lean' 'drop' 'smooth' 'tall' 'cluster'; by seed if left out) slim (narrow cypress) color light dark trunk lean widthK trunkK marks (false = plain) flip shadow |
| `K.treeGroup(ctx, P, x, y, h, o)` | n (2) upright trees of different shapes that overlap |
| `K.roundTree(ctx, P, x, y, h, o)` | shape ('dome', 'flat', 'cloud') color light dark trunk trunkDark tilt widthK flip shadow |
| `K.shadeTree(ctx, P, x, y, h, o)` | the very big tree: one lobed crown. widthK (1.5) color trunk shade (1) roots flip |
| `K.canopy(ctx, P, x0, x1, y, drop, o)` | leaves that frame the top of a shot, on a near layer: one solid mass that goes up without end. y = above the frame, drop = reach down. t color branch fall (u) => share |
| `K.leaves(ctx, P, cx, cy, w, h, o)` | one mass of leaves. shape color light dark flip tilt flecks |
| `K.bush(ctx, P, x, y, w, h, o)` | color light dark n |
| `K.fgBush(ctx, P, x, y, w, h, o)` | dark foreground bush. Its foot is uneven and the ground shows between its leaves there, about .1 h below y in the middle and level with y at the ends, so it needs no grass in front of it; skirt .15 or more gives the old plain foot, for a bush whose foot is out of the picture. kind ('blades', 'lobes') color light dark flowers flower blades bladesBack dots skirt t |
| `K.foreground(ctx, P, ridge, o)` | a ready-made near layer, ground included, endless in x: rows of bushes, grass, flowers and rocks that go on down to the edge of the picture. Use it wherever the lower part of a frame would be a plain slope. size (height of the nearest bushes, 170; about .12 of the frame on screen looks right) depth (2.2 size) rows (3) density (1) color color2 (ground) bush flowers (.6) rocks (.35) path [x at the ridge, width there, drift] pathColor (colour of that path; default: the pale path colour with a little of the ground in it. Pass it when the path must match a `K.road` in the next layer) clear [[x0, x1], ...] (only low plants there, so people behind stay visible) seed t. See `gallery/env_ground.js` |
| `K.grass(ctx, P, x, y, w, h, o)` | a clump of soft blades. n colors t lean width alpha |
| `K.reeds(ctx, P, x, y, h, o)` | n spread lean colors flower flowerP |
| `K.tuft(ctx, x, y, h, color, o)`, `K.star(ctx, x, y, r, o)` | n alpha; color n alpha |

**Tea** (`kit/tea.js`)

| function | options |
| --- | --- |
| `K.teaTerraces(ctx, P, ridge, o)` | a slope of rows, far to near, ground included. rows (12) first (14) gap (22) grow (1.14) fill (.82) path (every n-th gap is a footpath, 4; 0 = none) wave (10) color color2 colors gaps x0 x1 t. The slope goes from light at the crest to deep green at its foot. Below the last row more rows follow to the edge of the picture (`down: false` stops them). |
| `K.teaRowsAt(ridge, o)` | the same rows as a list `[{ y(x), h, gap }]` with the same o. A person who picks in row i stands at `rows[i].y(x) - rows[i].h * .5` and is drawn on a layer behind a `K.teaRow`. |
| `K.teaRow(ctx, P, yAt, h, o)` | one long hedge with an uneven top. gaps (.5: chance of an opening every 10 h). yAt is a function of x or a ridge. x0 x1 colors [base, shade, light, dark] shadow detail t. Use it for the near row in front of people. |

**Buildings** (`kit/buildings.js`). `kit: 'tano'` or `'mai'` (teal doors, teal and cream cloth). Windows light up by themselves in the evening.

| function | options |
| --- | --- |
| `K.village(ctx, P, x, y, o)` | (x, y) = foot of the first row, at the low end. rows (6) rowH (62) stepX (95) xEnd scale dir (1, or -1 climbs to the left) ridge (keeps houses under the hill line) gap (.3) bushes (.5) kit lit (.55) green greenDark. Pass `vis: env.vis`. |
| `K.town(ctx, P, x, y, w, o)` | small far town. n ridge color roof |
| `K.house(ctx, P, x, y, w, h, o)` | (x, y) = bottom left. color shade light roof roofH door ('arch', 'rect', null) doorX doorW doorH doorC windows [[u, v]] winSize windowC arches [[u, v, w, h]] side slant patches lit inner. Up to about 300 px tall on screen. |
| `K.heroHouse(ctx, P, x, y, w, h, o)` | (x, y) = bottom left. The house for near shots. door ('plank', 'open' = dark inside, lit at night, people can stand in it, 'portal' = frame only, null) doorX (.62) doorW (.3 of h) doorH (.6 of h) steps (2) windows [[u, v, w, h, 'arch' or 'rect']] shutters side (width of the shaded side; minus = left) awning line [u0, u1, n] (washing) jug pot jar bush beams shadow (colour) color shade roof lit kit colors t |
| `K.heroDoor(x, y, w, h, o)` | the door of that house for the same o: `{x, y, w, h}`. For a portal: `path: () => K.archPath(d.x, d.y, d.w, d.h)`, `at: [d.x, d.y - d.h * .48]` |
| `K.halfHouse(ctx, P, x, y, w, h, o)` | (x, y) = bottom left. House being built. wall (.42) |
| `K.lane(S, o)` | call it in the set function, not in a layer. Adds one layer per depth with houses on both sides and the road. z [far .. near] y (foot of the nearest pair, 850) x (960) gap (300) w (520) h (400) kit road cloths name. Returns the doors, far to near: `[{ z, y, k, left: {x, y, w, h}, right }]`; k is the scale for people there. Add people on a layer with the same z, after the call. |
| `K.awning(ctx, P, x, y, w, d, o)` | (x, y) = middle of the front edge. kit colors posts (height) stripes t |
| `K.cloth(ctx, P, x, y, w, h, o)`, `K.clothLine(ctx, P, x0, y0, x1, y1, o)` | (x, y) = top left: color stripe bands t; n h colors sag t |

**Rooms** (`kit/interiors.js`)

| function | options |
| --- | --- |
| `K.wall(ctx, P, o)` | color shade hole reveal bricks (1) beams [[x0, x1], ...] (big pale diagonals) slant skirt {y, h, color} inner |
| `K.windowFrame(ctx, P, x, y, w, h, o)` | round `K.rectPath(x, y, w, h)`. curtain (colour or null) curtainSide (-1, 1, 0 = both) cross sill thick color t. Curtains cover about a sixth of the opening on each side. |
| `K.floor(ctx, P, y, o)`, `K.ceiling(ctx, P, y, o)` | y = where they meet the wall. tiles vx horizon color color2; n gap vx horizon color |
| `K.rug(ctx, P, x, y, w, d, o)` | (x, y) = middle. round color band stripe |
| `K.lowTable(ctx, P, x, y, w, d, h, o)` | (x, y) = middle of the front edge on the floor, d = depth as seen, h = legs. round cloth color. `K.tableTop(x, y, w, d, h, u, v)` gives a point on top: u -1 to 1, v 0 (back) to 1 (front) |
| `K.cushion(ctx, P, x, y, w, h, o)` | color stripe stack |
| `K.niche(ctx, P, x, y, w, h, o)` | color lamp (0 to 1, or true = in the evening) |
| `K.shelf(ctx, P, x, y, w, o)` | (x, y) = middle of the top. things [[name, scale, options], ...] color |
| `K.hangLamp(ctx, P, x, y, s, o)` | (x, y) = top of the lamp; the cord runs up. on cord color t |
| `K.lightRay(ctx, P, [4 points], alpha, color)`, `K.dust(ctx, x, y, w, h, t, o)` | window light, first two points at the window; dust in it: n size alpha |

**Props** (`kit/props.js`): `K.props.NAME(ctx, P, x, y, s, o)`. Sizes are for s 1. A standing person of height h suits s = h / 200 or a little more.

| name | options |
| --- | --- |
| `jug` (30 x 42) | color rot flip clear (glass, with water 0 to 1) |
| `cup` (12 x 16), `glass` (13 x 17) | color; level t stir |
| `pour` | jug and glass in one; (x, y) = foot of the glass. t, t0, t1 (seconds on one clock, about 6 s long: pass `t: env.s` and t0, t1 from the start of your section) from to (water level) color clear flip. `K.pourHand(x, y, s, o)` gives the grip `{x, y, ang}` for a hand, `K.pourState(o)` the state. |
| `plate` (50 wide) | food 'bread' 'berries' 'fruit' 'dates' 'cakes' null; color |
| `kettle` (36 x 38) | color steam t |
| `pot` (28 x 32), `plantPot` (40 x 52) | color |
| `bench` (70 x 20) | w h color cloth |
| `basket` (32 x 20) | fill 'tea' 'bread' 'fruit' handle color |
| `tray` (64 wide) | tea leaves, dry 0 to 1 |
| `book` (51 x 28), `closedBook` (25 x 32) | color rot; flat color band |
| `bookStand` (52 x 76) | closed book on a cloth-covered stand. open cloth cloth2 t color band |
| `tablet` (30 x 40), `phone` (12 x 23), `notebook` (24 x 32), `paper` | (x, y) = middle. color rot; phone back; notebook open pen; paper skew ink |
| `laptop` (45 x 35) | back (lid to the viewer) color |
| `drum` (34 x 46) | color rot |
| `sheep` (30 x 26) | goat color face dir graze (0, 1) t |
| `car` (58 x 27) | red pick-up. dir t dust color |
| `bricks` (60 x 24), `timber` (75 x 15) | cols rows; n |
| `beam(ctx, P, x0, y0, x1, y1, w, o)` | one timber between two points. color |
| `lantern` (14 x 26) | (x, y) = where it hangs from. t |
| `campfire` (100 x 90) | t size (1) sparks smoke glow. Use `glow: false` with an `S.light`. |

`K.smoke(ctx, P, x, y, h, t, o)`: w alpha color. `K.sparks(ctx, x, y, t, o)`: n h w size period.
`K.textBars(ctx, x, y, w, rows, gap, h, color, seed)`: writing as small bars; the only "text" allowed.

**Story motif and night**

| function | options |
| --- | --- |
| `K.storyStorm(ctx, P, x, y, s, o)` | flat plum storm cloud with rain over a boat, 220 x 230. (x, y) = waterline. t show (0 to 1, it grows in) rain boat waves color light |
| `K.hillLights(ctx, P, ridge, o)` | groups of tiny lit houses on a far slope; the lights show only in the evening. spacing (420) chance (.6) n [4, 14] spread [60, 18] depth [16, 120] size (2.4) houses (true: little dark blocks that appear with the evening too; `'day'` shows them by day; false = lights only) glow amount x0 x1 t |

**Cost** at 1920x1080, one browser, texture on: ground 85 ms, village that fills the frame 250, tea terraces that fill the frame 430, `K.foreground` over the lower 40 % 300, hero house at 4x 110,
shade tree 65, canopy 50, river 130, bridge 60, campfire 35. The demo village's main picture takes about 1450 ms (backdrop 640). Its arrival, with three foreground layers in view, takes 3100: use one or two.
Do not stack two full-frame tea slopes; let the front one cover the back one's lower rows and give the back one fewer rows.

**People.** `K.person(ctx, P, x, y, h, o)`. (x, y) is the point on the ground. h is the standing height of an ADULT at that place, also for people who sit; children make
themselves smaller. Start from the cast and add options: `K.person(ctx, P, 400, 0, 300, K.cast('plum', { pose: 'sit+talk', t: env.t, shadow: '#A87A48' }))`.
A wrong name for a person, pose, arm set, expression, prop, group or age throws and lists the right ones. See them all with `gallery --page cast`, `poses`, `sit` (every arm set on people who sit or kneel), `faces`, `groups`, and `night --tod night`.

*Cast* (`cast.js`, `K.cast(name, extra)`):

| group | names |
| --- | --- |
| tano (rose, plum) | `elder` old, bald, grey beard. `curly` long curly hair, spiral pendant. `scarf` rose headscarf. `plum` full dark beard, hair combed back. `youth`, `baldPlum`, `grandma`, `wrap` (woman, head wrap), `tanoGirl`, `tanoBoy` |
| mai (teal) | `maiWoman` grey streak, round glasses. `maiMan` bearded. `maiElder` big white moustache, teal cap. `maiDark` long beard, pendant. `maiGirl` |
| jima (ochre) | `jima` young man. `jimaDrummer` tall cap. `jimaWoman` head wrap |
| talu (dusty blue) | `talu` woman. `taluMan` cap, long beard |

`K.extra(group, seed, { who, ...options })` gives a varied person who is the same for the same seed. `who`: man woman oldMan oldWoman youth boy girl; left out, a mix of adults and youths.

*View.* `view`: `'q'` three-quarter (default), `'side'` true profile, `'back'`. `dir`: 1 looks right, -1 left. `headTurn`: degrees the head is turned, apart from the body:
0 at the viewer, 42 three-quarter, 90 profile, 180 back of the head, negative to the other side. It may change with time. Best: within 60 of the body (42, 90, 180); from about 95 to 135 little of the face shows.
`headTilt` (+ = nods forward) and `lean` (+ = forward) are degrees ADDED to the pose. `look`: where the pupils go, -1 to 1 (.45).

*Pose.* `pose` is a name, `'legs+arms'`, an object or a blend. In `'sit+talk'` the legs come from the first and the arms and face from the second.

| legs | |
| --- | --- |
| `stand` `step` `walk` `dance` | on their feet. `walk` alone is one frozen stride; use `K.act.walk` |
| `sit` | cross-legged; hands together. `sitRest`: hands on the knees. `cushion: true` or a colour puts a cushion under them |
| `bench` | on a seat you draw yourself: `seat` = its height in 1/200 of h (46) |
| `kneel` (sits on the heels, prays) `kneelUp` (upright on both knees) `crouch` (one knee down, to a child) | |
| `wade` | waist-deep in water; y is the water line. `depth` + = deeper (figure units), `ripples: false` hides the rings |

Whole poses: `listen` (standing, hands together), `back`, `kneel`, `sit`, `sitRest`, `pick` (tea). For a baptism use `K.baptism` below.

An arm that has nothing to do hangs down on a standing person and rests on the knee or in the lap of one who sits or kneels. So every arm set works on every kind of legs.
Standing people in `rest` differ a little by `seed`.

| arms (each is also a pose, standing) | |
| --- | --- |
| free | `rest` `clasp` `cross` `hips` `lap` `heart` `think` |
| speaking | `talk` `explain` `point` `pointUp` `wave` `welcome` `offer`; `teach`: a book in one hand, the other hand speaks (prop `bookOpen` or `book`) |
| prayer, joy | `pray` `worship` `cheer` `clap` |
| each other | `embrace` (both in `side`, face to face); `shoulder` reaches out only and touches nobody: use `K.armRound` |
| with a prop | `hold` (tablet, book) `tap` (points at a tablet) `phone` `cup` `drink` `pour` `carry` `hipCarry` `headCarry` (basket) `lantern` `drum` `pick`. The pose does not bring the prop: also pass `prop`. |

*Change an arm.* `armF` and `armB` (as options, or in `poseOverride`). In `q` and `back`, F is the arm on the right of the picture and B on the left; in `side`, F is the near arm. With `dir: -1` this mirrors.
`{ a: [upper, fore] }`: degrees, 0 down, 90 level, 180 up; away from the body in `q` and `back`, forward in `side`. `{ to: [x, y] }`: hand target in figure units from the middle of the shoulder line.
`{ at: [X, Y] }`: hand target in layer px, for a cup, a tablet or a shoulder. Also `hand` (open spread relaxed point hold fist grip edge pray none; grip closes round something, edge is a flat hand seen from its side), `handAng` (degrees, 0 = forward, 90 = down), `bend` 1 or -1, `reach` (arm length; `[upper, fore]` with `a`), `front` (true = over the body),
`under` (true = in the back view the body hides this arm; the default for `to` and `at`), `idle: true` (hangs, or lies in the lap).
An arm shortens a little to look natural and stops at full stretch, so stand people near enough. `arms: 'name'` or `{ armB, armF }` replaces both. `poseOverride` may also set `legs lean headTilt headTurn look expr propAt propRot propHand`; its values REPLACE the pose's.

`K.personAt(x, y, h, o)` gives `handF handB wristF wristB shoulderF shoulderB head chest hip knee` as `[x, y]` in layer px, `scale`, and `spout` with `prop: 'jug'`:

```js
const cup = K.personAt(500, 0, 300, K.cast('jima', { pose: 'cup' })).handF;                     // a point on one person ...
K.person(ctx, P, 640, 0, 300, K.cast('elder', { dir: -1, armF: { at: cup, hand: 'grip' } }));   // ... as the target for another
```

*Two people who touch.* These draw both people, in the right order. Do not build them from single figures: an arm that goes behind somebody cannot be drawn in one piece.

| | |
| --- | --- |
| `K.armRound(ctx, P, x, y, h, a, b, o)` | a stands at (x, y) with an arm round the shoulders of b beside him. a, b = person options, `view` q or back, standing. o: `side` (1: b on the right, -1 left) `gap` (px between them, .255 h) `dy` or `y2` (ground of b) `both` (b's arm is round a too). For two adults or youths, not for a small child. |
| `K.baptism(ctx, P, x, y, h, o)` | (x, y) = water line under the one who is baptized. o: `a` (who baptizes, stands on the right) `b` (who is baptized, bare-headed: `headwear: null`) `u` (0 standing together, 1 leaning back to the water) `dir` (-1 mirrors) `t water` (ripple colour) `drops aMore bMore` (options that replace the helper's own). It draws its own ripples; draw the water first. |

```js
K.armRound(ctx, P, 440, 0, 300, K.cast('elder'), K.cast('youth'));
K.baptism(ctx, P, 900, 0, 430, { a: K.cast('plum'), b: K.cast('taluMan', { headwear: null }), u: K.smooth(2, 5, env.s), t: env.t });
```

*Movement* (all pure functions of t). Pass `t: env.t` for breathing and blinking; `blink: 0` keeps the eyes open. `talking: true` moves the mouth; it needs an open mouth (`expr: 'talk'`).

| | |
| --- | --- |
| `K.blend(a, b, u)` | a pose u (0 to 1) of the way from a to b. Keep both in the same `view` and on the same legs (`'sit'` to `'sit+talk'`). Only `stand step walk dance` mix; any other change of legs throws, because the body would tear. To show somebody sitting down or getting up, look away between the two poses. |
| `K.poseKeys([[t0, pose], [t1, pose], ...], t)` | eased from key to key; the same limit |
| `K.act.walk(dist, h, o)` | walk cycle driven by distance: move x by `dist` px and the feet hold the ground. For a child pass h * .62. o: `phase cycle arms view` |
| `K.act.walkInPlace(t, o)` | o: `period` and the above |
| `K.act.wave(t, o)` | o: `period phase pose` (legs) |
| `K.act.talk(t, o)` | moving hands. o: `seed legs two` (both hands) |
| `K.act.clap` `cheer` `drum` `(t, o)` | o: `period phase legs` |
| `K.act.dance` `pick` `(t, o)` | o: `period phase` |
| `K.act.nod(t, o)` | o: `period base pose` |
| `K.act.pour(u, o)` | u 0 upright, 1 pouring. o: `legs` |
| `K.waterStream(ctx, x0, y0, x1, y1, { u, w, t, color })` | the water: start at `personAt(...).spout` |

*Face.* `expr`: calm smile laugh happy talk puzzled discouraged pray (eyes closed) surprised focus sing; or `{ base: 'smile', ... }` with `brow tilt asym open curve mo round mx lookY`; or `{ blend: [a, b, u] }`.

A quiet face differs from person to person by `seed`; `mood: { brow tilt asym curve open }` sets that difference by hand (0 = none), and an `expr` option of your own switches it off.

*Body.* `age` child youth adult old (`old: true` = old), `build` slim medium broad stout or a number, `size` (1), `female`, `skin`, `nose` and `jaw` (1 = usual).
`hair` short slick (combed back) curly crop quiff afro bun puffs bald fringe long curlyLong; `hairline: 'receding'`, `hairLen` (3), `hairBulk`, `streak`. `beard` short full long, or `'moustache'` (with whiskers and a bare chin), `curlyBeard`. `glasses`. `hairColor beardColor browColor`.
`headwear` scarf (headscarf) cap wrap, `headwearColor`, `capH` (1.3), `capTrim` `'wavy'` or `''`.

*Clothes.* `group` tano mai jima talu sets the colours and trim. `garment` tunic tee kurta (long tunic) with trousers; robe; dress (top and skirt). `color` top, `color2` trousers or skirt.
`sleeves` short mid long, `bell` (wide cuffs), `cuffs`, `collar` band round stand v, `placket`, `pocket`, `belt`, `trim` (colour), `trimStyle` wavy stripe, `hemTrim`, `pendant` true (spiral) or `'diamond'`,
`scarf` (colour, or false; Jima wear one), `scarfStripe`, `bag` (true or a colour), `sandals: false` or `shoes: true` for shoes, `shoe` (colour).

*Props in the hands.* `prop`: book bookOpen notebook tablet phone cup jug pen basket drum tray lantern bundle. `propSize`, `propTurn` (degrees), `propAt` [x, y] in figure units from the shoulder line, `propHand: 'B'` (in the other hand), `propOpts`:
`color`; `screen: true` (tablet seen from the front); `fill` (basket: colour of the contents, null = empty).

*Light.* `shadow`: colour of the shadow on the ground (default green), or false. On a floor pass a brown. `keep`: how much colour stays at night (.72; 0 makes a dark figure). Skin keeps more than the clothes and very dark skin is lifted, so faces stay readable without a light.
`glow: { side: 1 or -1, color, power }`: warm light on one side for people by a fire or lamp; side 1 = from the right of the picture. Or `glow: { at: [X, Y], reach }` with the fire's place in layer px: side and strength follow from the distance (0 at `reach`).
It warms the colours of the clothes and does not repaint them, and it is strongest on the face. It adds to `S.light`, which lights the whole layer around a point.
`flat: '#9E5670'` draws the same figure as a silhouette in one colour. Silhouettes are opaque; a crowd looks like ghosts at night when its colour is paler than the trees behind it, so make it darker than they are.
A flat figure gets no edge of light by itself. For one, draw it twice: first in a warm lighter colour, then in the dark colour about 1.3 % of h farther from the fire.

*Many people.*

| | |
| --- | --- |
| `K.crowd(ctx, P, o)` | rows of varied silhouettes, back to front, for people up to about 200 px tall on screen; for nearer ones use `K.person` with `flat`. `holes` (.12: share of empty places) `x0 x1 y` (front row; a number or x => y) `h rows rowDy rowScale gap color` (back row) `color2` (front row) `colors colorShare raise` (0 to 1: arms up) `t jump legs` (false = robes only) `kids seed keep` |
| `K.silhouette(path, x, y, h, seed, o)` | adds one of them to a `Path2D` you fill yourself. o: `raise t jump legs kids age` |
| `K.gathering(ctx, P, o)` | rows of simple coloured people. `x0 x1 y h rows rowDy gap groups poses` (names, or `(t, phase, seed) => pose`) `face` (the x they look at) `dir view shadow seed t person` (options for all) |

Cost, measured on this machine: one person 430 px high 14 ms, 150 px 5 ms, 60 px 3 ms; a flat one 1 ms; an arm-round pair 28 ms, a baptism 20 ms; 40 people 210 to 290 px high 340 ms; a crowd of three rows 200 px high across the frame 100 ms. Use `K.crowd` behind and full people in front.

Do not use: a head turned 95 to 135 (little of the face shows); `embrace` in view `q`; any figure taller than about 1000 px on screen without looking at the hands first (the sheets were checked up to 1000 px); people closer than .35 h side by side with `welcome`, `point` or `talk`, whose hands reach that far.

## 11. Check your work

```
node world/render.mjs still --set church --shot hero --guides
node world/render.mjs still --set church --shot hero --aspect m --guides
node world/render.mjs still --set church --shot hero --only people --crop 900,400,500,400 --zoom 2
node world/render.mjs sheet --set church
node world/render.mjs check --set church
node world/render.mjs film --draft --from c01:0 --to c02:1
```

Look at the pictures before you report. With several people working at once, pass `--out` with your own file name and `--workers 1` for drafts (four browsers fill this machine). A draft is an .mp4: `--out NAME` means NAME.mp4, any other ending is an error.

`check` does not notice something solid that fills the picture, such as a tree crown the camera flies through: look at `leaving` in the sheet, and at a draft of your section
with `--cells 48`. In `--only` pictures the empty part is transparent (black in a .jpg).

Errors are printed with file and line and the exit code is 1; the layer is left out, or a stand-in house is drawn if the whole file fails. A coordinate, size or colour that is
undefined or not a number is an error too. **A misspelt option is not**: it is ignored. If an option does nothing, check its name here.

## 12. Rules

- No `Math.random`, `Date.now` (both throw), images, fonts or network. Seed everything.
- No letters, numbers or logos. The film is shown mirrored for right-to-left languages, so nothing may depend on left or right.
- Every frame must work as a picture, because the viewer can stop anywhere.
- Change only your own set file. If the kit lacks something, draw it in your file and tell the director.
