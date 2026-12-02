import type { Lang } from '../i18n/ui';

/** Páginas fixas e o caminho equivalente em cada idioma (alimenta menu, hreflang e seletor de idioma). */
export const pages = {
  home: { pt: '/', es: '/es/' },
  tours: { pt: '/passeios/', es: '/es/tours/' },
  guide: { pt: '/guia-turistico-medellin/', es: '/es/guia-turistico-medellin/' },
  contact: { pt: '/contato/', es: '/es/contacto/' },
  privacy: { pt: '/politica-de-privacidade/', es: '/es/politica-de-privacidad/' },
  articles: { pt: '/artigos/', es: '/es/articulos/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageId = keyof typeof pages;
export const pagePath = (lang: Lang, id: PageId) => pages[id][lang];
export const POSTS_PER_PAGE = 12;
