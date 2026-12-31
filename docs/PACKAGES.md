# Package baseline

**Verified:** 2026-12-22 (patch and minor pass, `yarn gates` green) · earlier 2026-12-02, 2026-11-16

Fixed-path fleet record (moved here from the repo root on 2026-11-16). It is excluded from the published site
(`docusaurus.config.ts` → docs `exclude`).

- Runtime: Node 26.14.0 (`.nvmrc`, `engines.node >=26.14.0`) and Yarn 4.19.0.
- Site: Docusaurus 3.10.2 with the v4 and faster future flags enabled.
- UI: React and React DOM 19.3.1.
- Search: `@easyops-cn/docusaurus-search-local` 0.55.3.
- TypeScript: `~7.1.2`, with `strict: true` and a fresh `tsc --noEmit --incremental false` gate. The site uses
  neither `typescript-eslint` nor the Capacitor CLI (see `../VERSION-BLOCKERS.md`).
- Lint: Oxlint 1.99.0 with `oxlint-tsgolint` 7.1.2000 runs type-aware rules, rejects warnings,
  and treats deprecated APIs, floating promises and unsafe assertions as errors. The only disabled
  rule is `react/react-in-jsx-scope`: Docusaurus uses the automatic JSX transform, so React imports
  are not needed for JSX.
- Vite 8.4.5 and `@types/react` 19.3.4 are current direct updates. All compatible transitive
  resolutions were refreshed. The site build and the SEO contract checks (17) pass without warnings.
- `build` runs with `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG touches Node 26's disabled
  `localStorage` and prints an ExperimentalWarning. Upstream has no option; re-check on each Docusaurus minor and
  remove the flag when a build without it prints nothing.
- Prism: `@docusaurus/theme-classic` loads Prism's languages from a client module, so prism-react-renderer ran on every
  page's first script (43% of the home's startup script on a throttled phone, 2026-12-22). `src/plugins/prismWithCodeBlocks.ts`
  swaps that module (`lib/prism-include-languages.js`) for an empty one through `configureWebpack`, and the
  `src/theme/CodeBlock` wrapper calls the theme's own `prism-include-languages` instead, so `additionalLanguages`
  (bash, PHP) still decides what registers. Neither 3.10.2 nor the 4.0 canary has an option for it. Re-check on each
  Docusaurus upgrade: the plugin stops the build if the file moves, and `yarn seo:contract` fails if Prism is back in
  `main.js` or a bash or PHP block ships plain. Remove both when the theme registers languages with the code block.

Use `yarn deps:outdated` to check the supported baseline. The required local gate is `yarn gates`.

The 2026-12-22 recursive Yarn audit reports 41 transitive advisory matches (3 critical,
30 high, 7 moderate, 1 low) across eight packages, each fixed only in a major its dependent does not allow. The dependency path and recheck condition
are recorded in `../VERSION-BLOCKERS.md`; the published Pages output is static HTML/assets.

## 2027-01-01: every package at its latest

- **`package.json`:** 3 updated; no majors.
- Node 26.15.1; indirect packages refreshed inside their ranges.
- This section replaces older notes below that say otherwise.

## History

- 2026-12-22 — no package added or removed: Prism moved out of every page's first script (above). `prismjs` stays
  the theme's own dependency; no site file imports it.
- 2026-12-22 — TypeScript `~7.0.2` → `~7.1.2`, Oxlint 1.96.0 → 1.99.0, `oxlint-tsgolint` 7.0.2009 → 7.1.2000,
  Vite 8.4.1 → 8.4.5, `@types/react` 19.3.3 → 19.3.4. No code change; typecheck, lint, build (85 pages) and the
  SEO contract pass.
- 2026-11-16 — `.nvmrc` 24.13.0 → 26.13.1, `engines.node` `>=24.13.0` → `>=26.13.1`; every package was already on
  its latest stable. `deps:outdated` / `deps:update` no longer reject `typescript`, since the site is on 7.
