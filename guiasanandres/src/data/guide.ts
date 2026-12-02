import type { Lang } from '../i18n/ui';

/**
 * Conteúdo da landing /guia-turistico-medellin/.
 * Durações são aproximadas; preços ficam "sob consulta" até o guia definir a tabela.
 */
export interface Tour { id: string; name: string; duration: string; text: string }

export const tours: Record<Lang, Tour[]> = {
  pt: [
    { id: 'comuna-13', name: 'Comuna 13', duration: '≈ 4 h', text: 'Grafites, hip-hop e as escadas rolantes ao ar livre, com a história do bairro contada por quem conhece. Ida e volta de metrô e Metrocable.' },
    { id: 'centro', name: 'Centro e Plaza Botero', duration: '≈ 4 h', text: 'As esculturas de Botero, o Museo de Antioquia, o Palacio de la Cultura e o comércio popular, num roteiro a pé seguro e sem pressa.' },
    { id: 'guatape', name: 'Guatapé e Piedra del Peñol', duration: 'dia inteiro', text: 'Os 740 degraus da pedra, o almoço em Guatapé e as ruas de zócalos coloridos. Combinamos transporte privativo ou ônibus.' },
    { id: 'gastronomia', name: 'Comida paisa e mercados', duration: '≈ 4 h', text: 'Bandeja paisa, arepas, frutas que você nunca viu e uma plaza de mercado de verdade. Ideal para o primeiro dia.' },
    { id: 'noite', name: 'Noite em El Poblado', duration: '≈ 4 h', text: 'Provenza e Parque Lleras com quem sabe onde ir e onde não ir. Inclui dicas de segurança e transporte de volta.' },
    { id: 'personalizado', name: 'Roteiro sob medida', duration: 'você escolhe', text: 'Cafés especiais, Jardim Botânico, Parque Arví, compras, futebol no Atanasio Girardot: montamos o dia com você.' },
  ],
  es: [
    { id: 'comuna-13', name: 'Comuna 13', duration: '≈ 4 h', text: 'Grafitis, hip-hop y las escaleras eléctricas al aire libre, con la historia del barrio contada por quien la conoce. Ida y vuelta en metro y Metrocable.' },
    { id: 'centro', name: 'Centro y Plaza Botero', duration: '≈ 4 h', text: 'Las esculturas de Botero, el Museo de Antioquia, el Palacio de la Cultura y el comercio popular, en una ruta a pie segura y sin afán.' },
    { id: 'guatape', name: 'Guatapé y Piedra del Peñol', duration: 'día completo', text: 'Los 740 escalones de la piedra, el almuerzo en Guatapé y las calles de zócalos coloridos. Acordamos transporte privado o bus.' },
    { id: 'gastronomia', name: 'Comida paisa y mercados', duration: '≈ 4 h', text: 'Bandeja paisa, arepas, frutas que nunca has visto y una plaza de mercado de verdad. Ideal para el primer día.' },
    { id: 'noite', name: 'Noche en El Poblado', duration: '≈ 4 h', text: 'Provenza y el Parque Lleras con quien sabe a dónde ir y a dónde no. Incluye consejos de seguridad y transporte de regreso.' },
    { id: 'personalizado', name: 'Ruta a la medida', duration: 'tú eliges', text: 'Cafés de especialidad, Jardín Botánico, Parque Arví, compras, fútbol en el Atanasio Girardot: armamos el día contigo.' },
  ],
};

export const why: Record<Lang, { title: string; text: string }[]> = {
  pt: [
    { title: 'Em português', text: 'Nada de tour genérico em inglês: explicação, piadas e negociação no seu idioma.' },
    { title: 'Morador, não vendedor', text: 'Passo boa parte do ano em Medellín. Indico o que eu faria com amigos, não o que paga comissão.' },
    { title: 'Segurança em primeiro lugar', text: '“No dar papaya”: horários, bairros e transporte certos para você aproveitar sem susto.' },
    { title: 'Privativo e flexível', text: 'Só você e seu grupo. Mudamos o roteiro no caminho se a chuva ou o cansaço pedirem.' },
  ],
  es: [
    { title: 'En español o portugués', text: 'Nada de tours genéricos: explicación y conversación en tu idioma.' },
    { title: 'Residente, no vendedor', text: 'Paso buena parte del año en Medellín. Recomiendo lo que haría con amigos, no lo que deja comisión.' },
    { title: 'La seguridad primero', text: '“No dar papaya”: horarios, barrios y transporte correctos para disfrutar sin sustos.' },
    { title: 'Privado y flexible', text: 'Solo tú y tu grupo. Cambiamos la ruta en el camino si la lluvia o el cansancio lo piden.' },
  ],
};

export const steps: Record<Lang, string[]> = {
  pt: ['Você manda datas, número de pessoas e o que gosta pelo WhatsApp ou formulário.', 'Eu respondo com uma sugestão de roteiro e o valor fechado.', 'Combinamos o ponto de encontro (normalmente seu hotel) e pronto.'],
  es: ['Me envías fechas, número de personas y lo que te gusta por WhatsApp o el formulario.', 'Te respondo con una propuesta de ruta y el precio cerrado.', 'Acordamos el punto de encuentro (normalmente tu hotel) y listo.'],
};

export const faqs: Record<Lang, { q: string; a: string }[]> = {
  pt: [
    { q: 'Quanto custa o passeio?', a: 'Depende do roteiro, da duração e do número de pessoas. Mande sua ideia que eu respondo com o valor fechado antes de qualquer compromisso.' },
    { q: 'Os passeios são em grupo?', a: 'Não. Todos são privativos: só você e quem viaja com você.' },
    { q: 'Medellín é segura para turistas?', a: 'Sim, com os cuidados certos. Parte do passeio é justamente mostrar como circular pela cidade sem chamar atenção e quais áreas evitar à noite.' },
    { q: 'Vocês buscam no hotel?', a: 'Normalmente começamos no seu hotel ou num ponto próximo de metrô. Para Guatapé e passeios fora da cidade, combinamos o transporte.' },
    { q: 'Com quanta antecedência devo reservar?', a: 'Quanto antes, melhor, principalmente em dezembro, janeiro e na Feria de las Flores (agosto). Mas vale chamar mesmo em cima da hora.' },
  ],
  es: [
    { q: '¿Cuánto cuesta el tour?', a: 'Depende de la ruta, la duración y el número de personas. Cuéntame tu idea y te respondo con el precio cerrado antes de cualquier compromiso.' },
    { q: '¿Los tours son en grupo?', a: 'No. Todos son privados: solo tú y quienes viajan contigo.' },
    { q: '¿Medellín es segura para turistas?', a: 'Sí, con los cuidados correctos. Parte del tour es justamente mostrar cómo moverse por la ciudad sin llamar la atención y qué zonas evitar de noche.' },
    { q: '¿Recogen en el hotel?', a: 'Normalmente empezamos en tu hotel o en una estación de metro cercana. Para Guatapé y paseos fuera de la ciudad acordamos el transporte.' },
    { q: '¿Con cuánta anticipación debo reservar?', a: 'Cuanto antes mejor, sobre todo en diciembre, enero y la Feria de las Flores (agosto). Pero vale la pena escribir aunque sea a última hora.' },
  ],
};
