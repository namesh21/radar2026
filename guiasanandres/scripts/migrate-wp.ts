/**
 * Migração WordPress -> Astro Content Collections (guiasanandres.info)
 *
 *   node scripts/migrate-wp.ts            # baixa posts, páginas pilar e imagens
 *   node scripts/migrate-wp.ts --no-images
 *
 * O que o script faz:
 *  1. Consome a WP REST API (posts + páginas) do WordPress legado.
 *  2. Sanitiza o HTML: remove links de spam injetados (Pramil, apostas,
 *     anabolizantes, farmácias, "Leia também" patrocinados...), scripts e
 *     imagens hotlinkadas de terceiros.
 *  3. Reescreve links internos para a nova arquitetura (sem /dicas-pt/,
 *     /locais-pt/, /amp/ etc.) e corrige os CTAs de Medellín (404 e loop ES).
 *  4. Baixa featured images e imagens internas para public/images/blog/.
 *  5. Gera Markdown com frontmatter validado pelo schema Zod em
 *     src/content/blog/{pt,es}/ e src/content/pillars/{pt,es}/.
 *  6. Gera src/data/legacy-posts.json (mapa URL antiga -> nova) para auditoria.
 *
 * Requer Node >= 22.18 (type stripping nativo).
 */
import { mkdir, writeFile, rm, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WP = 'https://www.guiasanandres.info';
const API = `${WP}/wp-json/wp/v2`;
const IMG_DIR = path.join(ROOT, 'public/images/blog');
const BLOG_DIR = path.join(ROOT, 'src/content/blog');
const PILLAR_DIR = path.join(ROOT, 'src/content/pillars');
const DOWNLOAD_IMAGES = !process.argv.includes('--no-images');

type Lang = 'pt' | 'es';
type Region = 'caribe' | 'medellin' | 'eixo-cafeeiro' | 'bogota' | 'cali' | 'colombia';
type City = 'san-andres' | 'cartagena' | 'santa-marta' | 'pereira' | 'salento' | undefined;

interface WpItem {
  id: number;
  date: string;
  modified: string;
  slug: string;
  link: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt?: { rendered: string };
  featured_media: number;
  _embedded?: { 'wp:featuredmedia'?: Array<{ source_url?: string; alt_text?: string }> };
}

// ---------------------------------------------------------------------------
// Regras editoriais
// ---------------------------------------------------------------------------

/** Posts fora do tema (conteúdo patrocinado/spam) ou duplicados: não migram. */
const EXCLUDED: Record<string, string> = {
  'o-que-e-estoque-de-seguranca-guia-completo-com-detalhes': '/',
  'o-que-fazer-de-janta-confira-10-otimas-receitas-para-sua-noite': '/',
  'integracao-de-chatbot-no-whatsapp-business-api-como-funciona': '/',
  // cópia exata de "qual-lingua-se-fala-na-colombia" com título de Cartagena
  'o-que-fazer-em-cartagena-colombia-10-dicas-para-seu-roteiro-2':
    '/o-que-fazer-em-cartagena-colombia-10-dicas-para-seu-roteiro/',
};

/** Domínios externos legítimos (o resto é tratado como link injetado). */
const ALLOWED_HOSTS = ['tiktok.com', 'sanandres.gov.co', 'youtube.com', 'youtu.be', 'google.com', 'gov.co'];

const SPAM_WORDS =
  /pramil|viagra|sildenafil|trembolona|primobolan|masteron|anaboliz|deca |bratva|sibutramina|desobesi|dolantina|emagrec|detox|aposta|apostar|bet\b|bet365|betpix|brisa ?bet|realsbet|cassino|vai de bo|diploma|seguidores|desentup|mudan[çc]a|drogaria|farm[aá]cia|dermato|massag|drenagem|implante|toner|hard reset|modo download|cantadas|sanduicheira|seguro de (vida|carro)|corretora|laborat[oó]rio|t[eê]nis|tv gamer|c[aâ]mera para fotografar|cord[aã]o|cord[oó]n|jogos online|podcast xablau|odil|especialista seo|hidraliso|est[aá]gio|guarani/i;

const SPAM_LEADS = /^\s*(leia também|lea también|lee también|veja|confira|conheça|compre|aposta|vai viajar\?|tá precisando|lembre-se|como escolher|entenda melhor)/i;

/** Pares PT <-> ES sem featured image em comum. */
const MANUAL_PAIRS: Array<[string, string]> = [
  ['parque-lleras-medellin-guia', 'parque-lleras-medellin-guia-es'],
  ['culinaria-paisa-o-que-comer-em-medellin', 'comida-paisa-que-comer-en-medellin'],
];

function classify(slug: string, title: string, legacyPath: string): { region: Region; city: City } {
  const s = `${slug} ${title} ${legacyPath}`.toLowerCase();
  const overrides: Record<string, { region: Region; city: City }> = {
    'patacones-colombianos': { region: 'colombia', city: undefined },
    'comidas-tipicas-da-colombia': { region: 'colombia', city: undefined },
    '7-cidades-para-visitar-na-colombia': { region: 'colombia', city: undefined },
    'como-aproveitar-uma-viagem-para-a-colombia': { region: 'colombia', city: undefined },
    'receita-do-caribe-colombiano': { region: 'caribe', city: 'cartagena' },
    'receita-de-ceviche': { region: 'caribe', city: undefined },
    'origem-da-lingua-crioula': { region: 'caribe', city: 'cartagena' },
    'piratas-do-caribe': { region: 'caribe', city: 'san-andres' },
    'como-ir-de-bogota-a-cartagena': { region: 'caribe', city: 'cartagena' },
    'como-ir-de-cartagena-para-san-andres': { region: 'caribe', city: 'san-andres' },
    'decameron-isleno-hotel-all-inclusive': { region: 'caribe', city: 'san-andres' },
  };
  if (overrides[slug]) return overrides[slug];
  if (/medell|paisa|lleras|escobar/.test(s)) return { region: 'medellin', city: undefined };
  if (/cartagena|baru|bar[uú]|murada|san-felipe|san felipe/.test(s)) return { region: 'caribe', city: 'cartagena' };
  if (/tayrona|santa-marta|santa marta/.test(s)) return { region: 'caribe', city: 'santa-marta' };
  if (/bogot|leyva|zipaquir/.test(s)) return { region: 'bogota', city: undefined };
  if (/salento|cocora|pereira|caf[eé]/.test(s)) return { region: 'eixo-cafeeiro', city: undefined };
  if (/\bcali\b|salsa/.test(s)) return { region: 'cali', city: undefined };
  if (/san-andres|san andr|providencia|hotel|hoteis|hoteles|piscinita|punta-sur|furacao|furac|iota|eta\b|igreja|gourmet|crioul|ilha|isla|buceo|mergulho/.test(s))
    return { region: 'caribe', city: 'san-andres' };
  return { region: 'colombia', city: undefined };
}

// ---------------------------------------------------------------------------
// Utilitários
// ---------------------------------------------------------------------------

async function getAll(endpoint: string): Promise<WpItem[]> {
  const out: WpItem[] = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`${API}/${endpoint}${endpoint.includes('?') ? '&' : '?'}per_page=100&page=${page}&_embed=wp:featuredmedia`);
    if (res.status === 400) break; // página além do fim
    if (!res.ok) throw new Error(`${endpoint} p${page}: HTTP ${res.status}`);
    const items = (await res.json()) as WpItem[];
    out.push(...items);
    const totalPages = Number(res.headers.get('x-wp-totalpages') ?? 1);
    if (page >= totalPages) break;
  }
  return out;
}

const decode = (s: string) => cheerio.load(`<div>${s}</div>`)('div').text().trim();

function legacyPathOf(link: string): string {
  const u = new URL(link, WP);
  return u.pathname.endsWith('/') ? u.pathname : `${u.pathname}/`;
}

/** Caminho legado -> nova URL, aplicando as regras genéricas de 301. */
function ruleBasedRedirect(p: string): string {
  let out = p.replace(/\/amp\/?$/, '/');
  out = out
    .replace(/^\/(dicas-pt|locais-pt|sem-categoria-pt|hoteis-e-pousadas-pt|hoteis-e-pousadas|restaurantes)\/([^/]+)\/$/, '/$2/')
    .replace(/^\/es\/(consejos|lugares|hoteles-y-posadas|restaurantes-es|sem-categoria-es)\/([^/]+)\/$/, '/es/$2/')
    .replace(/^\/es\/medellin-es\/([^/]+)\/$/, '/es/medellin/$1/');
  const fixed: Record<string, string> = {
    '/guia-de-medellin/': '/medellin/',
    '/es/guia-medellin/': '/es/medellin/',
    '/dicas-pt/': '/caribe/',
    '/locais-pt/': '/caribe/',
    '/sem-categoria-pt/': '/caribe/',
    '/hoteis-e-pousadas-pt/': '/caribe/san-andres/',
    '/hoteis-e-pousadas/': '/caribe/san-andres/',
    '/restaurantes/': '/caribe/san-andres/',
    '/es/consejos/': '/es/caribe/',
    '/es/lugares/': '/es/caribe/',
    '/es/medellin-es/': '/es/medellin/',
    '/contato/': '/contato/',
  };
  return fixed[out] ?? out;
}

function slugifyFile(p: string) {
  return p.replace(/^\/|\/$/g, '').replace(/^es\//, '').replace(/\//g, '--');
}

function isAllowedHost(host: string) {
  return ALLOWED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
}

// ---------------------------------------------------------------------------
// Imagens
// ---------------------------------------------------------------------------

const imageQueue = new Map<string, string>(); // url remota -> caminho público

function localImage(remote: string): string {
  const u = new URL(remote, WP);
  const m = u.pathname.match(/\/wp-content\/uploads\/(\d{4})\/(\d{2})\/(.+)$/);
  let name = m ? `${m[1]}-${m[2]}-${m[3]}` : path.basename(u.pathname);
  try { name = decodeURIComponent(name); } catch { /* mantém */ }
  const ext = path.extname(name).toLowerCase();
  const base = name
    .slice(0, name.length - ext.length)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const safe = `${base}${ext}`;
  const publicPath = `/images/blog/${safe}`;
  imageQueue.set(u.href, publicPath);
  return publicPath;
}

async function exists(p: string) {
  try { await access(p); return true; } catch { return false; }
}

/** Limita a 1600px de largura e recomprime (as originais do WP chegam a 1,2 MB). */
async function optimize(buf: Buffer, dest: string): Promise<Buffer> {
  const ext = path.extname(dest).toLowerCase();
  try {
    const img = sharp(buf, { failOn: 'none' }).rotate().resize({ width: 1600, withoutEnlargement: true });
    if (ext === '.jpg' || ext === '.jpeg') return await img.jpeg({ quality: 78, mozjpeg: true }).toBuffer();
    if (ext === '.png') return await img.png({ quality: 80, compressionLevel: 9, palette: true }).toBuffer();
    if (ext === '.webp') return await img.webp({ quality: 78 }).toBuffer();
  } catch { /* formato não suportado: grava o original */ }
  return buf;
}

async function downloadImages() {
  await mkdir(IMG_DIR, { recursive: true });
  const entries = [...imageQueue.entries()];
  let done = 0, failed = 0;
  const worker = async () => {
    while (entries.length) {
      const [remote, publicPath] = entries.shift()!;
      const dest = path.join(ROOT, 'public', publicPath);
      if (await exists(dest)) { done++; continue; }
      // tenta a imagem original (sem o sufixo -300x200 do WordPress) e cai para a variante
      const original = remote.replace(/-\d+x\d+(\.[a-z]+)$/i, '$1');
      let ok = false;
      for (const url of original === remote ? [remote] : [original, remote]) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          await writeFile(dest, await optimize(Buffer.from(await res.arrayBuffer()), dest));
          ok = true;
          break;
        } catch { /* tenta a próxima */ }
      }
      ok ? done++ : failed++;
      if (!ok) console.warn(`  ! imagem não baixada: ${remote}`);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log(`Imagens: ${done} ok, ${failed} falharam`);
}

// ---------------------------------------------------------------------------
// Sanitização
// ---------------------------------------------------------------------------

interface CleanContext {
  lang: Lang;
  urlMap: Map<string, string>;
  log: string[];
}

function rewriteInternal(href: string, ctx: CleanContext, anchorText: string): string {
  const u = new URL(href, WP);
  let p = u.pathname.endsWith('/') ? u.pathname : `${u.pathname}/`;
  if (/^\/wp-content\//.test(p)) return href;
  // CTA de contratação do guia: o alvo antigo dava 404 (PT) ou loop (ES)
  const isGuideCta = /passeio|servi[çc]o de gu|tours|contratar|guia (privado|particular)|gu[ií]a (privado|particular)/i.test(anchorText);
  if (/^\/(es\/)?(guia-turistico-medellin|guia-de-medellin|guia-medellin)\/$/.test(p) && isGuideCta) {
    return ctx.lang === 'es' ? '/es/guia-turistico-medellin/' : '/guia-turistico-medellin/';
  }
  if (p === '/es/guia-turistico-en-medellin/') return '/es/guia-turistico-medellin/';
  if (p === '/guia-turistico-medellin/' && ctx.lang === 'es') return '/es/guia-turistico-medellin/';
  p = p.replace(/\/amp\/$/, '/');
  return (ctx.urlMap.get(p) ?? ruleBasedRedirect(p)) + u.hash;
}

function removeSpamAnchor(a: cheerio.Cheerio<any>, ctx: CleanContext) {
  const text = a.text().trim();
  const block = a.closest('li, p, h2, h3, h4, figcaption');
  ctx.log.push(`spam: "${text}" -> ${a.attr('href')}`);
  if (!block.length) { a.replaceWith(text); return; }
  const blockText = block.text().trim();
  const tag = block.prop('tagName')?.toLowerCase();
  if (tag === 'li' || /^h\d$/.test(tag ?? '') || blockText.length < 220 || SPAM_LEADS.test(blockText)) {
    const list = block.parent('ul, ol');
    block.remove();
    if (list.length && !list.children().length) list.remove();
    return;
  }
  // parágrafo longo: tira só a frase com o link se ela for spam, senão mantém o texto sem link
  const TOKEN = '__SPAM_LINK__';
  a.replaceWith(TOKEN);
  const html = block.html() ?? '';
  const sentences = html.split(/(?<=[.!?])\s+/);
  const idx = sentences.findIndex((s) => s.includes(TOKEN));
  if (idx >= 0 && SPAM_WORDS.test(`${text} ${cheerio.load(sentences[idx]).text()}`)) {
    sentences.splice(idx, 1);
    block.html(sentences.join(' '));
  } else {
    block.html(html.replace(TOKEN, text));
  }
}

function sanitize(html: string, ctx: CleanContext): { html: string; images: string[] } {
  const $ = cheerio.load(html, null, false);
  $('script, style, noscript, ins, .adsbygoogle, form, .sharedaddy, .jp-relatedposts').remove();
  // imagens hotlinkadas de terceiros
  $('img').each((_, el) => {
    const src = $(el).attr('src') ?? '';
    if (src && !/guiasanandres\.info\/wp-content\/uploads|^\/wp-content\/uploads/.test(src)) {
      const parentLink = $(el).closest('a');
      (parentLink.length ? parentLink : $(el)).remove();
    }
  });

  for (let guard = 0; guard < 200; guard++) {
    const spam = $('a[href]').filter((_, el) => {
      const href = $(el).attr('href') ?? '';
      let host = '';
      try { host = new URL(href.startsWith('http') ? href : `https://${href}`).hostname; } catch { return false; }
      if (!href.startsWith('http') && !/^[a-z0-9-]+\.[a-z.]+\//i.test(href)) return false; // relativo
      return !/guiasanandres\.info$/.test(host) && !isAllowedHost(host);
    }).first();
    if (!spam.length) break;
    removeSpamAnchor(spam, ctx);
  }

  // texto de spam sem link (sobras de "Leia também: ...")
  $('p, li').each((_, el) => {
    const t = $(el).text().trim();
    if (SPAM_LEADS.test(t) && SPAM_WORDS.test(t) && !$(el).find('a').length) {
      ctx.log.push(`spam (texto): "${t.slice(0, 80)}"`);
      $(el).remove();
    }
  });
  $('ul, ol').each((_, el) => { if (!$(el).children().length) $(el).remove(); });
  // títulos órfãos de blocos patrocinados
  $('h2, h3, h4').each((_, el) => {
    const next = $(el).next();
    if (/pode te interessar|leia também|lea también/i.test($(el).text()) && (!next.length || /^h\d$/i.test(next.prop('tagName') ?? ''))) $(el).remove();
  });

  // links internos
  $('a[href]').each((_, el) => {
    const a = $(el);
    const href = a.attr('href')!;
    if (/^(https?:)?\/\/(www\.)?guiasanandres\.info|^\/(?!\/)/.test(href)) {
      if (/\/wp-content\/uploads\//.test(href)) { a.replaceWith(a.contents()); return; }
      a.attr('href', rewriteInternal(href, ctx, a.text()));
      a.removeAttr('class').removeAttr('target').removeAttr('rel');
    } else {
      a.attr('rel', 'noopener').attr('target', '_blank');
    }
  });

  // imagens locais
  const images: string[] = [];
  $('img').each((_, el) => {
    const img = $(el);
    const src = img.attr('src')!;
    const local = localImage(src);
    images.push(local);
    const alt = img.attr('alt') ?? '';
    img.replaceWith(`<img src="${local}" alt="${alt.replace(/"/g, '&quot;')}" loading="lazy" />`);
  });
  $('iframe').each((_, el) => {
    const src = $(el).attr('src') ?? '';
    if (!/youtube\.com|youtube-nocookie\.com|google\.com\/maps/.test(src)) $(el).remove();
    else $(el).attr('loading', 'lazy');
  });
  $('[style]').removeAttr('style');
  $('[class]').removeAttr('class');
  $('[id]').removeAttr('id');
  return { html: $.html(), images };
}

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced', emDelimiter: '*' });
turndown.keep(['iframe', 'table']);
turndown.addRule('figure', {
  filter: ['figure'],
  replacement: (content) => `\n\n${content.trim()}\n\n`,
});
turndown.addRule('figcaption', {
  filter: ['figcaption'],
  replacement: (content) => (content.trim() ? `\n\n*${content.trim()}*\n\n` : ''),
});

function toMarkdown(html: string) {
  return turndown
    .turndown(html)
    .replace(/ /g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^-{3,}$/gm, '') // "---------" do rodapé antigo
    .trim();
}

function describe(item: WpItem, cleanHtml: string): string {
  const pick = (t: string) => t.replace(/\s+/g, ' ').replace(/\[…\]|\[&hellip;\]|…$/g, '').trim();
  let d = item.excerpt ? pick(decode(item.excerpt.rendered)) : '';
  if (!d || SPAM_WORDS.test(d) || d.length < 60) d = pick(cheerio.load(cleanHtml).text());
  if (d.length <= 158) return d;
  const cut = d.slice(0, 155);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

const yamlStr = (s: string) => JSON.stringify(s);

// ---------------------------------------------------------------------------
// Execução
// ---------------------------------------------------------------------------

async function main() {
  console.log('Baixando posts e páginas da WP REST API…');
  const [posts, pages] = await Promise.all([getAll('posts'), getAll('pages')]);
  console.log(`${posts.length} posts, ${pages.length} páginas`);

  // 1. calcula URL nova de cada post
  interface Planned { item: WpItem; lang: Lang; legacy: string; url: string; slugPath: string; region: Region; city: City }
  const planned: Planned[] = [];
  const urlMap = new Map<string, string>();
  for (const item of posts) {
    const legacy = legacyPathOf(item.link);
    if (EXCLUDED[item.slug]) { urlMap.set(legacy, EXCLUDED[item.slug]); continue; }
    const lang: Lang = legacy.startsWith('/es/') ? 'es' : 'pt';
    const { region, city } = classify(item.slug, decode(item.title.rendered), legacy);
    // Medellín fica sob o hub /medellin/ (slug legado preservado no PT); o resto fica na raiz
    const slugPath = region === 'medellin' && /\/medellin(-es)?\//.test(legacy) ? `medellin/${item.slug}` : item.slug;
    const url = lang === 'es' ? `/es/${slugPath}/` : `/${slugPath}/`;
    urlMap.set(legacy, url);
    planned.push({ item, lang, legacy, url, slugPath, region, city });
  }
  for (const pg of pages) urlMap.set(legacyPathOf(pg.link), ruleBasedRedirect(legacyPathOf(pg.link)));

  // 2. pares de tradução
  const translationKey = new Map<number, string>();
  const pt = planned.filter((p) => p.lang === 'pt');
  const es = planned.filter((p) => p.lang === 'es');
  for (const e of es) {
    const manual = MANUAL_PAIRS.find(([, esSlug]) => esSlug === e.item.slug);
    const match = manual
      ? pt.find((p) => p.item.slug === manual[0])
      : pt.find((p) => p.item.featured_media && p.item.featured_media === e.item.featured_media);
    if (match) {
      translationKey.set(match.item.id, match.item.slug);
      translationKey.set(e.item.id, match.item.slug);
      // a tradução herda região/cidade do original em PT
      e.region = match.region;
      e.city = match.city;
    }
  }

  await rm(BLOG_DIR, { recursive: true, force: true });
  await rm(PILLAR_DIR, { recursive: true, force: true });
  await mkdir(path.join(BLOG_DIR, 'pt'), { recursive: true });
  await mkdir(path.join(BLOG_DIR, 'es'), { recursive: true });
  await mkdir(path.join(PILLAR_DIR, 'pt'), { recursive: true });
  await mkdir(path.join(PILLAR_DIR, 'es'), { recursive: true });

  const report: string[] = [];
  const legacyIndex: Array<{ legacy: string; url: string; lang: Lang }> = [];

  for (const p of planned) {
    const ctx: CleanContext = { lang: p.lang, urlMap, log: [] };
    const { html, images } = sanitize(p.item.content.rendered, ctx);
    const featured = p.item._embedded?.['wp:featuredmedia']?.[0]?.source_url;
    const heroImage = featured ? localImage(featured) : images[0];
    const heroAlt = p.item._embedded?.['wp:featuredmedia']?.[0]?.alt_text || decode(p.item.title.rendered);
    let body = toMarkdown(html);
    // a featured image já aparece no topo do post: evita repetir a mesma foto logo no início do texto
    if (heroImage) {
      const first = body.match(/!\[[^\]]*\]\(([^)\s]+)[^)]*\)/);
      if (first && first[1] === heroImage && (first.index ?? 0) < 600) body = body.replace(first[0], '').replace(/\n{3,}/g, '\n\n').trim();
    }
    const fm = [
      '---',
      `title: ${yamlStr(decode(p.item.title.rendered))}`,
      `description: ${yamlStr(describe(p.item, html))}`,
      `pubDate: ${p.item.date.slice(0, 10)}`,
      p.item.modified.slice(0, 10) !== p.item.date.slice(0, 10) ? `updatedDate: ${p.item.modified.slice(0, 10)}` : '',
      heroImage ? `heroImage: ${yamlStr(heroImage)}` : '',
      heroImage ? `heroAlt: ${yamlStr(heroAlt)}` : '',
      `region: ${p.region}`,
      p.city ? `city: ${p.city}` : '',
      `lang: ${p.lang}`,
      `permalink: ${yamlStr(p.slugPath)}`,
      translationKey.has(p.item.id) ? `translationKey: ${yamlStr(translationKey.get(p.item.id)!)}` : '',
      `legacyPath: ${yamlStr(p.legacy)}`,
      'draft: false',
      '---',
    ].filter(Boolean).join('\n');
    await writeFile(path.join(BLOG_DIR, p.lang, `${slugifyFile(p.slugPath)}.md`), `${fm}\n\n${body}\n`);
    legacyIndex.push({ legacy: p.legacy, url: p.url, lang: p.lang });
    if (ctx.log.length) report.push(`${p.legacy}\n  ${ctx.log.join('\n  ')}`);
  }

  // 3. páginas pilar de Medellín (viram o conteúdo dos hubs /medellin/ e /es/medellin/)
  for (const pg of pages.filter((x) => ['guia-de-medellin', 'guia-medellin'].includes(x.slug))) {
    const lang: Lang = pg.slug === 'guia-medellin' ? 'es' : 'pt';
    const ctx: CleanContext = { lang, urlMap, log: [] };
    const { html } = sanitize(pg.content.rendered, ctx);
    const fm = [
      '---',
      `title: ${yamlStr(decode(pg.title.rendered))}`,
      `description: ${yamlStr(describe(pg, html))}`,
      `updatedDate: ${pg.modified.slice(0, 10)}`,
      'region: medellin',
      `lang: ${lang}`,
      '---',
    ].join('\n');
    await writeFile(path.join(PILLAR_DIR, lang, 'medellin.md'), `${fm}\n\n${toMarkdown(html)}\n`);
  }

  await mkdir(path.join(ROOT, 'src/data'), { recursive: true });
  const excluded = Object.entries(EXCLUDED).map(([slug, to]) => ({ slug, to }));
  await writeFile(path.join(ROOT, 'src/data/legacy-posts.json'), `${JSON.stringify({ posts: legacyIndex, excluded }, null, 2)}\n`);
  await writeFile(path.join(ROOT, 'scripts/sanitize-report.txt'), `${report.join('\n\n')}\n`);
  console.log(`Posts migrados: ${planned.length} (${pt.length} PT, ${es.length} ES). Excluídos: ${excluded.length}.`);
  console.log(`Ocorrências de spam removidas registradas em scripts/sanitize-report.txt`);

  if (DOWNLOAD_IMAGES) await downloadImages();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
