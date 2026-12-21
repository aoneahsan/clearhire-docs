/**
 * The docs home's long half, part one: setting up, the first claim end to end, and the ideas the rest of the manual
 * assumes (owner, 21 December 2026: the long home pages). Every fact here is one a page of this manual already states;
 * each block links that page, so the home is a map into the manual rather than a second copy of it.
 */
import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';

import { OwnLink } from '@site/src/components/ecosystem/parts';
import { platformHref } from '@site/src/data/platforms';
import styles from '@site/src/pages/index.module.css';

const APP_URL = platformHref('web');
const PLAY_URL = platformHref('android');

export function BeforeSignIn(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="before-you-sign-in">
      <div className="container">
        <h2 id="before-you-sign-in" className={styles.sectionTitle}>Before you sign in</h2>
        <p>
          A fair amount of ClearHire works with nobody signed in. The ATS checker, the salary calculator, the resume
          templates and anyone’s published profile all open in a browser with no account. So does this manual. You
          need an account the moment something has to be kept: a resume, a tracked application, a claim a company is
          asked to answer.
        </p>
        <h3 id="which-app">Which app</h3>
        <p>
          There are two, and they share one account. The <OwnLink href={APP_URL}>web app</OwnLink> runs in any current
          browser, including Safari on an iPhone or iPad. The <OwnLink href={PLAY_URL}>Android app</OwnLink> is on
          Google Play. Anything you start on one is waiting on the other. The only difference worth planning around is
          that a paid plan is requested on the web; Android shows your plan and never sells one.{' '}
          <Link to="/apps">All apps</Link> lists every place ClearHire is released.
        </p>
        <p>
          On a phone, both open in the app view: a short top bar, four tabs along the bottom and the main action near
          your thumb. A tablet or a laptop gets the ordinary web layout. The words, the data and every address are the
          same in both, so a link someone sends you works whichever one you open it in. The{' '}
          <Link to="/features/phone-app-view">phone app view</Link> page shows each screen.
        </p>
        <h3 id="signing-in">Signing in</h3>
        <p>
          Press <strong>Continue with Google</strong>. That is the only way in, which means there is no ClearHire
          password to choose, forget or reset. The first sign-in creates the account. On the web Google hands you back
          to ClearHire after you pick an account; on Android the phone’s own Google sign-in opens instead.
        </p>
        <p>
          A first-run screen then asks what you are here for: <strong>Looking for work</strong>, <strong>Representing a
          company</strong> or <strong>Both</strong>. It asks your name and a little context, and shows a review before
          you finish. <strong>Skip for now</strong> is allowed and costs nothing; the setup stays available from your
          profile. Representing a company needs a work email on the company’s own domain. The{' '}
          <Link to="/getting-started/quick-start">quick start</Link> walks the whole screen.
        </p>
      </div>
    </section>
  );
}

/** The first claim, in the order the app asks for things. */
const CLAIM_STEPS: readonly ReactNode[] = [
  <>Add the role under <strong>Experience</strong>: title, company and dates. The month is enough, because companies confirm the month and not the day. No other section can be sent to a company.</>,
  <>Open the role and choose where the request goes: the address the company registered with ClearHire, a named person you worked with on a work email at the company’s domain, or a one-time invitation when the company has no page yet.</>,
  <>Add a note if it helps the person find you, such as a team, a manager or an employee number. You can attach a contract, payslip or offer letter: PDF, PNG, JPG or WebP, up to 10 MB, at least 1000 px on the long edge. Only the verifier sees either, and the evidence is deleted when the request closes.</>,
  <>Send it. The role reads <strong>Awaiting an answer</strong>, and the record shows the delivery date and how much of the seven days is left. It never shows whether anyone opened it.</>,
  <>If the week is half gone, <strong>Send a reminder</strong>. You can do that once every 24 hours, and the deadline stays where it was.</>,
  <>Read the answer. Countersigned, the role carries the confirmer’s name, job title and the date. Declined, you see the reason and nobody else does. A correction returns the values the company holds, so you can send a claim that matches them.</>,
  <>No answer at all, and the request becomes <strong>Expired</strong>. Press <strong>Send again</strong> for a fresh seven days; every attempt stays on the record.</>,
];

export function FirstClaim(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="your-first-claim">
      <div className="container">
        <h2 id="your-first-claim" className={styles.sectionTitle}>Your first claim, start to finish</h2>
        <p>
          Countersigning is the part people ask about most, and the part with the most moving pieces, so here it is
          as a sequence. Start it early in a search. The company has seven days, and the clock is the slowest thing
          in the whole product.
        </p>
        <ol className={styles.steps}>
          {CLAIM_STEPS.map((step, i) => <li key={i}>{step}</li>)}
        </ol>
        <p>
          Changed your mind? <strong>Cancel the request</strong> puts the role back to Not claimed, records no decline
          and leaves nothing at the company. The screens, both sides of them, are in{' '}
          <Link to="/guides/request-employment-verification">request employment verification</Link>, and the rules
          behind them in <Link to="/features/employment-verification">employment verification</Link>.
        </p>
      </div>
    </section>
  );
}

/** The ideas every other page assumes you already have. */
const CONCEPTS: readonly { id: string; title: string; body: ReactNode }[] = [
  {
    id: 'profile-and-resume',
    title: 'The profile is the record; a resume is one arrangement of it',
    body: <>You write your history once, in seven sections. Each resume picks a template, an order and the sections it needs, and switching a section off hides it without deleting it. Fix a date in the profile and every resume that uses the role gets the fix. <Link to="/features/profile-management">Profile management</Link> covers the sections; <Link to="/features/resume-builder">the resume builder</Link> covers the cutting.</>,
  },
  {
    id: 'one-role-at-a-time',
    title: 'Verification is per role, and only experience qualifies',
    body: <>A company can answer for the job it gave you, so a countersignature attaches to one role under Experience and to nothing else. Confirming one job leaves every other role exactly as it was. Your degree, your languages and your skills stay your own claims, and the app shows them as such.</>,
  },
  {
    id: 'two-clocks',
    title: 'Two clocks, and why they differ',
    body: <>When you ask a company, it has seven days, because somebody has to find a record that may be years old. When a company starts a record about you, you have three, because you already know the answer and a claim about you should not sit unanswered for a week. When either clock runs out, the request expires. An expiry is nobody saying anything, which is why it is never shown as a refusal.</>,
  },
  {
    id: 'private-by-default',
    title: 'Private until you publish',
    body: <>Nothing on your profile is public until you switch the public page on. A shared resume link is public only while it lives, and it tells search engines to leave it alone. Declines, pending requests and applications are never shown to anyone else. A role still waiting for an answer can appear on a public page as not confirmed, and no more than that.</>,
  },
  {
    id: 'limits-not-features',
    title: 'Plans move limits',
    body: <>Free is a plan that does not end. Pro and Team raise counts such as saved resumes, job alerts and claims in flight at once, and drop the footer line from exported resumes. For a company, talent search is the one feature that needs a paid plan. A role countersigned on Free is the same record as one countersigned on Pro. <Link to="/features/paid-plans">Pro and Team</Link> lists every limit a plan moves.</>,
  },
  {
    id: 'workspace-and-seats',
    title: 'A Team workspace pays for limits, never for access',
    body: <>Team is sold in seats, three at least, and every seat gets Team’s limits in full. One person manages the seats. Nobody in the workspace can open your resumes, applications or messages, and leaving it deletes nothing; you return to your own plan.</>,
  },
];

export function HowItFits(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="how-it-fits">
      <div className="container">
        <h2 id="how-it-fits" className={styles.sectionTitle}>Six ideas the rest of the manual assumes</h2>
        <p>
          Most confusion in the first week comes from one of these. Each is a sentence the app acts on, so it is worth
          reading them once before the feature pages.
        </p>
        {CONCEPTS.map((c) => (
          <div key={c.id}>
            <h3 id={c.id}>{c.title}</h3>
            <p>{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
