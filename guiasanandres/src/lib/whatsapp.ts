const number = (import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

export const hasWhatsApp = number.length >= 8;

export function whatsappUrl(message: string): string | undefined {
  if (!hasWhatsApp) return undefined;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
