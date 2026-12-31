// JSON-LD: one graph per page (Base.astro): Organization + WebSite + WebPage,
// with the same ids and publisher facts as the sister sites.
import { SITE_URL, SITE_NAME, DEFINITION, PUBLISHER_NAME, PUBLISHER_URL, CONTACT_URL, YOUTUBE_URL } from '../data/site';

export const PUBLISHER_ID = 'https://unfoldingword.org/#organization';
export const WEBSITE_ID = `${SITE_URL}/#website`;

// Only confirmed profiles: the ones unfoldingword.org, openbiblestories.org
// and btservant.ai declare for unfoldingWord.
const ORGANIZATION_SAME_AS = [
  'https://door43.org/',
  'https://www.facebook.com/unfoldingWord',
  'https://x.com/unfoldingword',
  'https://github.com/unfoldingWord',
];

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': PUBLISHER_ID,
    name: PUBLISHER_NAME,
    url: PUBLISHER_URL,
    sameAs: ORGANIZATION_SAME_AS,
    contactPoint: { '@type': 'ContactPoint', contactType: 'general inquiries', url: CONTACT_URL, availableLanguage: 'en' },
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: DEFINITION,
    inLanguage: 'en',
    isAccessibleForFree: true,
    publisher: { '@id': PUBLISHER_ID },
    sameAs: [YOUTUBE_URL],
  };
}

/** One place in the Tano story (the scroll world at the top of the page), as
 *  a part of the WebPage. Only what the page itself says. */
export function storyPartNode(pageUrl: string, part: { id: string; name: string; text: string; position: number; video?: string }) {
  return {
    '@type': 'WebPageElement',
    '@id': `${pageUrl}#story-${part.id}`,
    url: `${pageUrl}#story-${part.id}`,
    position: part.position,
    name: part.name,
    description: part.text,
    ...(part.video ? { isBasedOn: part.video } : {}),
  };
}

export function webPageNode(url: string, name: string, description: string, dateModified: string, inLanguage = 'en', hasPart?: unknown[]) {
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage,
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@id': PUBLISHER_ID },
    publisher: { '@id': PUBLISHER_ID },
    dateModified,
    ...(hasPart?.length ? { hasPart } : {}),
  };
}

export function serializeGraph(nodes: unknown[]): string {
  // Escape "<" so a string can never close the <script> element.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
