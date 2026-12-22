/**
 * PRISM LOADS WITH THE CODE IT HIGHLIGHTS, NOT WITH EVERY PAGE (2026-12-22, F07).
 *
 * The classic theme registers Prism's extra languages from a client module, and every client module is part of the
 * first script of every page. So all of prism-react-renderer (Prism and the grammars it bundles) ran on every page
 * load: 43% of the docs home's startup script on a throttled phone, on a page without a line of code. Docusaurus
 * 3.10.2, and its 4.0 canary of 22 December 2026, have no option to leave that module out.
 *
 * This plugin takes the theme's module out through the hook the theme itself uses for Prism (`configureWebpack` with
 * the current bundler), and the `src/theme/CodeBlock` wrapper calls the theme's own `prism-include-languages` in the
 * chunk that renders code. Three things fail loudly if a Docusaurus release changes this: resolving the theme's file
 * below stops the build when it moves, and `yarn seo:contract` fails when Prism is back in the first script or when a
 * bash or PHP block ships without its highlighting. Re-check this plugin on every Docusaurus upgrade.
 */
import { createRequire } from 'node:module';
import { join } from 'node:path';

import type { LoadContext, Plugin } from '@docusaurus/types';

/** The theme's module, as `client-modules.js` asks for it (no extension) and as it resolves (`.js`). */
const THEME_PRISM_MODULE = /[\\/]@docusaurus[\\/]theme-classic[\\/]lib[\\/]prism-include-languages(?:\.js)?$/;

export default function prismWithCodeBlocks({ siteDir }: LoadContext): Plugin {
  createRequire(join(siteDir, 'package.json')).resolve('@docusaurus/theme-classic/lib/prism-include-languages.js');
  const standIn = join(siteDir, 'src', 'plugins', 'prismClientModule.ts');
  return {
    name: 'prism-with-code-blocks',
    configureWebpack(_config, _isServer, { currentBundler }) {
      return { plugins: [new currentBundler.instance.NormalModuleReplacementPlugin(THEME_PRISM_MODULE, standIn)] };
    },
  };
}
