/**
 * The docs home's long half, part two: the glossary, the "something looks wrong" map, and plans, languages and data.
 * 🔴 The troubleshooting rows are not FAQPage data: the home's five questions stay the only FAQPage entries (AEO-05,
 *    four to six on a docs home), so these sit in a table under a statement heading.
 */
import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';

import { OwnLink } from '@site/src/components/ecosystem/parts';
import { platformHref } from '@site/src/data/platforms';
import styles from '@site/src/pages/index.module.css';

const APP_URL = platformHref('web');

const TERMS: readonly { term: string; def: ReactNode }[] = [
  { term: 'Profile', def: 'Your history in seven sections: experience, education, projects, skills, languages, certifications and awards. Every resume is cut from it.' },
  { term: 'Resume', def: 'One arrangement of the profile, with its own template, order and sections. You can keep several, one per kind of job.' },
  { term: 'Verified strip', def: 'The line on an exported resume that prints “Countersigned by”, the company and the date beside a confirmed role. You switch it on or off on the export page.' },
  { term: 'Shared link', def: 'A resume published as an address. It expires after 7 days, 30 days or never, as you choose, and a revoked address never works again.' },
  { term: 'Claim', def: 'A role sent to the company named on it, asking it to confirm the title and the dates.' },
  { term: 'Route', def: 'Where a claim goes: the company’s registered address, a named person on its domain, or a one-time invitation.' },
  { term: 'Countersigned', def: 'Confirmed from the company’s own records by a named person, whose name and job title stay on the record with the date.' },
  { term: 'Correction', def: 'An answer that says the role is right but the dates or the title are not. It closes that version and sends back what the company holds.' },
  { term: 'Declined', def: 'A no, with a reason only you see. It is never published.' },
  { term: 'Expired', def: 'The deadline passed with no answer. Unconfirmed, never a refusal, and it can be sent again.' },
  { term: 'Verified employer', def: 'A mark on the job board for a company that has countersigned at least one former employee’s record. It measures that and nothing else.' },
  { term: 'Stage and phase', def: 'Where an application stands. Twelve stages fall into five phases: considering, applied, interviewing, deciding and closed.' },
  { term: 'Seat', def: 'One person’s place in a Team workspace. Each seat carries Team’s limits in full.' },
  { term: 'Access key', def: 'A credential you make under Settings → Other apps so your own code can reach your account through the API, within the scopes you gave it.' },
  { term: 'Calendar feed', def: 'An address your calendar app subscribes to. It carries your interviews and reminders, and nothing else.' },
];

export function Glossary(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="glossary">
      <div className="container">
        <h2 id="glossary" className={styles.sectionTitle}>Glossary</h2>
        <p>
          The app uses a small set of words with exact meanings, and this manual uses them the same way. When a page
          says “declined”, it means a company said no; it never means a request that ran out of time.
        </p>
        <dl className={styles.glossary}>
          {TERMS.map(({ term, def }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{def}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Symptom, what is going on, and the page that settles it. */
const FIXES: readonly { seen: string; why: ReactNode }[] = [
  { seen: 'There is no email and password form', why: <>Sign-in is Google only, on the web and on Android. <Link to="/getting-started/quick-start">Quick start</Link></> },
  { seen: 'A claim will not send to the address I typed', why: <>A personal email address cannot countersign anything, and the domain is checked before sending. Use a work address on the company’s domain. <Link to="/guides/request-employment-verification">Request verification</Link></> },
  { seen: 'The evidence file is refused', why: <>It has to be PDF, PNG, JPG or WebP, no larger than 10 MB, and at least 1000 px on its long edge. <Link to="/features/employment-verification">Employment verification</Link></> },
  { seen: 'The company has not answered', why: <>Send a reminder, once every 24 hours; the deadline does not move. After seven days the claim expires and you can send it again. <Link to="/guides/request-employment-verification">Request verification</Link></> },
  { seen: 'The company sent back different dates', why: <>That is a correction. It closes this version; send a new claim with the values it returned. <Link to="/features/employment-verification">Employment verification</Link></> },
  { seen: 'A countersigned role has no mark in my export', why: <>Turn on the verified strip on the export page. A role still waiting prints nothing, and Markdown has no strip at all. <Link to="/guides/export-resume-pdf-docx">Export as PDF or DOCX</Link></> },
  { seen: 'The DOCX does not look like the preview', why: <>Word processors substitute fonts and spacing, and the Column template becomes a table. Send the PDF when the layout matters. <Link to="/guides/export-resume-pdf-docx">Export as PDF or DOCX</Link></> },
  { seen: 'My shared link stopped working', why: <>It reached the expiry you set, or it was revoked. A revoked address is gone for good; switching sharing back on makes a new one. <Link to="/features/resume-builder">Resume builder</Link></> },
  { seen: 'A card moved on my board and I did not move it', why: <>On an application sent through ClearHire, an admin at that company can move it too. The card’s history says who made each move. <Link to="/features/applications-tracking">Track applications</Link></> },
  { seen: 'Resume review, job match or Speak is unavailable', why: <>AI features are off until you switch them on, and they share a monthly allowance that starts again on the 1st. <Link to="/features/career-tools">Career tools</Link></> },
  { seen: 'Speak says this browser cannot record', why: <>Every record Speak makes also has its own form, so type it instead. <Link to="/privacy">Privacy summary</Link> lists where recordings go.</> },
  { seen: 'My company page cannot post jobs', why: <>The listing stays unconfirmed until somebody with an address on the company’s domain confirms the claim. <Link to="/features/for-companies">ClearHire for companies</Link></> },
  { seen: 'I cannot find a plan button on Android', why: <>Plans are requested on the web, under Settings → Plan and limits. Android shows the plan after the next sync. <Link to="/features/paid-plans">Pro and Team</Link></> },
  { seen: 'I want everything out before I leave', why: <>Export first, then delete. The export is built in your browser, as JSON or a folder of CSV files, and deletes nothing. <Link to="/guides/data-export-and-deletion">Export or delete your data</Link></> },
];

export function WhenItLooksWrong(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="when-something-looks-wrong">
      <div className="container">
        <h2 id="when-something-looks-wrong" className={styles.sectionTitle}>When something looks wrong</h2>
        <p>
          Most surprises in ClearHire are a rule doing its job, and the rule is written down somewhere in this manual.
          Find what you are seeing in the left column; the right column says what is happening and which page has the
          rest.
        </p>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr><th scope="col">What you see</th><th scope="col">What is going on</th></tr>
            </thead>
            <tbody>
              {FIXES.map(({ seen, why }) => (
                <tr key={seen}><td>{seen}</td><td>{why}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Still stuck? The <Link to="/faq">FAQ</Link> collects the longer answers, and the app’s own{' '}
          <OwnLink href={`${APP_URL}/contact`}>contact page</OwnLink> reaches the ClearHire team.
        </p>
      </div>
    </section>
  );
}

export function PlansLanguagesData(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="plans-languages-data">
      <div className="container">
        <h2 id="plans-languages-data" className={styles.sectionTitle}>Plans, languages and your data</h2>
        <h3 id="plans">Plans</h3>
        <p>
          Three: Free, Pro and Team. Pro is $9 a month or $90 a year, which works out at $7.50 a month. Team is $7 a
          seat a month or $70 a seat a year, from three seats. Card payments are not open: you press{' '}
          <strong>Request this plan</strong> on your plan page, the ClearHire team sets it up, and the card changes to
          say when it was granted. When a plan ends nothing is deleted. Anything above a Free limit turns read-only, so
          you can still open and export it.
        </p>
        <h3 id="languages">Languages</h3>
        <p>
          ClearHire and this manual are in English. No other language is published yet.
        </p>
        <h3 id="your-data">Where your data lives</h3>
        <p>
          Your records sit in a Postgres database on Supabase, and uploaded files and Speak recordings in FilesHub.
          Product analytics run for everyone, with no switch to turn them off, which is why the{' '}
          <Link to="/privacy">privacy summary</Link> names every provider and what each one sees. An identity
          document, if you ever send one, is deleted when a decision is recorded and within 30 days in every case, and
          it never appears in an export.
        </p>
      </div>
    </section>
  );
}
