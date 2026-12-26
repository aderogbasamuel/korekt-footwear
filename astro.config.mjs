// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import settings from './src/data/settings.json' with { type: 'json' };

export default defineConfig({
  site: settings.siteUrl,          // change siteUrl in src/data/settings.json
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' }, // one less request on slow data
});
