import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {OwnLink} from '@site/src/components/ecosystem/parts';
import {APPS_PAGE, CURRENT_SURFACE, PLATFORMS, type Platform} from '@site/src/data/platforms';
import styles from './apps.module.css';

const PAGE_URL = 'https://clearhire-docs.aoneahsan.com/apps/';

/** The schema.org node for one released surface: the web app, the Play listing, or this site. */
function surfaceNode(platform: Platform): Record<string, unknown> {
  const id = `${PAGE_URL}#${platform.id}`;
  if (platform.id === 'android') {
    return {'@type': 'MobileApplication', '@id': id, name: 'ClearHire', operatingSystem: 'Android', applicationCategory: 'BusinessApplication', installUrl: platform.href, url: platform.href};
  }
  if (platform.id === 'web') {
    return {'@type': 'WebApplication', '@id': id, name: 'ClearHire', operatingSystem: 'Web browser', applicationCategory: 'BusinessApplication', url: platform.href};
  }
  return {'@type': 'WebSite', '@id': id, name: platform.name, url: platform.href};
}

/**
 * `/apps` — "Get {Product}": every released surface, from `src/data/platforms.ts`, with the same list in JSON-LD so a
 * crawler reads which apps exist without running the page (SA-P30).
 */
export default function Apps(): ReactNode {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {'@type': 'WebPage', '@id': `${PAGE_URL}#webpage`, url: PAGE_URL, name: APPS_PAGE.title, description: APPS_PAGE.description},
      ...PLATFORMS.map(surfaceNode),
    ],
  };
  return (
    <Layout title={APPS_PAGE.title} description={APPS_PAGE.description}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <Heading as="h1">{APPS_PAGE.title}</Heading>
        <p className={styles.lead}>{APPS_PAGE.lead}</p>
        <div className={styles.grid}>
          {PLATFORMS.map((platform) => {
            const current = platform.id === CURRENT_SURFACE;
            return (
              <article key={platform.id} className={styles.card}>
                <span className={styles.kicker}>{platform.name}</span>
                <Heading as="h2" className={styles.title}>{platform.title}</Heading>
                <p>{platform.text}</p>
                {current
                  ? <span className={styles.here}>You're reading it</span>
                  : <OwnLink className={platform.primary ? 'button button--primary' : 'button button--secondary'} href={platform.href}>{platform.cta}</OwnLink>}
              </article>
            );
          })}
        </div>
      </main>
    </Layout>
  );
}
