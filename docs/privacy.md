---
id: privacy
title: "ClearHire Privacy Summary: Storage, Verification, Export"
description: "What ClearHire stores, the services it uses, what a company sees when you ask it to confirm a role, and how to export your account or delete it in three steps."
slug: /privacy
sidebar_label: Privacy
---

# ClearHire Privacy Summary

ClearHire keeps your profile, resumes, applications, reviews and verification records in a Postgres database on
Supabase, and your uploaded files and Speak recordings in FilesHub. It uses no third-party ad networks, and its
analytics providers run for everyone, with no in-app switch to turn product analytics off. This page is a
plain-language summary, not the legal policy. The binding policy, including the legal specifics on retention,
processing and your rights, lives in the app at [clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy),
and if anything here differs from it, the in-app policy governs.

## What ClearHire stores

ClearHire stores the data needed to run the product in a Postgres database on Supabase, including:

- Your [profile](/features/profile-management): experience, education, projects, skills, languages, certifications, awards
- Resumes you build and related settings
- [Applications](/features/applications-tracking) you track and their stages
- [Reviews](/features/company-reviews) tied to verified employment
- [Verification](/features/employment-verification) requests and confirmations
- Resume reviews and job matches you run, kept until the resume they ran on, or your account, is deleted. A job match
  keeps the posting's first line as its title, never the posting

Files you upload (resume files, portfolio files, profile photos) and Speak recordings with their transcripts are
stored in **FilesHub** rather than in the database.

ClearHire also keeps aggregate [profile-view counts](/features/analytics). A view from a signed-out visitor is stored with no identifier at all: one event per page view, marked only as signed out and with roughly where it came from, so nothing builds a profile of the viewer. A reload or a later visit counts again.

## Services ClearHire uses

To operate, ClearHire relies on a small set of providers:

| Provider | Purpose |
| --- | --- |
| Google Sign-In | Signing in. ClearHire receives your name, email and profile picture, never your password |
| Supabase | The database, authentication, and the server functions the app runs on |
| FilesHub | Files you upload, Speak recordings and their transcripts, and transactional email |
| Cloudflare | Serving the website. It sees the IP address of each request, as any web host does |
| OneSignal | Push notifications, if you turn them on |
| Google Play | Distributing and updating the Android app |
| Sentry | Crash and error reporting |
| Amplitude | Product analytics: which features are used, and where a flow is abandoned |
| Microsoft Clarity | Session replay and heatmaps on pages you can open without signing in. It stops when you sign in |
| Google Analytics 4 | Aggregate traffic: which pages are reached, from where, and on what device |
| Anthropic | AI features: the text you send to an AI tool (a resume to review, a posting to match) and Speak transcripts. It does not train its models on them |
| Groq | Turning a Speak recording into text. It does not train its models on the audio or the words |
| OpenAI | The AI fallback when Anthropic is unavailable, and every AI request when you use your own OpenAI key. It does not train its models on API requests |
| Your browser's speech recognition | The first transcript of a Speak recording. Chrome sends the audio to Google's speech service; ClearHire receives only the words |

This list is kept in step with the provider table in the
[in-app privacy policy](https://clearhire.aoneahsan.com/privacy), which is the binding one. If the
two ever disagree, that policy is right and this page is out of date.

ClearHire sends transactional email through FilesHub, each one about your own account or something you did: application receipts, alerts you saved, employment-verification requests and answers, team invitations, and security notices. It sends no marketing email. The full list is in [notifications and emails](/features/notifications).

These help the app function, understand usage, and stay reliable. ClearHire does **not** use third-party advertising networks; the only promotions shown are first-party ads for the developer's other apps.

## How verification data is shared

[Employment verification](/features/employment-verification) involves two parties: you and the company you ask. The
person answering sees the one role you asked about, your note and any document you attached, and nothing else on your
profile. The document is deleted when the request closes. A confirmation records the confirmer's name, job title and
the date on your role. Delete your account and the confirmation is deleted with it, for you and for the company. A
request that expires or is declined stays between you and that company, and is never shown to employers in talent search.

## First-party promotions only

ClearHire shows promotions for the developer's other apps only — including a promo card that opens shortly after launch. There are no third-party ad networks, which means your data is not sold or shared to power external ad targeting.

The analytics providers listed above run for everyone, whatever promotions you see. Microsoft Clarity records sessions only on pages you can open without signing in, and stops when you sign in. There is no in-app toggle to switch product analytics off.

## Your rights: export and delete

- **Export** your account at `/settings/export`, as one JSON file or a readable folder of CSV files. Building it
  deletes nothing, and it works on every plan.
- **Delete** your account in three steps, the moment you confirm: your uploaded files, the account and data due for
  deletion, and signing you out. The deleted account cannot be restored; the retention rules in the linked in-app privacy
  policy still apply.
- **Stop being findable** without deleting anything by turning off your public profile and your published resume links.

What the export holds and leaves out, and the deletion steps in full, are in
[data export and deletion](/guides/data-export-and-deletion).

## FAQ

### Is this page the official privacy policy?
No. This is a plain-language summary. The official, binding policy is in-app at [clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy).

### Does ClearHire sell my data or use ad networks?
No. ClearHire uses no third-party ad networks and shows only first-party promotions for the developer's own apps.

### Where are my uploaded files stored?
Uploaded files are stored in FilesHub. A profile photo or a portfolio cover you replace or remove is deleted there too.
Other data (profile, resumes, applications, reviews) is stored in the Supabase database.

### Does ClearHire send my resume to an AI provider?
Only when you run an AI tool. Resume review and job match send that text to Anthropic, or to OpenAI when Anthropic is unavailable or you use your own OpenAI key. Anthropic does not train its models on it, and OpenAI does not train on API requests. The result is kept until you delete the resume it ran on, or your account.

### What is shared during verification?
The one role you asked about, your note and any document you attached, to the person answering. The document is
deleted when the request closes. See [employment verification](/features/employment-verification).

### How do I remove my data?
Use **Settings → Danger zone → Delete my account**. It opens the data deletion page, where the deletion runs in three
steps the moment you confirm, and cannot be undone. Export first if you want a copy:
[data export and deletion](/guides/data-export-and-deletion).

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
