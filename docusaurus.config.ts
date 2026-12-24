import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import discoveryFeed from './src/plugins/discoveryFeed';
import prismWithCodeBlocks from './src/plugins/prismWithCodeBlocks';
import ecosystemPages from './src/plugins/ecosystemPages';
import faqSchema from './src/plugins/faqSchema';
import { BLOG_DESCRIPTION, BLOG_PATH, BLOG_TITLE } from './src/data/blog';
import {OTHER_PLATFORMS, platformHref} from './src/data/platforms';
import ownerProfile from './src/data/owner-profile.json';
import ecosystemCommon from './src/data/ecosystem-common.en.json';
import { DEVELOPER_LASTMOD, ECOSYSTEM_LASTMOD } from './src/data/ecosystemMeta';
import { APPS_UPDATED, HOME_UPDATED } from './src/data/homeMeta';
import { relFor } from './src/seo/linkPolicy';

// ---------------------------------------------------------------------------
// ClearHire — Documentation site config
// Built by: the ClearHire team (https://aoneahsan.com)
// App: https://clearhire.aoneahsan.com · Play Store:
// https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire
// ---------------------------------------------------------------------------

const SITE_URL = 'https://clearhire-docs.aoneahsan.com';
/* Flip the published set only after all nine docs catalogues and pages pass parity. */
const PUBLISHED_DOCS_LOCALES = ['en'];
const APP_URL = platformHref('web');
const ORG_ID = `${APP_URL}/#organization`;
const PERSON_ID = `${ownerProfile.person.url}/#person`;
const ZAIONS_ID = `${ownerProfile.organization.url}/#organization`;
const PLAY_URL = platformHref('android');
/* Pages written as components, each dated by the day its own words last changed. The /ecosystem/<id>/ pages name the app's
   page as canonical and stay out of this sitemap (ignorePatterns). */
const STANDALONE: ReadonlyMap<string, string> = new Map([
  [`${SITE_URL}/`, HOME_UPDATED],
  [`${SITE_URL}/apps/`, APPS_UPDATED],
  [`${SITE_URL}/ecosystem/`, ECOSYSTEM_LASTMOD],
  [`${SITE_URL}/about-developer/`, DEVELOPER_LASTMOD],
]);
const PROJECT_PAGE = 'https://aoneahsan.com/projects/com.aoneahsan.clearhire';
/** One priced plan, as the app's pricing page prints it. */
const offer = (name: string, price: string, billingDuration: 'P1M' | 'P1Y', seats = 1): Record<string, unknown> => ({
  '@type': 'Offer',
  name,
  price,
  priceCurrency: 'USD',
  url: `${APP_URL}/pricing`,
  priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'USD', billingDuration, ...(seats > 1 ? { unitText: 'seat' } : {}) },
  ...(seats > 1 ? { eligibleQuantity: { '@type': 'QuantitativeValue', minValue: seats, unitText: 'seat' } } : {}),
});
/* The credit every product's footer carries (fleet law 2026-11-25, AMENDMENT 54), in the app's words. */
const FOOTER_CREDIT = [
  `<span>${ecosystemCommon.footer.credit.replace('{{year}}', String(new Date().getFullYear()))}</span>`,
  `<a href="/about-developer/">${ecosystemCommon.footer.aboutDeveloper}</a>`,
  `<a href="/ecosystem/">${ecosystemCommon.footer.moreFromZaions}</a>`,
].join(' · ');
/** A navbar or footer item that leaves the site, with the link law's `rel` (`src/seo/linkPolicy.ts`), never the theme's. */
const outbound = (label: string, href: string): { label: string; href: string; rel: string } => ({ label, href, rel: relFor(href) });

/**
 * Whether blog/ holds a post yet. Until it does, the blog stays off: an empty blog page would sit in sitemap.xml with
 * nothing on it, and a Blog link would point at it. The first post added to blog/ turns on the blog, its feeds, its
 * search index, its sitemap entries, its cards on /sitemap and /feed, and the Blog links in the navbar and the footer.
 */
const BLOG_DIR = fileURLToPath(new URL('./blog', import.meta.url));
const HAS_POSTS = existsSync(BLOG_DIR) && readdirSync(BLOG_DIR).some((name) => /\.mdx?$/.test(name));

// Page counting. The ID comes from a git-ignored `.env` (see `.env.example`); without one nothing is counted.
try {
  process.loadEnvFile('.env');
} catch {
  // no .env: the site builds without page counting
}
const gaMeasurementId = process.env.GA_MEASUREMENT_ID?.trim() ?? '';

const config: Config = {
  future: {
    v4: true,
    faster: true,
  },

  title: 'ClearHire Docs',
  tagline:
    'Career tools, a resume builder, and verified employment history, in one place. This manual says what each part does, and what it will not claim.',
  favicon: 'img/favicon.svg',

  url: SITE_URL,
  baseUrl: '/',
  // The home's "Last updated" words, formatted here at build time. A date formatter started in the browser cost
  // the home about 25 ms of startup on a throttled phone (2026-12-22, F07); src/pages/index.tsx reads the string.
  customFields: {
    pageCount: { id: gaMeasurementId },
    homeUpdatedOn: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(`${HOME_UPDATED}T00:00:00Z`),
    ),
  },
  i18n: {
    defaultLocale: 'en',
    locales: PUBLISHED_DOCS_LOCALES,
    localeConfigs: {
      en: { label: 'English', direction: 'ltr' },
      'zh-Hans': { label: '简体中文', direction: 'ltr' },
      hi: { label: 'हिन्दी', direction: 'ltr' },
      es: { label: 'Español', direction: 'ltr' },
      ar: { label: 'العربية', direction: 'rtl' },
      fr: { label: 'Français', direction: 'ltr' },
      'pt-BR': { label: 'Português (Brasil)', direction: 'ltr' },
      ru: { label: 'Русский', direction: 'ltr' },
      ja: { label: '日本語', direction: 'ltr' },
      ur: { label: 'اردو', direction: 'rtl' },
    },
  },

  organizationName: 'aoneahsan',
  projectName: 'clearhire-docs',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  // SEO + AI-citability head tags layered on top of Docusaurus per-page meta.
  // The JSON-LD payloads (WebSite, Organization, SoftwareApplication) help
  // Google Rich Results, Perplexity, ChatGPT, and Gemini extract structured
  // entity data when citing ClearHire docs.
  headTags: [
    { tagName: 'meta', attributes: { name: 'yandex-verification', content: 'bfb02722189028cf' } },
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: 'ClearHire documentation updates',
        href: `${SITE_URL}/feed.xml`,
      },
    },
    {
      tagName: 'meta',
      attributes: { name: 'application-name', content: 'ClearHire Docs' },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'apple-mobile-web-app-title',
        content: 'ClearHire Docs',
      },
    },
    {
      tagName: 'meta',
      attributes: { name: 'theme-color', content: '#0EA5E9' },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'ClearHire Documentation',
        url: SITE_URL,
        description:
          'Documentation for ClearHire, a resume builder and job board with employment history a company countersigns. Build resumes from one structured profile, ask past employers to countersign a role, search jobs, track applications, and write mutual reviews. Built by the ClearHire team.',
        inLanguage: 'en',
        publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'ClearHire' },
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'ClearHire',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Android, Web',
        offers: [
          { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD', url: `${APP_URL}/pricing` },
          offer('Pro', '9', 'P1M'),
          offer('Pro', '90', 'P1Y'),
          offer('Team', '7', 'P1M', 3),
          offer('Team', '70', 'P1Y', 3),
        ],
        url: APP_URL,
        downloadUrl: PLAY_URL,
        sameAs: [APP_URL, PLAY_URL],
        /* He made it; Zaions publishes it (`seo-aeo-standard`, owner entity). */
        creator: { '@id': PERSON_ID },
        author: { '@id': PERSON_ID },
        publisher: { '@id': ZAIONS_ID },
        description:
          'Resume builder and job board where a past employer can countersign a role. Create resumes from one structured profile, ask for and answer countersignatures, search jobs, track applications, and exchange mutual reviews between candidates and companies.',
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'ClearHire',
        url: `${APP_URL}/`,
        email: 'aoneahsan@gmail.com',
        founder: { '@id': PERSON_ID },
        parentOrganization: { '@id': ZAIONS_ID },
      }),
    },
    /* 🔴 THE PERSON AND ZAIONS, EXACTLY AS THE RECORD STATES THEM (SA-P20, owner 2026-11-25). `src/data/owner-profile.json`
       is the vendored copy of `projects-finalization-record/ecosystem/owner-profile.json`; the `@id`s live on his own
       domains, so the docs, the app and every other product name one Person and one Zaions. */
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': PERSON_ID,
        name: ownerProfile.person.name,
        alternateName: ownerProfile.person.alternateName,
        url: ownerProfile.person.url,
        jobTitle: ownerProfile.person.jobTitle,
        sameAs: ownerProfile.person.sameAs,
        worksFor: { '@id': ZAIONS_ID },
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': ZAIONS_ID,
        name: ownerProfile.organization.name,
        alternateName: ownerProfile.organization.alternateName,
        url: ownerProfile.organization.url,
        logo: ownerProfile.organization.logo,
        founder: { '@id': PERSON_ID },
        sameAs: ownerProfile.organization.sameAs,
      }),
    },
  ],

  /* 🔴 SLASHED, because GitHub Pages serves `page/index.html` with a real 301 from `/page` and 404s `/page/` when the
     build writes `page.html` (SA-P26, clearhire-docs#1, owner 2026-11-27). Canonicals, the sitemap and every internal
     link follow this one form. */
  trailingSlash: true,

  markdown: {
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },

  themes: [
    '@docusaurus/theme-mermaid',
    // Offline/local search — this is a PUBLIC docs site with no Algolia account,
    // so the index is built at compile time and shipped with the static output.
    // Note: search only works against a real build (`yarn build && yarn serve`),
    // not `yarn start`.
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexPages: true,
        indexBlog: HAS_POSTS,
        blogRouteBasePath: BLOG_PATH,
        docsRouteBasePath: '/',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarShortcut: true,
        searchBarShortcutHint: true,
      },
    ],
  ],

  clientModules: ['./src/clientModules/pageCount.ts'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal file docs/MANUAL-TASKS.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            // docs/PACKAGES.md is the fleet's fixed-path dependency record, never a published page.
            'PACKAGES.md',
            // 🔴 `tracking/` is the content tracker — an internal record of which page has been
            //    walked against which wave. It is not documentation and this repo is public.
            'tracking/**',
            // 🔴 `story/**` is excluded ahead of the story surfaces landing (part ST). The Story
            //    Bible, the voice fingerprint and every draft live under `docs/story/` in the APP
            //    repo, and if that convention is ever mirrored here the drafts must not publish.
            //    Excluding a directory that does not exist yet costs nothing; discovering the
            //    omission after a build has published somebody's working notes costs a lot.
            'story/**',
            // `search-consoles/` is the fleet's fixed-path console and fix record, never a published page.
            'search-consoles/**',
          ],
          routeBasePath: '/',
          editUrl: 'https://github.com/aoneahsan/clearhire-docs/edit/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          breadcrumbs: true,
          /* No tag pages: a generated tag list only repeats the pages it lists (SA-P32). An inline tag fails the
             build rather than quietly publishing one. */
          tags: false,
          onInlineTags: 'throw',
        },
        blog: HAS_POSTS && {
          path: 'blog',
          routeBasePath: BLOG_PATH.slice(1),
          blogTitle: BLOG_TITLE,
          blogDescription: BLOG_DESCRIPTION,
          blogSidebarTitle: 'Recent posts',
          blogSidebarCount: 10,
          postsPerPage: 10,
          showReadingTime: false,
          // A post's last update comes from git: shown under the post, and its sitemap lastmod. No name is shown.
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          // Every author and tag is defined once, in blog/authors.yml (and blog/tags.yml when a post uses one).
          onInlineAuthors: 'throw',
          onInlineTags: 'throw',
          onUntruncatedBlogPosts: 'throw',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: BLOG_TITLE,
            description: BLOG_DESCRIPTION,
            copyright: 'Made by the ClearHire team.',
            language: 'en-GB',
          },
        },
        theme: { customCss: './src/css/custom.css' },
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
          // /search is a utility page with no indexable content of its own. The blog's tag, author, archive and later
          // list pages only repeat its posts; each post is listed once, by its own URL.
          ignorePatterns: ['/search', '/blog/tags/**', '/blog/authors/**', '/blog/archive', '/blog/page/**', '/ecosystem/*/'],
          /* A lastmod on EVERY URL. The doc pages and blog posts carry their git date; the pages that list them
             (/sitemap, /feed) take the newest date of what they list, and /blog the newest of its posts. An
             undated URL fails the build, so commit a page or a post before building. */
          createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) => {
            const items = await defaultCreateSitemapItems(params);
            const blogUrl = `${SITE_URL}${BLOG_PATH}/`;
            let newest: string | null = null;
            let newestPost: string | null = null;
            for (const item of items) {
              if (item.lastmod && (newest === null || item.lastmod > newest)) newest = item.lastmod;
              if (item.lastmod && item.url.startsWith(blogUrl) && item.url !== blogUrl && (newestPost === null || item.lastmod > newestPost)) {
                newestPost = item.lastmod;
              }
            }
            if (newest === null) throw new Error('sitemap: no dated page');
            const listing = new Set([`${SITE_URL}/sitemap/`, `${SITE_URL}/feed/`]);
            const undated = items.filter(
              (item) =>
                !item.lastmod &&
                !listing.has(item.url) &&
                !STANDALONE.has(item.url) &&
                !(item.url === blogUrl && newestPost !== null),
            );
            if (undated.length > 0) throw new Error(`sitemap: undated ${undated.map((i) => i.url).join(', ')}`);
            const lastmod: string = newest;
            const listedDate = (url: string): string =>
              STANDALONE.get(url) ?? (url === blogUrl && newestPost !== null ? newestPost : lastmod);
            return items.map((item) => (item.lastmod ? item : { ...item, lastmod: listedDate(item.url) }));
          },
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [discoveryFeed, faqSchema, ecosystemPages, prismWithCodeBlocks],

  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      {
        name: 'description',
        content:
          'Documentation for ClearHire: build resumes, get past roles countersigned, search jobs and track applications. Web and Android. By the ClearHire team.',
      },
      /* ClearHire's own terms, then his list once (`seo-aeo-standard`); never visible copy. */
      {
        name: 'keywords',
        content: `clearhire, resume builder, countersigned employment history, employment verification, job search, career tools, ${ownerProfile.keywords}`,
      },
      { name: 'author', content: `${ownerProfile.person.name} (aoneahsan)` },
      {
        name: 'robots',
        content:
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:creator', content: '@aoneahsan' },
      { name: 'twitter:site', content: '@aoneahsan' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'ClearHire Docs' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: { hideable: true, autoCollapseCategories: true },
    },
    navbar: {
      title: 'ClearHire',
      logo: {
        alt: 'ClearHire logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'mainSidebar',
          position: 'left',
          label: 'Docs',
        },
        { to: '/getting-started/quick-start', label: 'Get Started', position: 'left' },
        { to: '/faq', label: 'FAQ', position: 'left' },
        ...(HAS_POSTS ? [{ to: BLOG_PATH, label: 'Blog', position: 'left' as const }] : []),
        { to: '/about-the-author', label: 'The team', position: 'right' },
        {
          type: 'dropdown',
          label: 'Get ClearHire',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => outbound(platform.name, platform.href)),
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          ...outbound('GitHub', 'https://github.com/aoneahsan/clearhire-docs'),
          position: 'right',
        },
        { type: 'localeDropdown', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get ClearHire',
          items: [
            ...OTHER_PLATFORMS.map((platform) => outbound(platform.name, platform.href)),
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          title: 'Documentation',
          items: [
            { label: 'Introduction', to: '/intro' },
            { label: 'Quick Start', to: '/getting-started/quick-start' },
            { label: 'Create Your Profile', to: '/getting-started/create-your-profile' },
            { label: 'FAQ', to: '/faq' },
          ],
        },
        {
          title: 'Features',
          items: [
            { label: 'Resume Builder', to: '/features/resume-builder' },
            { label: 'Employment Verification', to: '/features/employment-verification' },
            { label: 'Job Search', to: '/features/job-search' },
            { label: 'For Companies', to: '/features/for-companies' },
          ],
        },
        {
          title: 'ClearHire',
          items: [
            { label: 'Privacy', to: '/privacy' },
            { label: 'Changelog', to: '/changelog' },
            ...(HAS_POSTS ? [{ label: 'Blog', to: BLOG_PATH }] : []),
            { label: 'Sitemap', to: '/sitemap' },
            { label: 'Updates', to: '/feed' },
            outbound('The ClearHire project page', PROJECT_PAGE),
          ],
        },
        {
          title: 'Built by the ClearHire team',
          items: [
            outbound('aoneahsan.com', 'https://aoneahsan.com'),
            outbound('LinkedIn', 'https://linkedin.com/in/aoneahsan'),
            outbound('GitHub', 'https://github.com/aoneahsan'),
            outbound('npm packages', 'https://www.npmjs.com/~aoneahsan'),
          ],
        },
      ],
      copyright: FOOTER_CREDIT,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      // The guides show bash and PHP; prism-react-renderer already carries JSON, JavaScript, TypeScript and Python. These
      // register with the code blocks (src/theme/CodeBlock), not on every page load (src/plugins/prismWithCodeBlocks.ts).
      additionalLanguages: ['bash', 'php'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
