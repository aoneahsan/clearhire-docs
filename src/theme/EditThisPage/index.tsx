/**
 * "Edit this page", ejected for one attribute. The link opens this site's own GitHub repository, so under the link law
 * (`src/seo/linkPolicy.ts`) it carries `rel="noopener"` alone, not the `noreferrer` Docusaurus gives an outside link.
 * Everything else is the theme's original.
 */
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import { ThemeClassNames } from '@docusaurus/theme-common';
import type { Props } from '@theme/EditThisPage';
import IconEdit from '@theme/Icon/Edit';
import type { ReactNode } from 'react';

import { relFor } from '@site/src/seo/linkPolicy';

export default function EditThisPage({ editUrl }: Props): ReactNode {
  return (
    <Link to={editUrl} rel={relFor(editUrl)} className={ThemeClassNames.common.editThisPage}>
      <IconEdit />
      <Translate id="theme.common.editThisPage" description="The link label to edit the current page">
        Edit this page
      </Translate>
    </Link>
  );
}
