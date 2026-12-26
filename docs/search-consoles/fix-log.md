# Search console fix log: ClearHire docs (`clearhire-docs.aoneahsan.com`)

Newest entry first. One section per issue. `live-verified` is ours; `indexed` belongs to Google. This folder is
excluded from the published site (`docusaurus.config.ts:202`).

## The speed check measured Chrome's own experiments: the gate's Chrome runs without the testing config (SEO-33, SEO-34) · 2026-12-22 · gate ahsan-notebook `6aecaa7e` (gh-pages `253c2fd`)

Status: live-verified 2026-12-22. The live gate passed on the corrected Chrome: SEO and AEO, 0 open, 0 not run (SEO-13,
SEO-33 and SEO-34 pass). seo-submit: IndexNow accepted 85 addresses (200).

Before: after the `253c2fd` release the live gate failed the home again: performance 83, TBT 696 ms. Five runs on the
gate's flags gave TBT 389, 160, 542, 364 and 201 ms; five on Lighthouse's default flags 730, 589, 774, 102 and 1,481 ms.
The traces showed that the blocking was not the page's work:

| What held the main thread (trace evidence) | Cause | Root fix | Proof |
|---|---|---|---|
| A late layout of 47 to 70 ms, 3 to 5 ms after `AIPageContentAgent::ContentBuilder::Build`, taking in the manual sections that `content-visibility: auto` had skipped | Chrome's AI page-content extraction, an experiment Chrome for Testing switches on from Chromium's field-trial testing config. The gate's flags had dropped OptimizationHints that morning, because it makes Chrome 151 crash at start on a Mac, which let the extraction run | The gate's Chrome starts with `--disable-field-trial-config`, as Puppeteer's does (`aoneahsan-cccs-seo-aeo-standard/scripts/lib/lighthouse.mjs`) | no extraction in 5 live runs |
| The old blank page's `LayerTreeHost::~LayerTreeHost`, one second after the commit, waiting 65 to 384 ms on the GPU | Skia Graphite on Dawn, from the same testing config: each shader compiles cold (Lighthouse clears the shader cache), 45 to 350 ms each, and the teardown waits for them. Lighthouse's simulation counts the wait four times | The same flag: Chrome draws with its default Ganesh on ANGLE | no Graphite pipeline; the teardown takes 2 ms |

After, five live runs on the corrected flags: performance 99, 99, 97, 100 and 100; TBT 82, 121, 206, 61 and 72 ms; LCP
1.06 to 1.26 s; CLS 0. What is left is the page's own work: a first layout of about 28 ms (17 ms of it shaping 34 blocks
of text) and main.js's compile and run, about 35 ms (unthrottled). Control: the same build with a planted 60 ms task
after load takes the median TBT from 31 to 225 ms, so the corrected gate still catches the page's work. Live with this
release too: the home's date words formatted at build time (`9a967c8`) and the roster from the record (below).

### Pending
| Item | Why not done | Who | Next action |
|---|---|---|---|
| Markdown pages, measured again on the corrected gate: `/features/career-tools/` TBT 184, 335 and 181 ms; `/developers/api/` 220, 387 and 134 ms (performance 91 to 99) | The gate measures the home. On `/developers/api/` the first layout takes in the whole page at once (54 to 59 ms), the code-block chunk (`8127`, 43 KB, Prism) runs 30 ms of microtasks, and hydration 40 to 60 ms | agent | lay the doc body out as it scrolls, as on the home, and load Prism only on a page with code |

## More from Zaions: the roster from the record's `bde090b` · 2026-12-22 · commit `ea963c2` (gh-pages `253c2fd`)

Status: live-verified 2026-12-22. `src/data/ecosystem.json` is vendored again from
`projects-finalization-record/ecosystem/products.json` at `bde090b` (the roster of 20 December): the MacCleanup and
WindowSweep docs moved to `macleanup-docs.aoneahsan.com` and `windowsweep-docs.aoneahsan.com`, and the copy now
records its `sourceCommit`. Growthify (waitlist) and LearnQuest (being rebuilt) stay out, as the roster marks them
`showcase: false`. Live: `main.0877867e.js` and the HTML of `/`, `/ecosystem/`, `/ecosystem/macleanup/` and
`/about-developer/` are byte-identical to the build; six pages rendered at 1440 and 390 with no errors; `/ecosystem/`
lists 24 products and never ClearHire.

## Docs home speed: the first script carries only what every page needs, and the home lays out as it scrolls (SEO-33, SEO-34) · 2026-12-22 · commit `b641134` (gh-pages `1e4a0a0`)

Status: live-verified 2026-12-22. The live home and `/developers/webhooks/` are byte-identical to the build, and so is
`main.3505dd1b.js`; six pages rendered live at 1440 and 390 with no errors. The live gate passed: SEO and AEO, 0 open,
0 not run (SEO-13, SEO-33, SEO-34 pass). IndexNow accepted 85 addresses (200). Before: the live gate on 22 December failed the home: performance 75, TBT 1,278 ms (median of three
mobile Lighthouse runs). New contract "keeps Prism and the ecosystem pages' words out of the first script, and still
highlights bash and PHP" (runs in `yarn seo:contract`), seen failing on four planted defects: Prism's core put back in
`main.js`, the developer page's heading in `main.js`, the bash block and the PHP block left plain.

| What was slow (evidence) | Root fix | Proof (local build, median of three mobile Lighthouse runs) | Live proof |
|---|---|---|---|
| The home's first layout took in all ~4,000 words: Layout 136 ms of a 180 ms task, unthrottled | `content-visibility: auto` with measured height estimates on the manual below "Start here" (`src/pages/index.module.css`), the band and the footer | after this alone: performance 96, TBT 202 ms | live gate pass |
| The theme's Prism client module ran prism-react-renderer on every page: 43% of the 509 ms startup script on a 4× throttled phone | `src/plugins/prismWithCodeBlocks.ts` takes it out through `configureWebpack`; the `src/theme/CodeBlock` wrapper calls the theme's `prism-include-languages` with the code; `additionalLanguages` is bash and PHP (PHP blocks were plain text) | `main.js` 599 → 458 KB; Prism is a 133 KB chunk that only Markdown pages load | live gate pass |
| The ecosystem pages' 42 KB of words loaded with the footer band on every page: 24% of the startup script | the vendored copy split along the app's namespaces: `src/data/ecosystem-common.en.json` (every page) and `src/data/ecosystem-pages.en.json`, read through `src/components/ecosystem/pageData.ts` by `/ecosystem/`, `/ecosystem/<id>/` and `/about-developer/`; the date formatter and the developer links moved with them; the band sorts ids without starting the locale collator | home: performance 100, TBT 29 ms, LCP 1.5 s, CLS 0; accessibility 97, best practices 100, SEO 100 | live gate pass |
| The home's date words started an `Intl.DateTimeFormat` at import: 117 ms of the throttled startup (live trace, 4× CPU) | Formatted at build time in `docusaurus.config.ts` (`customFields.homeUpdatedOn`); the contract checks the words beside the date, seen failing on a planted "21 Dec 2026" | local: performance 100, TBT 41 ms; the home chunk has no date formatter | pending deploy (next docs release) |

Rendered at 1440 and 390 with no errors: `/`, `/developers/webhooks/`, `/developers/api/`, `/ecosystem/`, `/about-developer/`,
`/compare/`. A click from `/developers/` to `/developers/api/` renders the bash block highlighted.

Live Lighthouse varies from run to run on the same build: seven mobile runs on 22 December gave TBT 36 to 585 ms
(performance 85 to 100). The work underneath is the same, a first layout of about 37 ms and main.js's 40 ms compile and
run (unthrottled); where it lands beside the first paint decides the count. The gate's median passed.

### Pending

Both rows moved to the entry of 22 December above: the swing from run to run was Chrome for Testing's own
experiments (closed, gate `6aecaa7e`), and the Markdown pages were measured again there., then load the code block only on pages with code |

## Comparison guides: the last six read again, and the index's dates · 2026-12-22

Status: live 2026-12-22 (main `728e866`, gh-pages `77f2169`): `/compare/` and `/compare/enhancv/` served byte for byte as
built, and with `/compare/glassdoor-reviews/` rendered at 1440 and 390 with no errors. New contract `src/seo/compareIndex.test.ts` (runs in `yarn seo:contract`): every "Checked" cell on
`/compare/` equals its guide's `last_update`, in the index's language, and every guide has one row. Seen failing on
the live defect (all five indexes) and on a planted missing row (French index without Blind).

| Guide | What was wrong | Root fix | Live proof |
|---|---|---|---|
| `/compare/` in en, es, fr, hi and zh-Hans | Every "Checked" cell said 1 December 2026; 36 guides had been read on 20 December | Each cell now carries its guide's own date; the index is dated 22 December | live 2026-12-22 |
| `/compare/enhancv` | Pro Monthly and Pro Semiannual: "No public price" | $39 a month and $99 per 6 months, from the US price list in Enhancv's page, in five languages | live 2026-12-22 |
| `/compare/myperfectresume` | The trial price unread; US prices carried from 1 December | $2.95 for 14 days; every price read on 22 December, in five languages | live 2026-12-22 |
| `/compare/visualcv` | The builder page had refused our reader on 20 December | Read on 22 December: PDF, Word or plain text, in five languages | live 2026-12-22 |
| `/compare/ziprecruiter`, `/compare/glassdoor-jobs`, `/compare/glassdoor-reviews` | Still dated 1 December 2026 | Read again on 22 December; ZipRecruiter's links now cite `/plans` (`/pricing` redirects there); the reviews guide says the guidelines page opened without its text | live 2026-12-22 |

## Comparison guides: rival sources read again · 2026-12-20

Status: live 2026-12-20. `tsc --noEmit` clean. No contract covers the guides' price tables.

| Guide | What was wrong | Root fix | Live proof |
|---|---|---|---|
| `/compare/kickresume` | The text and three table notes quoted a 57% offer that has ended | The billed amounts instead ($96 a year, $54 a quarter), in en, es, fr, hi and zh-Hans | live 2026-12-20 |
| `/compare/we-work-remotely` | The bulk note said the $134.55 offer ran until 4 December | What the page showed on 20 December, in en, es, fr, hi, zh-Hans and ru | live 2026-12-20 |
| Plan rows with no price | "No public price" beside a note opening "Quote only" | The opening words are gone in every locale that has the guide | live 2026-12-20 |
| 36 of 39 guides | "Facts checked 1 December 2026" | 20 December 2026 in the description, the text and `last_update`, in every locale that has the guide | live 2026-12-20 |
| ZipRecruiter and both Glassdoor guides | Their pages refused every reader | Unchanged; they keep 1 December 2026 | none |

## clearhire-docs#1 and the docs-home plan: a home of its own, every page linked, rebuilt band · 2026-12-20 · commit `8c3b89e` (gh-pages `c6392ca3`)

Status: live-verified, google-pending. Six live pages are byte-identical to the build. Typecheck, lint and 17 contract
checks passed; rendered at 1440 and 390, light and dark, no errors. IndexNow accepted 85 URLs (200).

| Box | SA | What was wrong (evidence) | Root fix | Contract test | Live proof |
|---|---|---|---|---|---|
| 1 · home not indexed | SA-P32 | the home was a hero and six feature cards | `src/pages/index.tsx`: an introduction written for the manual, "Start here" in five steps, ten popular guides, five questions with `FAQPage`, the plans and a date (`src/data/homeMeta.ts`) | "introduces ClearHire on the home page: over 500 words, its date, and links to the product, its plans and its app" | `/` 200, byte-identical, 1,757 words on the page |
| 2 · 34 compare pages | SA-P32 | each already carried the rival's dated prices, sources and a way to move; some had one link in | each page now ends with the rivals of the same kind, by name (`docs/compare/*.md`). Facts read 2026-12-01 | "links every submitted page from the text of at least two others" | all listed pages 200, indexable, in the sitemap |
| 3 · 3 white-label pages | SA-P32 | the audit asked for noindex | overruled (below); the licence states, the setup page and the questions now link each other in their text | no noindex; two links in | 200, no noindex |
| 5 · 26 other pages | SA-P32 | several were reachable from the menu only | links in the text of related pages, each saying why to go there | the same two-links check | 64 listed addresses end on an indexable page in the sitemap; the shortest has 1,163 words |
| Band and `/ecosystem/` | SA-P22 | product order was old, two products missing, his own site described as software | `src/data/ecosystem.json`, `src/data/ecosystemMeta.ts`: the owner's order, 19 in the band, his site as a `WebSite` about a person | "shows the main products in the band and all of them on /ecosystem/, and calls his own site a site" | `/ecosystem/` 200, byte-identical |
| Publisher and offers | SA-P20 | paid prices were not in the data on every page | `docusaurus.config.ts` | "names every paid price in the offers, and links the project page from every footer" | live with the build |

Also: the two links in the footer's credit line were too dark to read on the slate (`src/css/custom.css`).

Overruled by owner law: box 3 → the white-label pages stay indexable and in the sitemap, and say only what ClearHire's
licence does.

### Pending
| Box | Why not done | Who | Next action |
|---|---|---|---|
| Whether Google indexes the home and the listed pages | only Google can answer it | audit | inspect the URLs after the next crawl |

### Retest
```
H=https://clearhire-docs.aoneahsan.com
curl -s $H/ | grep -c '"@type":"FAQPage"'
for p in / /compare/indeed/ /white-label/faq/ /ecosystem/ /about-developer/; do
  echo "$p $(curl -s -o /dev/null -w '%{http_code}' $H$p) noindex=$(curl -s $H$p | grep -ci 'content="noindex')"; done
curl -s $H/sitemap.xml | grep -c '<loc>'
yarn build && yarn seo:contract
```

## Docs release beside app Release 1d: answer-first pages, a white-label section of its own (SA-P32) · 2026-12-04 · commit `76d89a1` (gh-pages `5ca638f`)

Status: live-verified, google-pending. Published 2026-12-04 (UTC) after the app's Release 1d went live. Gates: type
check, lint, the build with no warnings, then `seo:contract` 11 of 11. The fresh build rendered locally on 8 pages, then
live at 1440 and 390 on 9 (`/`, `/intro/`, the four white-label pages, `/guides/ats-resume-checker/`,
`/getting-started/quick-start/`, `/features/career-tools/`): zero failures, cache off. Live `assets/js/main.c8853b72.js`
and `runtime~main.70b321cd.js` have the same SHA-256 as the local build (`76d554ad…` and `60cd797a…`). IndexNow accepted
the 34 pages whose source changed (HTTP 200, 09:14Z).

| Item | What changed | Live proof (command → result) |
|---|---|---|
| Answer-first openings | thirty feature, guide, developer and getting-started pages open with a direct answer | `curl -s https://clearhire-docs.aoneahsan.com/getting-started/quick-start/` → 200, h1 rendered at 1440 and 390 |
| SA-P32 · white-label section | the four pages say what a licensed ClearHire carries, in its own words (new title, description and "What a licensed copy carries") | `curl -s https://clearhire-docs.aoneahsan.com/white-label/ \| grep -c 'What a licensed copy carries'` → 2 |

### Pending
None for this release. App ISSUE-074 (the white-label pages' layout) is the app's, not the docs'.

## Docs release beside app Release 1c.1: the data export guide lists what the file holds · 2026-12-04 · commit `599ed6d` (gh-pages `0d416c7`)

Status: live-verified, google-pending. Published 2026-12-03 (UTC) after the app's Release 1c.1 went live, so the guide
describes the export people can actually take. Gates: the build, then `seo:contract` 11 of 11. Live
`assets/js/main.3b7fdfe4.js` and `runtime~main.141ec60b.js` have the same SHA-256 as the local build (`6f11f6db…` and
`491242bf…`). 8 live renders, the changed guide among them at 1440 and 390: zero failures, every page on
`main.3b7fdfe4.js` (19:48:29Z). IndexNow 200 for the guide (19:48:40Z).

| Item | What changed | Live proof (command → result) |
|---|---|---|
| App ISSUE-053 · data export guide | `docs/guides/data-export-and-deletion.md` lists what the file holds and what it leaves out, matching the live export (23 tables; the other half of a conversation, a company's countersignature, other people's reviews and identity documents left out) | `curl -s -o /dev/null -w '%{http_code}' https://clearhire-docs.aoneahsan.com/guides/data-export-and-deletion/` → 200 |

## Docs release beside app Release 1c: answer-first pages, career tools after OD-310, the link law · 2026-12-03 · commit `cdf697d` (gh-pages `beac8db`)

Status: live-verified, google-pending. Published 2026-12-03 after the app's Release 1c went live. Live
`assets/js/main.8d08e46e.js` and `runtime~main.eca5975f.js` have the same SHA-256 as the local build (`2c37c7a6…` and
`66264994…`). The fresh build was rendered locally and then live at 1440 and 390 on 12 pages: `/`, `/intro/`, `/faq/`,
`/privacy/`, `/features/career-tools/`, both changed guides, `/ecosystem/`, `/about-developer/`, `/apps/`, `/sitemap/`
and `/compare/`. All answered 200 with zero console errors and no sideways scroll, each with one self-canonical and
`index, follow`. A made-up address answered 404. IndexNow 200 for 85 URLs (16:46Z).

| Item | What changed | Live proof (command → result) |
|---|---|---|
| clearhire-docs#1 box 1 · home | answers "What is ClearHire?" first | `curl -s https://clearhire-docs.aoneahsan.com/ \| grep -o 'What is ClearHire?'` → match |
| App ISSUE-039 · FAQ | the pricing answer no longer links `aoneahsan.com/payment`; the about pages keep the approved support link | `curl -s https://clearhire-docs.aoneahsan.com/faq/ \| grep -c 'aoneahsan.com/payment'` → 0 |
| OD-310 · career tools | the four tools that moved open ZTools, do-follow | `curl -s …/features/career-tools/ \| grep -oE '<a [^>]*ztools\.zaions\.com[^>]*>'` → 4 tool links and the ZTools home, each `rel=noopener` only |
| Link law | every outside link in Markdown goes through one policy (`src/seo/linkPolicy.ts`); ours do-follow, others `nofollow noopener noreferrer` | `yarn seo:contract` (build contract) green before publish |

## SA-P22 — More from Zaions, `/ecosystem/`, `/about-developer/`, footer credit · 2026-12-02 · commit `c85a23a` (gh-pages `f50cdef`)

Status: live-verified, google-pending. Published 2026-12-02: live `assets/js/main.6d705077.js` = local build (SHA-256
`71d93cc4…` both). Rendered live at 1440 and in the 390 app view on `/`, `/ecosystem/` (grid and table),
`/ecosystem/trizlink/`, `/about-developer/`, `/sitemap/`: zero console errors, no sideways scroll. The band above the
footer advances every 10 s, holds on hover and Pause, and never moves under reduced motion. IndexNow 200 for 85 URLs.

| SA | What was wrong | Root fix | Contract test | Live proof |
|---|---|---|---|---|
| SA-P22 | no footer credit, no `/ecosystem/`, no `/about-developer/` (404) | `src/theme/Footer/index.tsx` (band), `src/pages/ecosystem.tsx`, `src/pages/about-developer.tsx`, `src/plugins/ecosystemPages.ts` (22 product pages), `docusaurus.config.ts` `FOOTER_CREDIT` | `buildContract.test.ts` "submits /ecosystem/ and /about-developer/…" | both pages 200, self-canonical, in `sitemap.xml` (2026-12-02) and on `/sitemap` |
| duplicates | the 22 product pages repeat the app's words | each names `clearhire.aoneahsan.com/ecosystem/<id>` as canonical and stays out of `sitemap.xml` (the ZTools docs precedent) | same test: one canonical per product page | `/ecosystem/trizlink/` → canonical `https://clearhire.aoneahsan.com/ecosystem/trizlink` |
| link law | our own links went out as `noopener noreferrer` (Docusaurus default) | `src/components/ecosystem/parts.tsx` `OwnLink`: `rel="noopener"` only | — | Visit links carry `rel=noopener` |

## clearhire-docs#1 — [SEO][URGENT][PENDING] URL-level indexing + AEO fix list · 2026-11-27 · commit `31aab6b` (gh-pages `a9edfbe`)

Status: partly done — fixed boxes live-verified, google-pending; box 1 (docs-home copy) published 2026-12-03 with
gh-pages `beac8db`; box 5 pending (below).
Published 2026-11-27; IndexNow 200. Live: `/faq` → 301 `/faq/`; `/faq/` canonical
`https://clearhire-docs.aoneahsan.com/faq/` (one); `"@type":"FAQPage"` in the raw HTML.

| Box | SA | What was wrong (evidence) | Root fix (file:line) | Contract test | Live proof (command → result) |
|---|---|---|---|---|---|
| Owner law · one slash form | SA-P26 | `trailingSlash: false` wrote `page.html`; GitHub Pages 404s `/page/` | `docusaurus.config.ts:144` (`trailingSlash: true`); sitemap listing dates in the slashed form `:252`, `:262`; `static/llms.txt` links slashed | `src/seo/buildContract.test.ts` "slashed form, each one a built page", "no page.html", "llms.txt" | live 2026-12-20: `curl -sI https://clearhire-docs.aoneahsan.com/faq` → 301 to `/faq/`; `/faq/` → 200 |
| 1 · home not indexed | SA-P32 | home copy is generic feature cards | `src/pages/index.tsx`: an answer under "What is ClearHire?", six cards each linking the page that explains it, a description and tagline (`docusaurus.config.ts:56`) only this site can carry; the false "streaks" claim gone from the home, the changelog, analytics and `llms.txt` (2026-12-03, OD-307 terms). Links in already exist: app footer "Docs" (do-follow), docs home → app, Google Play, aoneahsan.com | one self-canonical, no noindex | live 2026-12-03 (gh-pages `beac8db`): `curl -s https://clearhire-docs.aoneahsan.com/ \| grep -o 'What is ClearHire?'` → match |
| 2 · 34 compare pages | SA-P32 | each page already carries the rival's dated prices, a migration path, what you give up and nofollow source links | no change (owner law: stay indexed and submitted) | canonical + no noindex on all | — |
| 3 · 3 white-label pages | SA-P32 | audit asked for noindex | overruled (below) | no noindex | — |
| 4 · feeds / `.md` mirrors | SA-P33 | the build has no `.md` mirror; `feed.xml` as "crawled, not indexed" is expected | none needed (GitHub Pages cannot send headers in any case) | — | — |
| 5 · 26 content pages | SA-P32 | Google quality signal | Pending content batch; the slash change gives each page one URL form | one self-canonical each | — |
| 6 · AEO: FAQ without FAQPage | SA-P30 | `/faq` shows 16 questions, no FAQPage JSON-LD | `src/plugins/faqSchema.ts:43-58` reads every `<h3>` question and its answer off the BUILT page and writes the JSON-LD into its head at `:61`; registered `docusaurus.config.ts:281` | "marks up the FAQ page with exactly the questions and answers it shows" | pending: `curl -s https://clearhire-docs.aoneahsan.com/faq/ \| grep -o '"@type":"FAQPage"'` |
| Owner law · no tag pages | SA-P32 | none were ever generated (no `tags:` front matter in the repo's history; none in the console lists) | `docusaurus.config.ts:211-212` (`tags: false`, inline tags fail the build) | "publishes no generated tag pages" | — |
| Owner law · broken links fail | SA-P26 | already `onBrokenLinks: 'throw'` | unchanged | config test | — |

Overruled by owner law (2026-11-27):
- Box 3 (noindex the white-label pages, drop from sitemap) → kept indexable and submitted; the link law forbids
  noindex on a public page.
- Box 2 (cut or 301 compare stubs) → kept; every page already carries verified, dated specifics and 10+ rivals stay.
- Box 4 (`X-Robots-Tag: noindex` on `.md` mirrors) → no mirror exists; the owner's form is a canonical header, never
  noindex.
- `/docs/tags/*` redirects → not applicable: this site never had a `/docs/` route base or a tag page.

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| 5 · 26 pages' unique angle | content batch, covered by OD-307 (SEO-required copy on existing pages) | agent | Release 1d, with SA-P32's white-label text |
| Ten locales | the site ships `en` only; this fix added no reader-facing string | owner (`/languages` run) | — |

Done since: compare facts re-read from each rival's own pages on 1 December 2026 and live (`curl -s
https://clearhire-docs.aoneahsan.com/compare/blind/ | grep -o 'Read on 1 December 2026'` → match, 2026-12-03).
| Sitemap resubmission | IndexNow is done (2026-11-27, 2026-12-02, and 2026-12-03 with 85 URLs, HTTP 200); the console side needs a signed-in session | owner's desktop session | resubmit `sitemap.xml` in Search Console and Bing, as the root `SEARCH-ENGINE-DESKTOP-HANDOFF.md` asks |
| ~~Deploy, live proof, IndexNow~~ | done 2026-11-27, 2026-12-02 and 2026-12-03 (gh-pages `beac8db`, see the newest entry) | — | — |

### Retest

```bash
D=https://clearhire-docs.aoneahsan.com
curl -sI $D/faq | grep -iE '^HTTP|^location'                         # 301 → /faq/
curl -s -o /dev/null -w '%{http_code}\n' $D/faq/                     # 200
curl -s $D/faq/ | grep -o '"@type":"FAQPage"'                        # present
curl -s $D/faq/ | grep -o 'rel=canonical href=[^ >]*'               # …/faq/
curl -s $D/sitemap.xml | grep -oE '<loc>[^<]+</loc>' | grep -vc '/</loc>'   # 0
for u in $(curl -s $D/sitemap.xml | grep -oE '<loc>[^<]+' | sed 's/<loc>//' | head -20); do
  echo "$u $(curl -s -o /dev/null -w '%{http_code}' $u) ${u%/} $(curl -s -o /dev/null -w '%{http_code}' ${u%/})"; done  # 200 / 301
yarn build && yarn seo:contract                                     # all passed
```

### 2026-12-21 · seo-submit · docs

- IndexNow: 85 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-21 · seo-submit · docs

- IndexNow: 85 addresses, 200
- Google sitemap: sc-domain:clearhire-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 85 addresses, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 85 addresses, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: 85 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:clearhire-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-25 · seo-submit · docs

- IndexNow: 10 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
