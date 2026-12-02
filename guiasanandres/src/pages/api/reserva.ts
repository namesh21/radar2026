/**
 * Endpoint serverless (Vercel Function) do formulário de reserva/contato.
 * Destinos, configurados por variáveis de ambiente (ver .env.example):
 *   RESERVA_WEBHOOK_URL  -> POST JSON para qualquer webhook (Make, Zapier, n8n, Apps Script)
 *   RESEND_API_KEY + RESERVA_EMAIL_TO -> e-mail via Resend
 */
import type { APIRoute } from 'astro';

export const prerender = false;

const MAX = { nome: 120, email: 160, whatsapp: 30, data: 10, pessoas: 3, passeio: 120, assunto: 160, mensagem: 3000, origem: 200 } as const;
type Field = keyof typeof MAX;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const POST: APIRoute = async ({ request }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const referer = request.headers.get('referer');
  const back = (ok: boolean) => {
    if (wantsJson) return new Response(JSON.stringify({ ok }), { status: ok ? 200 : 400, headers: { 'content-type': 'application/json' } });
    const to = new URL(referer ?? '/', request.url);
    to.searchParams.set('enviado', ok ? '1' : '0');
    to.hash = 'formulario';
    return Response.redirect(to.href, 303);
  };

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return back(false);
  }

  // honeypot: bots preenchem, pessoas não veem
  if (String(form.get('website') ?? '').trim()) return back(true);

  const data = {} as Record<Field, string>;
  for (const key of Object.keys(MAX) as Field[]) data[key] = String(form.get(key) ?? '').trim().slice(0, MAX[key]);
  const tipo = form.get('tipo') === 'booking' ? 'booking' : 'contact';
  const lang = form.get('lang') === 'es' ? 'es' : 'pt';

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email);
  if (!data.nome || !emailOk || !data.mensagem || form.get('consentimento') !== 'sim') return back(false);

  const payload = { tipo, lang, ...data, recebidoEm: new Date().toISOString() };
  const webhook = import.meta.env.RESERVA_WEBHOOK_URL;
  const resendKey = import.meta.env.RESEND_API_KEY;
  const emailTo = import.meta.env.RESERVA_EMAIL_TO;

  if (!webhook && !(resendKey && emailTo)) {
    console.error('[reserva] nenhum destino configurado (RESERVA_WEBHOOK_URL ou RESEND_API_KEY + RESERVA_EMAIL_TO)');
    return back(false);
  }

  try {
    const jobs: Promise<Response>[] = [];
    if (webhook) {
      jobs.push(fetch(webhook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) }));
    }
    if (resendKey && emailTo) {
      const rows = Object.entries(payload)
        .filter(([, v]) => v)
        .map(([k, v]) => `<tr><th align="left" style="padding:4px 12px 4px 0">${esc(k)}</th><td>${esc(String(v)).replace(/\n/g, '<br>')}</td></tr>`)
        .join('');
      jobs.push(
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { authorization: `Bearer ${resendKey}`, 'content-type': 'application/json' },
          body: JSON.stringify({
            from: import.meta.env.RESERVA_EMAIL_FROM || 'Guia San Andrés <onboarding@resend.dev>',
            to: emailTo.split(',').map((s: string) => s.trim()),
            reply_to: data.email,
            subject: `${tipo === 'booking' ? 'Reserva Medellín' : 'Contato'} — ${data.nome}`,
            html: `<table>${rows}</table>`,
          }),
        }),
      );
    }
    const results = await Promise.all(jobs);
    if (results.some((r) => !r.ok)) throw new Error(results.map((r) => r.status).join(','));
    return back(true);
  } catch (err) {
    console.error('[reserva] falha ao encaminhar', err);
    return back(false);
  }
};

export const ALL: APIRoute = () => new Response(null, { status: 405, headers: { allow: 'POST' } });
