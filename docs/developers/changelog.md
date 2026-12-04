---
id: changelog
title: "ClearHire Developer Changelog: Every Change to the v1 API"
description: "Changes to ClearHire’s v1 API, MCP server, webhooks, calendar feed and two-step sign-in, newest first, starting with Idempotency-Key on every create route."
slug: /developers/changelog
sidebar_label: Developer changelog
keywords: [clearhire api changelog, clearhire api changes, api versions, idempotency-key]
last_update:
  date: 2026-12-04
  author: The ClearHire team
---

# Developer changelog

This page lists every change to ClearHire’s API, MCP server, webhooks, calendar feed and two-step sign-in, newest
first. There are two so far: the launch on 20 November 2026, and the `Idempotency-Key` header six days later. The
API’s version is part of its address, `/v1`, and the [OpenAPI file](./api.md#where-is-the-full-reference) always
describes the version it sits under.

## 26 November 2026

- **Every create route takes an `Idempotency-Key` header.** It is optional: any unique string of 1 to 128
  printable characters. Within 24 hours, a retry with the same key and the same body returns the first record
  instead of a second one, with the header `Idempotent-Replayed: true`. The same key with a different body, or
  while its first request is still running, answers `409`; a malformed key answers `400`. Keys are kept per access
  key or connected app, so the same string sent with two different credentials is two different keys.
- Why it matters here: a script that logs an application and times out can send it again without leaving two
  copies of the same job on your [application board](/features/applications-tracking).

## 20 November 2026

- Access keys under **Settings → Other apps**, the `/v1` API with its OpenAPI file, the
  [MCP server](./mcp.md) for AI assistants, [webhooks](./webhooks.md) for applications, interviews, reminders and
  job alerts, the [calendar feed](./calendar-feed.md) of interviews and reminders, and
  [two-step sign-in](./two-step-sign-in.md) under **Settings → Security**.
- Company admins and members can read their company’s jobs and the applications sent to them. Nothing outside the
  app posts a job, moves an applicant or changes the company.
- No route, event or tool can countersign a record. A countersignature is answered by a named person at the
  company, inside ClearHire.

## Where are other changes listed?

- **The app itself:** the [main changelog](/changelog) lists what changed for people using ClearHire.
- **Every route and field, today:** the [OpenAPI file](./api.md#where-is-the-full-reference) is built from the same
  source as the API, so it cannot fall behind it.

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
