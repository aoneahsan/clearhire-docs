/**
 * A link written in a docs page, wrapped (swizzle "wrap"). A link inside the site stays Docusaurus's own. A link that
 * leaves the site takes its `rel` from the link law (`src/seo/linkPolicy.ts`), opens in a new tab, and tells a screen
 * reader so (WCAG 3.2.5), the same way the More from Zaions band does.
 */
import A from '@theme-original/MDXComponents/A';
import type { Props } from '@theme/MDXComponents/A';
import type { ReactNode } from 'react';

import { t } from '@site/src/components/ecosystem/data';
import { isOutbound, relFor } from '@site/src/seo/linkPolicy';

import styles from './styles.module.css';

export default function MDXA(props: Props): ReactNode {
  const { href, children } = props;
  if (typeof href !== 'string' || !isOutbound(href)) return <A {...props} />;
  return (
    <A {...props} target="_blank" rel={relFor(href)}>
      {children}
      <span className={styles.newTab}> {t('common:link.newTab')}</span>
    </A>
  );
}
