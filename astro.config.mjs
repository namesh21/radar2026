// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE = 'https://radardomarketing.com.br';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: 'static',
  // URLs limpas e consistentes: /sobre (nunca /sobre/). O build gera sobre.html,
  // servido como /sobre por Netlify, Cloudflare Pages e Vercel.
  trailingSlash: 'never',
  build: {
    format: 'file',
  },

  // Redirecionamentos 301 para preservar URLs antigas.
  // Em hospedagem estática o Astro também gera uma página HTML de fallback
  // (meta refresh + canonical); o arquivo public/_redirects garante o 301 real.
  redirects: {
    '/portifolio': '/portfolio',
    '/portifolio/[slug]': '/portfolio/[slug]',
    '/quem-somos': '/sobre',
    '/solucoes-radar': '/solucoes',
    '/fale-conosco': '/contato',
    '/noticias': '/blog',
  },

  integrations: [
    sitemap({
      i18n: undefined,
      // Fora do sitemap: redirects, páginas utilitárias e noindex
      filter: (page) => !/\/(portifolio|quem-somos|solucoes-radar|fale-conosco|noticias|obrigado|404)(\/|$)/.test(page),
      changefreq: 'monthly',
      priority: 0.7,
      serialize(item) {
        if (item.url === `${SITE}/` || item.url === SITE) {
          item.priority = 1.0;
          item.changefreq = /** @type {any} */ ('weekly');
        }
        if (item.url.includes('/blog')) item.changefreq = /** @type {any} */ ('weekly');
        return item;
      },
    }),
  ],

  image: {
    // Formatos modernos gerados pelo <Picture />
    layout: 'constrained',
    responsiveStyles: true,
  },

  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
