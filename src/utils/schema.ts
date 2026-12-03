/**
 * Geradores de dados estruturados (JSON-LD / Schema.org).
 */
import { CONTACT, SITE, TEAM } from '../data/site';

export const absoluteUrl = (path: string) => {
  if (/^https?:\/\//.test(path)) return path;
  // Sem barra final (exceto a raiz), sem query string: URL canônica limpa.
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '');
  if (clean === '') return `${SITE.url}/`;
  return `${SITE.url}${clean.startsWith('/') ? clean : `/${clean}`}`;
};

const ORG_ID = `${SITE.url}/#organization`;

export const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: CONTACT.address.street,
  addressLocality: CONTACT.address.city,
  addressRegion: CONTACT.address.region,
  postalCode: CONTACT.address.postalCode,
  addressCountry: CONTACT.address.country,
};

/** Organization + LocalBusiness (ProfessionalService) — Home e /contato. */
export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/apple-touch-icon.png`,
  image: `${SITE.url}${SITE.defaultOgImage}`,
  description: SITE.description,
  slogan: SITE.tagline,
  foundingDate: String(SITE.foundingYear),
  telephone: CONTACT.phoneE164,
  priceRange: '$$',
  address: postalAddress,
  areaServed: { '@type': 'Country', name: 'Brasil' },
  knowsAbout: ['Branding', 'Marketing de Performance', 'E-commerce', 'SEO', 'Mídia paga', 'Produção de vídeo'],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: CONTACT.phoneE164,
    contactType: 'customer service',
    areaServed: 'BR',
    availableLanguage: ['Portuguese'],
  },
  employee: TEAM.map((m) => ({ '@type': 'Person', name: m.name, jobTitle: m.role })),
});

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: SITE.lang,
  publisher: { '@id': ORG_ID },
});

export type Crumb = { name: string; href: string };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: absoluteUrl(c.href),
  })),
});

export const serviceSchema = (opts: { name: string; description: string; path: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: opts.name,
  serviceType: opts.name,
  description: opts.description,
  url: absoluteUrl(opts.path),
  provider: { '@type': 'ProfessionalService', '@id': ORG_ID, name: SITE.name, telephone: CONTACT.phoneE164, address: postalAddress },
  areaServed: { '@type': 'Country', name: 'Brasil' },
  inLanguage: SITE.lang,
});

export const faqSchema = (faq: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const articleSchema = (opts: {
  title: string;
  description: string;
  path: string;
  image: string;
  pubDate: Date;
  updatedDate?: Date;
  author: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: opts.title,
  description: opts.description,
  image: [absoluteUrl(opts.image)],
  datePublished: opts.pubDate.toISOString(),
  dateModified: (opts.updatedDate ?? opts.pubDate).toISOString(),
  mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(opts.path) },
  author: { '@type': 'Organization', name: opts.author, url: SITE.url },
  publisher: { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, logo: { '@type': 'ImageObject', url: `${SITE.url}/apple-touch-icon.png` } },
  inLanguage: SITE.lang,
});

export const creativeWorkSchema = (opts: { title: string; description: string; path: string; image: string; category: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: opts.title,
  description: opts.description,
  url: absoluteUrl(opts.path),
  image: absoluteUrl(opts.image),
  genre: opts.category,
  creator: { '@id': ORG_ID, name: SITE.name },
  inLanguage: SITE.lang,
});
