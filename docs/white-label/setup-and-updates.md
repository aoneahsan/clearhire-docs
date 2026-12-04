---
id: setup-and-updates
title: "ClearHire White-Label Updates: Setup, Releases and Renewals"
description: "How a ClearHire white-label copy goes live on your domain, how ClearHire takes a release on web and Android, and how renewals add three, six or twelve months."
slug: /white-label/setup-and-updates
sidebar_label: Setup and updates
last_update:
  date: 2026-12-04
  author: ClearHire team
---

# Setup, updates and renewals

**Setup is the part between paying and your users signing in; updates are what keeps your copy current after
that.** This page covers both, in the order they happen.

## From payment to a live copy

1. **We write to you** to agree the domain, the logo and the colours before anything is deployed.
2. **We deploy your copy** on your domain with your name on it, and put its licence file up beside it at
   `/.well-known/clearhire-white-label-license.json`.
3. **The licence key turns active.** Until then it reads *pending setup* on the
   [verify page](https://clearhire.aoneahsan.com/verify-license), which is the correct state and not a fault.

You pay by bank transfer to our Wise account and send the transfer reference from the payment page. A licence is
issued once we confirm the transfer. The page you return to after paying grants nothing by itself; the licence key
arrives by email.

## What counts as an update

| Included | Separate |
| --- | --- |
| Fixes, security patches and the features ClearHire itself gains, deployed to your copy | Changes made only for you, which are [custom work](https://clearhire.aoneahsan.com/white-label/custom-work) |
| New releases of the Android app, if you hold the mobile platform | Your own domain, store accounts and any paid service you add |

## How ClearHire takes a release

These are the mechanics ClearHire runs on today, on the web and in its Android app.

- **On the web**, a new build takes over as soon as the browser has it. A page opened in the last ten seconds
  reloads at once. Any other page keeps running and picks the build up on its next link, so nobody loses a
  half-typed form to an update.
- **On Android**, a change to the web layer arrives over the air. A release that needs a newer app binary goes
  through Google Play's in-app update, and the store page opens when neither can start.
- **Every release carries a level and a reason.** An urgent release stops an older version at once and shows the
  reason. A normal one shows a notice first, and stops the older version from its next start. When the release
  record cannot be read, the app opens anyway, unless an earlier start already saw a release that version is behind.

## The included six months

Every licence and every buyout comes with six months of product updates, counted from the purchase date. When they
end, your deployment keeps running on the version it has. Nothing is switched off.

## Renewing

Renew on the [updates page](https://clearhire.aoneahsan.com/white-label/updates) with your licence key and the email
the licence was issued to, for three, six or twelve more months. A renewal starts from whichever is later: today,
or the day your current updates end, so nothing you already paid for is cut short. The renewal prices are on that
page, read from our licensing service.

## Frequently asked questions

### Can we change the domain after paying?
Yes, before we deploy: reply to the setup email with the new one. The licence is issued for the domain your copy actually runs on.

### What happens if we do not renew?
Your copy keeps running on its last version. Renewing later brings the updates back from the renewal date.

### Does a buyer of the source get updates too?
Yes. A buyout includes six months of updates, and renewals stay open to the buyer afterwards.

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
