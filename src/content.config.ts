/**
 * Content Collections tipadas com Zod.
 * Observação: a partir do Astro 5 o arquivo de configuração fica em
 * `src/content.config.ts` (o caminho legado `src/content/config.ts` gera erro no Astro 7).
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SOLUTION_GROUPS } from './data/site';

const faq = z
  .array(
    z.object({
      question: z.string().min(10),
      answer: z.string().min(30),
    }),
  )
  .default([]);

/** Páginas de serviços — publicadas na raiz para preservar URLs antigas (/gestao-de-seo). */
const solucoes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/solucoes' }),
  schema: ({ image }) =>
    z.object({
    title: z.string().min(3), // Nome do serviço (menu, cards)
    h1: z.string().min(10), // H1 orientado à intenção de busca
    seoTitle: z.string().max(39).optional(), // + " | Radar do Marketing" (21) ≤ 60 caracteres
    description: z.string().min(140).max(160),
    excerpt: z.string().max(140),
    group: z.enum(SOLUTION_GROUPS),
    pillar: z.enum(['Branding', 'Performance', 'E-commerce']),
    icon: z.string(),
    order: z.number().int(),
    valueProposition: z.string().min(40),
    deliverables: z.array(z.object({ title: z.string(), text: z.string() })).min(3),
    process: z.array(z.object({ title: z.string(), text: z.string() })).min(3),
    benefits: z.array(z.string()).min(3),
    faq,
    related: z.array(reference('solucoes')).default([]),
    image: image(), // Banner original da marca (objeto + borda laranja)
  }),
});

const PORTFOLIO_CATEGORIES = ['Branding', 'Sites / E-commerces', 'Gestão de SEO', 'Vídeos'] as const;

/** Estudos de caso. */
const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(10),
      seoTitle: z.string().max(39).optional(), // + " | Radar do Marketing" (21) ≤ 60 caracteres
      description: z.string().min(140).max(160),
      category: z.enum(PORTFOLIO_CATEGORIES),
      cover: image(),
      coverAlt: z.string().min(10),
      order: z.number().int(),
      services: z.array(reference('solucoes')).min(1),
      challenge: z.string(),
      solution: z.string(),
      deliverables: z.array(z.string()).min(2),
      featured: z.boolean().default(false),
    }),
});

/** Artigos e notícias. */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(10),
      seoTitle: z.string().max(39).optional(), // + " | Radar do Marketing" (21) ≤ 60 caracteres
      description: z.string().min(140).max(160),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().default('Equipe Radar do Marketing'),
      category: z.enum(['Anúncios', 'E-mail Marketing', 'Assessoria de Imprensa', 'Apresentações', 'Sites', 'Vídeos', 'SEO', 'Branding']),
      cover: image(),
      coverAlt: z.string().min(10),
      draft: z.boolean().default(false),
    }),
});

export const collections = { solucoes, portfolio, blog };
export { PORTFOLIO_CATEGORIES };
