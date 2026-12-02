// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.guiasanandres.info',
  // o WordPress sempre usou barra final; manter evita redirects extras
  trailingSlash: 'always',
  build: { format: 'directory' },
  output: 'static',
  adapter: vercel(),
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', es: 'es-CO' } },
      // cidades sem artigos ainda saem com noindex; mantê-las fora do sitemap
      filter: (page) => !/\/(404|santa-marta|pereira|salento)\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // o projeto vive num subdiretório do repo da Radar; fixa o tsconfig deste
    // projeto para o Vite/rolldown não herdar o tsconfig.json do diretório pai
    tsconfig: './tsconfig.json',
  },
});
