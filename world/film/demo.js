// film/demo.js — three demo sets that exercise the engine: morning village → through a door → room → through its
// window → a hill at night. Use it as a worked example: node world/render.mjs film --draft --film demo
export default {
  fps: 24,
  sets: [
    { id: 'demo_village' },
    { id: 'demo_room', through: 'demo_village.door' },
    { id: 'demo_night', from: 'demo_room.window', at: [60, -60, 2600] },
  ],
  sections: [
    { id: 'demo_village', dur: 6 },
    { id: 'demo_room', dur: 6 },
    { id: 'demo_night', dur: 6 },
  ],
  connectors: [{ dur: 3 }, { dur: 4 }],
  look: [['demo_village:0', { mint: 0.6, hills: 1 }], ['demo_village:1', { mint: 0.6, hills: 1 }], ['demo_room:0.2', { mint: 0, hills: 1.5 }], ['demo_room:1', { mint: 0, hills: 1.5 }], ['demo_night:0.5', { mint: 0, hills: 1 }]],
  tod: [['demo_village:0', 'morning'], ['demo_village:1', 'morning'], ['demo_room:0', 'midday'], ['demo_room:0.4', 'afternoon'], ['demo_room:1', 'golden'], ['c02:1', 'night'], ['demo_night:1', 'night']],
};
