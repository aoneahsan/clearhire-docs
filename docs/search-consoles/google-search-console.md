# Google Search Console: ClearHire docs

## 1. Properties

- `sc-domain:clearhire-docs.aoneahsan.com` (Domain property). The service account reads it as `siteOwner`.
- The parent `sc-domain:aoneahsan.com` lists the same sitemaps.

## 2. Verification

Domain property, verified by DNS TXT. No `google-site-verification` TXT is visible in public DNS for
`clearhire-docs.aoneahsan.com` or `aoneahsan.com` (2026-12-03), yet the property answers as verified. Handoff step G1
confirms the method. The verification string is not in the FilesHub vault today.

## 3. Sitemaps (Sitemaps API, read 2026-12-03)

| Sitemap | Submitted | Last read by Google | Errors | Warnings | URLs in that read |
|---|---|---|---|---|---|
| `https://clearhire-docs.aoneahsan.com/sitemap.xml` | 2026-11-09 | 2026-11-29 | 0 | 0 | 83 |
| `https://clearhire-docs.aoneahsan.com/feed.xml` | 2026-10-24 | 2026-12-02 | 0 | 0 | 80 |

The API's per-sitemap "indexed" figure is deprecated and reads 0; it says nothing about indexing.

## 4. IndexNow

Google does not take IndexNow. See [bing-webmaster-tools.md](./bing-webmaster-tools.md) §4.

## 5. Priority URLs (URL Inspection API, 2026-12-03)

| URL | Verdict | Google's state | Last crawl |
|---|---|---|---|
| `/` | NEUTRAL | Crawled – currently not indexed | 2026-10-13 |
| `/faq/` | NEUTRAL | URL is unknown to Google | never |
| `/intro/` | NEUTRAL | URL is unknown to Google | never |
| `/compare/` | NEUTRAL | URL is unknown to Google | never |
| `/ecosystem/` | NEUTRAL | URL is unknown to Google | never |
| `/about-developer/` | NEUTRAL | URL is unknown to Google | never |
| `/white-label/` | NEUTRAL | Discovered – currently not indexed | never |

The slashed form became the only form on 2026-11-27 (SA-P26), after Google's last crawl of most pages. The old
slashless `/faq` was crawled on 2026-09-21 and was not indexed either.

## 6. Open issues

| Console line | SA pattern | State |
|---|---|---|
| Home crawled, not indexed (`clearhire-docs#1` box 1) | SA-P32 | New home copy written 2026-12-03 (answer under "What is ClearHire?", six linked cards, unique tagline and description); publishes with app Release 1c, then G2 asks for its indexing (`fix-log.md`). |
| Slashed URLs unknown | none (discovery lag after SA-P26) | In the sitemap since 2026-11-27; Google last read it on 2026-11-29. G2 asks for indexing of the priority URLs. |
| `/white-label/` discovered, not indexed | SA-P32 | Stays indexable (owner law, 2026-11-27); unique text in Release 1d (SA-P32 white-label pass). |

## 7. Desktop handoff

G1–G4 in the container root's `SEARCH-ENGINE-DESKTOP-HANDOFF.md`.

## 8. Status

| Date | What changed | Who |
|---|---|---|
| 2026-12-03 | First API read: property, sitemaps, seven priority URLs | project agent |
