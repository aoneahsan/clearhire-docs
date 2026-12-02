# ClearHire Docs

Public documentation site for **ClearHire** — career tools, a resume builder and verified
employment history, in one place. Built with [Docusaurus](https://docusaurus.io) and hosted on
**GitHub Pages only** (the fleet rule for docs sites — never Firebase).

- **App:** https://clearhire.aoneahsan.com
- **Android:** https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire
- **Docs (this site):** https://clearhire-docs.aoneahsan.com
- **Built by:** the ClearHire team ([aoneahsan.com](https://aoneahsan.com))

## Develop

```bash
yarn install
yarn dev          # local dev server on http://localhost:5962
yarn gates        # strict typecheck + type-aware lint + build + SEO contract
yarn serve        # serve the built site on http://localhost:5963
```

Node 26.14.0 and Yarn 4.19.0 are pinned. Use Yarn only for local installs.

## Deploy

**GitHub Pages**, and nothing else: after the source passes `yarn gates` on `main`, publish its `build/`
output to `gh-pages`. The custom domain `clearhire-docs.aoneahsan.com` comes from `static/CNAME`.
There is no Firebase target or GitHub Actions workflow.

## Structure

```
docs/                  # Markdown content (intro, getting-started, features, guides, faq, privacy, changelog)
src/css/custom.css     # ClearHire brand palette (Sky #0EA5E9 + Green #22C55E)
src/pages/index.tsx    # Landing page
static/                # robots.txt, llms.txt, brand SVGs, CNAME, .well-known/security.txt, the IndexNow key file
src/plugins/           # discoveryFeed — emits /feed.xml from the pages' dates on every build
docusaurus.config.ts   # Site config + JSON-LD (WebSite, Organization, SoftwareApplication)
sidebars.ts            # Sidebar layout
docs/tracking/clearhire-docs-content-tracker.json  # resumable enrichment backlog (excluded from the build)
```

## Maintenance

- [docs/PACKAGES.md](docs/PACKAGES.md) records the current dependency baseline and verification commands.
- [VERSION-BLOCKERS.md](VERSION-BLOCKERS.md) records upgrades that are intentionally held.

**Last Updated:** 2026-10-21

## More from Zaions

The same team builds 22 other products. [See all products from Zaions](https://clearhire-docs.aoneahsan.com/ecosystem/) · [About the developer](https://clearhire-docs.aoneahsan.com/about-developer/)

## License

MIT © Ahsan Mahmood.
