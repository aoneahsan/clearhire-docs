---
id: data-export-and-deletion
title: "ClearHire Data Export and Deletion: JSON, CSV, Three Steps"
description: "ClearHire exports your account as one JSON file or a folder of CSV files and deletes nothing. Deleting runs in three steps the moment you confirm, for good."
slug: /guides/data-export-and-deletion
sidebar_label: Data Export & Deletion
---

# Export or Delete Your ClearHire Data

To leave ClearHire with your data, export first and delete second. The export is built in your browser at
`/settings/export`, as one JSON file or a readable folder of CSV files, and it deletes nothing. Deletion takes effect
immediately and runs in three steps: your uploaded files, then the account and everything in it, then signing you out.
Nothing can be recovered afterwards. If you only want to stop being findable, turning off your public profile and your
published resume links does that, and can be undone.

## Export your data

1. Open **Settings**, go to **Danger zone**, and press **Export my data**. It opens `/settings/export`.
2. Choose a format:
   - **JSON · complete**: every field, machine-readable, saved as `clearhire-export-YYYY-MM-DD.json`. This is the one
     to keep.
   - **Readable folder**: `clearhire-export-YYYY-MM-DD.zip`, holding a `README.html` and one CSV file for each table
     that has rows. It opens without any special software and is slightly lossy on nested values.
3. Press **Prepare my file**. It is built in your browser and saved to your downloads. No copy is uploaded, so there is
   no link to expire.

The export does not count against your monthly export allowance. Only you can make it: nobody at ClearHire can
generate it on your behalf, no admin screen offers it, and whoever pays for your seat in a Team workspace cannot export
you.

**What the file holds:** your profile and preferences; the seven profile sections (experience, education, projects,
skills, languages, certifications and awards); your resumes and cover letters; your portfolio items, portfolio links
and video resumes; your applications and job alerts; your saved tool results and AI runs; your employment records,
with whether each was confirmed, declined or is still waiting and the reason a company gave when it declined; the
outcome of an identity verification, meaning verified or not and when; the messages you sent; the reviews you wrote;
and your usage counts.

**What it does not hold:** messages someone sent you, because they are the sender's; a company's reply to your review,
and reviews other people wrote; notes a company keeps for itself about a decision; and identity-verification
documents, which are never exported. You can still read the messages and reviews in the app, so copy anything you need
from those screens before you delete.

## Keep what the export cannot carry

- **Your resumes as files.** Export each one you want as a PDF or DOCX; see
  [export your resume as PDF or DOCX](/guides/export-resume-pdf-docx). Those exports count against your monthly
  allowance; the data export does not.
- **Your countersigned records.** Note them down. Their public identifiers stop resolving once the records are gone.
- **Forum posts you want gone.** Delete those first. After deletion they stay up as “Deleted user”, and nothing links
  them back to you, so nobody can tell any more which ones were yours.

## Delete your account

There are two ways in, and both run the same deletion:

- **Settings → Danger zone → Delete my account.** Type `DELETE` to confirm, then press **Delete permanently**.
- **The [data deletion page](https://clearhire.aoneahsan.com/data-deletion)** in the app. It asks you to sign in, so
  it knows the account is yours, lists what will be destroyed, and asks you to type `DELETE` before the button works.

Deletion then runs in three steps, in this order. The data deletion page shows each one while it runs:

1. **Uploaded files.** If this step fails, nothing has been deleted.
2. **The account and everything in it.** This step either completes or does nothing. If it fails, your uploaded files
   are gone and everything else is untouched.
3. **Signed out on this device.**

If a step fails, the account still exists and you are still signed in. On the data deletion page, **Retry the
deletion** runs it again, and if it fails a second time the page gives an address to email, and the deletion is
completed by hand. Lost access to your
Google account? The deletion page has **Email a deletion request** under *If you cannot sign in*; expect to be asked
something only the account holder would know.

## What deletion keeps

- **Forum posts and comments** stay, with the author shown as “Deleted user”. Removing them would strand every reply.
- **Two record types survive your account:** identity-verification disputes, kept as a fraud-prevention record for up
  to 2 years, and abuse and message reports, kept as a moderation record. Neither contains your profile.
- **A company’s own record.** A company that countersigned one of your roles keeps its own record of what it
  confirmed, in its own systems. ClearHire cannot reach into a former employer’s files.
- **Other people’s messages.** Your side of every thread is deleted. What the other person wrote stays with their
  account.

The [privacy summary](/privacy) lists what ClearHire stores and which providers are involved. The binding retention
rules are in the app’s privacy policy at [clearhire.aoneahsan.com/privacy](https://clearhire.aoneahsan.com/privacy).

## FAQ

### Can I get my account back after deleting it?
No. There is no recovery window and no backup ClearHire will restore from. Export what you might want later before
you start.

### Does uninstalling the Android app delete my account?
No. Uninstalling removes the app from your phone and nothing else. Deleting the account works the same from the app
and from the website.

### Do I have to delete everything to stop appearing in search?
No. Turning off your public profile and any published resume links removes you from public view, and you can turn
them back on. Deletion cannot be undone.

### Does exporting change anything in my account?
No. Taking a copy deletes nothing, no link stops working, and no company loses the confirmation it gave you.

### What happens if deletion stops partway?
The data deletion page names the step that failed, and the account still exists. The order above means nothing is left
half-deleted; the [ClearHire FAQ](/faq) has the short version.

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
