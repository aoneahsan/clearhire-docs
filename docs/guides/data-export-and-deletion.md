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
immediately and runs in three steps: your uploaded files, your account and the data due for deletion, and signing you
out. Nothing can be recovered afterwards. If you only want to stop being findable, turning off your public profile and
your published resume links does that, and can be undone.

## Export your data

1. Open **Settings**, go to **Danger zone**, and press **Export my data**. It opens `/settings/export`.
2. Choose a format:
   - **JSON · complete**: every field, machine-readable, saved as `clearhire-export-YYYY-MM-DD.json`. This is the one
     to keep.
   - **Readable folder**: `clearhire-export-YYYY-MM-DD.zip`, holding a `README.html` and one CSV file for each table
     that has rows. It opens without any special software and is slightly lossy on nested values.
3. Press **Prepare my file**. It is built in your browser and saved to your downloads. No copy is uploaded, so there is
   no link to expire.

The data export does not use your resume-export allowance. Only you can make it: nobody at ClearHire can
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
  [export your resume as PDF or DOCX](/guides/export-resume-pdf-docx). Free currently permits unlimited resume
  exports; the data export is separate from resume-export usage.
- **Your countersigned records.** Note them down. Their public identifiers stop resolving once the records are gone.
- **Forum posts or company reviews you want gone.** Delete them first. After account deletion their text stays
  without a link to your account, so nobody can tell which ones were yours.

## Delete your account

Open **Settings**, go to **Danger zone**, and press **Delete my account**. That takes you to the
[data deletion page](https://clearhire.aoneahsan.com/data-deletion), which you can also open directly. The page asks you
to sign in, so it knows the account is yours, lists what will be destroyed, and says what stays with your name removed.
Type `DELETE`, press **Delete my account**, and confirm with **Delete everything**.

Deletion then runs in three steps. The page lists them and says how each one ended:

1. **Uploaded files.** Photos of an identity document, photos you sent with a dispute, and Speak recordings go first. If
   this step fails, some may already be gone, but your account remains so you can retry.
2. **The account and data due for deletion.** This step either completes or does nothing. If it fails, the files from
   step 1 are gone and everything else is untouched. Once it completes, your profile photo, your portfolio covers and any
   document still attached to an employment request go too. A file that can’t be deleted at once is tried again until it
   is gone.
3. **Signed out on this device.**

If either deletion step fails, the account still exists and you are still signed in. On the data deletion page, **Retry the
deletion** runs it again, and if it fails a second time the page gives an address to email, and the deletion is
completed by hand. If the request was turned away before the deletion began, the page says so: nothing was deleted, and
you can try again in a minute. Lost access to your Google account? The deletion page has **Email a deletion request**
under *If you cannot sign in*; expect to be asked something only the account holder would know.

## What deletion keeps

- **Forum posts and comments** stay, with the author shown as “Deleted user”. Removing them would strand every reply.
- **Company reviews** stay without a link to your account. Deleting an account cannot erase an employer’s review
  history; remove a specific review before deleting the account if you want its text gone.
- **A resume template you submitted** stays in the library if it was approved. One still waiting, or turned down, goes with
  your account.
- **Two audit record types survive your account:** identity-verification disputes, kept as a fraud-prevention record for up
  to 2 years, and abuse and message reports, kept as a moderation record. Neither contains your profile, and a report
  you made no longer names you.
- **What our staff did with your account,** and when, stays in our own log for 24 months, without your name, your email
  address or what was changed.
- **Not the roles companies countersigned.** They are deleted with your account, for you and for the company. ClearHire
  cannot reach into a former employer’s own files.
- **Other people’s messages.** Your side of every thread is deleted, whoever started it. What the other person wrote stays
  with their account. A thread in which you wrote every message goes too. If you wrote for a company, its name stays on
  the thread.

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
The data deletion page names the step that failed. Some files may already be gone, but the account remains if a
deletion step fails, and the database step is all or nothing. If no answer comes back at all, the page can’t say how far
the deletion got. Reload it: if you are still signed in, the account still exists and you can start again. The
[ClearHire FAQ](/faq) has the short version.

> Built and maintained by [the ClearHire team](/about-the-author) — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).
