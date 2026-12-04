---
id: calendar-feed
title: "ClearHire Calendar Feed: Interviews and Reminders as ICS"
description: "Subscribe to ClearHire interviews, reminders or both from Google Calendar, Apple Calendar or Outlook. Each interview shows your label and the company."
slug: /developers/calendar-feed
sidebar_label: Calendar feed
keywords: [clearhire calendar feed, interview calendar subscription, ics feed, google calendar subscription]
last_update:
  date: 2026-12-04
  author: The ClearHire team
---

# Calendar feed

The ClearHire calendar feed is a private `.ics` address that puts your interviews, your reminders or both in the
calendar you already live in, beside work, the dentist and everything else. You make a feed under
**Settings → Other apps**, copy its address, and subscribe to it from Google Calendar, Apple Calendar, Outlook or any
app that takes an `.ics` subscription. It is read only: your calendar app shows what ClearHire holds and cannot
change it.

## How do you subscribe?

1. In ClearHire, open **Settings → Other apps** and press **Make a calendar feed**.
2. Under *What goes in it*, pick interviews, reminders or both.
3. Copy the address it gives you.
4. In your calendar app, add a calendar from a URL. Google Calendar calls it *From URL*; Apple Calendar calls it
   *New Calendar Subscription*. Paste the address.

Your calendar app decides how often it checks, not ClearHire. Some look every few minutes and Google Calendar can
take hours, so an interview you move in ClearHire may take a while to move there.

## What does an event look like?

**An interview** arrives under the label you gave it in ClearHire, at its time, ending when its length says it
ends, with the company’s name in the event’s description. A second round you logged is its own event, so a long
process shows as the dates it really happened on.

**A reminder** arrives under its own label at the moment it is due, whether it belongs to an interview or stands
alone, like *chase them on Thursday*.

Two things never appear. A time a company booked through ClearHire stays out of the feed until you accept it, as it
stays out of the API. And your applications, contacts, resumes and messages are not in the feed at all, nor is
anything on the company side. For your stages, use the [API](./api.md) or [webhooks](./webhooks.md).

Each response carries an `ETag`. A calendar app that sends it back with `If-None-Match` gets `304 Not Modified` when
nothing has changed, so frequent checks stay cheap for both sides.

## Is the address a secret?

Yes. A calendar app cannot send an access key, so the feed’s credential is part of its address, and anyone who has
the address can read what is in it. That is why a feed gives away as little as it can:

- it reaches interviews and reminders, read only, and nothing else;
- it is not an access key and does not work on the [API](./api.md);
- you can see it again only under the same [10-minute rule](./authentication.md#can-you-see-a-key-again) as a key.

Your plan sets how many feeds you can hold, and Settings → Other apps shows how many you use.

## How do you stop a feed?

Revoke it on its row. From then on the address answers `404`, and your calendar app drops the events the next time it
checks. If an address has ended up somewhere it should not, revoke it and make a new one. One feed per calendar app
means revoking one leaves the others working.

## FAQ

### Can my calendar app change an interview in ClearHire?
No. The feed is read only. Move or cancel the interview in ClearHire, and the calendar follows the next time it
checks.

### Why is an interview a company booked missing?
It is waiting for your answer. Accept it in ClearHire and it joins the feed; decline it and it never does.

### Can I keep interviews and reminders in separate calendars?
Yes. Make two feeds, one with interviews and one with reminders, and subscribe to each as its own calendar, as far as
your plan’s feed limit allows.

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
