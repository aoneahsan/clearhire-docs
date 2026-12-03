# Search console fix log: ClearHire docs (`clearhire-docs.aoneahsan.com`)

Newest entry first. One section per issue. `live-verified` is ours; `indexed` belongs to Google. This folder is
excluded from the published site (`docusaurus.config.ts:202`).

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

Status: partly done — fixed boxes live-verified, google-pending; docs-home copy written 2026-12-03 and publishing with
the app's Release 1c (box 1); box 5 pending (below).
Published 2026-11-27; IndexNow 200. Live: `/faq` → 301 `/faq/`; `/faq/` canonical
`https://clearhire-docs.aoneahsan.com/faq/` (one); `"@type":"FAQPage"` in the raw HTML.

| Box | SA | What was wrong (evidence) | Root fix (file:line) | Contract test | Live proof (command → result) |
|---|---|---|---|---|---|
| Owner law · one slash form | SA-P26 | `trailingSlash: false` wrote `page.html`; GitHub Pages 404s `/page/` | `docusaurus.config.ts:144` (`trailingSlash: true`); sitemap listing dates in the slashed form `:252`, `:262`; `static/llms.txt` links slashed | `src/seo/buildContract.test.ts` "slashed form, each one a built page", "no page.html", "llms.txt" | pending deploy: `curl -sI https://clearhire-docs.aoneahsan.com/faq` → 301 to `/faq/`; `/faq/` → 200 |
| 1 · home not indexed | SA-P32 | home copy is generic feature cards | `src/pages/index.tsx`: an answer under "What is ClearHire?", six cards each linking the page that explains it, a description and tagline (`docusaurus.config.ts:56`) only this site can carry; the false "streaks" claim gone from the home, the changelog, analytics and `llms.txt` (2026-12-03, OD-307 terms). Links in already exist: app footer "Docs" (do-follow), docs home → app, Google Play, aoneahsan.com | one self-canonical, no noindex | pending the docs publish after app Release 1c: `curl -s https://clearhire-docs.aoneahsan.com/ \| grep -o 'What is ClearHire?'` |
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
| Sitemap resubmission | every URL moved to the slashed form | owner (GSC, Bing) + main session (IndexNow) | resubmit `sitemap.xml` after deploy |
| Deploy, live proof, IndexNow | main session owns git and deploy | main session | build → GitHub Pages → retest below |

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
