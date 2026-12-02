/**
 * QA de migração:
 *  1. Simula os redirects do vercel.json para todas as URLs legadas (posts,
 *     versões /amp/, categorias e as URLs do Search Console) e garante que
 *     cada uma termina numa página que existe no build, em no máximo 1 salto.
 *  2. Varre o HTML gerado procurando links internos quebrados.
 *
 *   npm run build && node scripts/check-redirects.ts
 *   node scripts/check-redirects.ts --live https://www.guiasanandres.info   # confere em produção
 */
import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STATIC = path.join(ROOT, '.vercel/output/static');
const liveIdx = process.argv.indexOf('--live');
const LIVE = liveIdx > -1 ? process.argv[liveIdx + 1]?.replace(/\/$/, '') : undefined;

interface Redirect { source: string; destination: string }
const vercel = JSON.parse(await readFile(path.join(ROOT, 'vercel.json'), 'utf8')) as { redirects: Redirect[] };
const legacy = JSON.parse(await readFile(path.join(ROOT, 'src/data/legacy-posts.json'), 'utf8')) as {
  posts: { legacy: string; url: string }[];
  excluded: { slug: string; to: string }[];
};

function compile(source: string): RegExp {
  let re = '';
  for (let i = 0; i < source.length; ) {
    const m = source.slice(i).match(/^:([a-zA-Z_]\w*)(\([^)]*\))?(\*)?/);
    if (m) {
      const [, name, group, star] = m;
      if (star) re += `(?<${name}>.*?)`;
      else re += `(?<${name}>${group ? group.slice(1, -1) : '[^/]+'})`;
      i += m[0].length;
    } else {
      re += source[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      i++;
    }
  }
  // /:path*/amp/ deve casar também com /amp/ na raiz
  return new RegExp(`^${re.replace('(?<path>.*?)/', '(?<path>.*?)/?')}$`);
}
const rules = vercel.redirects.map((r) => ({ ...r, re: compile(r.source) }));

function applyOnce(p: string): string | undefined {
  for (const r of rules) {
    const m = p.match(r.re);
    if (!m) continue;
    let dest = r.destination;
    for (const [k, v] of Object.entries(m.groups ?? {})) dest = dest.replace(`:${k}*`, v ?? '').replace(`:${k}`, v ?? '');
    return dest.replace(/\/{2,}/g, '/');
  }
  return undefined;
}

async function existsInBuild(p: string) {
  const file = p.endsWith('/') ? path.join(STATIC, p, 'index.html') : path.join(STATIC, p);
  try { await access(file); return true; } catch { return false; }
}

async function liveResolve(p: string): Promise<{ final: string; hops: number; status: number }> {
  let url = `${LIVE}${p}`;
  for (let hops = 0; hops < 6; hops++) {
    const res = await fetch(url, { redirect: 'manual' });
    const loc = res.headers.get('location');
    if (res.status >= 300 && res.status < 400 && loc) { url = new URL(loc, url).href; continue; }
    return { final: new URL(url).pathname, hops, status: res.status };
  }
  return { final: url, hops: 6, status: 0 };
}

// ---------------------------------------------------------------------------
const gsc = [
  '/dicas-pt/o-que-comprar-na-colombia/amp/',
  '/dicas-pt/qual-a-melhor-epoca-para-ir-a-san-andres/',
  '/dicas-pt/',
  '/dicas-pt/um-pouco-sobre-a-cultura-de-san-andres/',
  '/dicas-pt/comidas-tipicas-san-andres/amp/',
  '/dicas-pt/san-andres-tem-furacao/amp/',
  '/dicas-pt/qual-lingua-se-fala-na-colombia/',
  '/dicas-pt/qual-o-melhor-celular-para-levar-na-viagem-veja-5-opcoes/',
  '/dicas-pt/vale-pena-alugar-carro-san-andres/amp/',
  '/locais-pt/',
  '/hoteis-e-pousadas/hotel-sunshine/amp/',
  '/es/',
  '/hoteis-e-pousadas-pt/',
  '/dicas-pt/como-ir-de-bogota-a-cartagena/amp/',
  '/locais-pt/villa-de-leyva/',
  '/dicas-pt/descubra-as-maravilhas-do-turismo-de-mergulho-em-san-andres-colombia/',
  '/sem-categoria-pt/',
  '/guia-de-medellin/',
  '/es/guia-medellin/',
  '/guia-turistico-medellin/',
  '/medellin/parque-lleras-medellin-guia/',
  '/hoteis-e-pousadas-pt/sea-colors-hotel/',
  '/contato/',
  '/politica-de-privacidade/',
];
const candidates = new Set<string>(gsc);
for (const p of legacy.posts) { candidates.add(p.legacy); candidates.add(`${p.legacy}amp/`); }
for (const e of legacy.excluded) candidates.add(`/dicas-pt/${e.slug}/`);

let failures = 0;
let multiHop = 0;
const expected = new Map(legacy.posts.map((p) => [p.legacy, p.url]));

console.log(LIVE ? `Conferindo ${candidates.size} URLs legadas em ${LIVE}…` : `Simulando ${candidates.size} URLs legadas contra o build…`);
for (const start of [...candidates].sort()) {
  let final = start;
  let hops = 0;
  if (LIVE) {
    const r = await liveResolve(start);
    final = r.final; hops = r.hops;
    if (r.status !== 200) { failures++; console.log(`✗ ${start} -> ${final} (HTTP ${r.status})`); continue; }
  } else {
    for (let next = applyOnce(final); next && next !== final && hops < 6; next = applyOnce(final)) { final = next; hops++; }
    if (!(await existsInBuild(final))) { failures++; console.log(`✗ ${start} -> ${final} (não existe no build)`); continue; }
  }
  const want = expected.get(start.replace(/amp\/$/, ''));
  if (want && final !== want && !legacy.excluded.some((e) => start.includes(e.slug))) {
    failures++;
    console.log(`✗ ${start} -> ${final} (esperado ${want})`);
    continue;
  }
  if (hops > 1) { multiHop++; console.log(`! ${start} -> ${final} (${hops} saltos)`); }
}
console.log(`Redirects: ${candidates.size - failures} ok, ${failures} falhas, ${multiHop} com mais de 1 salto.`);

// ---------------------------------------------------------------------------
if (!LIVE) {
  const htmlFiles: string[] = [];
  const walk = async (dir: string) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) await walk(full);
      else if (e.name.endsWith('.html')) htmlFiles.push(full);
    }
  };
  await walk(STATIC);
  const broken = new Map<string, Set<string>>();
  for (const f of htmlFiles) {
    const html = await readFile(f, 'utf8');
    for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const link = m[1];
      if (link.startsWith('/api/') || link.startsWith('/_astro/')) continue;
      if (await existsInBuild(link)) continue;
      const via = applyOnce(link);
      if (via && (await existsInBuild(via))) continue;
      const page = `/${path.relative(STATIC, f).replace(/index\.html$/, '')}`;
      if (!broken.has(link)) broken.set(link, new Set());
      broken.get(link)!.add(page);
    }
  }
  for (const [link, pagesWith] of broken) console.log(`✗ link quebrado ${link} (em ${[...pagesWith].slice(0, 3).join(', ')}${pagesWith.size > 3 ? '…' : ''})`);
  console.log(`Links internos: ${htmlFiles.length} páginas varridas, ${broken.size} destinos quebrados.`);
  if (broken.size) failures++;
}

process.exit(failures ? 1 : 0);
