// The Tano scroll world: what the page needs to know about each place in the
// story that is not a translatable string and not a film file. The words are
// in src/i18n/{locale}/home.json under `world`; the film's files are
// named by public/assets/world/manifest.json (src/lib/world.ts).

/** The ten places, in story order. The manifest's sections and the `world`
 *  strings must carry exactly these ids (check:routes and the build verify). */
export const STORY_IDS = [
  'overture', 'church', 'mai', 'table', 'team', 'translate', 'check', 'tea', 'celebrate', 'onward',
] as const;
export type StoryId = (typeof STORY_IDS)[number];

/** Colour families, the site's wheel: t = teal (Understand), a = amber
 *  (Translate), b = blue (Check). */
export type Tone = 't' | 'a' | 'b';

export interface StoryPlace {
  /** The section's accent: its eyebrow, rail dot and any tag marked 'accent'. */
  accent: Tone;
  /** One entry per tag in the strings: a fixed tone, or the section's accent. */
  tags: (Tone | 'accent')[];
  /** Viewport-heights of scroll this section takes. */
  scroll: number;
  /** 0..1: how much the camera settles mid-scene, where the words peak. */
  linger: number;
  /** Where the people of the story are in the section's hero still, top and
   *  bottom, as parts of the film's height: d = 16:9, m = 9:16. Where the
   *  words are a sheet at the foot of the stage, world.js lifts the film so
   *  that the sheet does not cover this band. */
  people: { d: [number, number]; m: [number, number] };
}

/** Pacing defaults (viewport-heights of scroll). World.astro writes them as
 *  data-scroll / data-linger / data-connector-scroll, which is what
 *  /assets/js/world.js reads, so they can be tuned in the markup. */
export const SECTION_SCROLL = 1.25;
export const SECTION_LINGER = 0.25;
export const CONNECTOR_SCROLL = 0.7;
/** Width of the dissolve at each seam between two clips, in viewport-heights.
 *  The last frame of a clip and the first of the next are neighbours in one
 *  flight, so a cut is invisible. A dissolve is not: it lays the next clip's
 *  first frame over a picture that is still moving towards it, and everything
 *  shows twice. Keep this to a pixel or two of scroll. */
export const SEAM_CROSSFADE = 0.003;

const place = (accent: Tone, people: StoryPlace['people'], tags: StoryPlace['tags'] = [], scroll = SECTION_SCROLL, linger = SECTION_LINGER): StoryPlace => ({ accent, people, tags, scroll, linger });

export const STORY: Record<StoryId, StoryPlace> = {
  overture: place('b', { d: [0.66, 0.85], m: [0.44, 0.57] }, [], 1.5, 0.4),
  church: place('t', { d: [0.45, 0.89], m: [0.33, 0.58] }),
  mai: place('t', { d: [0.42, 0.85], m: [0.29, 0.55] }, ['accent']),
  table: place('a', { d: [0.29, 0.9], m: [0.3, 0.61] }, ['accent', 'accent', 'accent']),
  team: place('b', { d: [0.36, 0.98], m: [0.29, 0.62] }, ['accent', 'accent', 'accent']),
  // "Understand · Translate" and "Check · …" follow the wheel's colours.
  translate: place('a', { d: [0.4, 0.92], m: [0.33, 0.61] }, ['t', 'a']),
  check: place('b', { d: [0.28, 0.84], m: [0.26, 0.59] }, ['b', 'accent', 'accent', 'accent']),
  tea: place('a', { d: [0.42, 0.88], m: [0.3, 0.59] }),
  celebrate: place('a', { d: [0.44, 0.96], m: [0.36, 0.62] }),
  onward: place('b', { d: [0.6, 0.84], m: [0.39, 0.55] }, [], 1.6, 0.45),
};

/** YouTube video ids of the seven Tano Story episodes, in episode order, for
 *  the languages that have a dubbed series (the playlists on
 *  youtube.com/@FoundationsBT). */
export const EPISODES: Record<string, readonly string[]> = {
  en: ['N3QOyJ94USI', 'U3K7fwIDGWA', 'SIhuNCJTFo8', '0gal3jBKj3k', 'eEVUlxH7h7s', 'c6udm4JynEQ', 'OG_6PLKhJ8c'],
  es: ['7KiS8MNjrjw', 'yeiPsrd6tyA', 'FASWBDvIkKs', 'iyR7CE-moLE', 'HC-5hmWGMIU', '3ECjuM6mw90', 'kWVSWCIwQ60'],
  fr: ['G_HOjZ_YimE', 'ABd1vpdMZBQ', 'HR_9Y9U_1Eg', 'w3svhsWdu2k', 'PsH6Dr8CoX4', 'iYMZa7vliaA', 'rVS_Gvn-1hQ'],
  hi: ['QBnPpga9r_U', 'nMARlSBB8QM', 'EWnP3UdsiLM', 'XoEHHKrqMIY', '9pTXPx6n6zY', 'K7CRs6I30cw', '8c5IS-FcEiE'],
  ru: ['eHolsLM79lI', 'IgF1kWnlbus', 'F-AVujJ0xFo', 'cS-15nwBLq4', 'ngJTO8q3rZU', 't75Q1bOwbvY', 'P2Kx2IMoAv8'],
  ar: ['zX7tnN8oyQY', '-TraDfDMsgA', 'pPIhA_1Bed8', 'X395XVXaUJU', 'Pvm2WuVbS-E', 'QwEK-Piexvw', 'ZdwWt_F4ju0'],
  pt: ['9IaagfCgbSk', 'C57UpVz1OOg', 'hVwIkUf2Q6Q', 'R11lWEbnegw', 'NEd2-bBNiq4', 'J7mLrWMneMs', 'dTYzE7ZR3Ig'],
  sw: ['bQsKcJfM3WA', 'RTXl3w0Gnvs', '0WtRoOim34g', 'Ut5hiXv5Awk', 'caSuujMadxM', 'gD-6aygBTN4', 'D1CXQ2Uq5Lw'],
  id: ['y4IsPLCvVeU', 'dey8CarNoNY', 'bFNV77j0tzw', 'ppYCcnEV87Y', 'CAhgC7l-TFw', 'uSN_6dv1fXg', 'Qe4NbjEzMkE'],
  bn: ['7QVVq8X_HYs', '3PuzCOam7ag', 'IXEregjkEv4', 'qXW8SpwO1H4', 'iE_1H3RWpm0', '_R9HdMGTsF0', 'tT-tE3Jnub4'],
  fa: ['j4r5p5r80so', 'qMMxUsTP5Do', 'GBhViUrQZ2k', 'tFi0MqrpyEE', 'vegm3ekh_Sk', 'lp2pYcPd_6g', 'LKoYwSG_PkI'],
};
export const EPISODE_COUNT = 7;

/** The language whose episodes a locale links to: its own where the series is
 *  dubbed, English everywhere else (zh, vi, ur, my, nl, am, as). */
export function episodeLocale(locale: string): string {
  return locale in EPISODES ? locale : 'en';
}

/** The YouTube URL of episode `n` (1-7) for a locale. */
export function episodeUrl(locale: string, n: number): string {
  const id = EPISODES[episodeLocale(locale)][n - 1];
  if (!id) throw new Error(`No episode ${n} for locale "${locale}"`);
  return `https://www.youtube.com/watch?v=${id}`;
}
