import type { LoadContext, Plugin } from '@docusaurus/types';

import roster from '../data/ecosystem.json';
import { CURRENT_PRODUCT_ID } from '../data/ecosystemMeta';
import { generatedModule } from './discoveryFeed';

/**
 * One `/ecosystem/<id>/` route per showcase product (AMENDMENT 54), rendered by `EcosystemDetail` from the vendored
 * roster and words. Each route's data module carries only the id, through `@generated` so no local path reaches the
 * client bundle (`assertNoLocalPaths` in `discoveryFeed` checks every bundle after the build).
 */
export default function ecosystemPages({ generatedFilesDir }: LoadContext): Plugin {
  return {
    name: 'ecosystem-pages',
    async contentLoaded({ actions }) {
      for (const product of roster.products) {
        if (product.id === CURRENT_PRODUCT_ID) continue;
        const data = generatedModule(generatedFilesDir, await actions.createData(`ecosystem-${product.id}.json`, JSON.stringify({ id: product.id })));
        actions.addRoute({ path: `/ecosystem/${product.id}`, exact: true, component: '@site/src/components/ecosystem/EcosystemDetail', modules: { product: data } });
      }
    },
  };
}
