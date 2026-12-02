/**
 * `/ecosystem/` — Products from Zaions on the docs site (AMENDMENT 54): every other showcase product as a grid, a list or
 * a table chosen in `?view=`, with the app's own words (vendored, never re-worded here).
 *
 * 🔴 THE VIEW IS URL STATE, READ AFTER MOUNT. The prerendered page is the grid; reading `?view=` during the first render
 *    would make the client's first tree differ from the server's (a hydration error on every cold `?view=table`).
 */
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { useHistory, useLocation } from '@docusaurus/router';
import { ownerProfile, SHOWCASE, type ShowcaseProduct, t } from '@site/src/components/ecosystem/data';
import styles from '@site/src/components/ecosystem/ecosystem.module.css';
import { OwnLink, PageHead } from '@site/src/components/ecosystem/parts';
import Layout from '@theme/Layout';
import { type ReactNode, useSyncExternalStore } from 'react';

const PAGE_URL = 'https://clearhire-docs.aoneahsan.com/ecosystem/';
const VIEWS = ['grid', 'list', 'table'] as const;
type View = (typeof VIEWS)[number];
const isView = (value: string | null): value is View => value !== null && VIEWS.some((view) => view === value);
const readView = (): View => {
  const asked = new URLSearchParams(window.location.search).get('view');
  return isView(asked) ? asked : 'grid';
};
const subscribeView = (notify: () => void): (() => void) => {
  window.addEventListener('popstate', notify);
  window.addEventListener('clearhire:view-change', notify);
  return () => {
    window.removeEventListener('popstate', notify);
    window.removeEventListener('clearhire:view-change', notify);
  };
};
const serverView = (): View => 'grid';

const platformsLine = (product: ShowcaseProduct): string => product.platforms.map((key) => t(`common:ecosystem.platforms.${key}`)).join(', ');

function Pills({ product }: { readonly product: ShowcaseProduct }): ReactNode {
  return (
    <div className={styles.pills}>
      {product.platforms.map((key) => (
        <span key={key} className="badge badge--secondary">{t(`common:ecosystem.platforms.${key}`)}</span>
      ))}
    </div>
  );
}

function Visit({ product, asLink = false }: { readonly product: ShowcaseProduct; readonly asLink?: boolean }): ReactNode {
  return (
    <OwnLink href={product.liveUrl} className={asLink ? undefined : 'button button--secondary button--sm'}>
      {t('common:ecosystem.visit', { name: product.name })}
    </OwnLink>
  );
}

const Details = ({ product }: { readonly product: ShowcaseProduct }): ReactNode => (
  <Link to={`/ecosystem/${product.id}/`}>{t('common:ecosystem.details')}</Link>
);

export default function Ecosystem(): ReactNode {
  const location = useLocation();
  const history = useHistory();
  const view = useSyncExternalStore(subscribeView, readView, serverView);

  const setView = (next: View): void => {
    const params = new URLSearchParams(location.search);
    if (next === 'grid') params.delete('view');
    else params.set('view', next);
    const search = params.toString();
    history.replace({ search: search === '' ? '' : `?${search}` });
    window.dispatchEvent(new Event('clearhire:view-change'));
  };

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': `${PAGE_URL}#webpage`, url: PAGE_URL, name: t('page.title'), description: t('page.metaDescription') },
      {
        '@type': 'ItemList',
        name: t('page.title'),
        itemListElement: SHOWCASE.map((product, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'SoftwareApplication', name: product.name, url: product.liveUrl, creator: { '@id': `${ownerProfile.person.url}/#person` } },
        })),
      },
    ],
  };

  return (
    <Layout title={t('page.metaTitle')} description={t('page.metaDescription')}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(graph)}</script>
      </Head>
      <main>
        <div className="container">
          <PageHead
            crumbs={[{ label: t('page.crumbHome'), to: '/' }, { label: t('page.crumb') }]}
            clause={t('page.eyebrow')}
            title={t('page.title')}
            lead={t('page.lead', { count: SHOWCASE.length })}
          />
        </div>
        <section className={`${styles.section} ${styles.sunk}`} aria-labelledby="list-h">
          <div className="container">
            <div className={styles.listHead}>
              <h2 id="list-h" className="margin--none">{t('page.count', { count: SHOWCASE.length })}</h2>
              <fieldset className={styles.views}>
                <legend className={styles.srOnly}>{t('page.viewsLabel')}</legend>
                {VIEWS.map((value) => (
                  <button key={value} type="button" className={styles.viewBtn} aria-pressed={view === value} onClick={() => setView(value)}>
                    {t(`page.views.${value}`)}
                  </button>
                ))}
              </fieldset>
            </div>

            <div data-eco-view={view}>
              {view === 'grid' ? (
                <ul className={styles.grid}>
                  {SHOWCASE.map((product) => (
                    <li key={product.id}>
                      <article className={`card ${styles.tile}`}>
                        <div className={styles.cardHead}>
                          <img src={product.logo} width={44} height={44} alt="" loading="lazy" className={styles.mark} />
                          <div className={styles.minw0}>
                            <h3 className="margin--none">{product.name}</h3>
                            <p className={`${styles.category} margin--none`}>{t(`common:ecosystem.products.${product.id}.category`)}</p>
                          </div>
                        </div>
                        <p className="margin--none">{t(`common:ecosystem.products.${product.id}.card`)}</p>
                        <Pills product={product} />
                        <div className={styles.buttons}>
                          <Visit product={product} />
                          <Details product={product} />
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>
              ) : null}

              {view === 'list' ? (
                <ul className={styles.rows}>
                  {SHOWCASE.map((product) => (
                    <li key={product.id} className={styles.row}>
                      <img src={product.logo} width={36} height={36} alt="" loading="lazy" className={styles.mark} />
                      <div className={styles.rowText}>
                        <p className="margin--none"><b>{product.name}</b></p>
                        <p className={`margin--none ${styles.muted}`}>{t(`common:ecosystem.products.${product.id}.card`)}</p>
                      </div>
                      <Pills product={product} />
                      <Visit product={product} />
                      <Details product={product} />
                    </li>
                  ))}
                </ul>
              ) : null}

              {view === 'table' ? (
                <div className={styles.tableWrap}>
                  <table>
                    <caption className={styles.srOnly}>{t('page.table.caption')}</caption>
                    <thead>
                      <tr>
                        <th scope="col">{t('page.table.product')}</th>
                        <th scope="col">{t('page.table.line')}</th>
                        <th scope="col">{t('page.table.platforms')}</th>
                        <th scope="col">{t('page.table.links')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SHOWCASE.map((product) => (
                        <tr key={product.id}>
                          <th scope="row">{product.name}</th>
                          <td>{t(`common:ecosystem.products.${product.id}.card`)}</td>
                          <td>{platformsLine(product)}</td>
                          <td>
                            <Visit product={product} asLink /> · <Details product={product} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>
            <p className={styles.note}>{t('page.note')}</p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
