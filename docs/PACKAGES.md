# Package baseline

**Verified:** 2026-12-02 (Node 26.14.0 and type-aware lint pass) · earlier 2026-11-16

Fixed-path fleet record (moved here from the repo root on 2026-11-16). It is excluded from the published site
(`docusaurus.config.ts` → docs `exclude`).

- Runtime: Node 26.14.0 (`.nvmrc`, `engines.node >=26.14.0`) and Yarn 4.19.0.
- Site: Docusaurus 3.10.2 with the v4 and faster future flags enabled.
- UI: React and React DOM 19.3.1.
- Search: `@easyops-cn/docusaurus-search-local` 0.55.3.
- TypeScript: `~7.0.2`, with `strict: true` and a fresh `tsc --noEmit --incremental false` gate. The site uses
  neither `typescript-eslint` nor the Capacitor CLI (see `../VERSION-BLOCKERS.md`).
- Lint: Oxlint 1.96.0 with `oxlint-tsgolint` 7.0.2009 runs type-aware rules, rejects warnings,
  and treats deprecated APIs, floating promises and unsafe assertions as errors. The only disabled
  rule is `react/react-in-jsx-scope`: Docusaurus uses the automatic JSX transform, so React imports
  are not needed for JSX.
- Vite 8.4.1 and `@types/react` 19.3.3 are current direct updates. All compatible transitive
  resolutions were refreshed. The site build and eight SEO contract checks pass without warnings.
- `build` runs with `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG touches Node 26's disabled
  `localStorage` and prints an ExperimentalWarning. Upstream has no option; re-check on each Docusaurus minor and
  remove the flag when a build without it prints nothing.

Use `yarn deps:outdated` to check the supported baseline. The required local gate is `yarn gates`.

The 2026-12-02 recursive Yarn audit reports 29 transitive advisory matches (3 critical,
21 high, 4 moderate, 1 low) across six packages. The dependency path and recheck condition
are recorded in `../VERSION-BLOCKERS.md`; the published Pages output is static HTML/assets.

## History

- 2026-11-16 — `.nvmrc` 24.13.0 → 26.13.1, `engines.node` `>=24.13.0` → `>=26.13.1`; every package was already on
  its latest stable. `deps:outdated` / `deps:update` no longer reject `typescript`, since the site is on 7.
