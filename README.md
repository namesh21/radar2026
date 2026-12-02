# Radar do Marketing

Site institucional estático feito com Astro 7, collections de conteúdo validadas com Zod e imagens otimizadas no build.

## Desenvolvimento

```sh
npm install
npm run dev
npm run build
```

O build gera as páginas em `dist/`, além do `sitemap-index.xml`. A regra de hospedagem para o endereço legado `/portifolio` está em `public/_redirects`; o `astro.config.mjs` também declara o redirect para plataformas que suportam as regras de redirecionamento do Astro.

As fotos da equipe e dos projetos foram reaproveitadas do site atual da Radar. Antes de publicar, confirme que esses arquivos podem ser redistribuídos no novo site. O formulário está em modo demonstrativo e não transmite dados; conecte um serviço de recebimento antes de ativar os envios.
