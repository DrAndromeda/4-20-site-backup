import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://4-20.in.th',
  // NOTE: Astro `base` is deliberately NOT set here. `base` would also prefix
  // Astro's own /_astro/ assets and break scripts/check-links.mjs (which
  // validates root-absolute URLs against dist/). Instead the Pages workflow
  // passes GITHUB_PAGES_BASE_URL through as import.meta.env.BASE_URL for
  // PageImage only (see src/components/PageImage.astro), and
  // scripts/rebase-for-subpath.mjs prefixes everything else in dist/.
  vite: {
    define: {
      // Expose the Pages sub-path to components without using Astro `base`
      // (empty string for the production build).
      'import.meta.env.BASE_URL': JSON.stringify(process.env.GITHUB_PAGES_BASE_URL || ''),
    },
  },
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru', 'uk', 'en', 'es', 'he'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    mdx(),
    sitemap({
      i18n: { defaultLocale: 'ru', locales: { ru: 'ru', uk: 'uk', en: 'en', es: 'es', he: 'he' } },
    }),
  ],
});
