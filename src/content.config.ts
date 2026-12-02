import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const shared = z.object({ title: z.string(), description: z.string().min(140).max(160), category: z.string(), accent: z.string().default('coral') });
const solucoes = defineCollection({ loader: glob({ base: './src/content/solucoes', pattern: '**/*.md' }), schema: shared.extend({ lead: z.string(), deliverables: z.array(z.string()), benefits: z.array(z.string()), faqs: z.array(z.object({ question: z.string(), answer: z.string() })) }) });
const portfolio = defineCollection({ loader: glob({ base: './src/content/portfolio', pattern: '**/*.md' }), schema: shared.extend({ outcome: z.string() }) });
const blog = defineCollection({ loader: glob({ base: './src/content/blog', pattern: '**/*.md' }), schema: shared.extend({ pubDate: z.coerce.date(), author: z.string(), readTime: z.string() }) });
export const collections = { solucoes, portfolio, blog };
