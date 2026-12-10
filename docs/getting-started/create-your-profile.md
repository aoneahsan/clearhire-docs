---
id: create-your-profile
title: "Create Your ClearHire Profile: Seven Sections Explained"
description: "What each of the seven ClearHire profile sections holds, which one a company can countersign, and how the order you set carries into every resume."
slug: /getting-started/create-your-profile
sidebar_label: Create Your Profile
---

# Create Your ClearHire Profile: The Seven Sections

Your ClearHire profile is seven sections: Experience, Education, Projects, Skills, Languages, Certifications and
Awards. Only Experience can carry a company’s countersignature; everything else is your own claim and is shown as
one. None of it is public until you publish it, and the order you give each section is the order your public page and
every resume use. Fill it in once and the [resume builder](/features/resume-builder) cuts each resume from it.

## What each section holds

| Section | What it holds | Worth knowing |
| --- | --- | --- |
| Experience | The roles you have held, in the order a reader meets them | The only section a company can countersign |
| Education | Where you studied, and what in | Dates keep the timeline readable |
| Projects | Work that is not a job: side projects, open source, volunteer builds | Your own claim; only Experience is countersigned |
| Skills | What you work with | A screening reader looks here first |
| Languages | Languages you can work in, and how well | Optional |
| Certifications | Credentials with an issuer and, usually, an expiry | Optional |
| Awards | Recognition from someone other than you | Stays visible even when empty |

## Experience: the section a company can check

Each role takes a title, a company and dates. Month accuracy is enough, because a company confirms the month, not the
day. Use the title as it appeared on your contract: a title the company will not recognise is the most common reason a
request stalls.

The description you write is never sent to the company. It is asked to confirm three things, the company, the title
and the dates, and nothing else. A role then moves from Not claimed to Awaiting an answer, and on to Countersigned,
Declined or Expired; [employment verification](/features/employment-verification) explains each state and the
clocks behind them.

## Write entries a reader can check

- **Start with Experience and Skills.** They feed every resume, and a screening reader reads skills first, so name the
  skill itself rather than its category.
- **Write what changed because of you.** “Moved invoicing from spreadsheets into the accounts system” tells a reader
  more than “responsible for invoicing”. The [ATS resume checker](/guides/ats-resume-checker) marks down openings
  like “responsible for” for the same reason.
- **Keep dates consistent.** Gaps and overlaps are easier to explain when the timeline is clear.
- **Update after every role change.** A current profile is a current resume.
- **Leave out what you would not defend.** A countersignature covers the title, company and dates; the rest of the
  page is yours to stand behind.

## What is public, and what never is

Your profile page is off by default, and a resume gets a link only when you create one, which you can switch off
again. With the page on, it can show your countersigned employment (company, title and dates), self-reported
roles marked not confirmed, and the headline, summary and skills you choose to share. The state of a verification
request — pending, declined or expired — stays private. Your email address, national ID and uploaded proof
documents never appear there.

The profile is stored in ClearHire’s Postgres database on Supabase. The [privacy summary](/privacy) lists what is
stored and which providers are involved; the binding policy is in the app at
[clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy).

## FAQ

### Do I need to complete all seven sections?
No. Most of ClearHire works with an empty profile; verified employment is the part that does not. Fill in what you
want on a resume, and leave the rest. If you like a finish line, the *Finish your profile*
[challenge](/features/gamification) counts six parts: a headline, a summary, your skills, one link, your education and
a photo.

### Can I have more than one version of my experience?
No, and you do not need one. Each resume switches sections off or reorders them, and turning a section off never
deletes what is in it. The [resume builder](/features/resume-builder) explains the controls.

### How do projects differ from experience?
Experience is employment, and a company can countersign it. Projects are work that is not a job, such as side
projects, open source and volunteer builds, so nobody countersigns them.

### Can companies find my profile without me publishing it?
No. A company’s talent search finds only people whose public page is on, and that page is off until you turn it on.
See [ClearHire for companies](/features/for-companies) for what a company can search by.

### What happens to my profile if I delete my account?
Your profile is deleted when the account-deletion step completes. Some other records have different rules: forum posts and company reviews remain without a link to your account, and two audit record types are retained. Export your profile first: [data export and deletion](/guides/data-export-and-deletion) explains the file, the deletion order and what remains. The [ClearHire FAQ](/faq) answers what happens if deletion stops partway.

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
