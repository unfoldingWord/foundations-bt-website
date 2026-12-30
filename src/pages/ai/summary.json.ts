import type { APIRoute } from 'astro';
import { SITE_URL, SITE_NAME, DEFINITION, PUBLISHER_NAME, PUBLISHER_URL, CONTACT_URL, EN, LEARN_URLS, PHASE_ACTIVITIES, PAGE_UPDATED, plainText } from '../../data/site';
import { locales } from '../../i18n/config';

// A machine-readable summary, as on the sister sites: the page's facts as JSON.
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: SITE_NAME,
        description: DEFINITION,
        url: `${SITE_URL}/`,
        publisher: { name: PUBLISHER_NAME, url: PUBLISHER_URL, contact: CONTACT_URL },
        isAccessibleForFree: true,
        framework: EN.why.phases.map((p: any, i: number) => ({
          name: p.name,
          description: plainText(p.desc),
          activities: PHASE_ACTIVITIES[i].map((a) => EN.activities.items[a].title),
        })),
        resources: EN.learn.cards.map((c: any, i: number) => ({ name: c.title, url: LEARN_URLS[i], description: plainText(c.desc) })),
        languages: locales.map((l) => l.tag),
        dateModified: PAGE_UPDATED.home,
        links: { llms: `${SITE_URL}/llms.txt`, llmsFull: `${SITE_URL}/llms-full.txt`, sitemap: `${SITE_URL}/sitemap-index.xml` },
      },
      null,
      2
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } }
  );
