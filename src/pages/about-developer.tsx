/**
 * `/about-developer/` on the docs site — the same page as the app's (AMENDMENT 54, OD-309): who builds ClearHire, his
 * plan for it, the dated journey, how it is built, where else to find him and Zaions, and how to reach the team.
 *
 * 🔴 THE ONE PAGE THAT NAMES HIM (fleet law 2026-11-25, OD-309). He is spoken about in the third person; the product
 *    still speaks as the team. Every word is the app's, vendored; every date and link comes from the record.
 */
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { APP_ORIGIN } from '@site/src/components/ecosystem/data';
import { DEVELOPER, journeyDay, MORE_HREF, ownerProfile, t } from '@site/src/components/ecosystem/pageData';
import styles from '@site/src/components/ecosystem/ecosystem.module.css';
import { OwnLink, PageHead } from '@site/src/components/ecosystem/parts';
import Layout from '@theme/Layout';
import type { ReactNode } from 'react';

const PAGE_URL = 'https://clearhire-docs.aoneahsan.com/about-developer/';
const PERSON_ID = `${ownerProfile.person.url}/#person`;

function Clause({ n }: { readonly n: string }): ReactNode {
  return <span className={styles.pageClause}>{n}</span>;
}

function moreHref(id: string): string {
  const href = Object.entries(MORE_HREF).find(([key]) => key === id)?.[1];
  if (href === undefined) throw new Error(`Missing developer link: ${id}`);
  return href;
}

export default function AboutDeveloper(): ReactNode {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: t('developer.metaTitle'),
        description: t('developer.metaDescription'),
        about: { '@id': PERSON_ID },
        mainEntity: { '@id': PERSON_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('page.crumbHome'), item: 'https://clearhire-docs.aoneahsan.com/' },
          { '@type': 'ListItem', position: 2, name: t('developer.crumb'), item: PAGE_URL },
        ],
      },
    ],
  };

  const record = (
    <aside className="card" aria-label={t('developer.record.label')}>
      <dl className={styles.record}>
        {(['name', 'aka', 'role', 'based'] as const).map((field) => (
          <div key={field}>
            <dt className={styles.recordKey}>{t(`developer.record.${field}`)}</dt>
            <dd className={styles.recordValue}>{t(`developer.record.${field}_value`)}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );

  return (
    <Layout title={t('developer.metaTitle')} description={t('developer.metaDescription')}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Head>
      <main>
        <div className="container">
          <PageHead
            crumbs={[{ label: t('page.crumbHome'), to: '/' }, { label: t('developer.crumb') }]}
            clause={t('developer.eyebrow')}
            title={t('developer.title')}
            lead={t('developer.lead')}
            aside={record}
          >
            <div className={styles.buttons}>
              <OwnLink href={ownerProfile.person.url} className="button button--primary">{t('developer.portfolio')}</OwnLink>
              <OwnLink href={ownerProfile.organization.url} className="button button--secondary">{t('developer.zaions')}</OwnLink>
            </div>
          </PageHead>
        </div>

        <section className={`${styles.section} ${styles.sunk}`} aria-labelledby="vision-h">
          <div className="container">
            <Clause n="01" />
            <div className={styles.prose}>
              <h2 id="vision-h" className="margin-top--sm">{t('developer.vision.title')}</h2>
              <p>{t('developer.vision.lead')}</p>
            </div>
            <ul className={styles.grid}>
              {DEVELOPER.vision.cards.map((card) => (
                <li key={card.title}>
                  <article className={`card ${styles.tile}`}>
                    <h3 className="margin--none">{card.title}</h3>
                    <p className={`margin--none ${styles.muted}`}>{card.plan}</p>
                    <p className={styles.today}>
                      <b>{t('developer.vision.today')}</b> <span className={styles.muted}>{card.today}</span>
                    </p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="journey-h">
          <div className="container">
            <Clause n="02" />
            <h2 id="journey-h" className="margin-top--sm">{t('developer.journey.title')}</h2>
            <ol className={styles.timeline}>
              {DEVELOPER.journey.items.map((item) => (
                <li key={item.date}>
                  <time className={styles.recordKey} dateTime={item.date}>{journeyDay(item.date)}</time>
                  <p className="margin--none">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sunk}`} aria-labelledby="built-h">
          <div className="container">
            <Clause n="03" />
            <h2 id="built-h" className="margin-top--sm">{t('developer.built.title')}</h2>
            <div className={styles.timeline}>
              {DEVELOPER.built.rows.map((row) => (
                <div key={row.title} className="padding-vert--md">
                  <p className="margin--none"><b>{row.title}</b></p>
                  <p className={`margin--none ${styles.muted}`}>{row.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="more-h">
          <div className="container">
            <Clause n="04" />
            <h2 id="more-h" className="margin-top--sm">{t('developer.more.title')}</h2>
            <ul className={styles.grid}>
              {DEVELOPER.more.links.map((link) => (
                <li key={link.id} className="card">
                  {link.id === 'ecosystem' ? (
                    <Link to="/ecosystem/" className={styles.cardLink}>
                      <b>{link.title}</b>
                      <span className={styles.muted}>{link.body}</span>
                    </Link>
                  ) : (
                    <OwnLink href={moreHref(link.id)} className={styles.cardLink}>
                      <b>{link.title}</b>
                      <span className={styles.muted}>{link.body}</span>
                    </OwnLink>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sunk}`} aria-labelledby="contact-h">
          <div className="container">
            <Clause n="05" />
            <div className={styles.prose}>
              <h2 id="contact-h" className="margin-top--sm">{t('developer.contact.title')}</h2>
              <p>{t('developer.contact.body')}</p>
              <OwnLink href={`${APP_ORIGIN}/contact`} className="button button--secondary">{t('developer.contact.link')}</OwnLink>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
