/**
 * Dicionário único da interface. Toda string visível fora do conteúdo dos
 * artigos mora aqui — nada de "More Posts", "(required)" ou "Send" soltos.
 * O tipo `UIKey` garante que PT e ES tenham exatamente as mesmas chaves.
 */
export const languages = { pt: 'Português', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pt';
export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', es: 'es-CO' };
export const hreflang: Record<Lang, string> = { pt: 'pt-br', es: 'es-co' };
export const ogLocale: Record<Lang, string> = { pt: 'pt_BR', es: 'es_CO' };

const pt = {
  'site.name': 'Guia San Andrés',
  'site.tagline': 'Guia de viagem da Colômbia, de San Andrés a Medellín',
  'site.description':
    'Dicas de quem vive a Colômbia: San Andrés, Cartagena, Medellín, Eixo Cafeeiro, Bogotá e Cali. Roteiros, hotéis, comida e guia particular em Medellín.',
  'a11y.skip': 'Pular para o conteúdo',
  'a11y.menu': 'Abrir menu',
  'a11y.closeMenu': 'Fechar menu',
  'a11y.mainNav': 'Navegação principal',
  'a11y.breadcrumb': 'Você está em',
  'a11y.langSwitch': 'Idioma',

  'nav.home': 'Início',
  'nav.caribe': 'Caribe & Costa',
  'nav.medellin': 'Medellín',
  'nav.eixo-cafeeiro': 'Eixo Cafeeiro',
  'nav.bogota': 'Bogotá',
  'nav.cali': 'Cali',
  'nav.colombia': 'Dicas da Colômbia',
  'nav.tours': 'Passeios & Guia',
  'nav.contact': 'Contato',
  'nav.articles': 'Todos os artigos',
  'nav.privacy': 'Política de Privacidade',
  'nav.regions': 'Regiões',

  'home.eyebrow': 'Guia de viagem independente',
  'home.title': 'A Colômbia contada por quem vive aqui',
  'home.lead':
    'Começamos em 2017 falando só de San Andrés. Hoje cobrimos as cinco regiões turísticas mais procuradas do país, com dicas práticas, preços reais e um guia particular em Medellín.',
  'home.ctaRegions': 'Escolher destino',
  'home.ctaGuide': 'Passeios com guia em Medellín',
  'home.regionsTitle': 'Cinco regiões, uma viagem',
  'home.regionsLead': 'Cada hub reúne os nossos guias, roteiros e onde ficar.',
  'home.latest': 'Artigos recentes',
  'home.essentials': 'Antes de embarcar',
  'home.essentialsLead': 'Documentos, dinheiro, idioma e o que levar.',
  'home.guideTitle': 'Medellín com quem mora lá',
  'home.guideLead':
    'Passeios privativos pela Comuna 13, Centro, Guatapé e vida noturna de El Poblado, em português ou espanhol. Roteiro montado com você.',

  'post.readTime': '{n} min de leitura',
  'post.publishedOn': 'Publicado em',
  'post.updatedOn': 'Atualizado em',
  'post.related': 'Continue lendo',
  'post.readIn': 'Leia em espanhol',
  'post.backToHub': 'Mais sobre {region}',
  'post.toc': 'Neste artigo',

  'list.empty': 'Ainda não publicamos artigos aqui. Os primeiros guias desta região chegam em breve.',
  'list.allArticles': 'Ver todos os artigos',
  'list.count': '{n} artigos',
  'list.countOne': '1 artigo',
  'list.articlesFrom': 'Artigos sobre {region}',
  'list.cities': 'Destinos',

  'pagination.prev': 'Anterior',
  'pagination.next': 'Próxima',
  'pagination.page': 'Página {n} de {total}',
  'pagination.label': 'Paginação',

  'affiliate.title': 'Planeje sua viagem para {place}',
  'affiliate.hotels': 'Hotéis e pousadas',
  'affiliate.hotelsText': 'Compare preços com cancelamento grátis no Booking.com.',
  'affiliate.hostels': 'Hostels',
  'affiliate.hostelsText': 'Quartos compartilhados e privativos no Hostelworld.',
  'affiliate.tours': 'Passeios e traslados',
  'affiliate.toursText': 'Ingressos e tours com avaliação de viajantes.',
  'affiliate.insurance': 'Seguro viagem',
  'affiliate.insuranceText': 'Obrigatório na prática: hospital particular na Colômbia é caro.',
  'affiliate.cta': 'Ver opções',
  'affiliate.disclosure':
    'Alguns links são de afiliados: se você reservar por eles, recebemos uma pequena comissão sem custo extra para você. Só indicamos o que usaríamos.',

  'guide.badge': 'Guia particular em Medellín',
  'guide.title': 'Conheça Medellín com um guia que mora na cidade',
  'guide.lead':
    'Passeios privativos em português ou espanhol: Comuna 13, Centro e Plaza Botero, Guatapé, cafés e a noite de El Poblado. Você escolhe o ritmo; eu cuido da logística e da segurança.',
  'guide.ctaWhatsapp': 'Chamar no WhatsApp',
  'guide.ctaForm': 'Pedir orçamento',
  'guide.whatsappMessage': 'Olá! Vi o Guia San Andrés e quero informações sobre passeios em Medellín.',
  'guide.floating': 'Falar com o guia no WhatsApp',
  'guide.whyTitle': 'Por que ir com guia local',
  'guide.toursTitle': 'Passeios mais pedidos',
  'guide.howTitle': 'Como funciona',
  'guide.faqTitle': 'Perguntas frequentes',
  'guide.formTitle': 'Peça seu roteiro',
  'guide.formLead': 'Respondo com uma sugestão de roteiro e o valor do passeio.',
  'guide.inlineTitle': 'Quer conhecer Medellín comigo?',
  'guide.inlineText': 'Faço passeios privativos em português pela cidade e arredores.',
  'guide.inlineCta': 'Ver passeios e valores',

  'form.name': 'Seu nome',
  'form.email': 'Seu e-mail',
  'form.whatsapp': 'WhatsApp (opcional)',
  'form.date': 'Data desejada',
  'form.people': 'Número de pessoas',
  'form.tour': 'Passeio de interesse',
  'form.tourAny': 'Ainda não sei / quero sugestão',
  'form.subject': 'Assunto',
  'form.message': 'Sua mensagem',
  'form.messagePlaceholder': 'Conte o que você gosta, onde vai se hospedar e quantos dias fica na cidade.',
  'form.required': 'obrigatório',
  'form.optional': 'opcional',
  'form.consent': 'Concordo com o uso destes dados para responder ao meu pedido, conforme a Política de Privacidade.',
  'form.submit': 'Enviar mensagem',
  'form.submitBooking': 'Enviar pedido',
  'form.sending': 'Enviando…',
  'form.success': 'Mensagem enviada! Vou responder em breve no seu e-mail ou WhatsApp.',
  'form.error': 'Não foi possível enviar agora. Tente de novo ou fale pelo WhatsApp.',
  'form.invalid': 'Confira os campos destacados.',

  'contact.title': 'Contato',
  'contact.lead': 'Dúvidas, correções, parcerias ou sugestões de pauta? Escreva pra gente.',
  'contact.description': 'Fale com a equipe do Guia San Andrés: dúvidas de viagem, correções, parcerias e passeios com guia em Medellín.',
  'contact.whatsappTitle': 'Passeios em Medellín',
  'contact.whatsappText': 'Para reservar passeio com guia, o caminho mais rápido é o WhatsApp.',

  'tours.title': 'Passeios & Guia',
  'tours.lead':
    'Em Medellín, eu mesmo guio. Nas outras regiões, indicamos parceiros com boas avaliações para hospedagem, passeios e seguro.',
  'tours.description':
    'Passeios na Colômbia: guia particular em português em Medellín e os melhores tours em San Andrés, Cartagena, Eixo Cafeeiro, Bogotá e Cali.',
  'tours.otherRegions': 'Passeios nas outras regiões',

  'footer.about':
    'Guia de viagem independente sobre a Colômbia, escrito em português e espanhol desde 2017. Nenhum conteúdo é patrocinado sem aviso.',
  'footer.explore': 'Explorar',
  'footer.site': 'O site',
  'footer.rights': 'Todos os direitos reservados.',

  'notFound.title': 'Página não encontrada',
  'notFound.lead': 'Talvez o endereço tenha mudado na nossa reorganização por regiões. Tente um destes caminhos:',
  'notFound.home': 'Voltar ao início',

  'date.locale': 'pt-BR',
} as const;

export type UIKey = keyof typeof pt;

const es: Record<UIKey, string> = {
  'site.name': 'Guía San Andrés',
  'site.tagline': 'Guía de viaje de Colombia, de San Andrés a Medellín',
  'site.description':
    'Consejos de quien vive Colombia: San Andrés, Cartagena, Medellín, Eje Cafetero, Bogotá y Cali. Rutas, hoteles, comida y guía privado en Medellín.',
  'a11y.skip': 'Saltar al contenido',
  'a11y.menu': 'Abrir menú',
  'a11y.closeMenu': 'Cerrar menú',
  'a11y.mainNav': 'Navegación principal',
  'a11y.breadcrumb': 'Estás en',
  'a11y.langSwitch': 'Idioma',

  'nav.home': 'Inicio',
  'nav.caribe': 'Caribe y Costa',
  'nav.medellin': 'Medellín',
  'nav.eixo-cafeeiro': 'Eje Cafetero',
  'nav.bogota': 'Bogotá',
  'nav.cali': 'Cali',
  'nav.colombia': 'Consejos de Colombia',
  'nav.tours': 'Tours y Guía',
  'nav.contact': 'Contacto',
  'nav.articles': 'Todos los artículos',
  'nav.privacy': 'Política de Privacidad',
  'nav.regions': 'Regiones',

  'home.eyebrow': 'Guía de viaje independiente',
  'home.title': 'Colombia contada por quien vive aquí',
  'home.lead':
    'Empezamos en 2017 hablando solo de San Andrés. Hoy cubrimos las cinco regiones más visitadas del país, con consejos prácticos, precios reales y un guía privado en Medellín.',
  'home.ctaRegions': 'Elegir destino',
  'home.ctaGuide': 'Tours con guía en Medellín',
  'home.regionsTitle': 'Cinco regiones, un viaje',
  'home.regionsLead': 'Cada sección reúne nuestras guías, rutas y dónde quedarse.',
  'home.latest': 'Artículos recientes',
  'home.essentials': 'Antes de viajar',
  'home.essentialsLead': 'Documentos, dinero, idioma y qué llevar.',
  'home.guideTitle': 'Medellín con quien vive allá',
  'home.guideLead':
    'Tours privados por la Comuna 13, el Centro, Guatapé y la noche de El Poblado, en español o portugués. La ruta la armamos contigo.',

  'post.readTime': '{n} min de lectura',
  'post.publishedOn': 'Publicado el',
  'post.updatedOn': 'Actualizado el',
  'post.related': 'Sigue leyendo',
  'post.readIn': 'Leer en portugués',
  'post.backToHub': 'Más sobre {region}',
  'post.toc': 'En este artículo',

  'list.empty': 'Aún no hay artículos aquí. Las primeras guías de esta región llegan pronto.',
  'list.allArticles': 'Ver todos los artículos',
  'list.count': '{n} artículos',
  'list.countOne': '1 artículo',
  'list.articlesFrom': 'Artículos sobre {region}',
  'list.cities': 'Destinos',

  'pagination.prev': 'Anterior',
  'pagination.next': 'Siguiente',
  'pagination.page': 'Página {n} de {total}',
  'pagination.label': 'Paginación',

  'affiliate.title': 'Planea tu viaje a {place}',
  'affiliate.hotels': 'Hoteles y posadas',
  'affiliate.hotelsText': 'Compara precios con cancelación gratis en Booking.com.',
  'affiliate.hostels': 'Hostales',
  'affiliate.hostelsText': 'Habitaciones compartidas y privadas en Hostelworld.',
  'affiliate.tours': 'Tours y traslados',
  'affiliate.toursText': 'Entradas y tours con reseñas de viajeros.',
  'affiliate.insurance': 'Seguro de viaje',
  'affiliate.insuranceText': 'Imprescindible: un hospital privado en el exterior sale caro.',
  'affiliate.cta': 'Ver opciones',
  'affiliate.disclosure':
    'Algunos enlaces son de afiliados: si reservas a través de ellos recibimos una pequeña comisión sin costo extra para ti. Solo recomendamos lo que usaríamos.',

  'guide.badge': 'Guía privado en Medellín',
  'guide.title': 'Conoce Medellín con un guía que vive en la ciudad',
  'guide.lead':
    'Tours privados en español o portugués: Comuna 13, Centro y Plaza Botero, Guatapé, cafés y la noche de El Poblado. Tú eliges el ritmo; yo me encargo de la logística y la seguridad.',
  'guide.ctaWhatsapp': 'Escribir por WhatsApp',
  'guide.ctaForm': 'Pedir cotización',
  'guide.whatsappMessage': '¡Hola! Vi la Guía San Andrés y quiero información sobre tours en Medellín.',
  'guide.floating': 'Hablar con el guía por WhatsApp',
  'guide.whyTitle': 'Por qué ir con un guía local',
  'guide.toursTitle': 'Tours más pedidos',
  'guide.howTitle': 'Cómo funciona',
  'guide.faqTitle': 'Preguntas frecuentes',
  'guide.formTitle': 'Pide tu ruta',
  'guide.formLead': 'Te respondo con una propuesta de ruta y el precio del tour.',
  'guide.inlineTitle': '¿Quieres conocer Medellín conmigo?',
  'guide.inlineText': 'Hago tours privados por la ciudad y sus alrededores.',
  'guide.inlineCta': 'Ver tours y precios',

  'form.name': 'Tu nombre',
  'form.email': 'Tu correo',
  'form.whatsapp': 'WhatsApp (opcional)',
  'form.date': 'Fecha deseada',
  'form.people': 'Número de personas',
  'form.tour': 'Tour de interés',
  'form.tourAny': 'Aún no sé / quiero una sugerencia',
  'form.subject': 'Asunto',
  'form.message': 'Tu mensaje',
  'form.messagePlaceholder': 'Cuéntame qué te gusta, dónde te vas a hospedar y cuántos días estarás en la ciudad.',
  'form.required': 'obligatorio',
  'form.optional': 'opcional',
  'form.consent': 'Acepto el uso de estos datos para responder a mi solicitud, según la Política de Privacidad.',
  'form.submit': 'Enviar mensaje',
  'form.submitBooking': 'Enviar solicitud',
  'form.sending': 'Enviando…',
  'form.success': '¡Mensaje enviado! Te responderé pronto por correo o WhatsApp.',
  'form.error': 'No fue posible enviar ahora. Inténtalo de nuevo o escríbeme por WhatsApp.',
  'form.invalid': 'Revisa los campos marcados.',

  'contact.title': 'Contacto',
  'contact.lead': '¿Dudas, correcciones, alianzas o sugerencias de temas? Escríbenos.',
  'contact.description': 'Habla con el equipo de la Guía San Andrés: dudas de viaje, correcciones, alianzas y tours con guía en Medellín.',
  'contact.whatsappTitle': 'Tours en Medellín',
  'contact.whatsappText': 'Para reservar un tour con guía, lo más rápido es WhatsApp.',

  'tours.title': 'Tours y Guía',
  'tours.lead':
    'En Medellín, el guía soy yo. En las demás regiones recomendamos aliados bien calificados para hospedaje, tours y seguro.',
  'tours.description':
    'Tours en Colombia: guía privado en Medellín y los mejores tours en San Andrés, Cartagena, Eje Cafetero, Bogotá y Cali.',
  'tours.otherRegions': 'Tours en las demás regiones',

  'footer.about':
    'Guía de viaje independiente sobre Colombia, escrita en portugués y español desde 2017. Ningún contenido es patrocinado sin aviso.',
  'footer.explore': 'Explorar',
  'footer.site': 'El sitio',
  'footer.rights': 'Todos los derechos reservados.',

  'notFound.title': 'Página no encontrada',
  'notFound.lead': 'Quizás la dirección cambió con nuestra reorganización por regiones. Prueba uno de estos caminos:',
  'notFound.home': 'Volver al inicio',

  'date.locale': 'es-CO',
};

export const ui: Record<Lang, Record<UIKey, string>> = { pt, es };
