# Search console fix log: ClearHire docs (`clearhire-docs.aoneahsan.com`)

Newest entry first. One section per issue. `live-verified` is ours; `indexed` belongs to Google. This folder is
excluded from the published site (`docusaurus.config.ts:202`).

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
| Owner law · one slash form | SA-P26 | `trailingSlash: false` wrote `page.html`; GitHub Pages 404s `/page/` | `docusaurus.config.ts:144` (`trailingSlash: true`); sitemap listing dates in the slashed form `:252`, `:262`; `static/llms.txt` links slashed | `src/seo/buildContract.test.ts` "slashed form, each one a built page", "no page.html", "llms.txt" | pending deploy: `curl -sI https://clearhire-docs.aoneahsan.com/faq` → 301 to `/faq/`; `/faq/` → 200 |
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
