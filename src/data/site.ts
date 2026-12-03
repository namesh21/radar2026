/**
 * Dados institucionais reais da Radar do Marketing.
 * Fonte única de verdade para header, rodapé, JSON-LD e páginas.
 * NÃO inventar dados: qualquer informação nova deve ser validada com a agência.
 */

export const SITE = {
  name: 'Radar do Marketing',
  legalName: 'Radar do Marketing',
  url: 'https://radardomarketing.com.br',
  foundingYear: 2016,
  tagline: 'Cuide do seu negócio. O resto, a gente cuida pra você.',
  description:
    'Agência de comunicação e marketing digital colaborativa e multidisciplinar em São Paulo. Branding, performance e e-commerce desde 2016.',
  locale: 'pt_BR',
  lang: 'pt-BR',
  defaultOgImage: '/og-default.jpg',
  pillars: ['Branding', 'Performance', 'E-commerce'] as const,
} as const;

export const CONTACT = {
  phoneDisplay: '(11) 97669-2727',
  phoneE164: '+5511976692727',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=5511976692727',
  whatsappMessage: 'Olá, Radar do Marketing! Gostaria de conversar sobre um projeto.',
  address: {
    street: 'Rua Dr. Eduardo de Souza Aranha, 191 - cj 221',
    neighborhood: 'Itaim Bibi',
    city: 'São Paulo',
    region: 'SP',
    postalCode: '04543-120',
    country: 'BR',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Dr.+Eduardo+de+Souza+Aranha%2C+191%2C+Itaim+Bibi%2C+S%C3%A3o+Paulo+-+SP%2C+04543-120',
} as const;

export const whatsappLink = (message: string = CONTACT.whatsappMessage) =>
  `${CONTACT.whatsappUrl}&text=${encodeURIComponent(message)}`;

export const fullAddress = () =>
  `${CONTACT.address.street}, ${CONTACT.address.neighborhood} - ${CONTACT.address.city}/${CONTACT.address.region}, CEP ${CONTACT.address.postalCode}`;

/** Navegação principal: apenas rotas reais (nenhuma âncora "#" da Home). */
export const NAV = [
  { label: 'Soluções', href: '/solucoes' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Portfólio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contato', href: '/contato' },
] as const;

export type TeamMember = {
  name: string;
  role: string;
  /** Nome do arquivo em src/assets/equipe (substitua pelas fotos oficiais mantendo o nome). */
  photo: string;
};

export const TEAM: TeamMember[] = [
  { name: 'Fabiano Chiovatto', role: 'Diretor Executivo', photo: 'fabiano-chiovatto' },
  { name: 'Caio Gonçalves', role: 'Coordenador de Atendimento e Conteúdo', photo: 'caio-goncalves' },
  { name: 'Max Leme', role: 'Programador', photo: 'max-leme' },
  { name: 'Charles Sena', role: 'SEO e Performance', photo: 'charles-sena' },
  { name: 'Mirela Rosa', role: 'Designer', photo: 'mirela-rosa' },
  { name: 'Tiago Leme', role: 'Video Maker', photo: 'tiago-leme' },
];

/** Os três pilares de atuação (texto alinhado à esquerda, nunca justificado). */
export const PILLARS = [
  {
    title: 'Branding',
    icon: 'spark',
    text: 'Nome, logomarca, identidade visual e posicionamento. Construímos marcas coerentes em todos os pontos de contato, do cartão de visita ao feed.',
    href: '/logomarca',
  },
  {
    title: 'Performance',
    icon: 'chart',
    text: 'Mídia paga, SEO e inbound marketing orientados a dados. Cada investimento é medido, otimizado e traduzido em relatórios claros.',
    href: '/gestao-de-seo',
  },
  {
    title: 'E-commerce',
    icon: 'cart',
    text: 'Sites e lojas virtuais rápidos, seguros e preparados para vender — com arquitetura de SEO e integração com suas campanhas.',
    href: '/criacao-de-sites-e-ecommerces',
  },
] as const;

/**
 * Logos de clientes.
 * Mantido vazio de propósito: só publique logos com autorização do cliente.
 * Adicione SVGs/PNGs com fundo transparente em src/assets/clientes e liste aqui;
 * a seção é exibida automaticamente quando houver itens.
 */
export const CLIENTS: { name: string; logo: string }[] = [];

/** Grupos de soluções (usados para organizar o hub /solucoes e o rodapé). */
export const SOLUTION_GROUPS = [
  'Estratégia e Branding',
  'Mídia e Performance',
  'Sites e Conteúdo',
  'Audiovisual e Eventos',
] as const;
