---
id: changelog
title: "ClearHire Changelog: Versions and Notable Releases"
description: "ClearHire’s release history: 2.15.0, the rebuild that reached Google Play on 27 October 2026, what it added and dropped, and the 1.12.x line before it."
slug: /changelog
sidebar_label: Changelog
---

# ClearHire Changelog

ClearHire runs on the rebuild: version 2.15.0 reached Google Play on 27 October 2026, the web app serves the same
release, and nothing from earlier versions was carried over, because the rebuild runs on a different database. This
changelog records what the rebuild added and dropped, the 1.12.x line before it, and what ClearHire does not ship: an
iOS app or a browser extension. For how any single feature works, follow the links into the
[feature pages](/features/resume-builder).

## Current release

### On the web, 25 December 2026

- **[Deleting your account](/guides/data-export-and-deletion) works again.** From 12 September it failed for anybody
  with a skill, a link, a school or an application on their account.
- **More goes with it.** Your photo, your portfolio covers and the roles companies confirmed are deleted too. What the
  other person wrote to you stays with them, whoever started the conversation.

### 2.15.0 — the rebuild

The rebuild reached Google Play as version 2.15.0 on 27 October 2026, and the web app serves the same
release. Earlier notes called it 2.0.0: the number changed so that its middle figure matches the Android
build number, and nothing else about the release changed with it.

> **This version replaces the backend. Existing installs start from an empty account: data from
> earlier versions is not carried over. Export anything you need before updating.**

That sentence is the whole of what changed for anyone who used ClearHire before, and it is deliberate
rather than a fault: 2.0 is a rebuild on a different database, and nothing was migrated across.

**What the rebuild changed under the surface:** the product runs on Supabase, a Postgres database
with row-level security, instead of Firestore. Every page was rebuilt against an approved design
rather than ported, which is why some screens read differently even where the feature is the same.

**What is new to use:**

- **[The phone app view](/features/phone-app-view)**: on a phone, ClearHire opens with a top bar, a tab bar
  and one action under your thumb (October 2026).
- **[Requesting a paid plan](/features/paid-plans)**: Pro and Team are requested in the app and set up on
  your account by the ClearHire team (October 2026).
- **[Challenges, badges and levels](/features/gamification)** with an opt-in leaderboard and, to be
  clear about what is *not* there, no streaks. Points come from finishing something, never from
  opening the app.
- **[System announcements](/features/notifications)** with three levels of loudness, one of which
  cannot be dismissed.
- **[Analytics](/features/analytics)** covering where a profile view came from, how long each
  application stage has taken, and how each resume performs.
- **A referral programme**: an invite link, points and a badge on every confirmed referral.

**What was dropped:** the [browser extension](/features/browser-extension) is not part of ClearHire
2.0. It was never published, and the page explains what to use instead.

### The 1.x line

**Version 1.12.x, 2026.** The 1.12.x line was: a profile-driven resume builder, employment verification, job search and application tracking, mutual reviews, career tools, gamification, and analytics. The web app has run the rebuild since September 2026, and the Android app joined it with 2.15.0 on 27 October 2026.

The Android app is live on [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire), but the version installed there may trail the web app while an update is in review. **The Play listing is the authoritative source for which Android version is currently published**: check it there rather than assuming it matches this page. Some earlier version numbers (1.9.0 and 1.9.1) were prepared internally and never published at all, so they do not appear as releases here.

### Recent additions

The current release added a few ways ClearHire keeps you informed, the developer platform, and internal delivery improvements:

- **[In-app notifications](/features/notifications)** for application-status changes, employment-verification results, reviews, and occasional admin announcements.
- **Optional [push notifications](/features/notifications)** you can turn on in Notification Settings. Push is off by default, and the app works fully without it.
- **[Transactional emails](/features/notifications)** about your own account: application receipts, job alerts you saved, employment-verification answers, team invitations and security notices. No marketing email.
- **Anonymous [profile-view counting](/features/analytics)**: profile views now include signed-out visitors: one count per page view, with nothing stored about who the visitor was.
- **Over-the-air updates on Android** so web-layer fixes can reach the installed app without waiting for a store release.
- **[Page tours and How ClearHire works](/features/page-tours-and-walkthrough)**: a tour of the page you are on, from a button in every header, and a public six-step walkthrough of the product.
- **[The developer platform](/developers)**, live since 20 November 2026: access keys and the API, an MCP server for AI assistants, webhooks, a calendar feed and two-step sign-in. Its own changes are listed in the [developer changelog](/developers/changelog).

## Capabilities shipped

The following describe what is available in ClearHire today, grouped by area rather than exact dates.

### Job seeker
- **Profile management** across seven sections. See [profile management](/features/profile-management).
- **Resume builder** cut from your profile, with a page-accurate preview, six export formats from PDF and DOCX to JSON and XML, and a share link you can revoke. See [resume builder](/features/resume-builder).
- **Employment verification** in five states against two clocks, seven days for a company to answer and three for you. See [employment verification](/features/employment-verification).
- **Job search** filtered by verified employer, place, remote, pay and level, with saved searches and alerts. See [job search](/features/job-search).
- **Application tracking** across twelve stages in five board phases, for applications sent through ClearHire or logged from elsewhere. See [application tracking](/features/applications-tracking).
- **Career tools**: the ATS check, interview rehearsal, a salary calculator, letters and guides, most of them without an account. Four tools open ZTools instead. See [career tools](/features/career-tools).
- **Challenges and levels**: five challenges, eight badges, six levels and an opt-in leaderboard, and no streaks. See [challenges and levels](/features/gamification).
- **Analytics** on four screens, every figure labelled Measured, Derived or Not counted. See [analytics](/features/analytics).
- **Developer platform**: access keys, the `/v1` API, an MCP server for AI assistants, webhooks and calendar feeds. See [ClearHire for developers](/developers) and the [developer changelog](/developers/changelog).
- **Notifications and emails**: in-app notifications, optional push and a few transactional emails. See [notifications and emails](/features/notifications).

### Company
- **Company listings** with a description, industry, size, locations, logo and colours. A claim needs an address at the company’s own domain, and until it is confirmed it can change only the description and logo.
- **Job posting** with requirements and salary ranges.
- **Applicant tracking**, **talent search** and **employer-side verification**. See [for companies](/features/for-companies).
- **Reviews** in both directions, one reply each and no score. See [company reviews](/features/company-reviews).

## Platforms

| Platform | Status |
| --- | --- |
| Web (PWA) | Live at [clearhire.aoneahsan.com](https://clearhire.aoneahsan.com) |
| Android | Live on [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire); the listing shows the published version |
| iOS | Not built. No release planned or dated |
| Browser extension | **Dropped in 2.0.** The 1.x prototype (1.2.0) was never published; see [browser extensions](/features/browser-extension) |

## Not yet available

- **iOS app**: there is no iOS build. It is not in review, not in beta, and has no target date.
- **Browser extension**: a 1.x prototype that was never published to any store and is **not part of ClearHire 2.0**. See [browser extensions](/features/browser-extension).

If either ships, this changelog and the relevant pages will be updated with the real store link.

## FAQ

### What version is ClearHire on?
These docs describe the rebuild, version 2 and later, which the web app runs. For the Android version currently published, check the [Google Play listing](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire). It is authoritative and may trail the web app while an update is in review.

### Why are some entries not dated?
A date appears where one is on record: 2.15.0 reached Google Play on 27 October 2026, the web app has run the rebuild since September 2026, and the developer platform went live on 20 November 2026. Capabilities without a recorded date are grouped by area instead, so no date is invented.

### Is iOS in this release?
No. There is no iOS build at all: it is not in review and has no target date. ClearHire ships on web and Android.

### Where do I report an issue or request a feature?
Reach the ClearHire team via [aoneahsan.com](https://aoneahsan.com) or the links on the [team page](/about-the-author).

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
