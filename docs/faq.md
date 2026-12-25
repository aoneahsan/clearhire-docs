---
id: faq
title: "ClearHire FAQ: Plan Requests, Two Clocks, Export, Streaks"
description: "Straight answers about ClearHire: getting Pro with no card form, why a company gets seven days and you three, the data export, calendar feeds and streaks."
slug: /faq
sidebar_label: FAQ
---

# ClearHire FAQ

This FAQ answers what the [app’s own questions page](https://clearhire.aoneahsan.com/faq) leaves open: how a paid
plan is requested when there is no card form, why a company gets seven days to answer a verification request and a
person gets three, what the export file holds, and how to reach your job search from a script, a calendar or an AI
assistant. New to ClearHire? Start with [what ClearHire is](/intro).

## Plans and payment

### How do I get Pro or Team when there is no card form?
You request it. Settings → Plan has **Request this plan** on the Pro and Team cards, with **Request it monthly
instead** beside it. The card then shows **Requested on** and the date. An admin sets the plan up on your account,
and the card changes to **Granted on**. If the answer is no, the card says so, and you can ask again. The whole flow
is in [requesting a paid plan](/features/paid-plans).

### Do companies pay anything?
Not to be listed, to post roles or to answer a verification request. Listing a company is free and always will be,
with no company tier and no promoted placement, and posting roles is unlimited on Free. The one paid company feature
is talent search: finding candidates by countersigned employment, with saved searches, shortlists and contact
requests. It needs Pro or Team. The rest is in [ClearHire for companies](/features/for-companies).

## Verification clocks

### Why does a company get seven days and a person only three?
They are answering different questions. A company is asked to look something up, often in records that are years
old, so a request you send it runs for seven days. A person is asked whether something about them is true, and
already knows, so a record a company starts about you waits three days for your answer.
[Employment verification](/features/employment-verification) sets out both clocks and all five states.

### What can I do while a request is waiting?
Send a reminder, once every 24 hours; the deadline does not move. Cancel it, which puts the role back to Not claimed
and leaves no trace at the company. Or wait. There are no read receipts, on purpose, so you see the delivery date and
the time left, and nothing about who opened it until somebody answers.

### How does a countersigned role look in a DOCX resume?
As the words “Countersigned by”, the company and the date. Word cannot carry the link back to the record, so a reader
can check that line only from your shared resume link, which is the one format that can prove anything.
[The resume builder](/features/resume-builder) covers all six export formats.

## Your data

### What is in the data export?
Settings → Danger zone → **Export my data** opens `/settings/export`, which builds the file in your browser. Choose
**JSON · complete**, saved as `clearhire-export-` plus the date, or **Readable folder**: a `.zip` holding a
`README.html` and one CSV per table that has rows. It does not count against your monthly export allowance, and only
you can make it; no admin screen offers it. What the file covers is listed in
[data export and deletion](/guides/data-export-and-deletion).

### What happens if account deletion stops partway?
Deletion runs in three steps: your uploaded files, the account and data due for deletion, and signing you out on this
device. If a file step fails, some files may already be gone, but your account remains so you can retry. The database
step either completes or does nothing. If a step fails, the data deletion page names it, offers **Retry the deletion**,
and gives an address to email so it can be finished by hand. If no answer comes back at all, reload the page: if you are
still signed in, the account still exists and you can start again.

## Other apps

### Can I get my applications into a spreadsheet or my own code?
Yes. Make an access key under Settings → Other apps and call the API. The key can do only what its scopes allow, and
removing anything is a separate permission you tick yourself. To be told rather than ask, a
[webhook](/developers/webhooks) tells your server the moment a stage changes. Both start at
[ClearHire for developers](/developers).

### Can I see my interviews in Google Calendar or Outlook?
Yes. A [calendar feed](/developers/calendar-feed) puts your interviews and reminders in Google Calendar, Apple
Calendar or Outlook. It reads those two things and nothing else.

### Can Claude or ChatGPT read my job search?
Yes, once you connect it to the [ClearHire MCP server](/developers/mcp) and approve what it may do on the consent
page. Claude, ChatGPT, Claude Code and Cursor can all connect. An assistant acts as you, cannot remove anything until
you confirm it inside ClearHire, and can never answer a verification request.

## The app itself

### Does ClearHire have streaks?
No. Points come from finishing a challenge, never from opening the app. There is no
streak to break, and points do not decay with time. A dated admin correction can reduce points and change your level;
the correction appears in your ledger. The rest is on the
[challenges, badges and levels](/features/gamification) page.

### Why does ClearHire look like an app on my phone?
It picks the layout before the page appears. A phone browser on a touch screen up to 767 px wide, and the Android
app, get the [phone app view](/features/phone-app-view): a top bar, a tab bar and one action under your thumb. A
desktop window made narrow keeps the web layout.

### How do I get a tour of the page I am on?
Press **Take a tour of this page** in the header. The tour explains the page one part at a time, can be skipped at any
step, and keeps its step in the address, so a link can open it partway through.
[Page tours](/features/page-tours-and-walkthrough) lists the pages that have one.

### Is there an iOS app or a browser extension?
Neither. There is no iOS build and no date for one; on an iPhone or iPad, use the web app in Safari. A browser
extension was prototyped in the 1.x line, never published, and left out of the rebuild.
[Browser extensions](/features/browser-extension) says what to use instead.

### Which version is current?
The rebuild reached Google Play as 2.15.0 on 27 October 2026, on a new database, with nothing carried over from
earlier versions. The [ClearHire changelog](/changelog) records what it added and dropped. The Play listing shows the
Android version published today.

## Who builds it

### Who built ClearHire?
ClearHire is built and maintained by an independent developer, the ClearHire team. See
[about the team](/about-the-author), or [the developer page](/about-developer) for the dates it was built and rebuilt.

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
