import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import {OwnLink} from '@site/src/components/ecosystem/parts';
import { HOME_UPDATED } from '@site/src/data/homeMeta';
import {OTHER_PLATFORMS, platformHref} from '@site/src/data/platforms';
import { BeforeSignIn, FirstClaim, HowItFits } from '@site/src/components/home/ManualBasics';
import { Glossary, PlansLanguagesData, WhenItLooksWrong } from '@site/src/components/home/ManualReference';
import styles from './index.module.css';

const APP_URL = platformHref('web');
const PLAY_URL = platformHref('android');

type Feature = {
  title: string;
  to: string;
  body: string;
};

/**
 * One card per part of the product, each opening the page that explains it. 🔴 Every figure here is one the app itself
 * prints (the 7-day window, twelve stages, six export formats): change it in the app first, then here.
 */
const FEATURES: Feature[] = [
  {
    title: 'Countersigned employment',
    to: '/features/employment-verification',
    body: 'You claim a role and the company has 7 days to answer, from an address on its own domain. A confirmed role carries the name and job title of the person who confirmed it. No answer and the claim expires: unconfirmed, never declined.',
  },
  {
    title: 'Resumes cut from one profile',
    to: '/features/resume-builder',
    body: 'Write your history once, then make a resume for each job you go after. A countersigned role is marked as one on every resume that includes it. Six export formats, PDF and DOCX among them, and each says what it loses.',
  },
  {
    title: 'A job board that says who signs',
    to: '/features/job-search',
    body: 'Search by title, skill or company, then narrow by location, pay, contract and experience. The filter worth knowing is verified employer: a company that has countersigned at least one former employee’s record. It is not a rating.',
  },
  {
    title: 'Every application on one board',
    to: '/features/applications-tracking',
    body: 'Jobs you applied for through ClearHire and jobs you applied for anywhere else sit in one list, across twelve stages. The stage is your own filing and nobody else sees it. Where an employer answers in ClearHire, its last answer sits beside it.',
  },
  {
    title: 'Reviews that stop at one reply',
    to: '/features/company-reviews',
    body: 'You can review a company that countersigned your employment, and it can review you. Each review gets one reply from the other side, and then it ends. No thread, no votes.',
  },
  {
    title: 'Career tools',
    to: '/features/career-tools',
    body: 'An ATS check against a real posting, interview rehearsal, a salary estimate that prints its arithmetic, and letters for the awkward moments. Most need no account, and the catalogue runs in your browser.',
  },
];

function HomepageHeader(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
        <p className={styles.heroTagline}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/intro">
            Read the docs
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/getting-started/quick-start"
          >
            Quick Start
          </Link>
          <OwnLink className="button button--outline button--lg" href={APP_URL}>
            Open the app
          </OwnLink>
        </div>
        <p className={styles.also}>
          <span>Also on</span>
          {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
            <OwnLink key={platform.id} href={platform.href}>{platform.name}</OwnLink>
          ))}
          <Link to="/apps">All apps →</Link>
        </p>
      </div>
    </header>
  );
}

/** The path a new account takes, in the order the app takes it. */
const START: readonly { to: string; label: string; rest: string }[] = [
  { to: '/getting-started/quick-start', label: 'Sign in with Google', rest: 'and answer the first questions. There is no ClearHire password to set or lose.' },
  { to: '/getting-started/create-your-profile', label: 'Fill in your profile', rest: 'once, across seven sections. Only a role under Experience can be countersigned.' },
  { to: '/guides/request-employment-verification', label: 'Ask a past employer to countersign a role', rest: 'early, because the company has seven days to answer.' },
  { to: '/getting-started/build-your-first-resume', label: 'Build a resume for one job', rest: 'from that profile, then reorder or switch off what this job does not need.' },
  { to: '/guides/ats-resume-checker', label: 'Check it against the advert', rest: 'before you send it, and see which of the advert’s words are missing.' },
];

/** The guides people open by name, each with what it settles. */
const GUIDES: readonly { to: string; label: string; line: string }[] = [
  { to: '/guides/export-resume-pdf-docx', label: 'PDF or DOCX', line: 'Which file to send when the advert does not say.' },
  { to: '/features/employment-verification', label: 'What a countersignature proves', line: 'The five states a role can be in, and both clocks.' },
  { to: '/features/applications-tracking', label: 'Track applications', line: 'Twelve stages on one board, and what each is for.' },
  { to: '/features/for-companies', label: 'ClearHire for companies', line: 'Listing, posting jobs, and answering somebody’s claim.' },
  { to: '/features/company-reviews', label: 'Review a company', line: 'Who may write one, and why there is no score.' },
  { to: '/guides/data-export-and-deletion', label: 'Export or delete your data', line: 'What the file holds, and what deletion removes.' },
  { to: '/features/notifications', label: 'Emails and notifications', line: 'What is sent, when, and how to turn one off.' },
  { to: '/features/paid-plans', label: 'Pro and Team', line: 'How a plan is requested, and what happens if it ends.' },
  { to: '/developers', label: 'For developers', line: 'Access keys, webhooks, a calendar feed and an MCP server.' },
  { to: '/compare', label: 'Moving from another product', line: 'One page each for 39 resume builders, job boards and record checks.' },
];

/** `FAQPage` markup is built from this section's own HTML (`src/plugins/faqSchema.ts`). */
const QUESTIONS: readonly { q: string; a: ReactNode }[] = [
  { q: 'Is a countersigned role a background check?', a: <>No. One company confirmed three things it has on file: the job title, the company and the dates. Nobody checked your identity, your references or how well you did the job.</> },
  { q: 'What if my old company never answers?', a: <>The request expires after seven days and the role stays unconfirmed, which is how every role starts. It is not marked as declined. You can <Link to="/guides/request-employment-verification">ask again</Link>.</> },
  { q: 'Can a company see my profile before I publish it?', a: <>No. A profile is private until you publish it. A company you ask to countersign a role sees that one request.</> },
  { q: 'Do I need a paid plan to get a role countersigned?', a: <>No. It works the same on Free, and a role countersigned there is identical to one countersigned on Pro. Paid plans raise limits such as saved resumes and job alerts.</> },
  { q: 'Is there an iPhone app?', a: <>No, and there is no date for one. On an iPhone or iPad, open the web app in Safari. The Android app is on Google Play, and both use one account.</> },
];

/** The home's "Last updated" words, formatted at build time in `docusaurus.config.ts` (`customFields.homeUpdatedOn`). */
function useHomeUpdatedOn(): string {
  const { siteConfig } = useDocusaurusContext();
  const words = siteConfig.customFields?.homeUpdatedOn;
  if (typeof words !== 'string') throw new Error('docusaurus.config.ts: customFields.homeUpdatedOn is missing');
  return words;
}

function HomepageAnswer(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="what-is-clearhire">
      <div className="container">
        <h2 id="what-is-clearhire" className={styles.sectionTitle}>What is ClearHire?</h2>
        <p>
          ClearHire is a resume builder and job board where a past employer can confirm a role. You say you held this
          title, at this company, between these dates. Somebody at that company looks it up and answers, and their name,
          their job title and the date stay beside the role, on your profile and on every resume that includes it.
        </p>
        <p>
          A role nobody has confirmed is not false. It is unconfirmed, and the page says so. The{' '}
          <Link to="/intro">introduction</Link> sets out what a countersignature proves and what it does not.
        </p>
        <p>
          This site is the manual. It covers the resume builder and its six export formats, the job board, the board that
          tracks your applications, reviews between people and the companies that employed them, and the side a company
          sees. It also says where ClearHire stops: there is no importer, no iPhone app and no browser extension.
        </p>
        <p>
          Read it signed out. You need an account only to do what the pages describe, on the{' '}
          <OwnLink href={APP_URL}>web app</OwnLink> or the <OwnLink href={PLAY_URL}>Android app</OwnLink>.
        </p>
      </div>
    </section>
  );
}

function StartHere(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="start-here">
      <div className="container">
        <h2 id="start-here" className={styles.sectionTitle}>Start here</h2>
        <ol className={styles.steps}>
          {START.map((step) => (
            <li key={step.to}><Link to={step.to}>{step.label}</Link> {step.rest}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PopularGuides(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="popular-guides">
      <div className="container">
        <h2 id="popular-guides" className={styles.sectionTitle}>Popular guides</h2>
        <ul className={styles.guides}>
          {GUIDES.map((guide) => (
            <li key={guide.to}><Link to={guide.to}>{guide.label}</Link><span>{guide.line}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Questions(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="questions" data-faq="">
      <div className="container">
        <h2 id="questions" className={styles.sectionTitle}>Questions people ask first</h2>
        {QUESTIONS.map(({ q, a }) => (
          <div key={q} className={styles.question}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.featuresWrap} aria-labelledby="where-each-part">
      <div className="container">
        <h2 id="where-each-part" className={styles.sectionTitle}>Where each part is explained</h2>
        <div className="row">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="col col--4"
              style={{ marginBottom: '1.5rem' }}
            >
              <div className={styles.featureCard}>
                <h3 className={styles.featureTitle}>
                  <Link to={f.to}>{f.title}</Link>
                </h3>
                <p className={styles.featureBody}>{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuthorStrip(): ReactNode {
  const updatedOn = useHomeUpdatedOn();
  return (
    <section className={styles.authorStrip}>
      <div className="container">
        <p>
          Three plans: <OwnLink href={`${APP_URL}/pricing`}>Free, Pro and Team</OwnLink>. Free is a plan, not a trial. Pro is $9 a month or
          $90 a year; Team is $7 a seat a month or $70 a year, from three seats. Get ClearHire on{' '}
          <OwnLink href={PLAY_URL}>Google Play</OwnLink> or open it on the{' '}
          <OwnLink href={APP_URL}>web</OwnLink>. Built and maintained by{' '}
          <Link to="/about-the-author">the ClearHire team</Link> ·{' '}
          <OwnLink href="https://aoneahsan.com">aoneahsan.com</OwnLink> ·{' '}
          <OwnLink href="https://github.com/aoneahsan">GitHub</OwnLink>
        </p>
        <p>Last updated <time dateTime={HOME_UPDATED}>{updatedOn}</time></p>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="ClearHire manual: resumes and countersigned roles"
      description="How ClearHire works: resumes cut from one profile, roles a named person at the company countersigns, a job board, a 12-stage tracker and reviews."
    >
      <HomepageHeader />
      <main className={styles.manual}>
        <HomepageAnswer />
        <StartHere />
        <PopularGuides />
        <BeforeSignIn />
        <FirstClaim />
        <HowItFits />
        <HomepageFeatures />
        <Glossary />
        <WhenItLooksWrong />
        <PlansLanguagesData />
        <Questions />
        <AuthorStrip />
      </main>
    </Layout>
  );
}
