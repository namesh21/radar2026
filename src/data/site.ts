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

/** Apresentação institucional (texto do site original, revisado). */
export const INTRO =
  'A Radar do Marketing é uma agência de marketing digital focada na entrega de soluções com excelência para seus clientes, oferecendo resultados e agregando valor por meio de um trabalho multidisciplinar de marketing. Acreditamos no formato personalizado: cada cliente aqui é único.';

/** Os três pilares de atuação (textos do site original, revisados; sempre alinhados à esquerda). */
export const PILLARS = [
  {
    title: 'Branding',
    icon: 'fingerprint',
    lead: 'O ativo mais importante de qualquer negócio é sua marca, sua reputação e seu prestígio.',
    text: 'Criamos posicionamentos únicos e buscamos diferenciais para sua empresa, produto ou serviço.',
    href: '/criacao-de-logomarca-e-identidade-visual-completa',
  },
  {
    title: 'Performance',
    icon: 'rocket',
    lead: 'Resultado de vendas, cliques e engajamento por meio de publicidade digital e mídia programática.',
    text: 'Criamos estratégias de mídia de performance para levar sua marca a outro patamar.',
    href: '/campanhas-e-anuncios-no-google',
  },
  {
    title: 'E-commerce',
    icon: 'store',
    lead: 'Soluções completas para e-commerces e lojas virtuais, com geração concreta de resultados.',
    text: 'Construímos seu site, estruturamos sua mídia digital e geramos retornos sólidos.',
    href: '/criacao-de-sites-e-ecommerces',
  },
] as const;

/** Perfis oficiais nas redes sociais. */
export const SOCIAL = [
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/radardomarketing/' },
  { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/radardomarketing/' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/radar-do-marketing' },
] as const;

/**
 * Clientes exibidos no site original (logos em src/assets/clientes, já normalizados
 * em monocromático com fundo transparente por scripts/import-original-assets.mjs).
 */
export const CLIENTS: { name: string; logo: string }[] = [
  { name: 'Telium', logo: 'telium.png' },
  { name: 'Janome', logo: 'janome.png' },
  { name: 'SINSA — Sindicato das Sociedades de Advogados dos Estados de SP e RJ', logo: 'sinsa.png' },
  { name: 'Mário Farinazzo Cirurgia Plástica', logo: 'mario-farinazzo.png' },
  { name: 'Pereira Pulici Advogados', logo: 'pereira-pulici.png' },
  { name: 'Instituto do Câncer Brasil', logo: 'instituto-do-cancer-brasil.png' },
  { name: 'Ibeji — Instituto Brasileiro de Estudos Jurídicos da Infraestrutura', logo: 'ibeji.png' },
  { name: 'IBDEE — Instituto Brasileiro de Direito e Ética Empresarial', logo: 'ibdee.png' },
  { name: 'Arrieiro Papini Advogados', logo: 'arrieiro-papini.png' },
  { name: 'Costa Soares Family Office', logo: 'costa-soares.png' },
  { name: 'Fundação Arcadas', logo: 'fundacao-arcadas.png' },
  { name: 'Campos Scaff Advogados', logo: 'campos-scaff.png' },
  { name: 'Okumura Sociedade de Advogados', logo: 'okumura.png' },
  { name: 'Criare Ambientes Planejados', logo: 'criare.png' },
  { name: 'Projeto Ilhas do Rio', logo: 'projeto-ilhas-do-rio.png' },
  { name: 'CESA — Centro de Estudos das Sociedades de Advogados', logo: 'cesa.png' },
  { name: 'Naus Recrutamento e Consultoria', logo: 'naus.png' },
  { name: 'ABRAC — Associação Brasileira de Advogados Corporativos', logo: 'abrac.png' },
  { name: 'SES', logo: 'ses.png' },
  { name: 'PowerCredit', logo: 'powercredit.png' },
];

/** Grupos de soluções (usados para organizar o hub /solucoes e o rodapé). */
export const SOLUTION_GROUPS = [
  'Estratégia e Branding',
  'Mídia e Performance',
  'Sites e Conteúdo',
  'Audiovisual e Eventos',
] as const;
