import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://radardomarketing.com.br',
  trailingSlash: 'never',
  integrations: [sitemap()],
  redirects: { '/portifolio': '/portfolio' },
});
