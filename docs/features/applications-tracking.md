---
id: applications-tracking
title: "ClearHire Application Tracking: Twelve Stages, Five Phases"
description: "ClearHire tracks every application, sent through it or logged from elsewhere, across twelve stages in five board phases, with each move kept in its history."
slug: /features/applications-tracking
sidebar_label: Application Tracking
---

# Application tracking in ClearHire

ClearHire’s application tracker holds every job you have applied for, through ClearHire or anywhere else, in one list
and on one board with twelve stages. Each card keeps its own history, so you can see when it moved and whether the
move was yours or the company’s. No plan limits how many applications you track.

## Two kinds of application

- **Sent through ClearHire.** You applied to a posting in [job search](/features/job-search). The application keeps
  what you actually sent: your answers to the company’s questions, in full, and the resume version it received. If
  you edit that resume afterwards, the page says how many changes you have made since and that none of them reached
  the company.
- **Logged from elsewhere.** You applied on a company’s own site or through another job board, then pressed
  **Track an application from elsewhere**. It sits in the same list, on the same board, with the same twelve stages.

## The twelve stages

The board groups the stages into five phases:

| Phase | Stages |
| --- | --- |
| Considering | Saved, Preparing |
| Applied | Applied, Acknowledged, Screening |
| Interviewing | Assessment, Interview 1, Interview 2, Final |
| Deciding | Offer |
| Closed | Closed, Archived |

*Saved* and *Preparing* come before you apply, so they are yours alone. An archived application leaves the list
until you tick **Show archived**, and **Move back to the list** returns it. A closed one stays, because an application
that ended is still a true answer about where it stands.

## Who moves a card

You move your own cards, and moving one changes your stage and nothing else: it tells the employer nothing and does
not withdraw the application. Withdrawing is its own button, because it does tell them.

On an application sent through ClearHire, an admin at that company can move it as well, to any stage after the two
pre-submission ones. Every move, from either side, lands in the card’s history, *Everything that happened*, marked
with who made it. If you moved a card on a phone with no signal and the company moved it in the meantime, ClearHire
shows the clash and lets you retry, rather than quietly writing over their move.

## What each application holds

Open one and it lays out where it stands, its history, your notes, what you sent, the posting, its interviews, its
messages and the people at the company. *People at the company* fills in as people appear on the application, and
you can add your own. *Messages* holds what was sent through ClearHire; an email you exchanged elsewhere is not
there and never will be. Interviews are recorded round by round, each with its outcome once its time has passed.

Three other parts of ClearHire read the board. The *Track ten applications* and *Review your board three weeks
running* [challenges](/features/gamification) count from it. [Analytics](/features/analytics) draws how many
applications sit at each stage and how long each stage has taken. And the [webhooks](/developers/webhooks) page
lists the event each move sends to a server of your own.

## FAQ

### Does moving a card tell the employer?
No. A card is your filing. Only **Withdraw**, on an application sent through ClearHire, tells them something.

### Can a company see my board?
No. A company sees the applications sent to its own postings, on its applicant screen. Your board, your other
applications and the ones you logged from elsewhere are not part of that.

### Does ClearHire read my inbox or import applications?
No. There is no inbox reading, no importer and no [browser extension](/features/browser-extension). Every application
here is one you sent through ClearHire or added yourself.

### What happens to my applications if I delete my account?
They go with the rest of your account. Export them first if you want a copy: the
[data export guide](/guides/data-export-and-deletion) lists what the file holds.

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
