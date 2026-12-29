---
id: authentication
title: "ClearHire API Keys: Six Scope Groups and the 10-Minute Rule"
description: "ClearHire access keys reach your account in six scope groups, show again only within 10 minutes of a fresh sign-in, and expire in a year once they can write."
slug: /developers/authentication
sidebar_label: Access keys
keywords: [clearhire access key, clearhire api authentication, clearhire oauth, api scopes, api rate limits]
last_update:
  date: 2026-12-29
  author: The ClearHire team
---

# Access keys and sign-in for apps

An access key is a long secret your code sends with every request, as `Authorization: Bearer <key>`. You make
it under **Settings → Other apps**, choose what it may touch and when it runs out, and revoke it whenever you
like. An app that connects on your behalf uses OAuth instead, so you never hand it a key at all.

## How do you make a key?

1. Open **Settings → Other apps** and press **Make a key**.
2. Name it so you will know it in three months. *Weekly spreadsheet* says more than *key 2*.
3. Tick what it may reach, and choose when it stops working.
4. The key shows once, with a copy button. Put it somewhere safe before you close the panel.

The list then shows each key's name, scopes, first few characters, when it was made and when it was last
used, never the whole key. ClearHire emails you each time a key is made, so one you did not make does not slip
past.

### How long does a key last?

You choose **30 days, 90 days or a year**. A key that only reads may also be set to **Never**; the moment you
tick anything it could change with, Never is taken away and the key gets a year. After its date, every request
made with it answers `401`.

### How do you replace or revoke a key?

- **Replace** makes a new key. The old one keeps working for 24 hours while you swap the new one into your
  code, and is then revoked. Both sit in the list until then.
- **Revoke** stops a key at once. The next request made with it answers `401`.

Deleting your ClearHire account revokes every key, connected app, webhook and feed with it.

## Can you see a key again?

Yes, within **10 minutes of a fresh sign-in**. The same rule covers a [webhook signing secret](./webhooks.md) and a
[calendar feed address](./calendar-feed.md).

| When | What happens |
|---|---|
| You signed in under 10 minutes ago | The key shows, and hides again after a minute or when you leave the field |
| You signed in longer ago | ClearHire says so and offers to sign you in again with Google, then brings you back to the same row |
| Two-step sign-in is on | You also enter a code from your authenticator app, even inside the 10 minutes |

Staying signed in for weeks is convenient, and it is also exactly what a laptop left open in a shared office
looks like. A fresh sign-in is the proof that the person asking is you. A key is never sent by email, and a
browser you ticked *Remember this browser for 30 days* on still asks for the code before it shows one.

## What do the scopes mean?

ClearHire groups your account the way the consent page does, into six parts, each with its own scopes:

| Group | Covers | Scopes |
|---|---|---|
| `applications` | Applications, their stage history, links and attachment names; interviews; reminders; the companies you track | `:read` `:write` `:delete` |
| `contacts` | The people on an application, your notes on them, and the messages you saved | `:read` `:write` `:delete` |
| `resumes` | Resumes and cover letters | `:read` `:write`, and no delete |
| `cv` | Your profile, roles, education, projects, skills, languages, certificates and awards | `:read` `:write` `:delete` |
| `alerts` | Job alerts | `:read` `:write` `:delete` |
| `calendar` | Interviews and open reminders in one list, your weekly interview windows and the days you take out of them | `:read` `:write` `:delete` |

So `applications:write` lets a script move a stage, and `cv:read` lets it read your CV. If you belong to a
company on ClearHire, two more are offered, and both only read: `company_jobs:read` for the jobs your company
has posted, and `company_applications:read` for the applications sent to them. There is no scope that posts a
job, moves an applicant, edits a company or countersigns a record. Every route's scope is in the
[OpenAPI file](./api.md#where-is-the-full-reference).

**Write includes read. Remove is never included.** A write scope lets the key read what it changes; nothing
lets it remove unless you ticked that scope, which sits apart on the screen and starts unticked. A key's
scopes never grow after it is made: when you need more, make a new key and revoke the old one.

## How does an app connect without a key?

Through OAuth 2.1, the same sign-in an AI assistant uses. The app sends you to ClearHire's consent page, which
shows the app's name and where it will send you back, the ClearHire account being connected, and the same six
groups as the table above, in three columns: what it can see, what it can change and what it can remove. Remove is
never ticked for you. **Approve** and **Deny** sit side by side, the page lasts 10 minutes, and with two-step
sign-in on, approving asks for a code.

The app then appears under Settings → Other apps, where you can revoke it. Revoking ends its access on its next
request, not whenever its sign-in would have run out. More on the consent page:
[AI assistants](./mcp.md#what-does-the-consent-page-ask).

## What are the rate limits?

Each key and each connected app may send **120 requests a minute**. On top of that your account has a daily
total, set by your plan and shared by every key and app you have, so making more keys never raises it. Your
plan also sets how many keys, connected apps, webhook addresses and calendar feeds you can hold at once.
Settings → Other apps shows each limit beside what you use; the plans themselves are on the
[pricing page](https://clearhire.aoneahsan.com/pricing).

| Header | Means |
|---|---|
| `RateLimit-Limit` | Requests allowed in the current window |
| `RateLimit-Remaining` | Requests left in it |
| `RateLimit-Reset` | Seconds until the window starts again |

Past a limit the API answers `429` with a `Retry-After` header. Wait that many seconds, then try again.

## What does an error look like?

Every error, from every route, has the same shape:

```json
{
  "error": {
    "code": "reauth_required",
    "message": "Sign in again to see this key.",
    "details": { "max_age_seconds": 600 },
    "correlation_id": "…"
  }
}
```

Program against `code`; `message` is for people and may be reworded. If you write to us about a failed request,
quote the `correlation_id`. It is how we find that one request and nothing else.

| Status | Usually means |
|---|---|
| `401` | No key, a wrong one, or one that is revoked or expired |
| `403` | The key lacks a scope the request needs (`details` names it), or a fresh sign-in is needed |
| `404` | Nothing with that id on your account, including anything that belongs to someone else |
| `429` | A rate limit was reached; see `Retry-After` |

Every code is listed in the [OpenAPI file](./api.md#where-is-the-full-reference).

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
