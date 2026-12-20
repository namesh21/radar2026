# Radar do Marketing — site institucional (Astro)

Site estático (SSG) da **Radar do Marketing** — *Cuide do seu negócio. O resto, a gente cuida pra você.*

- **Astro 7** (`output: 'static'`, URLs limpas sem barra final)
- **Tailwind CSS v4** via `@tailwindcss/vite`, com design tokens em `src/styles/global.css`
- **Content Collections** tipadas com Zod (`src/content.config.ts`): `solucoes` (18), `portfolio` (6), `blog` (16 artigos migrados do site original)
- **astro:assets** (`<Image />` / `<Picture />`): AVIF + WebP, `width`/`height` explícitos e `loading="lazy"` abaixo da dobra
- Fontes self-hosted (Bricolage Grotesque nos títulos + Inter no texto, via Fontsource): sem chamadas a terceiros (LGPD)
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

Versão modernizada do radardomarketing.com.br, não uma cópia literal:

- **Marca real**: logotipo original, laranja `#FF4522`, azul `#00709C`, grafite `#262323` e superfície fria `#EEF3F5`.
- **Tipografia**: Bricolage Grotesque em caixa normal (sem caixa alta), com entrelinha e tracking apertados nos títulos; Inter no texto.
- **O radar é a peça central** (`RadarRings`): disco laranja com anéis e uma varredura animada, que para com `prefers-reduced-motion`. Na home, soluções reais aparecem como "sinais" clicáveis no radar. Nas páginas internas, um quarto do disco entra pela direita; no CTA, ele fica sobre o painel grafite.
- **Objetos dos banners originais** (`src/assets/solucoes-objeto`): extraídos com `scripts/extract-service-objects.py`, sem a faixa laranja, em escala de cinza e exibidos com `mix-blend-multiply` dentro do radar (serviços) ou nos cards.
- **Equipe**: fotos recortadas em quadrado no rosto e exibidas pequenas, em círculo, sem ampliação (os originais têm 381 px de altura).
- **Contraste**: o texto nunca fica sobre o laranja; botões e links usam `#D93A1B` (4.59:1).

## ⚠️ Pendências antes de publicar

1. **Fotos da equipe** (`src/assets/equipe/*.jpg`): recortes quadrados das fotos do site atual (máx. 381 px). Para mais nitidez, envie as originais em quadrado (mín. 600×600) mantendo os mesmos nomes.
2. **Logos de clientes**: os logos foram convertidos para grafite monocromático a partir das imagens do site atual. Confirme que todos continuam autorizados para divulgação.
3. **Formulário**: por padrão funciona com Netlify Forms. Em outra hospedagem, defina `PUBLIC_FORM_ENDPOINT` (Formspree, endpoint próprio etc.).
4. **Textos legais** (Política de Privacidade / Termos de Uso): modelo-base em conformidade com a LGPD. Peça revisão jurídica e inclua o e-mail do encarregado (DPO), se houver.
5. **Redirects**: as URLs de soluções e do blog são as mesmas do site atual. `vercel.json` (Vercel, com `cleanUrls`) e `public/_redirects` (Netlify/Cloudflare) cobrem `/portifolio` → `/portfolio` (301) e as páginas antigas (`/quem-somos`, `/fale-conosco`, `/noticias`, `/solucoes-radar`). Se o Search Console mostrar outras URLs indexadas, adicione-as ali e em `astro.config.mjs`.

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
