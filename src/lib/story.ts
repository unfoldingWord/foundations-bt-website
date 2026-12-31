// The Tano story as plain data, for the machine-readable files: the JSON-LD
// of each page (in that page's language), and /index.md, /llms.txt,
// /llms-full.txt and /ai/summary.json (English). Built from the same strings
// and the same film manifest as the scroll world itself (World.astro), so
// they cannot say something the page does not.
import { content } from '../i18n/content';
import { localePath } from '../i18n/config';
import { plainText, SITE_URL } from '../data/site';
import { episodeUrl } from '../data/world';
import { loadFilm } from './world';
import { storyPartNode } from './jsonld';

export interface StoryEntry {
  id: string;
  /** Short name (the rail label). */
  label: string;
  eyebrow: string;
  /** The heading: the page's h1 for the overture. */
  title: string;
  body: string;
  tags: string[];
  episode?: number;
  /** YouTube URL of the episode, in the locale's language where it is dubbed. */
  video?: string;
  /** The section's hero still (16:9), absolute URL. */
  image: string;
}

export function story(locale: string): StoryEntry[] {
  const t = content<any>(locale, 'home');
  return loadFilm().sections.map((f, i) => {
    const s = t.world.sections.find((x: any) => x.id === f.id);
    if (!s) throw new Error(`src/i18n: no world.sections entry with id "${f.id}"`);
    return {
      id: f.id,
      label: plainText(s.label),
      eyebrow: plainText(s.eyebrow),
      title: plainText(i === 0 ? t.hero.before + t.hero.highlight + t.hero.after : s.title),
      body: plainText(s.body),
      tags: s.tags.map(plainText),
      ...(s.episode ? { episode: s.episode as number, video: episodeUrl(locale, s.episode) } : {}),
      image: `${SITE_URL}${f.still.d}`,
    };
  });
}

/** hasPart for a home page's WebPage node. */
export function storyParts(locale: string, site: URL): unknown[] {
  const pageUrl = new URL(localePath(locale, 'home'), site).href;
  return story(locale).map((s, i) => storyPartNode(pageUrl, { id: s.id, name: s.title, text: s.body, position: i + 1, video: s.video }));
}
