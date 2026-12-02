# guiasanandres.info — Astro + Vercel

Reconstrução do antigo WordPress do Guia San Andrés como portal bilíngue (PT-BR em `/`, ES-CO em `/es/`) sobre as cinco regiões turísticas da Colômbia. Especificação: pasta **"Guia San Andrés & Colômbia — Hub do Projeto"** no Drive (handoff + planilha de redirects/GSC).

> O projeto mora em `guiasanandres/` dentro do repositório da Radar. Na Vercel, configure **Root Directory = `guiasanandres`**. Quando quiser, dá para mover a pasta para um repositório próprio sem nenhuma alteração.

## Comandos

```sh
npm install
npm run dev            # http://localhost:4321
npm run qa             # astro check + build + QA de redirects e links internos
npm run migrate        # reimporta posts/imagens da WP REST API (só enquanto o WP estiver no ar)
```

Node ≥ 22.18 (os scripts em `scripts/*.ts` rodam com type stripping nativo).

## Estrutura

| Caminho | O quê |
| --- | --- |
| `src/content/blog/{pt,es}/*.md` | 87 posts migrados (frontmatter validado por Zod em `src/content.config.ts`) |
| `src/content/pillars/{pt,es}/medellin.md` | texto pilar dos hubs `/medellin/` e `/es/medellin/` (ex-páginas "Guia de Medellín") |
| `src/i18n/ui.ts` | **todas** as strings da interface em PT e ES (tipadas: faltar chave = erro de build) |
| `src/data/regions.ts` | regiões, cidades, slugs PT/ES, textos dos hubs, termos de busca dos afiliados |
| `src/data/guide.ts` | passeios, FAQ e passos da landing do guia em Medellín |
| `src/views/*` | páginas compartilhadas entre idiomas; `src/pages/` só faz o roteamento |
| `src/components/AffiliateBox.astro` | caixa de afiliados (Booking, Civitatis/GetYourGuide, Hostelworld, seguro) com aviso de afiliação |
| `src/components/PostCard.astro` | card 16:9 com fallback de imagem por região, tag e data no locale |
| `src/pages/api/reserva.ts` | endpoint serverless do formulário (webhook e/ou e-mail via Resend) |
| `vercel.json` | 301s legados (AMP, categorias, Medellín), `trailingSlash` e headers |
| `scripts/migrate-wp.ts` | migração WP → Markdown com sanitização de spam |
| `scripts/check-redirects.ts` | simula os 301 para 189 URLs legadas + varre links internos quebrados; `--live <url>` confere em produção |
| `scripts/sanitize-report.txt` | relatório de cada link de spam removido |

## Rotas

PT: `/`, `/caribe/` (+ `/caribe/san-andres/`, `/caribe/cartagena/`, `/caribe/santa-marta/`), `/medellin/`, `/eixo-cafeeiro/` (+ `pereira/`, `salento/`), `/bogota/`, `/cali/`, `/dicas-colombia/`, `/passeios/`, `/guia-turistico-medellin/`, `/contato/`, `/artigos/`, `/politica-de-privacidade/`, posts em `/<slug>/` (Medellín em `/medellin/<slug>/`).

ES: mesmas páginas sob `/es/` (`/es/eje-cafetero/`, `/es/consejos-colombia/`, `/es/tours/`, `/es/contacto/`, `/es/articulos/`, `/es/politica-de-privacidad/`).

## Variáveis de ambiente (Vercel)

Veja `.env.example`. Mínimo para produção:

- `PUBLIC_WHATSAPP_NUMBER` — sem ele o botão flutuante e os CTAs de WhatsApp não aparecem.
- `RESERVA_WEBHOOK_URL` **ou** `RESEND_API_KEY` + `RESERVA_EMAIL_TO` — sem um destino o formulário responde com erro (de propósito, para não perder pedidos em silêncio).
- IDs de afiliado (`PUBLIC_BOOKING_AID`, `PUBLIC_CIVITATIS_AID`, `PUBLIC_GYG_PARTNER_ID`, `PUBLIC_HOSTELWORLD_AFFILIATE`, URLs de seguro). Sem ID os links funcionam, mas não geram comissão.

## Decisões da migração

- **Spam**: o problema ia além do "Pramil". 50 links injetados (apostas, anabolizantes, farmácias, SEO de terceiros) foram removidos de 42 posts (PT e ES); 3 posts inteiros fora do tema (estoque de segurança, receitas de janta, chatbot) e 1 duplicado (`…-10-dicas-para-seu-roteiro-2`, cópia do post de idioma) não foram migrados e redirecionam para a home / post original.
- **Conflito handoff × planilha**: `/guia-de-medellin/` segue a planilha (→ `/medellin/`), e a landing `/guia-turistico-medellin/` passou a existir (fim do 404). Posts saem das categorias para a raiz (`/dicas-pt/x/` → `/x/`), como no handoff — inclusive `sea-colors-hotel`, que a planilha queria manter no caminho antigo.
- **Região "colombia"**: o enum ganhou `colombia` para dicas gerais (moeda, idioma, documentos), que não pertencem a nenhum dos 5 hubs.
- `/dicas-pt/qual-o-melhor-celular-…/` (está no GSC, mas já dava 404 no WP) → `/como-habilitar-o-celular-para-viagem-internacional/`.
- Posts de Medellín de novembro/2026 continuam sem foto própria: usam a ilustração da região até alguém subir fotos.

## Antes de publicar

1. Revisar textos da landing (`src/data/guide.ts`): passeios, durações e FAQ foram escritos a partir dos posts; preços estão "sob consulta".
2. Preencher as variáveis de ambiente acima.
3. Apontar o domínio na Vercel, rodar `node scripts/check-redirects.ts --live https://www.guiasanandres.info` e enviar `sitemap-index.xml` no Search Console.
