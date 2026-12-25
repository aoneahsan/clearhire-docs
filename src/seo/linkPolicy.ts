/**
 * The link law for every link that leaves the docs (`aoneahsan-cccs-seo-aeo-standard`): a link to one of ours is
 * do-follow and carries `rel="noopener"` and nothing else; a link to anyone else also carries `nofollow`.
 *
 * 🔴 DOCUSAURUS'S DEFAULT IS RIGHT FOR NEITHER. It gives every outside link `noopener noreferrer`: the `noreferrer`
 *    hides from our own products where a visit came from, and the missing `nofollow` lets a third-party link pass
 *    ranking. Measured on the 2026-12-03 build: 1,300+ of our own links with `noreferrer`, and the Standard Webhooks
 *    and Supabase links in the developer pages without `nofollow`. The markdown link (`src/theme/MDXComponents/A`),
 *    the navbar and footer items (`docusaurus.config.ts`), the edit link (`src/theme/EditThisPage`) and the React
 *    pages' `OwnLink` (`src/components/ecosystem/parts.tsx`) all ask this module, and `buildContract.test.ts` holds
 *    every built page to it.
 */
import roster from '../data/ecosystem.json';
import { PLATFORMS } from '../data/platforms';

export const OWN_REL = 'noopener';
export const THIRD_PARTY_REL = 'nofollow noopener noreferrer';

/** Our two domains: every subdomain of either is ours. */
const OWN_DOMAINS = ['aoneahsan.com', 'zaions.com', 'lifewellapp.com', 'playrentparty.com', 'nativeupdate.com', 'emporacommerce.com'] as const;

/** Our pages on hosts we share with everyone else. */
const OWN_PATHS: Readonly<Record<string, RegExp>> = {
  'github.com': /^\/aoneahsan(\/|$)/i,
  'linkedin.com': /^\/in\/aoneahsan(\/|$)/i,
  'npmjs.com': /^\/~aoneahsan(\/|$)/i,
};

const isHttp = (value: unknown): value is string => typeof value === 'string' && /^https?:\/\//i.test(value);
const hostOf = (url: URL): string => url.hostname.toLowerCase().replace(/^www\./, '');

const ROSTER_SITES: readonly string[] = roster.products.flatMap((product) => [product.liveUrl, product.docsUrl]).filter(isHttp);

/**
 * A product of ours on a domain of its own (trizlink.com), from the ecosystem roster. 🔴 Only a site at the root of its
 * host owns the host: a product whose site is a repository page (`github.com/aoneahsan/…`) owns that page, never GitHub.
 */
const ROSTER_HOSTS: ReadonlySet<string> = new Set(
  ROSTER_SITES.map((url) => new URL(url)).filter((url) => url.pathname === '/').map(hostOf),
);

/** Exact sites, store listings, npm and repository pages the roster and this site's platform list name. */
const OWN_PAGES: readonly string[] = [
  ...ROSTER_SITES,
  ...roster.products.flatMap((product) => Object.values(product.platforms ?? {})),
  ...PLATFORMS.map((platform) => platform.href),
].filter(isHttp);

/** True for an absolute `http(s)` link: in these docs, every such link leaves the page's own routes. */
export function isOutbound(href: string): boolean {
  return isHttp(href);
}

/** True when the link points at one of ours: a site, a docs site, a store listing, a package, a repository. */
export function isOwnUrl(href: string): boolean {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return false;
  }
  const host = hostOf(url);
  if (OWN_DOMAINS.some((domain) => host === domain || host.endsWith(`.${domain}`))) return true;
  if (ROSTER_HOSTS.has(host)) return true;
  if (OWN_PATHS[host]?.test(url.pathname)) return true;
  if (host === 'play.google.com' && /^com\.aoneahsan\./.test(url.searchParams.get('id') ?? '')) return true;
  return OWN_PAGES.some((page) => href.startsWith(page));
}

/** The `rel` an outside link carries under the link law. */
export function relFor(href: string): string {
  return isOwnUrl(href) ? OWN_REL : THIRD_PARTY_REL;
}
