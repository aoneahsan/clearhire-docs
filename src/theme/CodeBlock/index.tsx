/**
 * The code block, wrapped (swizzle "wrap", not "eject"). The theme's own `prism-include-languages` registers the
 * config's `additionalLanguages` here, with the code, and no longer from every page's first script (2026-12-22, F07;
 * `src/plugins/prismWithCodeBlocks.ts` takes the theme's client module out).
 */
import prismIncludeLanguages from '@theme/prism-include-languages';
import { Prism } from 'prism-react-renderer';

prismIncludeLanguages(Prism);

export { default } from '@theme-original/CodeBlock';
