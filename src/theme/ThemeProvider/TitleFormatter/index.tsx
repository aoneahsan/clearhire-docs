/**
 * The page title, swizzled to keep it within what a search result shows: "<page> | ClearHire Docs" when that fits in 70
 * characters, the page's own title when it does not (clearhire-docs#1, 2026-12-20). The suffix alone took 17 of them.
 */
import { TitleFormatterProvider } from '@docusaurus/theme-common/internal';
import type { Props } from '@theme/ThemeProvider/TitleFormatter';
import type { ComponentProps, ReactNode } from 'react';

import { TITLE_LIMIT } from '@site/src/data/homeMeta';

type Formatter = ComponentProps<typeof TitleFormatterProvider>['formatter'];

const formatter: Formatter = (params) => {
  const full = params.defaultFormatter(params);
  return full.length <= TITLE_LIMIT ? full : params.title;
};

export default function ThemeProviderTitleFormatter({ children }: Props): ReactNode {
  return <TitleFormatterProvider formatter={formatter}>{children}</TitleFormatterProvider>;
}
