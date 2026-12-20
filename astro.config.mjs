// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { figureNumbers } from './src/lib/figure-numbers.mjs';

// | The site is served by GitHub Pages under the repository's name, so every internal link is
// |  built from `base` (src/lib/url.ts).
const BASE = '/research_blogs';

export default defineConfig({
  site: 'https://sounakban.github.io',
  base: BASE,
  // | Posts are MDX, processed by Sätteri (Astro's default processor) plus figure numbering.
  integrations: [mdx({ processor: satteri({ mdastPlugins: [figureNumbers] }) }), sitemap()],
  // | No page lists the posts, so the site root opens the only post. Redirect targets are
  // |  written out in full: Astro does not prefix them with `base`.
  redirects: {
    '/': `${BASE}/ccdip/`,
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Atkinson',
      cssVariable: '--font-atkinson',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/atkinson-regular.woff'], weight: 400, style: 'normal', display: 'swap' },
          { src: ['./src/assets/fonts/atkinson-bold.woff'], weight: 700, style: 'normal', display: 'swap' },
        ],
      },
    },
  ],
});
