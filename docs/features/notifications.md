---
id: notifications
title: "ClearHire Notifications and Emails: In-App, Push, and Email"
description: "ClearHire tells you about your own account in the app, in announcements at three levels of loudness, and in a few emails. Push is off unless you turn it on."
slug: /features/notifications
sidebar_label: Notifications & Emails
---

# Notifications and Emails in ClearHire

Notifications in ClearHire are the ways the app tells you about activity on your own account — in-app messages inside the product, optional push notifications on your device or browser, and a small set of transactional emails. All three are about your own account activity; none of them are marketing.

## In-app notifications

In-app notifications appear inside ClearHire and cover your own activity, including:

- **Application status** changes as you move through the stages in [application tracking](/features/applications-tracking).
- **Employment-verification** results when an employer confirms a role or a request expires. See [employment verification](/features/employment-verification).
- **Reviews** tied to your countersigned employment. See [company reviews](/features/company-reviews).
- **Forum replies, messages, follows and endorsements** from the community side of the product.
- **System announcements**, described below.

They are generated as these events happen and are visible whenever you are signed in.

## System announcements

Occasionally ClearHire needs to tell everyone something — a provider outage, a window that has been
paused, a change worth knowing about before you notice it yourself. Those arrive as an announcement,
which reaches you two ways at once: as an in-app notification, and by email.

**How loud an announcement is decides how it behaves**, and there are three settings:

| Severity | What it does |
| --- | --- |
| Notice | Appears in your notifications and nowhere else |
| Important | Raises a band at the top of every page, which you can dismiss |
| Urgent | Raises a band you cannot dismiss; it leaves when you open it or when a later announcement replaces it |

Announcements are sent by ClearHire staff, are recorded in an audit log with the address of whoever
sent them, and **cannot be recalled** once they have gone out — a later announcement can supersede
one, but the first is already delivered. They are never marketing: an announcement is about the
product working or not working.

## Push notifications (opt-in)

Push notifications are optional and **off by default**. You can turn them on for your device or
browser in **Notification Settings**, and turn them off again at any time. ClearHire works fully
without push — it is a convenience for hearing about activity while the app is closed, not a
requirement.

**ClearHire's push is receive-only, and that is worth being precise about.** Your device subscribes;
what arrives is composed by the ClearHire team rather than generated automatically for every event.
So push is a way of hearing about something important while the app is closed — it is not a second
copy of every in-app notification, and turning it off costs you nothing you would not also see the
next time you open the product.

## Transactional emails

ClearHire emails you only about something you did, or something that happened to your own account:

- **Applications:** a receipt when you apply to a job through ClearHire.
- **Job alerts:** a digest of new postings for an alert you saved.
- **Employment verification:** the employer you ask gets the request; you get their answer when they confirm or
  decline the role, and a message when a company starts a record about you.
- **Work address:** a link to confirm your work email for a company.
- **Teams:** an invitation when someone adds you to their team.
- **Account security:** a notice when a recovery code is used to sign in, or two-step sign-in is turned off.
- **Developer access:** a notice when an access key, a webhook, a calendar feed or a connected app is added,
  replaced or stopped on your account. Interviews and reminders in your own calendar come from a
  [calendar feed](/developers/calendar-feed), and events for your own server from [webhooks](/developers/webhooks),
  not from these emails.
- **Announcements:** the system announcements described above.

A message you send through the contact form goes to the ClearHire team. ClearHire does **not** send marketing or
promotional email, and there is no newsletter.

## What notifications do not do

- **They do not share your activity with anyone else.** Notifications are about your own account.
- **Push is not required.** Every feature works whether or not you enable push.
- **Emails are transactional only.** No marketing, no newsletter, no selling your address.

## FAQ

### How do I turn push notifications on or off?
Open **Notification Settings** in ClearHire and toggle push for your device or browser. It is off until you turn it on, and you can turn it off again at any time.

### Will ClearHire email me marketing?
No. Every email ClearHire sends is about your own account or something you did: an application receipt, a job alert you saved, an employment-verification answer, a team invitation, a security or developer-access notice, or a system announcement.

### What can I get in-app notifications about?
Application-status changes, employment-verification results, reviews tied to your verified employment, and occasional admin announcements.

### Do I need push to use ClearHire?
No. Push is optional and off by default; the app is fully usable without it.

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
