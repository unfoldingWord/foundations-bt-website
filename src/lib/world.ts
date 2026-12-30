// The film of the Tano scroll world, read at build time from
// public/assets/world/manifest.json (written by the render pipeline, or by
// scripts/world-placeholders.mjs). The page takes every file name from here and
// hard-codes none. (How long a clip is, world.js reads from the clip itself.)
//
// Each file's URL carries a short hash of its bytes (?v=…), so a re-rendered
// clip gets a new URL and everything else keeps its cached copy: /assets/world/
// is served with a one-year immutable Cache-Control (public/_headers).
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { STORY_IDS, type StoryId } from '../data/world';

const DIR = join(process.cwd(), 'public/assets/world');
export const WORLD_BASE = '/assets/world/';

/** Pixel sizes fixed by the film contract: d = 16:9 desktop, m = 9:16 phone. */
export const FRAME = { d: { width: 1920, height: 1080 }, m: { width: 720, height: 1280 } } as const;

export interface Pair { d: string; m: string }
export interface FilmSection {
  id: StoryId; duration: number; clip: Pair; first: Pair; still: Pair;
  /** The film's very last frame. Only the last section has one, and only if
   *  the renderer wrote it (the placeholder film has none). */
  last?: Pair;
}
export interface FilmConnector { duration: number; clip: Pair; first: Pair }
export interface Film {
  fps: number;
  /** True for the test pictures of scripts/world-placeholders.mjs. */
  placeholder: boolean;
  sections: FilmSection[];
  connectors: FilmConnector[];
}

let cached: Film | undefined;

/** Is this the build that visitors will see? Cloudflare Pages sets
 *  CF_PAGES_BRANCH and Netlify sets CONTEXT; a preview or a local build sets
 *  neither to these values. `main` is the production branch
 *  (docs/deployment.md). */
const isProductionDeploy = () =>
  process.env.CF_PAGES_BRANCH === 'main' || (process.env.NETLIFY === 'true' && process.env.CONTEXT === 'production');

/** The placeholder film must never go live, and the hosts run nothing but
 *  `npm run build`, so the build itself refuses it there. */
function refusePlaceholder(): void {
  if (isProductionDeploy() && process.env.ALLOW_WORLD_PLACEHOLDER !== '1') {
    throw new Error('public/assets/world/ holds the PLACEHOLDER film (scripts/world-placeholders.mjs), and this is a production build. Commit the rendered film before deploying.');
  }
  console.warn('[world] WARNING: building with the PLACEHOLDER film. A production deploy refuses it.');
}

/** A manifest path as a root-relative URL with its content hash. */
function asset(path: unknown, where: string): string {
  if (typeof path !== 'string' || !path || path.startsWith('/') || path.includes('..')) {
    throw new Error(`World manifest: ${where} is not a relative file path`);
  }
  const file = join(DIR, path);
  if (!existsSync(file)) throw new Error(`World manifest: ${where} names ${path}, which is not in public/assets/world/`);
  const hash = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 10);
  return `${WORLD_BASE}${path}?v=${hash}`;
}
const pair = (value: any, where: string): Pair => ({ d: asset(value?.d, `${where}.d`), m: asset(value?.m, `${where}.m`) });

export function loadFilm(): Film {
  if (cached) return cached;
  const file = join(DIR, 'manifest.json');
  if (!existsSync(file)) {
    throw new Error('public/assets/world/manifest.json is missing. Render the film, or run `node scripts/world-placeholders.mjs` for test pictures.');
  }
  const raw = JSON.parse(readFileSync(file, 'utf8'));
  if (raw.placeholder === true) refusePlaceholder();
  const ids = (raw.sections ?? []).map((s: any) => s.id);
  if (ids.join() !== STORY_IDS.join()) throw new Error(`World manifest: sections are [${ids}], expected [${STORY_IDS}]`);
  if (raw.connectors?.length !== STORY_IDS.length - 1) throw new Error(`World manifest: ${raw.connectors?.length} connectors, expected ${STORY_IDS.length - 1}`);
  cached = {
    fps: Number(raw.fps) || 24,
    placeholder: raw.placeholder === true,
    sections: raw.sections.map((s: any, i: number) => ({
      id: s.id,
      duration: Number(s.duration),
      clip: pair(s.clip, `sections[${i}].clip`),
      first: pair(s.first, `sections[${i}].first`),
      still: pair(s.still, `sections[${i}].still`),
      ...(s.last ? { last: pair(s.last, `sections[${i}].last`) } : {}),
    })),
    connectors: raw.connectors.map((c: any, i: number) => ({
      duration: Number(c.duration),
      clip: pair(c.clip, `connectors[${i}].clip`),
      first: pair(c.first, `connectors[${i}].first`),
    })),
  };
  return cached;
}
