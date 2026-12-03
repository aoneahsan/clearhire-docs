# Search consoles: ClearHire docs (`clearhire-docs.aoneahsan.com`)

Fixed fleet path (`aoneahsan-cccs-seo-aeo-standard` → `references/search-consoles.md`). These files cover the docs
host. The app host has its own set in `clearhire/docs/search-consoles/`. Each SEO fix and its live proof is in
[`fix-log.md`](./fix-log.md). This folder is excluded from the published site (`docusaurus.config.ts`, `exclude`).

| Engine | Property | Read by | Last reviewed | File |
|---|---|---|---|---|
| Google Search Console | `sc-domain:clearhire-docs.aoneahsan.com`, also inside `sc-domain:aoneahsan.com` | project agent, by API (read-only) | 2026-12-03 | [google-search-console.md](./google-search-console.md) |
| Bing Webmaster Tools | not readable from here: no Bing API key in the FilesHub vault | desktop agent | not yet | [bing-webmaster-tools.md](./bing-webmaster-tools.md) |
| Yandex Webmaster | not readable from here | desktop agent | not yet | [yandex-webmaster.md](./yandex-webmaster.md) |
| Others | Brave and DuckDuckGo have no console; Naver, Seznam and Baidu are not targeted | — | 2026-12-03 | [other-engines.md](./other-engines.md) |

**API access, signed-in work and rules:** as in the app's README (`clearhire/docs/search-consoles/README.md`): the
fleet service account `search-discovery` reads with the `webmasters.readonly` scope, and signed-in steps live in the
container root's `SEARCH-ENGINE-DESKTOP-HANDOFF.md` (branch `project-root`).
