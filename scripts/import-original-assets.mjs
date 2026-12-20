/**
 * Importa e trata os ativos visuais do site original (radardomarketing.com.br).
 * Uso: node scripts/import-original-assets.mjs <pasta-com-o-download-de-/img>
 *
 * - Banners de serviço: recorte da área "objeto + borda do painel laranja" (o painel
 *   laranja #FF4522 continua em CSS, formando a composição original de forma responsiva).
 * - Logos de clientes: normalizados em monocromático com fundo transparente.
 * - Equipe, portfólio e blog: cópia fiel (o Astro gera AVIF/WebP no build).
 */
import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = process.argv[2];
if (!SRC) throw new Error('Informe a pasta de origem (download de /img do site original).');
const OUT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'src', 'assets');
const p = (...a) => path.join(SRC, ...a);
const o = async (...a) => {
  const f = path.join(OUT, ...a);
  await mkdir(path.dirname(f), { recursive: true });
  return f;
};

/* ---------- Marca ---------- */
await copyFile(p('conteudo/logo_radar.png'), await o('marca/logo-radar.png'));
await copyFile(p('conteudo/logo_radar_footer.png'), await o('marca/logo-radar-branco.png'));
// Símbolo (radar) recortado do logo para favicon
const mark = await sharp(p('conteudo/logo_radar.png')).extract({ left: 0, top: 0, width: 74, height: 74 }).png().toBuffer();
const pub = path.resolve(OUT, '..', '..', 'public');
await sharp(mark).resize(48, 48).png().toFile(path.join(pub, 'favicon.png'));
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
  .composite([{ input: await sharp(mark).resize(148, 148).png().toBuffer(), left: 16, top: 16 }])
  .png()
  .toFile(path.join(pub, 'apple-touch-icon.png'));

/* ---------- Ilustrações ---------- */
const banner = async (file, out, width = 880) => {
  // Altura = até onde vai o painel laranja (na última coluna do recorte), sem faixa branca embaixo
  const { data, info } = await sharp(p(file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let h = info.height;
  for (let y = info.height - 1; y > 0; y--) {
    const i = (y * info.width + (width - 1)) * 4;
    if (data[i] > 240 && data[i + 1] < 90 && data[i + 2] < 60) { h = y + 1; break; }
  }
  await sharp(p(file)).extract({ left: 0, top: 0, width, height: h }).flatten({ background: '#ffffff' }).png().toFile(await o(out));
};
await banner('slides/slide-1.png', 'home/hero-ilustracao.png', 900);
await copyFile(p('conteudo/olho_servicos.png'), await o('home/radar-solucoes.png'));
await copyFile(p('conteudo/img_pgn_radar.png'), await o('sobre/arte-radar.png'));

const BANNERS = {
  'apresentacoes-institucionais': 'banner_apresentacao.png',
  'assessoria-de-imprensa': 'banner_acessoria_radar.png',
  'campanhas-e-anuncios-no-facebook': 'banner_facebook.png',
  'campanhas-e-anuncios-no-google': 'banner_google.png',
  'campanhas-e-anuncios-no-instagram': 'banner_insta.png',
  'campanhas-e-anuncios-no-linkedin': 'banner_linkedin.png',
  'criacao-de-logomarca-e-identidade-visual-completa': 'banner_logomarca.png',
  'criacao-de-sites-e-ecommerces': 'banner_sites_ecommerce.png',
  'estrategia-de-marketing-e-comunicacao': 'banner_estrategia_mkt.png',
  'eventos-corporativos': 'banner_eventos_corp.png',
  'gestao-de-redes-sociais': 'banner_gestao.png',
  'gestao-de-seo': 'banenr_seo.png',
  'inbound-marketing': 'banner_mkt_inbound.png',
  'landing-pages': 'banner_lp.png',
  podcasts: 'banner_podcast.png',
  'trilha-sonora': 'banner_trilha_sonora.png',
  'videos-institucionais-e-comerciais': 'banner_video_inst.png',
};
for (const [slug, file] of Object.entries(BANNERS)) await banner(`conteudo/${file}`, `solucoes/${slug}.png`);
// Newsletter não tem banner próprio no site original: usa a composição padrão das páginas internas.
await banner('slides/slide-1.png', 'solucoes/newsletter-e-email-marketing.png', 900);

/* ---------- Equipe ---------- */
const TEAM = {
  'fabiano-chiovatto': 'fabiano-chiovatto-1642769608.png',
  'caio-goncalves': 'caio-goncalves-1642769750.jpeg',
  'max-leme': 'max-leme.jpeg',
  'charles-sena': 'charles-sena-1693399819.jpg',
  'mirela-rosa': 'mirela-rosa.jpeg',
  'tiago-leme': 'tiago-leme.jpeg',
};
for (const [slug, file] of Object.entries(TEAM))
  await sharp(p('equipe', file)).flatten({ background: '#ffffff' }).jpeg({ quality: 92 }).toFile(await o(`equipe/${slug}.jpg`));

/* ---------- Portfólio ---------- */
const PORT = {
  'planejamento-estrategico-de-branding': 'planejamento-estrategico.jpg',
  'website-advocacia-publico-premium': 'website-1694523547.jpg',
  'website-institucional-recife-salvador': 'website-1694524331.jpg',
  'naming-logomarca-identidade-visual': 'identidade-visual.jpg',
  'producao-de-conteudo-e-gestao-de-seo': 'otimizacao-de-buscas-no-google.jpg',
  'projeto-ilhas-do-rio-video-campanha-doacoes': 'projeto-ilhas-do-rio.jpg',
};
for (const [slug, file] of Object.entries(PORT)) await copyFile(p('portifolio', file), await o(`portfolio/${slug}.jpg`));

/* ---------- Clientes: monocromático + transparente ---------- */
const CLIENTS = {
  telium: 'telium.png',
  janome: 'janome.png',
  sinsa: 'sinsa.png',
  'mario-farinazzo': 'mario-f.png',
  'pereira-pulici': 'pp.png',
  'instituto-do-cancer-brasil': 'instituto-do-cancer-brasil.png',
  ibeji: 'ibeji.png',
  ibdee: 'ibdee.png',
  'arrieiro-papini': 'arrieiro-papini.png',
  'costa-soares': 'costa-soares.png',
  'fundacao-arcadas': 'fundacao-arcadas.jpg',
  'campos-scaff': 'campos-scaff.jpeg',
  okumura: 'okumura.png',
  criare: 'criare.png',
  'projeto-ilhas-do-rio': 'ilhas-do-rio.png',
  cesa: 'cesa.png',
  naus: 'naus.png',
  abrac: 'abrac.jpg',
  ses: 'ses.png',
  powercredit: 'powercredit.png',
};
for (const [slug, file] of Object.entries(CLIENTS)) {
  const trimmed = await sharp(p('clientes', file)).flatten({ background: '#ffffff' }).trim({ threshold: 12 }).toBuffer();
  const { data, info } = await sharp(trimmed).greyscale().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, C = info.channels;
  // Fundo escuro (ex.: caixa preta)? Inverte para que a marca fique "tinta" sobre transparente.
  let border = 0, n = 0;
  for (let x = 0; x < W; x++) { border += data[x * C] + data[((H - 1) * W + x) * C]; n += 2; }
  const dark = border / n < 110;
  const out = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    let l = data[i * C];
    if (dark) l = 255 - l;
    let a = 255 - l; // tinta = escuro
    a = a < 18 ? 0 : Math.min(255, Math.round(a * 1.15));
    out[i * 4] = 0x32; out[i * 4 + 1] = 0x30; out[i * 4 + 2] = 0x30; out[i * 4 + 3] = a;
  }
  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .trim({ threshold: 1 })
    .png()
    .toFile(await o(`clientes/${slug}.png`));
}

/* ---------- Blog ---------- */
import { readdir } from 'node:fs/promises';
for (const f of await readdir(p('noticias'))) {
  const slug = f.replace(/-\d{10}(?=\.)/, '').replace(/\.(png|jpe?g)$/, '');
  await sharp(p('noticias', f)).flatten({ background: '#ffffff' }).jpeg({ quality: 88, mozjpeg: true }).toFile(await o(`blog/${slug}.jpg`));
}

/* ---------- Open Graph padrão ---------- */
await sharp(p('slides/slide-1.png')).flatten({ background: '#ffffff' }).resize(1200, 630, { fit: 'cover', position: 'left' }).jpeg({ quality: 85 }).toFile(path.join(pub, 'og-default.jpg'));

console.log('Ativos importados em', OUT);
