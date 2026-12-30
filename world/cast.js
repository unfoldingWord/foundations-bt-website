// cast.js — the recurring people as presets for K.person, the same in every place, and seeded extras.
import { K } from './kit/core.js';
const GREY = '#8E8FB3', WHITE = '#D8D6E6', BLACK = '#261C3C', INK = '#1E1830', BROWN = '#3A2230';

K.CAST = {
  // ---- Tano ----
  // the older bald man with a grey beard
  elder: { group: 'tano', skin: '#6B3A28', hair: 'bald', hairColor: GREY, beard: 'full', curlyBeard: true, beardColor: GREY, browColor: GREY, old: true, build: 'stout', garment: 'tunic', color: '#A8375C', color2: '#3F2B40', pocket: true, seed: 11, mood: { curve: 0.7, tilt: 0.1 } },
  // the woman with long curly hair and a spiral pendant
  curly: { group: 'tano', female: true, skin: '#A9683F', hair: 'curlyLong', hairColor: BROWN, garment: 'dress', color: '#D0587F', color2: '#6E3560', sleeves: 'short', collar: 'round', pendant: true, seed: 12, mood: { brow: 0.25, curve: 0.45 } },
  // the woman in a rose headscarf
  scarf: { group: 'tano', female: true, skin: '#8A5233', hair: 'short', headwear: 'scarf', headwearColor: '#D66C8E', garment: 'robe', color: '#7F3C58', seed: 13, mood: { brow: 0.1, asym: 0.2 } },
  // the bearded man in plum
  plum: { group: 'tano', skin: '#8F5636', hair: 'slick', hairColor: INK, beard: 'full', garment: 'tunic', color: '#7E3C5E', color2: '#5A2F4E', sleeves: 'mid', cuffs: true, placket: true, seed: 14, mood: { brow: 0.12, asym: 0.4, curve: 0.2 } },
  // others from the films
  youth: { group: 'tano', skin: '#7A4630', hair: 'curly', age: 'youth', build: 'slim', garment: 'tee', color: '#C24A72', color2: '#3E3A52', collar: 'round', seed: 15, mood: { brow: 0.4, open: 0.06, curve: -0.15 } },
  baldPlum: { group: 'tano', skin: '#8F5E3C', hair: 'bald', beard: 'full', curlyBeard: true, hairColor: INK, garment: 'tee', color: '#74395A', color2: '#33293A', seed: 16, mood: { brow: -0.25, open: -0.12, curve: -0.2 } },
  grandma: { group: 'tano', female: true, skin: '#8A5233', hair: 'short', hairColor: GREY, age: 'old', headwear: 'scarf', headwearColor: '#C8708E', garment: 'robe', color: '#94305A', seed: 17, mood: { open: -0.14, curve: 0.7 } },
  wrap: { group: 'tano', female: true, skin: '#5A3324', hair: 'short', headwear: 'wrap', headwearColor: '#D97A98', garment: 'dress', sleeves: 'long', collar: 'round', color: '#8A3F62', color2: '#D292AE', seed: 18, mood: { brow: 0.1, open: -0.1, curve: -0.25 } },
  tanoGirl: { group: 'tano', female: true, age: 'child', skin: '#8F5636', hair: 'puffs', garment: 'dress', sleeves: 'short', collar: 'round', color: '#D86A8E', color2: '#8A3F62', seed: 51 },
  tanoBoy: { group: 'tano', age: 'child', skin: '#6B3A28', hair: 'curly', garment: 'tee', color: '#B5486B', color2: '#4A4458', seed: 52 },
  // ---- Mai ----
  // the woman with a grey streak and round glasses
  maiWoman: { group: 'mai', female: true, skin: '#8E5636', hair: 'long', hairColor: BLACK, streak: true, glasses: true, garment: 'robe', color: '#3FB0A4', seed: 21, mood: { brow: 0.2, curve: 0.4 } },
  // the bearded man with a stand collar
  maiMan: { group: 'mai', skin: '#9A5E3C', hair: 'curly', hairColor: '#40261F', beard: 'full', beardColor: '#40261F', garment: 'tunic', color: '#3FB5A8', color2: '#2B5F5A', sleeves: 'long', seed: 22, mood: { brow: 0.3, curve: 0.5 } },
  // the old man with a white beard and teal cap
  maiElder: { group: 'mai', skin: '#A9683F', hair: 'short', hairColor: WHITE, beard: 'moustache', beardColor: WHITE, browColor: WHITE, old: true, headwear: 'cap', headwearColor: '#2FA395', garment: 'robe', color: '#2C968B', scarf: '#1F7F78', scarfStripe: true, collar: 'stand', bell: false, seed: 23, mood: { open: -0.1, tilt: 0.15, curve: 0.6 } },
  maiDark: { group: 'mai', skin: '#5A3324', hair: 'quiff', hairColor: INK, beard: 'long', garment: 'tee', color: '#48C2AE', color2: '#23504C', pendant: 'diamond', seed: 24, mood: { brow: -0.2, open: -0.06 } },
  maiGirl: { group: 'mai', female: true, age: 'child', skin: '#A9683F', hair: 'long', hairLen: 2, garment: 'dress', sleeves: 'short', collar: 'round', color: '#56C7B5', color2: '#2A7F78', seed: 53 },
  // ---- guests ----
  jima: { group: 'jima', skin: '#4E2A20', hair: 'curly', hairColor: '#1E1A34', garment: 'tunic', color: '#F3C56B', color2: '#C99A48', sleeves: 'long', placket: false, collar: 'round', seed: 31, mood: { asym: 0.35, curve: 0.5 } },
  jimaDrummer: { group: 'jima', skin: '#5A3324', hair: 'short', headwear: 'cap', headwearColor: '#D9822B', capH: 1.5, capTrim: 'wavy', garment: 'tunic', color: '#EFC27A', color2: '#B5863C', sleeves: 'long', placket: false, collar: 'round', beard: 'short', seed: 32, mood: { open: -0.12, curve: 0.3 } },
  jimaWoman: { group: 'jima', female: true, skin: '#6B3A28', hair: 'short', headwear: 'wrap', headwearColor: '#E08A2E', garment: 'dress', sleeves: 'long', collar: 'round', color: '#F0BE62', color2: '#C07A34', scarf: false, seed: 33, mood: { brow: 0.3, curve: -0.1 } },
  talu: { group: 'talu', female: true, skin: '#8F5636', hair: 'long', hairColor: '#211A2E', garment: 'robe', color: '#6A90C0', collar: 'round', trimStyle: 'wavy', belt: true, bell: false, seed: 41, mood: { tilt: 0.2, curve: 0.1 } },
  taluMan: { group: 'talu', skin: '#9A5E3C', hair: 'curly', hairColor: INK, beard: 'long', headwear: 'cap', headwearColor: '#6F93C6', garment: 'tunic', color: '#4E78AE', color2: '#33507C', sleeves: 'long', placket: true, seed: 42, mood: { brow: -0.1, asym: 0.25, curve: -0.2 } },
};
K.cast = (name, extra) => { if (!K.CAST[name]) throw new Error(`nobody is called "${name}". Cast: ${Object.keys(K.CAST).join(', ')}`); return Object.assign({}, K.CAST[name], extra || {}); };

// K.extra('tano', seed, { who, ...options }): a person who is always the same for the same seed.
// who: man woman oldMan oldWoman youth boy girl (left out: a natural mix, mostly adults)
const SKIN = ['#4E2A20', '#5A3324', '#6B3A28', '#7A4630', '#8A5233', '#9A5E3C', '#A9683F', '#B97A4E'], INKS = [BLACK, INK, BROWN, '#40261F'];
K.extra = (group, seed, o = {}) => {
  const r = K.rng(K.seedOf(group + ':' + seed)), G = K.GROUPS[group], { who: w0, ...rest } = o; for (let i = 0; i < 3; i++) r();
  const who = w0 || r.pick(['man', 'man', 'man', 'woman', 'woman', 'woman', 'oldMan', 'oldWoman', 'youth']), fem = who === 'woman' || who === 'oldWoman' || who === 'girl', old = who === 'oldMan' || who === 'oldWoman', kid = who === 'boy' || who === 'girl';
  if (!['man', 'woman', 'oldMan', 'oldWoman', 'youth', 'boy', 'girl'].includes(who)) throw new Error(`unknown extra "${who}"`);
  const hc = old ? r.pick([GREY, GREY, WHITE]) : r.pick(INKS), e = { group, seed: 1000 + (K.seedOf(group + seed) % 100000), skin: r.pick(SKIN), hairColor: hc, color: r.pick(G.tops), color2: r.pick(G.bottoms), size: r.range(0.95, 1.05), female: fem };
  if (kid) { e.age = 'child'; e.size = r.range(0.84, 1.14); } else if (who === 'youth') { e.age = 'youth'; e.build = 'slim'; } else { if (old) e.age = 'old'; e.build = r.pick(['slim', 'medium', 'medium', 'broad', fem ? 'broad' : 'stout']); }
  if (fem) {
    e.hair = kid ? r.pick(['puffs', 'bun', 'long', 'curlyLong']) : r.pick(['long', 'curlyLong', 'bun', 'short']); e.garment = kid ? 'dress' : r.pick(['robe', 'robe', 'dress']); e.sleeves = kid ? 'short' : r.pick(['long', 'long', 'mid', 'short']); if (kid) e.hairLen = 1.9;
    if (e.hair === 'short' || (old && r() < 0.6)) { e.hair = 'short'; if (!kid) { e.headwear = r.pick(['scarf', 'scarf', 'wrap']); e.headwearColor = r.pick(G.scarves); } }
    if (e.garment === 'dress' && e.sleeves === 'short') e.collar = 'round'; if (!kid && r() < 0.3) e.pendant = group === 'mai' ? 'diamond' : true;
  } else {
    e.hair = kid || who === 'youth' ? r.pick(['curly', 'crop', 'short', 'afro']) : old ? r.pick(['bald', 'fringe', 'short', 'crop']) : r.pick(['short', 'crop', 'curly', 'quiff', 'bald']);
    if (!kid && who !== 'youth' && (old || r() < 0.72)) { e.beard = r.pick(old ? ['full', 'short', 'moustache'] : ['short', 'full', 'full', 'long']); e.curlyBeard = r() < 0.4; if (old) e.beardColor = hc === WHITE ? '#C9C7DB' : r.pick([GREY, WHITE]); }
    e.garment = r.pick(['tunic', 'tunic', 'tee', kid || who === 'youth' ? 'tee' : 'kurta']); e.sleeves = e.garment === 'tee' ? 'short' : r.pick(['short', 'mid', 'long']); if (e.sleeves === 'mid') e.cuffs = true;
    if (!kid && r() < 0.25 && e.hair !== 'afro') { e.headwear = 'cap'; e.headwearColor = r.pick(G.scarves); if (e.hair === 'quiff') e.hair = 'short'; } if (r() < 0.35) e.placket = true;
  }
  return Object.assign(e, rest);
};
