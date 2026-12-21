# AGENTS.md — clearhire-docs

<!-- fleet:node-26-14-0 v1 --> Node 26.14.0 (.nvmrc), packages latest — 2026-12-02

Public Docusaurus documentation site for the **ClearHire** app.

**Mirror of `CLAUDE.md`** — byte-identical except this line. Update one, update the other.

| Context Budget Last Verified | 2026-10-13 — root and docs pair checked; next routine pass 2026-11-12 |
|---|---|

> Global + workspace rules auto-load every session (`~/.claude/rules/*.md`,
> `~/Documents/ahsan-work/code/CLAUDE.md`). This file is **project-specific only** — it never restates a
> global rule.

## Identity

| Key | Value |
|---|---|
| Repo | `github.com/aoneahsan/clearhire-docs` — **PUBLIC** |
| Type | Docusaurus 3 documentation site (classic preset + Mermaid) |
| Package manager | Yarn 4.19.0 only; never npm/pnpm for local work |
| Node | 26.14.0 (`.nvmrc`) |
| Maker | the ClearHire team (OD-245/252 — no page names one maker; the team page keeps the fact line "Founder: Ahsan Mahmood", OD-256). Contact aoneahsan@gmail.com |
| Live URL | https://clearhire-docs.aoneahsan.com — **GitHub Pages only**, served from the `gh-pages` branch: build locally, then publish `build/` there by hand (last publish `111c134`, 2026-11-20). No GitHub Actions workflow since 2026-10-31 (`3f3dc8a`). No Firebase target |
| Documents | the ClearHire **rebuild** (`../clearhire/`, branch `main` since 2026-10-27 (OD-283), Supabase backend, live since 2026-09-02). ✅ **Factually aligned on 2026-09-05 (OD-187)** — Supabase not Firestore, the extension page an honest notice (OD-164), wave 8's real progression, announcements, a 2.0.0 changelog entry, the three plans named. ✅ **`intro.md`'s narrative shipped 2026-09-17** — story surface `docs-site-intro`, approved at GATE 4 (OD-217); change it through `../clearhire/docs/story/`, never here |
| App URL | https://clearhire.aoneahsan.com |
| Play Store | https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire — the rebuild, 2.15.0, live on production since 2026-10-27 (owner-confirmed, OD-284) |
| Dev port | 5962 (start) / 5963 (serve) |
| Build gates | `yarn gates` = fresh strict typecheck + type-aware lint + production build + SEO contract |
| Baseline | 24 published pages (+ `MANUAL-TASKS.md`, excluded); 0 pages name Firebase/Firestore as the backend; 0 pages claim there is no paid tier (a house rule — never write it). Since 2026-09-12 the build also emits `/feed.xml` from the pages' dates (`src/plugins/discoveryFeed.ts`) and serves an IndexNow key file from `static/` |

## 🔴 Verified product facts (re-verified 2026-12-03 against the app and live checks) — do not regress these

- **Sign-in is Google-only.** There is no email/password registration.
- **iOS does not exist** — no build, not in review, no date. Never write "in development".
- **There is no browser extension.** A 1.x prototype was never published to any store and was dropped in 2.0
  (`docs/features/browser-extension.md` says what to use instead). Never link a store URL for one.
- **App analytics** (Google Analytics 4, Amplitude, Sentry; Microsoft Clarity on signed-out pages only, stopping at
  sign-in) run for everyone and have **no** user opt-out (OD-313). The provider list mirrors the app's Privacy Policy.
- **Pricing:** three plans — Free, Pro and Team. Free is a plan, not a trial. Card payments are off (OD-295): Pro and
  Team are requested in the app and the ClearHire team sets them up on the account; the Android app never sells one. A
  separate paid **white-label licence** exists, paid by Wise transfer. Never write that the app costs nothing.
- **Versions:** the docs describe the rebuild, version 2 and later (2.15.0 reached Google Play on 27 October 2026).
  1.9.0/1.9.1 were never published — do not cite them. The Play listing is authoritative for the published Android
  version.
- **No streaks.** Gamification is challenges, badges, levels and an opt-in leaderboard; points come from finishing a
  challenge, never from opening the app.
- **The developer platform is live** since 20 November 2026: API, MCP server, webhooks, calendar feed, two-step sign-in.
- **Support link** is always
  `https://aoneahsan.com/payment?project-id=clearhire&project-identifier=com.aoneahsan.clearhire`.

## Critical rules

| Rule | Detail |
|---|---|
| PUBLIC repo — no secrets | This repo is PUBLIC. NEVER commit real env/keys. Only `.env.example` if needed; `.env` stays git-ignored. |
| Honest framing | Document only real, shipped features. No fabricated stats. Verification proves the working relationship, not job performance. No "free/best/#1/top" as selling adjectives — state pricing factually instead. |
| Single source of truth | Every product fact comes from the ClearHire app code / README. Don't invent features or screens. |
| SEO floor | Every page: unique title (50-60 chars) + description (140-160), definition-first intro, 3-6 H2 sections, FAQ on feature/guide pages, author credit on longer pages. |
| One commit per batch | Docs enrichment is committed one batch at a time. |
| No persistent dev servers | Use the registered preview port only for a required render check, then stop it. |

## Hard checks before editing

1. Is the product fact you're writing backed by the ClearHire app code / README? If unsure, verify first.
2. Does the page hit the SEO floor (unique title 50-60 / description 140-160, definition-first intro,
   3-6 H2s, FAQ on feature/guide pages, author credit)?
3. Are slugs consistent with `sidebars.ts` and `routeBasePath: '/'` (config uses `onBrokenLinks: 'throw'`)?

## Verification

```bash
yarn typecheck:clean # fresh strict check (exit 0)
yarn lint            # type-aware Oxlint, zero warnings (exit 0)
yarn build           # Docusaurus → ./build (exit 0)
yarn seo:contract    # built-route contract (exit 0)
```

## Search

Local search via `@easyops-cn/docusaurus-search-local` (no Algolia account). The index is built at
compile time — **search only works against a real build** (`yarn build && yarn serve`), never `yarn start`.

## Blog

`blog/` holds the team's posts, one `.md` each (front matter: `slug`, `title`, `description`, `authors: [team]`, `image`,
`date`; `{/* truncate */}` after the opening line), each image in `static/img/social/`. Empty, the blog stays off. The first
post turns on the blog, its RSS and Atom feeds, its search index, its sitemap entries, its cards on `/sitemap` and
`/feed`, and the Blog links; the words live in `src/data/blog.ts`. Commit a post before building: an undated URL fails
the build.

## Content tracker

Resumable enrichment backlog: `docs/tracking/clearhire-docs-content-tracker.json`. The 23-page baseline is
complete; deep-enrichment batches are listed there.

## Manual / user-only tasks (deploy)

Enabling GitHub Pages and the DNS for `clearhire-docs.aoneahsan.com` are owner-only — both done in fact
(the site serves over HTTPS from GitHub, re-verified 2026-09-12) and tracked in this repo's
`docs/MANUAL-TASKS.md`, which only the owner ticks. There is no Firebase target, no deploy script and no Actions workflow (removed 2026-10-31), so a push
to `main` deploys nothing: build, then publish `build/` to `gh-pages` as a commit named `Deploy <main hash>: <what changed>`.

## Gitignore

`.gitignore` stays current with the project structure — ignore only recoverable artifacts (build, `dist`,
`www`, `node_modules`, logs, caches, IDE), never lose source. Custom rules always present: `*.ignore.*`,
`project-record-ignore/`. This is a **PUBLIC** repo → secrets, `.env` and keystores are NEVER tracked.
Full rule + private/public protocol: `~/.claude/rules/project-config.md`.
`Gitignore Last Verified: 2026-10-13` — generated `supabase/.temp/` CLI metadata is ignored and stays local; no CLI state is published.

## Last Updated

2026-12-03 — the verified-facts block re-checked against the app: no browser extension (dropped in 2.0), the
analytics providers and their no-opt-out rule, plans requested in the app (card payments off), the rebuild's version
line, no streaks, and the live developer platform. The old block had sent pages back to stale facts.

2026-12-02 — Node 26.14.0, Yarn 4.19.0, latest compatible package graph, strict TypeScript 7, and type-aware Oxlint. Local gates now include eight built-site SEO checks.

2026-11-22 — a blog that switches on with its first post (`blog/`, `src/data/blog.ts`): posts join `/feed`, `/feed.xml`, `/sitemap`, the search index and `sitemap.xml` (`/blog` dated by its newest post). The deploy lines now say what happens since the workflows went (2026-10-31): `build/` is published to `gh-pages` by hand.

2026-10-28 — readable `/sitemap` and `/feed` pages built by `src/plugins/discoveryFeed.ts`, a lastmod on every sitemap URL (an undated page fails the build, so commit before building), `/search` noindexed through a `SearchPage` wrapper, a PNG social card, the changelog's current release set to 2.15.0, and the phone app view page. The app's branch and Play rows above now read `main` and 2.15.0.

2026-10-21 — Docusaurus 3.10.2, React 19.3.1, Yarn 4.18.1, Node 24.13.0 and the current GitHub Pages actions are pinned. `PACKAGES.md` and `VERSION-BLOCKERS.md` record the verified dependency baseline, audit, and TypeScript hold. Published content did not change; the context cooldown remains 2026-11-12.

2026-10-13 — context pair refreshed on the 30-day fleet cadence; the Android release statement and generated CLI ignore now match the checked-in project state. No site page or product copy was changed.

2026-09-17 — `intro.md` carries the approved story narrative (GATE 4, OD-217); the front matter is unchanged.

2026-09-12 — the second audit pass: the *Documents* and *Baseline* rows now say the site is aligned to the
rebuild (OD-187, 2026-09-05) with only `intro.md`'s narrative owed; the `discoveryFeed` plugin and the IndexNow key
file recorded (OD-190); the manual-tasks section no longer names a Firebase target that never existed for this
site.

2026-08-17 — context pass. Two fleet-copied blocks were removed as **superseded global law**, not as project
knowledge: `## Sub-agents & Skills — Main-Context-First` and `<!-- RULE:main-context-model-workflow
v2026-07-16 -->` (owner directives 2026-07-11 / 2026-07-14, fleet-rolled 2026-07-16). They allowed a default
`general-purpose` / `Explore` / `Plan` / `fork` agent for read-only, no-skill exploration and named Opus 4.8
as the execution model. Current law bans **every** default sub-agent including read-only exploration, and
lives in `~/.claude/rules/subagent-orchestration.md` + `skill-bindings.md`, which auto-load — so a copy here
could only drift. Multi-phase work still keeps `docs/features/<slug>/00-tracker.json`; plans live in
`~/.claude/plans/`; the global records are in the `ahsan-notebook` repo under `static/assets/claude-code/`,
which the `~/.claude/…` paths symlink into. The `CLAUDE.md`/`AGENTS.md` pair was also re-merged, since each
side carried sections the other lacked.

2026-07-21 — accuracy pass vs the app: sign-in Google-only, iOS/extension claims corrected, version claims
fixed, payment links parameterised, local search added, broken-link/anchor checks set to `throw`.

## 🔴 Where the project state lives — read this before planning anything

| Read first | [`../RESUME-HERE.md`](../RESUME-HERE.md) — the only file that has to be read whole |
|---|---|

Its §0 is the daily answer: what is done, what is left, what is waiting on the owner, what is next. **Every
figure in it is read from [`../clearhire/docs/PROJECT-STATE.json`](../clearhire/docs/PROJECT-STATE.json),
which is GENERATED** — `cd ../clearhire && yarn state` rewrites it, and `yarn state:assert` (part of
`yarn test`) fails the suite when it is stale. 🔴 **Never retype a figure out of it into any file here.**
Companions: `../STATUS.md` (narrative roll-up) · `../DECISIONS-LOG.md` (settled questions) ·
`../clearhire/docs/features/<wave>/00-tracker.json` (**the truth**, sub-task by sub-task) ·
`../clearhire/docs/MANUAL-TASKS.md` (owner-only). When prose and a tracker disagree, **the tracker wins**.

## Stop-work Git gate

<!-- RULE:stop-work-git-gate v2026-10-20 -->

Before stopping, commit every legitimate change and work-progress checkpoint in this repository and each independent nested repository, fetch and merge the designated upstream, push the documented working branch, then verify an empty worktree and `0 0` ahead/behind. Never stash, discard, reset, rebase, or force-push. If synchronization is blocked, report the exact repository, branch, blocker, and next action instead of calling the work complete. The full workflow remains authoritative in `~/.claude/rules/git-workflow.md`.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
