import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';
import type { CityId, RegionId } from '../data/regions';

export type Post = CollectionEntry<'blog'>;

export const postUrl = (post: Post) =>
  post.data.lang === 'pt' ? `/${post.data.permalink}/` : `/es/${post.data.permalink}/`;

const byDate = (a: Post, b: Post) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

export async function getPosts(lang?: Lang): Promise<Post[]> {
  const all = await getCollection('blog', (p) => !p.data.draft && (!lang || p.data.lang === lang));
  return all.sort(byDate);
}

export async function getRegionPosts(lang: Lang, region: RegionId, city?: CityId) {
  return (await getPosts(lang)).filter((p) => p.data.region === region && (!city || p.data.city === city));
}

/** Versão do mesmo artigo no outro idioma (via translationKey). */
export async function getTranslation(post: Post): Promise<Post | undefined> {
  if (!post.data.translationKey) return undefined;
  const other: Lang = post.data.lang === 'pt' ? 'es' : 'pt';
  return (await getPosts(other)).find((p) => p.data.translationKey === post.data.translationKey);
}

export async function getRelated(post: Post, limit = 3): Promise<Post[]> {
  const pool = (await getPosts(post.data.lang)).filter((p) => p.id !== post.id);
  const score = (p: Post) =>
    (p.data.city && p.data.city === post.data.city ? 2 : 0) + (p.data.region === post.data.region ? 1 : 0);
  return pool
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s || b.p.data.pubDate.valueOf() - a.p.data.pubDate.valueOf())
    .slice(0, limit)
    .map((x) => x.p);
}
