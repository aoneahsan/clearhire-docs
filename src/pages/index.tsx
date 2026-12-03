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
  body: string;
};

const FEATURES: Feature[] = [
  {
    title: 'Verified employment history',
    body: 'Request verification from a past employer; once they confirm, the role is countersigned. Companies see the company that confirmed the role and the date it signed.',
  },
  {
    title: 'One profile, many resumes',
    body: 'Fill out a structured profile once — experience, education, projects, skills, languages, certifications, awards — then generate professional CVs from it and export to PDF or DOCX.',
  },
  {
    title: 'Job search and alerts',
    body: 'Search roles with filters for location, remote, salary, and skills. Save searches and turn on alerts so new matches reach you without re-running the same query.',
  },
  {
    title: 'Application tracking',
    body: 'Track every job you apply to through stages from applied to offer. Companies get a pipeline view of applicants; you get a clear board of where each application stands.',
  },
  {
    title: 'Mutual reviews',
    body: 'Candidates review companies and companies review employees, tied to a verified employment link — so reviews come from people who actually worked together.',
  },
  {
    title: 'Career tools',
    body: 'An ATS check, interview practice, a salary estimate that prints its arithmetic, and streaks and badges that keep your job hunt moving. They run in your browser and send nothing anywhere.',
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

function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.featuresWrap}>
      <div className="container">
        <div className="row">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="col col--4"
              style={{ marginBottom: '1.5rem' }}
            >
              <div className={styles.featureCard}>
                <h3 className={styles.featureTitle}>{f.title}</h3>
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
      description="Documentation for ClearHire: build resumes, prove your employment history, search jobs, track applications, and exchange mutual reviews. Web and Android."
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <AuthorStrip />
      </main>
    </Layout>
  );
}
