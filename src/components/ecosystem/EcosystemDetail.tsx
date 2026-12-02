/**
 * `/ecosystem/<id>/` on the docs site — one Zaions product from ClearHire's angle (AMENDMENT 54), routed by
 * `src/plugins/ecosystemPages.ts`, in the app's own words.
 *
 * 🔴 THE APP'S PAGE IS THE CANONICAL ONE. These are the same words as `clearhire.aoneahsan.com/ecosystem/<id>`, so each
 *    page names that address as its canonical and stays out of this site's sitemap (the ZTools docs precedent,
 *    live-verified 2026-11-26): readers on the docs reach every product without a second copy competing in search.
 */
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { APP_ORIGIN, ownerProfile, productPage, showcaseById, t } from '@site/src/components/ecosystem/data';
import styles from '@site/src/components/ecosystem/ecosystem.module.css';
import { OwnLink, PageHead } from '@site/src/components/ecosystem/parts';
import Layout from '@theme/Layout';
import type { ReactNode } from 'react';

export default function EcosystemDetail({ product: { id } }: { readonly product: { readonly id: string } }): ReactNode {
  const product = showcaseById(id);
  const page = productPage(id);
  if (product === undefined || page === undefined) throw new Error(`ecosystem: no showcase product "${id}"`);
  const canonical = `${APP_ORIGIN}/ecosystem/${id}`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('page.crumbHome'), item: 'https://clearhire-docs.aoneahsan.com/' },
          { '@type': 'ListItem', position: 2, name: t('page.crumb'), item: 'https://clearhire-docs.aoneahsan.com/ecosystem/' },
          { '@type': 'ListItem', position: 3, name: product.name, item: canonical },
        ],
      },
      { '@type': 'SoftwareApplication', name: product.name, url: product.liveUrl, creator: { '@id': `${ownerProfile.person.url}/#person` } },
    ],
  };

  return (
    <Layout title={page.title} description={page.description}>
      <Head>
        <link rel="canonical" href={canonical} />
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Head>
      <main>
        <div className="container">
          <PageHead
            crumbs={[{ label: t('page.crumbHome'), to: '/' }, { label: t('page.crumb'), to: '/ecosystem/' }, { label: product.name }]}
            clause={t('detail.eyebrow')}
            title={page.title}
            lead={page.intro}
            media={<img src={product.logo} width={72} height={72} alt="" className={styles.mark} />}
          >
            <div className={styles.buttons}>
              <OwnLink href={product.liveUrl} className="button button--primary">{t('common:ecosystem.visit', { name: product.name })}</OwnLink>
              <Link to="/ecosystem/" className="button button--secondary">{t('detail.all')}</Link>
            </div>
          </PageHead>
        </div>
        <section className={`${styles.section} ${styles.sunk}`}>
          <div className="container">
            {page.sections.map((section, i) => (
              <div key={section.q} className={i === 0 ? styles.prose : `${styles.prose} margin-top--xl`}>
                <span className={styles.pageClause}>{String(i + 1).padStart(2, '0')}</span>
                <h2 className="margin-top--sm">{section.q}</h2>
                <p>{section.a}</p>
              </div>
            ))}
            <p className={styles.note}>{page.facts}</p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
