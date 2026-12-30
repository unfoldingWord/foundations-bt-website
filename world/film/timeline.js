// film/timeline.js — the film: where each place stands, how long each clip runs, what time of day it is.
// The director owns this file. Set authors own the shots (in, hero, out) inside their set file.
//
// sets        in story order. at = [x, y, z] offset from `from` (default: the previous set's origin).
//             through: '<set>.<portal>' = an interior entered by that doorway; its home camera stands in the doorway.
//             from: '<set>.<portal>'    = placed relative to a window or door the camera leaves by.
//             A set without a section (home) is a place the camera only passes: its art is travel art.
// sections    one per place; dur in seconds; still = progress of the hero still (default 0.55)
// connectors  travel between them; arc = extra height at mid-flight (world units, negative = up), number or {d, m}
//             via = [{ u, set, x, y, z, f, sy }] extra camera keys (set-local when `set` is given; {d:{...}, m:{...}} per aspect)
//             cross = progress at which the doorway or window is crossed (default: from the distances)
// tod         [when, name or 0..6]; when = '<section id>:<progress>' | 'c03:<progress>' | seconds
// look        [when, { mint, mountains, hills, lights, sun: [x], moon: [x, y] }] backdrop accents; eased from key to key.
//             Give every key the same names: a name left out takes the value of the neighbouring key.
export default {
  fps: 24,
  sets: [
    { id: 'overture' },
    { id: 'church', at: [900, 160, 7000] },
    { id: 'mai', at: [700, -40, 7400] },
    { id: 'home', at: [500, 60, 7000] },
    { id: 'table', through: 'home.door' },
    { id: 'team', from: 'table.window', at: [200, 40, 3200] },
    { id: 'translate', at: [800, 60, 6800] },
    { id: 'check', at: [700, 120, 7200] },
    { id: 'tea', at: [900, -260, 7200] },
    { id: 'celebrate', at: [600, 300, 7600] },
    { id: 'onward', at: [500, -420, 7600] },
  ],
  sections: [
    { id: 'overture', dur: 7 },
    { id: 'church', dur: 7 },
    { id: 'mai', dur: 7 },
    { id: 'table', dur: 7 },
    { id: 'team', dur: 7 },
    { id: 'translate', dur: 7 },
    { id: 'check', dur: 7 },
    { id: 'tea', dur: 7 },
    { id: 'celebrate', dur: 7 },
    { id: 'onward', dur: 7 },
  ],
  connectors: [
    { dur: 4, arc: -120 },       // c01 overture → church: down to the houses
    { dur: 4, arc: -160 },       // c02 church → mai: the road over the hills
    { dur: 5 },                  // c03 mai → home → table: river road and bridge, then in at the door of the Tano house
    { dur: 4 },                  // c04 table → team: out through the window
    { dur: 4, arc: -120 },       // c05 team → translate: through the trees
    { dur: 4, arc: -160 },       // c06 translate → check: down into the lanes
    { dur: 4, arc: -160 },       // c07 check → tea: up the hillside
    { dur: 4, arc: -160 },       // c08 tea → celebrate: sunset into the valley
    { dur: 4, arc: -260 },       // c09 celebrate → onward: up with the sparks
  ],
  tod: [
    ['overture:0', 'morning'], ['mai:0', 0.35], ['table:0.3', 'midday'], ['team:0.9', 1.15], ['translate:0.4', 'afternoon'],
    ['check:0.8', 2.15], ['tea:0.3', 'golden'], ['tea:0.8', 3.1], ['c08:0.6', 'dusk'], ['celebrate:0.25', 'night'], ['celebrate:0.8', 5.1], ['onward:0.2', 'deepNight'],
  ],
  look: [                                                                    // the sun stays on the left, where the painted light comes from
    ['overture:0', { mint: 0.75, hills: 0.95, mountains: 1, sun: [-400] }],   // blue-green far hills for the bay
    ['overture:1', { mint: 0.75, hills: 0.95, mountains: 1, sun: [-400] }],
    ['church:0', { mint: 0.55, hills: 1, mountains: 1, sun: [-400] }],   // the far shore of the same bay
    ['church:1', { mint: 0.55, hills: 1, mountains: 1, sun: [-400] }],
    ['mai:0', { mint: 0, hills: 1, mountains: 1, sun: [-400] }],   // yellow-green country
    ['team:0', { mint: 0, hills: 1, mountains: 1, sun: [-400] }],
    ['c05:0.1', { mint: 0.5, hills: 1, mountains: 1, sun: [-400] }],   // the shore of team, then the bay of translate
    ['c06:0', { mint: 0.5, hills: 1, mountains: 1, sun: [-400] }],
    ['check:0', { mint: 0, hills: 1, mountains: 1, sun: [-400] }],
    ['tea:0', { mint: 0, hills: 1, mountains: 0.75, sun: [-400] }],   // lower mountains leave room for the evening sky
    ['c08:0.6', { mint: 0, hills: 1, mountains: 0.75, sun: [-400] }],
    ['c09:0', { mint: 0, hills: 1, mountains: 1, sun: [-400] }],   // full height again: the stars of onward follow this skyline
  ],
};
