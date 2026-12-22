/**
 * THE SEO CONTRACT, READ OFF `build/` (clearhire-docs#1, 2026-11-27): what Google, Bing and an AI crawler ask of the
 * live docs site, asked of the files GitHub Pages will serve. Run after `yarn build` with `yarn seo:contract`.
 *
 * Owner law it holds (2026-11-27): GitHub Pages docs are slashed (`trailingSlash: true`, `page/index.html`); no public
 * page carries `noindex`; broken links fail the build; no generated tag pages; FAQ markup equals the visible FAQ.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

import config from '../../docusaurus.config';
import roster from '../data/ecosystem.json';
import pages from '../data/ecosystem-pages.en.json';
import { CURRENT_PRODUCT_ID } from '../data/ecosystemMeta';
import { HOME_UPDATED, TITLE_LIMIT } from '../data/homeMeta';
import { faqPairs } from '../plugins/faqSchema';
import { isOwnUrl } from './linkPolicy';

const BUILD = join(process.cwd(), 'build');
const ORIGIN = 'https://clearhire-docs.aoneahsan.com';
const read = (file: string): string => readFileSync(join(BUILD, file), 'utf8');

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [relative(BUILD, full)];
  });
}

/** `https://host/a/b/` is served from `a/b/index.html`. */
const fileFor = (url: string): string => `${url.slice(ORIGIN.length + 1)}index.html`;
const count = (html: string, pattern: RegExp): number => html.match(pattern)?.length ?? 0;
/** One attribute of a built tag; the minifier drops the quotes wherever it can. */
const attrOf = (tag: string, name: string): string | undefined => {
  const m = new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`).exec(tag);
  return m === null ? undefined : (m[1] ?? m[2] ?? m[3]);
};
const ldBlocks = (html: string): string[] =>
  [...html.matchAll(/<script\b[^>]*\btype="?application\/ld\+json"?[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1] ?? '');

type LdNode = { '@type'?: string; url?: string; offers?: { name: string; price: string }[]; '@graph'?: LdNode[] };
/** Every node on a page, graphs opened. Read as data: the minifier sorts the keys. */
const isLdNode = (value: unknown): value is LdNode => typeof value === 'object' && value !== null;
const ldNodes = (html: string): LdNode[] =>
  ldBlocks(html).map((block): unknown => JSON.parse(block)).filter(isLdNode).flatMap((node) => node['@graph'] ?? [node]);

type FaqPage = { '@type': 'FAQPage'; mainEntity: { name: string; acceptedAnswer: { text: string } }[] };

function isFaqPage(value: unknown): value is FaqPage {
  return typeof value === 'object' && value !== null && '@type' in value && value['@type'] === 'FAQPage' &&
    'mainEntity' in value && Array.isArray(value.mainEntity);
}

const built = existsSync(join(BUILD, 'sitemap.xml'));

describe('the docs config', () => {
  it('is slashed for GitHub Pages and refuses broken links (SA-P26)', () => {
    expect(config.trailingSlash).toBe(true);
    expect(config.onBrokenLinks).toBe('throw');
    expect(config.onBrokenAnchors).toBe('throw');
  });
});

describe('the built docs site, as a crawler reads it', () => {
  const sitemap = built ? read('sitemap.xml') : '';
  const submitted = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? '');

  it('submits every URL in the slashed form, each one a built page', () => {
    expect(built, 'build/sitemap.xml is missing — run `yarn build` first').toBe(true);
    expect(submitted.length).toBeGreaterThan(50);
    expect(submitted.filter((url) => !url.startsWith(`${ORIGIN}/`) || !url.endsWith('/'))).toStrictEqual([]);
    expect(submitted.filter((url) => !existsSync(join(BUILD, fileFor(url))))).toStrictEqual([]);
  });

  it('writes no page as page.html, which GitHub Pages would 404 with a slash', () => {
    const flat = walk(BUILD).filter((file) => file.endsWith('.html') && !file.endsWith('index.html') && file !== '404.html');
    expect(flat).toStrictEqual([]);
  });

  it('gives every page one title, one description, one self-canonical, and no noindex', () => {
    const wrong: string[] = [];
    for (const url of submitted) {
      const html = read(fileFor(url));
      const canonicals = [...html.matchAll(/<link[^>]*rel=canonical[^>]*href=([^ >]+)/g)].map((m) => m[1]?.replace(/"/g, ''));
      if (count(html, /<title[\s>]/g) !== 1) wrong.push(`${url}: title count`);
      if (count(html, /<meta[^>]*name=description[\s>]/g) !== 1) wrong.push(`${url}: description count`);
      if (canonicals.length !== 1 || canonicals[0] !== url) wrong.push(`${url}: canonical ${canonicals.join(',')}`);
      if (/<meta[^>]*name=robots[^>]*noindex/i.test(html)) wrong.push(`${url}: noindex`);
    }
    expect(wrong).toStrictEqual([]);
  });

  it('parses every JSON-LD block and declares no SearchAction', () => {
    const wrong: string[] = [];
    for (const url of submitted) {
      const blocks = ldBlocks(read(fileFor(url)));
      if (blocks.length === 0) wrong.push(`${url}: no JSON-LD found`);
      for (const block of blocks) {
        try {
          if (/SearchAction/.test(JSON.stringify(JSON.parse(block)))) wrong.push(`${url}: SearchAction`);
        } catch {
          wrong.push(`${url}: JSON-LD does not parse`);
        }
      }
    }
    expect(wrong).toStrictEqual([]);
  });

  it('keeps every title unique and within what a search result shows', () => {
    const titles = new Map<string, string>();
    const wrong: string[] = [];
    for (const url of submitted) {
      const title = (/<title[^>]*>([^<]*)<\/title>/.exec(read(fileFor(url)))?.[1] ?? '').replace(/&(?:amp|quot|#x27|#39|lt|gt);/g, '.');
      if (title.length > TITLE_LIMIT) wrong.push(`${url}: ${String(title.length)} characters`);
      if (titles.has(title)) wrong.push(`${url}: same title as ${titles.get(title) ?? ''}`);
      titles.set(title, url);
    }
    expect(wrong).toStrictEqual([]);
  });

  /* clearhire-docs#1 box 5. The navbar, sidebar, pagination, band and footer link everything, so
   * they prove nothing, and neither do the two pages that list every page. */
  const LISTS = new Set([`${ORIGIN}/sitemap/`, `${ORIGIN}/feed/`]);

  it('links every submitted page from the text of at least two others', () => {
    const inbound = new Map<string, Set<string>>();
    for (const url of submitted.filter((page) => !LISTS.has(page))) {
      const html = read(fileFor(url));
      const from = html.indexOf('theme-doc-markdown');
      const body = from === -1 ? (/<main[\s>][\s\S]*<\/main>/.exec(html)?.[0] ?? '') : html.slice(from, html.indexOf('</article>', from));
      for (const [tag] of body.matchAll(/<a\b[^>]*>/g)) {
        const href = attrOf(tag, 'href');
        if (href === undefined || !href.startsWith('/')) continue;
        const target = `${ORIGIN}${href.replace(/[?#].*$/, '')}`;
        if (target !== url) inbound.set(target, (inbound.get(target) ?? new Set()).add(url));
      }
    }
    const lonely = submitted.filter((url) => !LISTS.has(url) && url !== `${ORIGIN}/` && (inbound.get(url)?.size ?? 0) < 2).map((url) => `${url} from ${[...(inbound.get(url) ?? [])].join(' ') || 'nothing'}`);
    expect(lonely).toStrictEqual([]);
  });

  it('introduces ClearHire on the home page: over 500 words, its date, and links to the product, its plans and its app', () => {
    const html = read('index.html');
    const main = /<main[\s>][\s\S]*<\/main>/.exec(html)?.[0] ?? '';
    const words = main.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    expect(words).toBeGreaterThan(500);
    // the words come from docusaurus.config.ts (customFields.homeUpdatedOn), formatted at build time
    const updatedOn = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${HOME_UPDATED}T00:00:00Z`));
    expect(html).toMatch(new RegExp(`<time datetime="?${HOME_UPDATED}"?>${updatedOn}</time>`));
    const links = [...main.matchAll(/<a\b[^>]*>/g)].map(([tag]) => attrOf(tag, 'href'));
    expect(links).toEqual(expect.arrayContaining(['https://clearhire.aoneahsan.com', 'https://clearhire.aoneahsan.com/pricing', 'https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire']));
    expect(new RegExp(`<loc>${ORIGIN}/</loc><lastmod>${HOME_UPDATED}`).test(sitemap)).toBe(true);
  });

  it('keeps Prism and the ecosystem pages\u2019 words out of the first script, and still highlights bash and PHP (SEO-34, F07)', () => {
    const main = readdirSync(join(BUILD, 'assets', 'js')).find((name) => /^main\.[0-9a-f]+\.js$/.test(name));
    expect(main, 'the first script every page loads').toBeDefined();
    const first = read(join('assets', 'js', main ?? ''));
    // Prism's core defines both; nothing else in the first script does (src/plugins/prismWithCodeBlocks.ts)
    expect(first).not.toMatch(/\bobjId\b|\btokenize\b/);
    // the developer page's own heading, from src/data/ecosystem-pages.en.json
    expect(first).not.toContain(pages.developer.title);
    const block = (page: string, language: string): string => new RegExp(`class="prism-code language-${language}[\\s\\S]*?</pre>`).exec(read(page))?.[0] ?? '';
    expect(block('developers/api/index.html', 'bash')).toMatch(/class="token (?:function|parameter)"/);
    expect(block('developers/webhooks/index.html', 'php')).toMatch(/class="token variable"/);
  });

  it('shows the main products in the band and all of them on /ecosystem/, and calls his own site a site', () => {
    const rows = roster.products as readonly { id: string; mainOrder?: number; liveUrl: string }[];
    const sites = (html: string): string[] => [...html.matchAll(/<a\b[^>]*>/g)].map(([tag]) => attrOf(tag, 'href') ?? '').filter((href) => rows.some((row) => row.liveUrl === href));
    const main = rows.filter((row) => row.mainOrder !== undefined).sort((a, b) => (a.mainOrder ?? 0) - (b.mainOrder ?? 0));
    const home = read('index.html');
    expect(sites(home.slice(home.indexOf('data-zaions-band'), home.indexOf('<footer')))).toStrictEqual(main.map((row) => row.liveUrl));
    expect(new Set(sites(/<main[\s>][\s\S]*<\/main>/.exec(read('ecosystem/index.html'))?.[0] ?? '')).size).toBe(rows.length);
    const his = ldNodes(read('ecosystem/aoneahsan-portfolio/index.html')).filter((node) => node.url === 'https://aoneahsan.com');
    expect(his.map((node) => node['@type'])).toContain('WebSite');
    expect(his.map((node) => node['@type'])).not.toContain('SoftwareApplication');
  });

  it('names every paid price in the offers, and links the project page from every footer', () => {
    const software = ldNodes(read('index.html')).find((node) => node['@type'] === 'SoftwareApplication');
    const offers = (software?.offers ?? []).map((offer) => `${offer.name} ${offer.price}`);
    expect(offers).toStrictEqual(['Free 0', 'Pro 9', 'Pro 90', 'Team 7', 'Team 70']);
    expect(submitted.filter((url) => !read(fileFor(url)).includes('https://aoneahsan.com/projects/com.aoneahsan.clearhire'))).toStrictEqual([]);
  });

  it.each(['faq/index.html', 'index.html'])('marks up %s with exactly the questions and answers it shows (SA-P30)', (page) => {
    const html = read(page);
    const faq = ldBlocks(html)
      .map((block): unknown => JSON.parse(block))
      .find(isFaqPage);
    const shown = faqPairs(html);
    expect(shown.length).toBeGreaterThanOrEqual(page === 'index.html' ? 4 : 10);
    expect(faq?.mainEntity?.map((q) => ({ name: q.name, text: q.acceptedAnswer.text }))).toStrictEqual(shown);
  });

  it('publishes no generated tag pages (SA-P32)', () => {
    expect(walk(BUILD).filter((file) => /(^|\/)tags\//.test(file))).toStrictEqual([]);
  });

  it('submits /ecosystem/ and /about-developer/, and keeps each product page out with the app as its one canonical', () => {
    expect(submitted).toEqual(expect.arrayContaining([`${ORIGIN}/ecosystem/`, `${ORIGIN}/about-developer/`]));
    expect(submitted.filter((url) => /\/ecosystem\/[^/]+\/$/.test(url))).toStrictEqual([]);
    const ids = roster.products.map((product) => product.id).filter((id) => id !== CURRENT_PRODUCT_ID);
    expect(ids.length).toBeGreaterThan(20);
    const wrong = ids.flatMap((id) => {
      const html = read(`ecosystem/${id}/index.html`);
      const canonicals = [...html.matchAll(/<link[^>]*rel=canonical[^>]*href=([^ >]+)/g)].map((m) => m[1]?.replace(/"/g, ''));
      return canonicals.length === 1 && canonicals[0] === `https://clearhire.aoneahsan.com/ecosystem/${id}` ? [] : [`${id}: ${canonicals.join(',')}`];
    });
    expect(wrong).toStrictEqual([]);
  });

  it('points every docs link in llms.txt at a built page, in the slashed form', () => {
    const links = [...read('llms.txt').matchAll(/\((https:\/\/clearhire-docs\.aoneahsan\.com\/[^)]*)\)/g)].map((m) => m[1] ?? '');
    expect(links.length).toBeGreaterThan(10);
    expect(links.filter((url) => !url.endsWith('/') || !existsSync(join(BUILD, fileFor(url))))).toStrictEqual([]);
  });

  it('sends every outside link by the link law: ours with noopener alone, everyone else with nofollow', () => {
    const wrong: string[] = [];
    let checked = 0;
    for (const file of walk(BUILD).filter((name) => name.endsWith('.html'))) {
      /* Scripts are left out: Docusaurus's wrong-baseUrl notice carries a docusaurus.io link as a string, never a link. */
      const html = read(file).replace(/<script\b[\s\S]*?<\/script>/g, '');
      for (const [tag] of html.matchAll(/<a\b[^>]*>/g)) {
        const href = attrOf(tag, 'href');
        if (href === undefined || !/^https?:\/\//i.test(href)) continue;
        checked += 1;
        const rel = new Set((attrOf(tag, 'rel') ?? '').split(/\s+/).filter(Boolean));
        const lawful = isOwnUrl(href) ? rel.size === 1 && rel.has('noopener') : rel.has('nofollow') && rel.has('noopener');
        if (!lawful) wrong.push(`${file}: ${href} rel="${[...rel].join(' ')}"`);
      }
    }
    expect(checked).toBeGreaterThan(1000);
    expect(wrong.length, wrong.slice(0, 12).join('\n')).toBe(0);
  });
});

describe('the link policy', () => {
  it('knows ours from everyone else', () => {
    const ours = [
      'https://aoneahsan.com',
      'https://clearhire.aoneahsan.com/pricing',
      'https://ztools.zaions.com/bio-generator',
      'https://github.com/aoneahsan/clearhire-docs',
      'https://linkedin.com/in/aoneahsan',
      'https://www.npmjs.com/~aoneahsan',
      'https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire',
      'https://trizlink.com',
    ];
    const theirs = [
      'https://www.standardwebhooks.com/',
      'https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1',
      'https://github.com/facebook/docusaurus',
      'https://www.linkedin.com/help/linkedin/answer/a1359065',
      'https://play.google.com/store/apps/details?id=com.linkedin.android',
      'https://notaoneahsan.com',
    ];
    expect(ours.filter((href) => !isOwnUrl(href))).toStrictEqual([]);
    expect(theirs.filter((href) => isOwnUrl(href))).toStrictEqual([]);
  });
});
