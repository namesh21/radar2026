export const formatDate = (d: Date) =>
  new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);

/** Tempo estimado de leitura (200 palavras/min). */
export const readingTime = (text: string) => Math.max(1, Math.round(text.trim().split(/\s+/).length / 200));
