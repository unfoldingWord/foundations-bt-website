// /llms.txt, /llms-full.txt and /index.md, built from the same English strings
// as the HTML (src/i18n/en/), so the markdown cannot drift from the page.
import {
  SITE_URL, SITE_NAME, DEFINITION, PUBLISHER_NAME, PUBLISHER_URL, CONTACT_URL, YOUTUBE_URL,
  EN, EN_UI, LEARN_URLS, DEEPER_URLS, PHASE_ACTIVITIES, PAGE_UPDATED, plainText,
} from '../data/site';
import { locales, defaultLocale, localePath } from '../i18n/config';
import { story } from './story';

export function textResponse(body: string): Response {
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
const url = (path: string) => `${SITE_URL}${path}`;

const framework = () =>
  EN.why.phases
    .map((p: any, i: number) => {
      const acts = PHASE_ACTIVITIES[i].map((a) => EN.activities.items[a]);
      return `${i + 1}. **${p.name}**: ${plainText(p.desc)}\n${acts.map((a: any) => `   - ${a.title}: ${plainText(a.desc)}`).join('\n')}`;
    })
    .join('\n');
const learn = () => EN.learn.cards.map((c: any, i: number) => `- [${c.title}](${LEARN_URLS[i]}): ${plainText(c.desc)}`).join('\n');
// The Tano story, the scroll world at the top of the page: every section's
// words, its still picture and, for the seven episodes, the video.
const storyHeading = (s: { eyebrow: string; title: string }) => `${s.eyebrow}: ${s.title}`;
const storyFull = () =>
  story('en')
    .slice(1)
    .map((s) =>
      [
        `### ${storyHeading(s)}`,
        `![${s.label}](${s.image})`,
        s.body,
        s.tags.length ? s.tags.join(' · ') : '',
        s.video ? `[${plainText(EN.world.watch)}](${s.video})` : '',
      ]
        .filter(Boolean)
        .join('\n\n')
    )
    .join('\n\n');
const storyEpisodes = () =>
  story('en')
    .filter((s) => s.video)
    .map((s) => `- [${storyHeading(s)}](${s.video}): ${s.body}`)
    .join('\n');

const deeper = () => EN.deeper.items.map((d: any, i: number) => `- [${d.title}](${DEEPER_URLS[i]}): ${plainText(d.desc)}`).join('\n');

export function homeMarkdown(): string {
  return `# ${plainText(EN.hero.before + EN.hero.highlight + EN.hero.after)}

> ${DEFINITION}

URL: ${url('/')} — last updated ${PAGE_UPDATED.home} — publisher: ${PUBLISHER_NAME}

${plainText(EN.hero.desc)}

## ${plainText(EN.world.railLabel)}

${story('en')[0].body}

${storyFull()}

## The framework

${plainText(EN.why.heading)}

${framework()}

## ${EN.learn.heading}

${learn()}

## ${EN.coach.heading}: ${EN.coach.label.toLowerCase()}

${plainText(EN.coach.desc)}

## ${EN.church.label}

${plainText(EN.church.heading)}

## ${EN.deeper.label}

${plainText(EN.deeper.desc)}

${deeper()}

${plainText(EN_UI.footer.license)} Contact: ${CONTACT_URL}
`;
}

export const llmsFullTxt = homeMarkdown;

export function llmsTxt(): string {
  return `# ${SITE_NAME}

> ${DEFINITION}

## Page

- [${EN.meta.title}](${url('/')}): ${EN.meta.description}

## Languages

The page is published in ${locales.length} languages. English is at the root; the others are ${locales
    .filter((l) => l.code !== defaultLocale)
    .map((l) => `[${l.name}](${url(localePath(l.code, 'home'))})`)
    .join(', ')}. This file and /llms-full.txt are in English.

## ${plainText(EN.world.railLabel)}

${story('en')[0].body} The page tells the story in ten scenes; seven of them are the episodes of the video series:

${storyEpisodes()}

## The framework

${framework()}

## ${EN.learn.heading}

${learn()}

## Going deeper

${deeper()}

## Project

- Publisher: [${PUBLISHER_NAME}](${PUBLISHER_URL})
- Videos: [YouTube](${YOUTUBE_URL})
- Contact: [${CONTACT_URL}](${CONTACT_URL})
- License: ${plainText(EN_UI.footer.license)}

## Optional

- [Full text of the page](${url('/llms-full.txt')})
- [The page as markdown](${url('/index.md')})
- [Machine-readable summary](${url('/ai/summary.json')})
- [Sitemap](${url('/sitemap-index.xml')})
`;
}
