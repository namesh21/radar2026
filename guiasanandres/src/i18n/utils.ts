import { ui, defaultLang, type Lang, type UIKey } from './ui';

export function useTranslations(lang: Lang) {
  return function t(key: UIKey, vars?: Record<string, string | number>): string {
    let s = ui[lang][key] ?? ui[defaultLang][key];
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  };
}

export function getLangFromUrl(url: URL): Lang {
  return url.pathname.startsWith('/es/') || url.pathname === '/es' ? 'es' : 'pt';
}

/** Prefixa o caminho com o idioma: localePath('es', '/medellin/') -> '/es/medellin/' */
export function localePath(lang: Lang, path: string): string {
  const clean = `/${path.replace(/^\/+/, '')}`.replace(/\/?$/, '/').replace(/^\/\/$/, '/');
  return lang === defaultLang ? clean : `/es${clean === '/' ? '/' : clean}`;
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(ui[lang]['date.locale'], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

export function readingTime(body: string | undefined): number {
  const words = (body ?? '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
