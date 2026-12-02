# Version blockers

**Reviewed:** 2026-12-02

## SWC native cache on windows-p52

`@swc/html` 1.16 (Docusaurus Faster) refuses its native cache when another account can write to the user profile, and
the Codex sandbox gives one that right on this PC. The build needs the user variable
`SWC_NATIVE_BINDING_CACHE=C:\swc-native-cache`, a folder only this account can change (set 2026-12-02). Full entry and
recheck: the fleet ledger `rules-detail/package-version-known-issues.md`.

## TypeScript 7

Adopted (`~7.0.2`). `yarn typecheck` passes on it, and the site has neither `typescript-eslint` nor the Capacitor CLI,
the tools that hold the rest of the fleet on 6.0. The update scripts no longer reject `typescript` (2026-11-16).

## Dependency audit

After refreshing every compatible transitive resolution on 2026-12-02, `yarn npm audit --recursive --all`
reports 29 advisory matches: 3 critical, 21 high, 4 moderate, 1 low. The remaining packages are
`serialize-javascript`, `tar`, `tinypool`, `uuid`, `websocket-driver`, and `whatwg-encoding`.
`tinypool` 1.1.1 comes from Docusaurus 3.10.2 (`^1.0.2`); its patched 2.2.0 is a new major.
`websocket-driver` 0.7.5 comes through `sockjs` 0.3.24 (`^0.7.4`); its current line is 0.8.3.
The other findings are likewise transitive. The site uses the latest direct stable releases and
publishes static output, with no Docusaurus server exposed in production. Recheck on each Docusaurus,
local-search, and lockfile update; remove this record when the dependency graph resolves patched versions.

The install also reports peer notices inside the transitive Algolia autocomplete packages bundled by the local search stack. ClearHire does not configure Algolia. The production build completes with the supported local search configuration, so these remain upstream notices.
