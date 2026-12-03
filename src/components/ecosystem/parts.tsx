/**
 * Shared parts of the docs site's own pages (home, `/apps`, the More from Zaions pages): one do-follow link to our own
 * sites, and one page head.
 */
import Link from '@docusaurus/Link';
import type { ReactNode } from 'react';

import { OWN_REL } from '@site/src/seo/linkPolicy';

import { t } from './data';
import styles from './ecosystem.module.css';

/**
 * A link to one of our own sites or products: do-follow (`rel="noopener"` only — never `nofollow`, and never the
 * `noreferrer` Docusaurus adds to an external `<Link>`), a new tab, and the new tab said aloud (WCAG 3.2.5). Only for
 * our own URLs: `buildContract.test.ts` fails the build when one of these points anywhere else.
 */
export function OwnLink({ href, className, children }: { readonly href: string; readonly className?: string; readonly children: ReactNode }): ReactNode {
  return (
    <a href={href} target="_blank" rel={OWN_REL} className={className}>
      {children}
      <span className={styles.srOnly}> {t('common:link.newTab')}</span>
    </a>
  );
}

export interface Crumb {
  readonly label: string;
  readonly to?: string;
}

interface PageHeadProps {
  readonly crumbs: readonly Crumb[];
  readonly clause: string;
  readonly title: string;
  readonly lead: string;
  /** Left of the text: a product's mark on its detail page. */
  readonly media?: ReactNode;
  /** Right of the text: the record card on `/about-developer/`. */
  readonly aside?: ReactNode;
  /** Under the lead: the page's buttons. */
  readonly children?: ReactNode;
}

/** Breadcrumbs, the clause, one `h1` and the lead — the head the three pages share. */
export function PageHead({ crumbs, clause, title, lead, media, aside, children }: PageHeadProps): ReactNode {
  const text = (
    <div className={media === undefined ? undefined : styles.headText}>
      <span className={styles.pageClause}>{clause}</span>
      <h1 className="margin-top--sm">{title}</h1>
      <p className={styles.lede}>{lead}</p>
      {children}
    </div>
  );
  return (
    <header className={styles.pageHead}>
      <nav aria-label="Breadcrumbs" className="margin-bottom--lg">
        <ul className="breadcrumbs">
          {crumbs.map((crumb) => (
            <li key={crumb.label} className={crumb.to === undefined ? 'breadcrumbs__item breadcrumbs__item--active' : 'breadcrumbs__item'}>
              {crumb.to === undefined ? (
                <span className="breadcrumbs__link" aria-current="page">{crumb.label}</span>
              ) : (
                <Link className="breadcrumbs__link" to={crumb.to}>{crumb.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      {aside !== undefined ? (
        <div className={styles.headGrid}>
          {text}
          {aside}
        </div>
      ) : media !== undefined ? (
        <div className={styles.headMedia}>
          {media}
          {text}
        </div>
      ) : (
        text
      )}
    </header>
  );
}
