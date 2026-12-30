// Facts shared by the JSON-LD, /llms.txt, /llms-full.txt, /index.md and
// /ai/summary.json, so the machine-readable files cannot drift from what a
// visitor reads. Rule: every fact here must already be stated on the page.
import { content } from '../i18n/content';

/** Canonical origin. Must match `site` in astro.config.mjs. */
export const SITE_URL = 'https://foundationsbt.com';
export const SITE_NAME = 'Foundations BT';

export const PUBLISHER_NAME = 'unfoldingWord';
export const PUBLISHER_URL = 'https://unfoldingword.org/';
export const CONTACT_URL = 'https://unfoldingword.org/contact/';
export const YOUTUBE_URL = 'https://www.youtube.com/@FoundationsBT';

/** One-sentence English definition, identical wherever it appears. */
export const DEFINITION =
  'Foundations BT is a simple framework for understanding Bible translation, built on three foundational principles: understand, translate, and check. It is an initiative of unfoldingWord.';

/** When the page's content last changed (YYYY-MM-DD): the WebPage
 *  dateModified and the sitemap lastmod. Update it when the copy changes. */
export const PAGE_UPDATED = { home: '2026-12-29' } as const;

/** English copy (src/i18n/en/), for the English-only machine-readable files. */
export const EN = content<any>('en', 'home');
export const EN_UI = content<any>('en', 'ui');

/** The links of "Four Ways to Get Started" and "Want to go deeper?", in page
 *  order (the hrefs in HomePage.astro). check:routes compares the two. */
export const LEARN_URLS = [
  'https://www.youtube.com/@FoundationsBT/playlists',
  'https://www.btservant.ai/',
  'https://www.openbiblestories.org/',
  'https://youtube.com/playlist?list=PLJRSsc2IDl00&si=DEKINUfMi14C50bf',
];
export const DEEPER_URLS = ['https://translationcore.com/', 'https://churchbased.bible/'];

/** Which two activities (indexes into activities.items) belong to each phase. */
export const PHASE_ACTIVITIES = [[0, 1], [4, 5], [2, 3]];

export function plainText(html: string): string {
  return html.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}
