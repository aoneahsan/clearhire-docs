/**
 * What only `/ecosystem/`, `/ecosystem/<id>/` and `/about-developer/` show: their words (`src/data/ecosystem-pages.en.json`),
 * the product pages' JSON-LD, and the developer page's links and dates.
 *
 * 🔴 KEPT OUT OF `data.ts` ON PURPOSE (2026-12-22, F07): every page loads `data.ts` for the footer band, and these 42 KB
 *    of words used to load with it, on every page. Imported only from those three pages, they load with them.
 */
import pages from '@site/src/data/ecosystem-pages.en.json';
import ownerProfile from '@site/src/data/owner-profile.json';

import { isCommonKey, SHOWCASE, type ShowcaseProduct, t as commonWord, wordIn, type WordValues } from './data';

/**
 * A word, as the app's `t()` reads it: `common:ecosystem.visit` from the words every page carries, or a key of the
 * `ecosystem` namespace (`page.title`) from this page's own words, with `{{name}}` placeholders filled.
 */
export function t(key: string, values: WordValues = {}): string {
  return isCommonKey(key) ? commonWord(key, values) : wordIn(pages, key, key, values);
}

type ProductPage = (typeof pages.products)[keyof typeof pages.products];

/** One product page's own words: title, intro, question-headed sections, the record's facts. */
export const productPage = (id: string): ProductPage | undefined => (pages.products as Record<string, ProductPage>)[id];

/** The structured parts of the developer page, read as data (how many cards, which dates, which links). */
export const DEVELOPER = pages.developer;

/** A product's JSON-LD node: software he made, or his own site, which is about him. */
export function productNode(product: ShowcaseProduct): Record<string, unknown> {
  const person = { '@id': `${ownerProfile.person.url}/#person` };
  return product.isPerson
    ? { '@type': 'WebSite', name: product.name, url: product.liveUrl, about: person }
    : { '@type': 'SoftwareApplication', name: product.name, url: product.liveUrl, creator: person };
}

export const showcaseById = (id: string): ShowcaseProduct | undefined => SHOWCASE.find((product) => product.id === id);

const profileOn = (host: string): string =>
  ownerProfile.person.sameAs.find((url) => new URL(url).hostname.replace(/^www\./, '') === host) ?? ownerProfile.person.url;

/** Where each "More from Ahsan and Zaions" card goes; `ecosystem` stays on this site. */
export const MORE_HREF: Readonly<Record<'projects' | 'zaions' | 'github' | 'linkedin', string>> = {
  projects: ownerProfile.person.projectsUrl,
  zaions: ownerProfile.organization.url,
  github: profileOn('github.com'),
  linkedin: profileOn('linkedin.com'),
};

export { ownerProfile };

const DAY = new Intl.DateTimeFormat('en-GB', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

/** A journey date as the app prints it ("21 Nov 2025"). */
export const journeyDay = (iso: string): string => DAY.format(new Date(`${iso}T00:00:00Z`));
