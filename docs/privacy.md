---
id: privacy
title: "ClearHire Privacy Summary: What It Stores and Shares"
description: A plain-language summary of what ClearHire stores, the providers it uses, how verification data is shared, and your export and deletion rights.
slug: /privacy
sidebar_label: Privacy
---

# ClearHire Privacy Summary

This ClearHire privacy summary is a plain-language overview of what the app stores, which services it relies on, and the rights you have over your data — written to help you understand the product, not to serve as the legal policy. The authoritative, binding privacy policy lives in the app itself at [clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy). If anything here differs from that policy, the in-app policy governs.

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

ClearHire also keeps aggregate [profile-view counts](/features/analytics). For signed-out visitors, view counting uses a per-day identifier to avoid double-counting and does not build a personal profile of the viewer.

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

[Employment verification](/features/employment-verification) involves two parties: you and the employer you ask. When you request verification, ClearHire shares only what is necessary for that employer to confirm the role. The confirmation result (the verified status of the role) is then reflected for you. Verification is about confirming a relationship, not exposing unrelated personal data.

## First-party promotions only

ClearHire shows promotions for the developer's other apps only — including a promo card that opens shortly after launch. There are no third-party ad networks, which means your data is not sold or shared to power external ad targeting.

The analytics providers listed above run for everyone, whatever promotions you see. Microsoft Clarity records sessions only on pages you can open without signing in, and stops when you sign in. There is no in-app toggle to switch product analytics off.

## Your rights: export and delete

You can take your data with you and remove it:

- **Export** your resumes as [PDF or DOCX](/guides/export-resume-pdf-docx) and keep copies of key details.
- **Delete** your account and data through the in-app account-deletion flow.

Step-by-step instructions are in [data export and deletion](/guides/data-export-and-deletion).

## Where the authoritative policy lives

This page is a docs summary for understanding the product. The full, authoritative privacy policy — including legal specifics on retention, processing, and your rights — is maintained in-app at [clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy). Always treat that policy as the source of truth.

## FAQ

### Is this page the official privacy policy?
No. This is a plain-language summary. The official, binding policy is in-app at [clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy).

### Does ClearHire sell my data or use ad networks?
No. ClearHire uses no third-party ad networks and shows only first-party promotions for the developer's own apps.

### Where are my uploaded files stored?
Uploaded files are stored in FilesHub. Other data (profile, resumes, applications, reviews) is stored in the Supabase database.

### Does ClearHire send my resume to an AI provider?
Only when you run an AI tool. Resume review and job match send that text to Anthropic, or to OpenAI when Anthropic is unavailable or you use your own OpenAI key. Anthropic does not train its models on it, and OpenAI does not train on API requests. The result is kept until you delete the resume it ran on, or your account.

### What is shared during verification?
Only what is necessary for the employer to confirm the role. See [employment verification](/features/employment-verification).

### How do I remove my data?
Use the in-app account-deletion flow. Export first if you want copies — see [data export and deletion](/guides/data-export-and-deletion).

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
