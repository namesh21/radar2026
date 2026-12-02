/**
 * Links de afiliado. Os IDs vêm de variáveis de ambiente públicas para não
 * espalhar códigos pelo conteúdo; sem ID o link funciona normalmente, só não
 * rastreia comissão.
 */
import type { Lang } from '../i18n/ui';

const env = import.meta.env;

export function bookingUrl(term: string, lang: Lang) {
  const u = new URL('https://www.booking.com/searchresults.html');
  u.searchParams.set('ss', term);
  u.searchParams.set('lang', lang === 'pt' ? 'pt-br' : 'es');
  if (env.PUBLIC_BOOKING_AID) u.searchParams.set('aid', env.PUBLIC_BOOKING_AID);
  return u.href;
}

export function hostelworldUrl(term: string) {
  const u = new URL('https://www.hostelworld.com/find');
  u.searchParams.set('search_keywords', term);
  if (env.PUBLIC_HOSTELWORLD_AFFILIATE) u.searchParams.set('affiliate', env.PUBLIC_HOSTELWORLD_AFFILIATE);
  return u.href;
}

export function getYourGuideUrl(term: string, lang: Lang) {
  const u = new URL('https://www.getyourguide.com/s/');
  u.searchParams.set('q', term);
  u.searchParams.set('locale', lang === 'pt' ? 'pt-BR' : 'es-ES');
  if (env.PUBLIC_GYG_PARTNER_ID) u.searchParams.set('partner_id', env.PUBLIC_GYG_PARTNER_ID);
  return u.href;
}

export function civitatisUrl(slug: string | undefined, lang: Lang) {
  const base = lang === 'pt' ? 'https://www.civitatis.com/br/' : 'https://www.civitatis.com/es/';
  const u = new URL(slug ? `${slug}/` : '', base);
  if (env.PUBLIC_CIVITATIS_AID) u.searchParams.set('aid', env.PUBLIC_CIVITATIS_AID);
  return u.href;
}

export function insuranceUrl(lang: Lang) {
  return lang === 'pt'
    ? (env.PUBLIC_SEGUROS_PROMO_URL || 'https://www.segurospromo.com.br/')
    : (env.PUBLIC_IATI_URL || 'https://www.iatiseguros.com/');
}
