---
id: index
title: "ClearHire White-Label: Resumes, Jobs and Countersigned Roles"
description: "Run ClearHire under your name: its resume builder, career tools, job board and countersigned employment records, on web and Android, hosted and updated by us."
slug: /white-label
sidebar_label: Overview
last_update:
  date: 2026-12-04
  author: ClearHire team
---

# ClearHire white-label licence

**A ClearHire white-label licence is ClearHire running under your organisation's name, on your domain, hosted and
updated by us.** You offer it to your own students, candidates or members. The source code stays with us unless you
buy it outright, which is a separate purchase called the buyout.

It suits a university careers office, a recruitment agency, or an HR or staffing firm that wants career tools, a
resume builder and countersigned employment records with its own name on the door.

## What is delivered for each platform

A licence covers the platforms you pay for. ClearHire ships two today, so those are the two you can license.

| Platform | What you get |
| --- | --- |
| Web app | The whole ClearHire web app on your domain over HTTPS: the career tools, the resume builder and countersigned employment records, with your name, logo and colours on every page and every email it sends. |
| Android + iOS app | The Android app under your name, published in your own Play account. iOS follows when you provide or fund an Apple developer account. |

There is no browser extension, npm package or desktop app to license, because ClearHire does not ship one.

## What a licensed copy carries

A licence is ClearHire itself under your name, so your people get what ClearHire has today, limits included.

- **Countersigned employment.** A person claims a role and names who can answer it, at a work address on the
  company's own domain. The company replies from a link in the email, with no account to make. A request nobody
  answers in seven days is marked unconfirmed, never declined. How it works:
  [employment verification](/features/employment-verification).
- **Resumes that software can read.** The [resume builder](/features/resume-builder) exports PDF, DOCX, Markdown,
  HTML, JSON and HR-XML. The PDF holds real text, so an applicant tracking system can read it.
- **Career tools.** The ATS checker, the STAR method builder, the salary calculator and the career direction quiz,
  among the [others](/features/career-tools). Most need no account.
- **Jobs and applications.** A role scheduled for later goes live within a minute of its time. A closed role stops
  taking applications but keeps its page, so nobody mid-application lands on a 404. People track applications sent
  somewhere else in the same list.
- **The employer side.** A company that claims its listing writes its description, adds offices, posts roles and
  chooses who receives verification requests. It cannot edit, hide or remove anyone's employment record.
- **A developer platform.** A [REST API](/developers/api) and an [MCP server](/developers/mcp) for Claude, ChatGPT,
  Claude Code and Cursor, both acting as the person who connected them, plus [signed webhooks](/developers/webhooks)
  and calendar feeds. Employment records are not in the API or the webhooks, and a model cannot delete anything
  until the person confirms it in ClearHire.

## What a rebrand changes

A rebrand is your name, your logo and your colours, on every page and in every email a copy sends. That includes the
countersign request a former employer opens, so the name at the top of it is your organisation's.

In ClearHire's code, the emails take their name, address, logo and colours from one brand module. Mail clients
cannot read the app's colour tokens, so each colour is converted once to hex, with a dark set beside the light one,
and the logo goes out as a PNG because Gmail drops SVG images. Anything beyond the name, logo and colours, such as a
new feature or another way to sign in, is custom work.

## Licence or buyout

- **A licence** is non-exclusive. We host and update it, and we may license ClearHire to other buyers until someone
  buys it outright. No source code is disclosed.
- **The buyout** hands over the source code of every repository that builds the web and Android apps, with six
  months of updates. After it, ClearHire is not sold to anyone else, and the buyer pays us a 7% royalty on its gross
  revenue, quarterly, for as long as it earns.

Prices, the bundle discount and the buyout figure are on the [pricing page](https://clearhire.aoneahsan.com/white-label/pricing),
which reads them from our licensing service. They are not repeated here, so this page cannot disagree with it.

## Changes only you need

A feature only your users need, or an integration with a system you already run, is custom work. It is quoted and
paid separately and never folded into a licence. Ask on the [custom work page](https://clearhire.aoneahsan.com/white-label/custom-work).

## Read next

- [Setup, updates and renewals](/white-label/setup-and-updates)
- [Verify a licence](/white-label/verify-a-licence)
- [White-label questions](/white-label/faq)
- The plain-words [licence terms](https://clearhire.aoneahsan.com/white-label/license-terms) and the binding
  [Terms of Service](https://clearhire.aoneahsan.com/terms#c14)

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
