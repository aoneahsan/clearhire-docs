/**
 * More from Zaions on the docs site: the product roster, and the words for it.
 *
 * 🔴 TWO LAYERS KEEP CLEARHIRE OUT OF ITS OWN SHOWCASE: the vendored roster (`src/data/ecosystem.json`) has no ClearHire
 *    row, and `showcase()` drops the current product again here, whatever rows arrive.
 * 🔴 THE CARD LINES ARE THIS SITE'S OWN (`src/data/ecosystem-copy.en.json`, 2026-12-20): what each product's reader would
 *    look up first. The app says something else about the same product, so neither repeats the other. The product pages
 *    under `/ecosystem/<id>/` carry the app's words and name the app's page as canonical. A missing key throws, so a card
 *    without words fails the build.
 */
import roster from '@site/src/data/ecosystem.json';
import copy from '@site/src/data/ecosystem-copy.en.json';
import { CURRENT_PRODUCT_ID } from '@site/src/data/ecosystemMeta';
import ownerProfile from '@site/src/data/owner-profile.json';

export { CURRENT_PRODUCT_ID, ECOSYSTEM_LASTMOD } from '@site/src/data/ecosystemMeta';

/** The product's own site: where the docs detail pages point their canonical. */
export const APP_ORIGIN = 'https://clearhire.aoneahsan.com';

export type PlatformKey = 'web' | 'android' | 'chrome' | 'npm' | 'desktop';

interface RosterRow {
  readonly id: string;
  readonly name: string;
  /** What the button calls it, when that is not the name. */
  readonly visitName?: string;
  readonly kind?: string;
  /** Its place among the main products; absent on the rest. */
  readonly mainOrder?: number;
  readonly liveUrl: string;
  readonly platforms?: Readonly<Record<string, string | undefined>>;
}

export interface ShowcaseProduct {
  readonly id: string;
  readonly name: string;
  readonly visitName: string;
  /** The developer's own site: a site about a person, never software. */
  readonly isPerson: boolean;
  readonly mainOrder: number | undefined;
  readonly liveUrl: string;
  /** Served from `static/ecosystem/<id>.svg`, the same files the app serves. */
  readonly logo: string;
  readonly platforms: readonly PlatformKey[];
}

const STORE_PLATFORM: Readonly<Record<string, PlatformKey>> = {
  playStore: 'android',
  chromeWebStore: 'chrome',
  npm: 'npm',
  desktop: 'desktop',
};

/** A site of its own counts as Web; a package page or a repository does not (the app's rule). */
function platformsOf(row: RosterRow): PlatformKey[] {
  const keys: PlatformKey[] = /^https:\/\/(www\.)?(npmjs\.com|github\.com)\//.test(row.liveUrl) ? [] : ['web'];
  for (const store of Object.keys(row.platforms ?? {})) {
    const key = STORE_PLATFORM[store];
    if (key !== undefined && !keys.includes(key)) keys.push(key);
  }
  return keys;
}

/** The render layer of the self-drop, main products first in their order, then the rest by id. */
export function showcase(rows: readonly RosterRow[], current: string = CURRENT_PRODUCT_ID): readonly ShowcaseProduct[] {
  return rows
    .filter((row) => row.id !== current)
    .map((row) => ({
      id: row.id,
      name: row.name,
      visitName: row.visitName ?? row.name,
      isPerson: row.kind === 'developer',
      mainOrder: row.mainOrder,
      liveUrl: row.liveUrl,
      logo: `/ecosystem/${row.id}.svg`,
      platforms: platformsOf(row),
    }))
    .sort((a, b) => (a.mainOrder ?? Infinity) - (b.mainOrder ?? Infinity) || a.id.localeCompare(b.id));
}

export const SHOWCASE: readonly ShowcaseProduct[] = showcase(roster.products);

/** The band above the footer: the main products only. `/ecosystem/` lists them all. */
export const BAND: readonly ShowcaseProduct[] = SHOWCASE.filter((product) => product.mainOrder !== undefined);

/** "24 products" counts software; the developer's own site is listed beside them and is not one. */
export const productCount = (products: readonly ShowcaseProduct[]): number => products.filter((product) => !product.isPerson).length;

/** A product's JSON-LD node: software he made, or his own site, which is about him. */
export function productNode(product: ShowcaseProduct): Record<string, unknown> {
  const person = { '@id': `${ownerProfile.person.url}/#person` };
  return product.isPerson
    ? { '@type': 'WebSite', name: product.name, url: product.liveUrl, about: person }
    : { '@type': 'SoftwareApplication', name: product.name, url: product.liveUrl, creator: person };
}

export const showcaseById = (id: string): ShowcaseProduct | undefined => SHOWCASE.find((product) => product.id === id);

/**
 * A word from the vendored catalogue, as the app's `t()` reads it: `common:ecosystem.visit`, or a key in the `ecosystem`
 * namespace (`page.title`), with `{{name}}` placeholders filled.
 */
export function t(key: string, values: Readonly<Record<string, string | number>> = {}): string {
  const separator = key.indexOf(':');
  const ns = separator < 0 ? 'ecosystem' : key.slice(0, separator);
  const path = separator < 0 ? key : key.slice(separator + 1);
  const root: unknown = ns === 'common' ? copy.common : copy.ecosystem;
  const found = path
    .split('.')
    .reduce<unknown>((node, part) => (node !== null && typeof node === 'object' ? Object.entries(node).find(([name]) => name === part)?.[1] : undefined), root);
  if (typeof found !== 'string') throw new Error(`ecosystem copy: no string at ${key}`);
  return found.replace(/\{\{(\w+)\}\}/g, (_match, name: string) => String(values[name] ?? ''));
}

/** The structured parts of the developer page, read as data (how many cards, which dates, which links). */
export const DEVELOPER = copy.ecosystem.developer;

/** One product page's own words: title, intro, question-headed sections, the record's facts. */
export const productPage = (id: string): (typeof copy.ecosystem.products)[keyof typeof copy.ecosystem.products] | undefined =>
  (copy.ecosystem.products as Record<string, (typeof copy.ecosystem.products)[keyof typeof copy.ecosystem.products]>)[id];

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
