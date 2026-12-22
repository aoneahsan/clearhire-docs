/**
 * More from Zaions on the docs site: the product roster, and the words for it.
 *
 * 🔴 TWO LAYERS KEEP CLEARHIRE OUT OF ITS OWN SHOWCASE: the vendored roster (`src/data/ecosystem.json`) has no ClearHire
 *    row, and `showcase()` drops the current product again here, whatever rows arrive.
 * 🔴 THE CARD LINES ARE THIS SITE'S OWN (`src/data/ecosystem-common.en.json`, 2026-12-20): what each product's reader would
 *    look up first. The app says something else about the same product, so neither repeats the other. The product pages
 *    under `/ecosystem/<id>/` carry the app's words and name the app's page as canonical. A missing key throws, so a card
 *    without words fails the build.
 * 🔴 EVERY PAGE LOADS THIS MODULE, through the footer band, so it carries only what the band shows (2026-12-22, F07).
 *    The words and facts only `/ecosystem/`, `/ecosystem/<id>/` and `/about-developer/` show are in `pageData.ts`, which
 *    loads with those pages.
 */
import roster from '@site/src/data/ecosystem.json';
import common from '@site/src/data/ecosystem-common.en.json';
import { CURRENT_PRODUCT_ID } from '@site/src/data/ecosystemMeta';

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
    .sort((a, b) => (a.mainOrder ?? Infinity) - (b.mainOrder ?? Infinity) || byId(a.id, b.id));
}

/**
 * Ids are lowercase ASCII slugs, so code-point order is their order. `localeCompare` sorted them the same way but
 * started the locale collator on every page load, from the footer band (2026-12-22, F07: about 50 ms of the first
 * load on a throttled phone).
 */
function byId(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

export const SHOWCASE: readonly ShowcaseProduct[] = showcase(roster.products);

/** The band above the footer: the main products only. `/ecosystem/` lists them all. */
export const BAND: readonly ShowcaseProduct[] = SHOWCASE.filter((product) => product.mainOrder !== undefined);

/** "24 products" counts software; the developer's own site is listed beside them and is not one. */
export const productCount = (products: readonly ShowcaseProduct[]): number => products.filter((product) => !product.isPerson).length;

/** Values for a word's `{{name}}` placeholders. */
export type WordValues = Readonly<Record<string, string | number>>;

/** A key in the `common` words, written as the app writes it: `common:ecosystem.visit`. */
export type CommonKey = `common:${string}`;

export const isCommonKey = (key: string): key is CommonKey => key.startsWith('common:');

const isRecord = (value: unknown): value is Readonly<Record<string, unknown>> => typeof value === 'object' && value !== null;

/**
 * One word from a vendored catalogue, read as the app's `t()` reads it: a dotted path, then `{{name}}` placeholders
 * filled. A missing key throws, so a page without its words fails the build. `key` is only for that message.
 */
export function wordIn(catalogue: unknown, path: string, key: string, values: WordValues): string {
  const found = path
    .split('.')
    .reduce<unknown>((node, part) => (isRecord(node) && Object.hasOwn(node, part) ? node[part] : undefined), catalogue);
  if (typeof found !== 'string') throw new Error(`ecosystem copy: no string at ${key}`);
  return found.replace(/\{\{(\w+)\}\}/g, (_match, name: string) => String(values[name] ?? ''));
}

/** A word the band, the footer and link labels show on every page: `t('common:ecosystem.visit', { name })`. */
export const t = (key: CommonKey, values: WordValues = {}): string => wordIn(common, key.slice('common:'.length), key, values);
