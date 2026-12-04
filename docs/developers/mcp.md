---
id: mcp
title: "ClearHire MCP Server: What an Assistant Can and Cannot Do"
description: "Connect Claude, ChatGPT, Claude Code or Cursor to ClearHire. An assistant can log and move your applications; it can never countersign a role or apply for you."
slug: /developers/mcp
sidebar_label: AI assistants (MCP)
keywords: [clearhire mcp server, connect claude to clearhire, chatgpt connector, claude code mcp, cursor mcp]
last_update:
  date: 2026-12-04
  author: The ClearHire team
---

# Connect an AI assistant (MCP)

The ClearHire MCP server lets an AI assistant work on your job search when you ask it to: *"which applications
have had no reply for two weeks?"*, *"move the Northwind application to second interview"*, *"remind me to chase
them on Thursday"*. You give the assistant one address, sign in to ClearHire, and tick on the consent page what it
may reach. It works with Claude, ChatGPT, Claude Code, Cursor and any other assistant that speaks MCP, and it can
never countersign a record, apply for a job for you, or reach anybody else’s account.

## What can an assistant do in your ClearHire account?

What you tick, area by area. The consent page names six areas, and each opens this much:

| Area on the consent page | What it opens |
|---|---|
| Your applications, interviews and reminders | Applications you log from other sites and their stages, interviews and their outcomes, reminders, the links you kept and the companies you track. Attachments by name and size only; the files open in ClearHire |
| Your contacts and notes | The people you met through a search, what you wrote about them, and the messages you saved on an application |
| Your resumes and letters | Every resume by title, with the headline and summary it leads with, and every cover letter. A resume can be renamed; a letter’s text can be edited |
| Your CV and profile | Your roles, education, skills, projects, languages, certificates and awards, and your name, headline, summary, location and pronouns |
| Job alerts | The searches ClearHire runs for you, and how often it writes |
| Calendar | Your interviews and open reminders in time order, and the weekly windows you offer companies for interviews |

If you are an admin or member of a company on ClearHire, two more boxes offer its jobs and the applications sent to
them, read only. An applicant’s name appears there only where their own profile is public, and never their notes,
contacts or messages.

Whatever you tick, these stay in ClearHire, where a person does them:

- **Countersigning.** A role on your CV is your claim; only the company named on it can confirm it.
- **Applying to a ClearHire job, or withdrawing from one,** because both tell an employer something. An application
  an assistant logs is always marked `external`.
- **Publishing your profile** and choosing your username.
- **A resume’s layout, template, sharing and public link.**
- **A time a company booked that waits for your answer.** It is not in the interview list or the calendar until you
  accept it.
- **Posting a job or moving an applicant,** for a company you belong to.

## How do you connect each assistant?

These apps move their menus between releases. If a step does not match what you see, look for **Connectors** in
the app’s settings.

### The address

```text
https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/mcp
```

The same address is under **Settings → Other apps**, with a copy button. You never paste a key into an assistant:
it finds ClearHire’s sign-in from this address and sends you there.

### Claude

1. Open **Settings → Connectors** and add a custom connector.
2. Paste the address above.
3. Sign in to ClearHire when asked, and approve on the consent page.

### ChatGPT

1. Open **Settings → Connectors**. Some accounts need developer mode switched on first.
2. Add a connector with the address above.
3. Sign in to ClearHire when asked, and approve on the consent page.

### Claude Code

```bash
claude mcp add --transport http clearhire https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/mcp
```

Then run `/mcp` inside Claude Code, choose **clearhire**, and sign in in the browser it opens.

### Cursor

Add ClearHire to your `mcp.json`:

```json
{
  "mcpServers": {
    "clearhire": {
      "url": "https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/mcp"
    }
  }
}
```

Cursor asks you to sign in the first time it uses it.

## What does the consent page ask?

Before any assistant reaches your account, ClearHire shows you:

- **which app is asking**, and where it will send you back;
- **which ClearHire account** it is about to reach, with *Not you? Sign in with a different Google account* below
  it, worth a look if you keep a personal and a work account;
- **three columns of tick boxes**, *What it can see*, *What it can change* and *What it can remove*, one row per
  area. Remove is never ticked for you, and ticking Change does not tick it;
- **Approve** and **Deny**, side by side.

The page lasts 10 minutes; after that, start again from the assistant, and nothing has been shared. With
[two-step sign-in](./two-step-sign-in.md) on, approving asks for a code, unless the browser is trusted and the app
asks only to see. The assistant gets only the tools your ticks allow: approve seeing alone and it has no way to
change anything.

## How are removals handled?

An assistant can **ask** to remove something; only you can **carry it out**. When you tell it to delete an
application or a reminder, it shows what would go and gives you a link into ClearHire. You press **Remove it**
there, or nothing is removed, and the assistant is told the result. A line hidden in a job advert or a pasted email
cannot talk the assistant into clearing your tracker, because the assistant cannot confirm its own request.

Without a remove box ticked on the consent page, the assistant cannot even ask.

### Disconnecting

Open **Settings → Other apps** and revoke it on its row. Its access ends on its next request. The list shows each
connected app’s permissions, when it connected and when it was last used.

## Why is it not working?

| What you see | What to do |
|---|---|
| The assistant asks you to sign in again | Its sign-in ran out. Sign in to ClearHire again from the assistant |
| It says it lacks a permission | It was not granted that one. Disconnect, reconnect, and tick it on the consent page |
| It cannot move an applicant or post a job | Nothing outside ClearHire can. Do it in the app |
| It cannot apply to a ClearHire job or withdraw from one | Both tell an employer something, so both stay in the app |
| ClearHire is gone from its tools, or every call fails | It was revoked. Check Settings → Other apps, then reconnect |
| A removal did nothing | It was not confirmed inside ClearHire. Ask again and confirm |

When the tools change, the [developer changelog](./changelog.md) says so.

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
