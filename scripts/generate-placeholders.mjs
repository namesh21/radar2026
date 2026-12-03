/**
 * Gera imagens-fonte provisórias (JPG de alta qualidade) em src/assets.
 * O Astro converte essas fontes para AVIF/WebP no build via <Image /> e <Picture />.
 *
 * IMPORTANTE: são placeholders de marca, não fotos reais.
 * Substitua pelos arquivos oficiais mantendo os MESMOS nomes:
 *   - src/assets/equipe/<slug>.jpg      (retratos 4:5, mesmo enquadramento)
 *   - src/assets/portfolio/<slug>.jpg   (capas 16:10)
 *   - src/assets/blog/<slug>.jpg        (capas 16:9)
 *
 * Uso: npm run assets   (só gera arquivos que ainda não existem; use --force para sobrescrever)
 */
import sharp from 'sharp';
import { mkdir, access } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const force = process.argv.includes('--force');

const C = {
  ink: '#0F172A',
  brand: '#F2542D',
  brandDark: '#B93A14',
  petrol: '#0B5563',
  petrolLight: '#5EC4D4',
  surface: '#F8FAFC',
};

const exists = async (p) => access(p).then(() => true, () => false);

async function write(file, svg, width, height) {
  const out = path.join(root, file);
  if (!force && (await exists(out))) return console.log('  mantido  ', file);
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(Buffer.from(svg)).resize(width, height).jpeg({ quality: 86, mozjpeg: true }).toFile(out);
  console.log('  gerado   ', file);
}

const rings = (cx, cy, color, n = 5, step = 90, opacity = 0.16) =>
  Array.from({ length: n }, (_, i) =>
    `<circle cx="${cx}" cy="${cy}" r="${(i + 1) * step}" fill="none" stroke="${color}" stroke-width="2" opacity="${opacity}"/>`,
  ).join('');

/* ---------- Equipe: retrato 4:5 com tratamento consistente ---------- */
const team = [
  ['fabiano-chiovatto', 'FC'],
  ['caio-goncalves', 'CG'],
  ['max-leme', 'ML'],
  ['charles-sena', 'CS'],
  ['mirela-rosa', 'MR'],
  ['tiago-leme', 'TL'],
];
const portrait = (initials, i) => {
  const accent = i % 2 === 0 ? C.brand : C.petrolLight;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E293B"/><stop offset="1" stop-color="${C.ink}"/></linearGradient>
    <radialGradient id="r" cx=".5" cy=".38" r=".6"><stop offset="0" stop-color="${accent}" stop-opacity=".35"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#g)"/>
  <rect width="800" height="1000" fill="url(#r)"/>
  ${rings(400, 380, '#FFFFFF', 6, 80, 0.06)}
  <circle cx="400" cy="380" r="150" fill="#334155"/>
  <path d="M130 1000 C 150 760, 650 760, 670 1000 Z" fill="#334155"/>
  <text x="400" y="408" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="92" font-weight="700" fill="#E2E8F0" letter-spacing="4">${initials}</text>
</svg>`;
};

/* ---------- Capas: composição editorial abstrata ---------- */
const cover = (w, h, a, b, variant) => {
  const shapes = {
    rings: rings(w * 0.72, h * 0.5, '#FFFFFF', 7, h * 0.11, 0.14) + `<circle cx="${w * 0.72}" cy="${h * 0.5}" r="${h * 0.06}" fill="${C.brand}"/>`,
    grid: Array.from({ length: 6 }, (_, i) => `<rect x="${w * 0.52 + (i % 3) * w * 0.14}" y="${h * 0.2 + Math.floor(i / 3) * h * 0.32}" width="${w * 0.12}" height="${h * 0.28}" rx="18" fill="#FFFFFF" opacity="${0.08 + i * 0.03}"/>`).join(''),
    bars: Array.from({ length: 7 }, (_, i) => `<rect x="${w * 0.5 + i * w * 0.065}" y="${h * (0.75 - 0.08 * i)}" width="${w * 0.04}" height="${h * (0.08 * i + 0.1)}" rx="8" fill="${i === 6 ? C.brand : '#FFFFFF'}" opacity="${i === 6 ? 1 : 0.18 + i * 0.05}"/>`).join(''),
    wave: Array.from({ length: 9 }, (_, i) => `<path d="M${w * 0.4} ${h * (0.3 + i * 0.05)} C ${w * 0.6} ${h * (0.1 + i * 0.05)}, ${w * 0.8} ${h * (0.6 + i * 0.05)}, ${w} ${h * (0.35 + i * 0.05)}" stroke="#FFFFFF" stroke-width="3" fill="none" opacity="${0.08 + i * 0.04}"/>`).join(''),
    play: rings(w * 0.7, h * 0.5, '#FFFFFF', 4, h * 0.12, 0.12) + `<circle cx="${w * 0.7}" cy="${h * 0.5}" r="${h * 0.12}" fill="${C.brand}"/><path d="M${w * 0.7 - h * 0.035} ${h * 0.45} L ${w * 0.7 + h * 0.055} ${h * 0.5} L ${w * 0.7 - h * 0.035} ${h * 0.55} Z" fill="#FFFFFF"/>`,
    type: `<text x="${w * 0.52}" y="${h * 0.72}" font-family="Georgia, serif" font-size="${h * 0.62}" font-weight="700" fill="#FFFFFF" opacity=".12">Aa</text><circle cx="${w * 0.86}" cy="${h * 0.26}" r="${h * 0.07}" fill="${C.brand}"/>`,
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  ${shapes[variant]}
</svg>`;
};

const portfolio = [
  ['planejamento-estrategico-de-branding', C.ink, C.petrol, 'rings'],
  ['website-advocacia-publico-premium', '#111827', '#1E293B', 'grid'],
  ['website-institucional-recife-salvador', C.petrol, C.ink, 'grid'],
  ['naming-logomarca-identidade-visual', C.brandDark, C.ink, 'type'],
  ['producao-de-conteudo-e-gestao-de-seo', C.ink, C.petrol, 'bars'],
  ['projeto-ilhas-do-rio-video-campanha-doacoes', C.petrol, '#082F36', 'play'],
];
const blog = [
  ['seo-tecnico-o-que-e-e-por-que-importa', C.ink, C.petrol, 'bars'],
  ['branding-alem-da-logomarca', C.brandDark, C.ink, 'type'],
  ['landing-page-que-converte-checklist', C.petrol, C.ink, 'wave'],
];

console.log('Gerando imagens-fonte provisórias…');
for (const [i, [slug, ini]] of team.entries()) await write(`src/assets/equipe/${slug}.jpg`, portrait(ini, i), 800, 1000);
for (const [slug, a, b, v] of portfolio) await write(`src/assets/portfolio/${slug}.jpg`, cover(1600, 1000, a, b, v), 1600, 1000);
for (const [slug, a, b, v] of blog) await write(`src/assets/blog/${slug}.jpg`, cover(1600, 900, a, b, v), 1600, 900);

/* Hero e Sobre */
await write('src/assets/hero-radar.jpg', cover(1400, 1600, C.ink, C.petrol, 'rings'), 1400, 1600);
await write('src/assets/sobre-equipe.jpg', cover(1600, 1000, C.petrol, C.ink, 'wave'), 1600, 1000);

/* Open Graph padrão (servido estático em /public, 1200x630) */
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.ink}"/><stop offset="1" stop-color="${C.petrol}"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  ${rings(960, 315, '#FFFFFF', 6, 70, 0.08)}
  <circle cx="960" cy="315" r="22" fill="${C.brand}"/>
  <text x="80" y="250" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="700" fill="${C.brand}" letter-spacing="6">RADAR DO MARKETING</text>
  <text x="80" y="330" font-family="Helvetica, Arial, sans-serif" font-size="56" font-weight="700" fill="#FFFFFF">Cuide do seu negócio.</text>
  <text x="80" y="400" font-family="Helvetica, Arial, sans-serif" font-size="56" font-weight="700" fill="#FFFFFF">O resto, a gente cuida pra você.</text>
  <text x="80" y="480" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#CBD5E1">Branding · Performance · E-commerce</text>
</svg>`;
await write('public/og-default.jpg', og, 1200, 630);
console.log('Pronto.');
