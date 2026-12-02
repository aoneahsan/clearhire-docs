/**
 * The footer, wrapped (swizzle "wrap", not "eject"): More from Zaions sits directly above it on every docs page,
 * as the ecosystem standard puts it on every public page of every product (AMENDMENT 54).
 */
import type { WrapperProps } from '@docusaurus/types';
import EcosystemBand from '@site/src/components/ecosystem/EcosystemBand';
import Footer from '@theme-original/Footer';
import type FooterType from '@theme/Footer';
import type { ReactNode } from 'react';

type Props = WrapperProps<typeof FooterType>;

export default function FooterWrapper(props: Props): ReactNode {
  return (
    <>
      <EcosystemBand />
      <Footer {...props} />
    </>
  );
}
