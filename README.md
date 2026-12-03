# Radar do Marketing — site institucional (Astro)

Site estático (SSG) da **Radar do Marketing** — *Cuide do seu negócio. O resto, a gente cuida pra você.*

- **Astro 7** (`output: 'static'`, URLs limpas sem barra final)
- **Tailwind CSS v4** via `@tailwindcss/vite`, com design tokens em `src/styles/global.css`
- **Content Collections** tipadas com Zod (`src/content.config.ts`): `solucoes` (18), `portfolio` (6), `blog` (16 artigos migrados do site original)
- **astro:assets** (`<Image />` / `<Picture />`): AVIF + WebP, `width`/`height` explícitos e `loading="lazy"` abaixo da dobra
- Fontes self-hosted (Work Sans — tipografia da marca — + Inter via Fontsource): sem chamadas a terceiros (LGPD)
- JavaScript apenas em 3 ilhas pequenas: drawer do menu mobile, filtro do portfólio, validação do formulário

## Comandos

| Comando | Ação |
| --- | --- |
| `npm install` | Instala dependências |
| `npm run dev` | Servidor local em `localhost:4321` |
| `npm run build` | `astro check` (tipos) + build estático em `dist/` |
| `npm run preview` | Pré-visualiza o build |
| `npm run assets -- <pasta>` | Reprocessa as imagens originais do site antigo (logo, banners, equipe, cases, clientes, blog) para `src/assets` |

## Estrutura

```
astro.config.mjs          site, sitemap, redirects 301, trailingSlash: never
public/                   robots.txt, _redirects (Netlify/Cloudflare), favicon.png, apple-touch-icon.png, og-default.jpg
src/content.config.ts     schemas Zod (no Astro 7 o caminho legado src/content/config.ts não é mais aceito)
src/content/solucoes/     18 páginas de serviço → publicadas na raiz (/gestao-de-seo, /landing-pages…)
src/content/portfolio/    6 estudos de caso → /portfolio/<slug>
src/content/blog/         artigos → /blog/<slug>
src/data/site.ts          dados reais: endereço, telefone, equipe, navegação, pilares
src/components/           SEOHead, Header, Footer, WhatsAppButton, ContactForm, TeamGrid, FAQ, cards…
src/layouts/BaseLayout    landmarks <header> <main> <footer>, link para pular ao conteúdo
src/pages/                index, sobre, solucoes, [slug], portfolio, blog, contato, obrigado, LGPD, 404
src/utils/schema.ts       JSON-LD: Organization/ProfessionalService, WebSite, Service, FAQPage, Article, BreadcrumbList
```

## Identidade visual

O design é uma versão modernizada do radardomarketing.com.br, não uma cópia literal:

- **Marca real**: logotipo original (colorido e branco), laranja `#FF4522`, azul `#00709C` e grafite `#323030`; títulos em Work Sans Black, em caixa alta.
- **Composição-assinatura** (`BrandHero`): o banner original (objeto sobre o branco, com a borda laranja) continua num painel laranja com o H1 em HTML real, que é indexável e responsivo. Antes, o texto vinha embutido na imagem.
- **Anéis de radar** (`.bg-radar`) como grafismo da marca em CSS, sem imagens extras.
- **Conteúdo real**: textos das 18 soluções, "Sobre", 3 pilares, 6 cases com prints reais, 6 integrantes da equipe, 20 logos de clientes e 16 artigos do blog.
- **Contraste**: sobre o laranja da marca entra apenas texto grande e branco (3.43:1, AA para texto grande). Botões e links usam `#D93A1B` (4.59:1).

## ⚠️ Pendências antes de publicar

1. **Fotos da equipe** (`src/assets/equipe/*.jpg`): são as fotos do site atual, com apenas 566×381 px. Para mais nitidez, envie as originais em 4:5 (mín. 800×1000) mantendo os mesmos nomes.
2. **Logos de clientes**: os logos foram convertidos para grafite monocromático a partir das imagens do site atual. Confirme que todos continuam autorizados para divulgação.
3. **Formulário**: por padrão funciona com Netlify Forms. Em outra hospedagem, defina `PUBLIC_FORM_ENDPOINT` (Formspree, endpoint próprio etc.).
4. **Textos legais** (Política de Privacidade / Termos de Uso): modelo-base em conformidade com a LGPD. Peça revisão jurídica e inclua o e-mail do encarregado (DPO), se houver.
5. **Redirects**: as URLs de soluções e do blog são as mesmas do site atual. `public/_redirects` cobre `/portifolio` → `/portfolio` (301) e as páginas antigas (`/quem-somos`, `/fale-conosco`, `/noticias`, `/solucoes-radar`). Se o Search Console mostrar outras URLs indexadas, adicione-as ali e em `astro.config.mjs`.

## Checklist de entrega

- [x] `npm run build` sem erros (`astro check`: 0 erros, 0 avisos, 0 dicas; 61 páginas geradas)
- [x] `sitemap-index.xml` + `sitemap-0.xml` gerados automaticamente (35 URLs canônicas; redirects, `/obrigado` e `/404` ficam de fora)
- [x] `robots.txt` aponta para o sitemap
- [x] Redirect 301 `/portifolio` → `/portfolio` (e `/portifolio/*`), mais fallback HTML com canonical
- [x] Exatamente 1 `<h1>` em todas as páginas (incluindo `/blog` e `/contato`)
- [x] `<title>` único em Title Case com separador `|` (todos ≤ 60 caracteres); Home ≠ `/sobre`
- [x] `meta description` única em cada página indexável, entre 140 e 160 caracteres (validada pelo Zod + aviso no build)
- [x] Canonical absoluto sem barra final; Open Graph e Twitter Cards em todas as páginas
- [x] JSON-LD: Organization/LocalBusiness (Home, `/contato`), Service + FAQPage (soluções), Article (blog), CreativeWork (cases), BreadcrumbList (páginas internas)
- [x] Menu principal com rotas reais (`/solucoes`, `/sobre`, `/portfolio`, `/blog`, `/contato`): nenhuma âncora `#`
- [x] Nenhuma referência a `tothebox.com.br` ou a domínios de homologação
- [x] Grafia revisada: "multidisciplinar", "portfólio"; rodapé 100% em português, com ano dinâmico
- [x] Nenhum `text-align: justify` (regra global `text-align: left`)
- [x] Contraste WCAG AA/AAA documentado nos tokens; hover do menu em azul sobre azul-50 (nunca preto sobre laranja)
- [x] Responsivo testado de 375px a 1440px sem rolagem horizontal; drawer mobile com `<dialog>` nativo (foco preso, Esc fecha)
- [x] Foco visível, `alt` descritivo em todas as imagens, labels no formulário, consentimento LGPD obrigatório
