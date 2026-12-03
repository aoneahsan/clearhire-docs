import type { ReactNode } from 'react';
import { clsx } from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import {OwnLink} from '@site/src/components/ecosystem/parts';
import {OTHER_PLATFORMS, platformHref} from '@site/src/data/platforms';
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

function HomepageAnswer(): ReactNode {
  return (
    <section className={styles.answer} aria-labelledby="what-is-clearhire">
      <div className="container">
        <h2 id="what-is-clearhire" className={styles.sectionTitle}>What is ClearHire?</h2>
        <p>
          A resume builder and job board built around one claim a resume cannot make about itself: that you held this
          title, at this company, between these dates. You claim a role. A named person at that company answers from its
          records, and their name, job title and the date stay on the record.
        </p>
        <p>
          A role nobody has confirmed is not false. It is unconfirmed, and it says so. The{' '}
          <Link to="/intro">introduction</Link> covers who it is for and what it will not claim.
        </p>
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
  return (
    <section className={styles.authorStrip}>
      <div className="container">
        <p>
          Three plans: <OwnLink href={`${APP_URL}/pricing`}>Free, Pro and Team</OwnLink>. Free is a plan, not a trial. Get it on{' '}
          <OwnLink href={PLAY_URL}>Google Play</OwnLink> or open it on the{' '}
          <OwnLink href={APP_URL}>web</OwnLink>. Built and maintained by{' '}
          <Link to="/about-the-author">the ClearHire team</Link> —{' '}
          <OwnLink href="https://aoneahsan.com">aoneahsan.com</OwnLink> ·{' '}
          <OwnLink href="https://github.com/aoneahsan">GitHub</OwnLink>
        </p>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title} — Resumes & countersigned employment`}
      description="How ClearHire works: resumes cut from one profile, roles a named person at the company countersigns, a job board, a 12-stage tracker and reviews."
    >
      <HomepageHeader />
      <main>
        <HomepageAnswer />
        <HomepageFeatures />
        <AuthorStrip />
      </main>
    </Layout>
  );
}
