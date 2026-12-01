import type { APIRoute } from 'astro';
import { env as workerEnv } from 'cloudflare:workers';

export const prerender = false;

const quoteRequired = ['name','email','phone','eventType','eventDate','guestCount','venueCity','menuPreferences','consent'] as const;
const contactRequired = ['name','email','inquiryType','message','consent'] as const;
const clean = (value: FormDataEntryValue | null, max = 2000) => String(value ?? '').replace(/[<>\u0000-\u001F]/g, '').trim().slice(0, max);
const escapeHtml = (value: string) => value.replace(/[&"']/g, (character) => ({ '&': '&amp;', '"': '&quot;', "'": '&#039;' })[character] ?? character);
const label = (key: string) => key.replace(/([A-Z])/g, ' $1').replace(/^./, (character) => character.toUpperCase());

type EnvReader = (name: string) => string | undefined;

const deliverWithResend = async (data: Record<string, string>, formType: 'quote' | 'contact', getEnv: EnvReader) => {
  const apiKey = getEnv('RESEND_API_KEY');
  // Non-secret defaults live in code: dashboard plain variables have been
  // cleared by deploys more than once, and lead delivery must not depend
  // on them. Only the API key (a secret, which survives deploys) is
  // required from the environment.
  const from = getEnv('RESEND_FROM_EMAIL') || 'Roberts Meats & Catering <noreply@robertsmeatsandcatering.com>';
  const to = getEnv('CONTACT_TO_EMAIL') || 'tanveer.abbas.2386@gmail.com';
  if (!apiKey) return null;

  const omitted = new Set(['website','fax','startedAt','consent','formType']);
  const entries = Object.entries(data).filter(([key, value]) => !omitted.has(key) && value);
  const title = formType === 'quote' ? 'New catering quote request' : 'New website contact inquiry';
  const subjectDetail = formType === 'quote' ? `${data.eventType} — ${data.name}` : `${data.inquiryType} — ${data.name}`;
  const text = [title, '', ...entries.map(([key, value]) => `${label(key)}: ${value}`), '', `Submitted: ${new Date().toISOString()}`].join('\n');
  const rows = entries.map(([key, value]) => `<tr><th style="padding:8px 12px;text-align:left;vertical-align:top;background:#f6eee4;border-bottom:1px solid #dfd2c3">${escapeHtml(label(key))}</th><td style="padding:8px 12px;border-bottom:1px solid #dfd2c3;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join('');
  const html = `<div style="font-family:Arial,sans-serif;color:#211e1a;max-width:720px"><h1 style="color:#981e2a">${escapeHtml(title)}</h1><p>A visitor submitted the ${formType === 'quote' ? 'catering quote' : 'contact'} form on robertsmeatsandcatering.com.</p><table style="width:100%;border-collapse:collapse">${rows}</table><p style="font-size:12px;color:#6b6258">Submitted ${escapeHtml(new Date().toISOString())}</p></div>`;

  return fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${apiKey}`,
      'content-type': 'application/json',
      'idempotency-key': `inquiry-${crypto.randomUUID()}`,
    },
    body: JSON.stringify({
      from,
      to: to.split(',').map((email: string) => email.trim()).filter(Boolean),
      reply_to: data.email,
      subject: `${title}: ${subjectDetail}`,
      html,
      text,
      tags: [{ name: 'category', value: formType === 'quote' ? 'quote_request' : 'contact_inquiry' }],
    }),
  });
};

const handlePost: APIRoute = async ({ request, cookies }) => {
  // Read settings from the Cloudflare runtime env first, via the
  // cloudflare:workers env binding. NEVER use Astro.locals.runtime here:
  // the adapter defines it as a getter that THROWS ("removed in Astro
  // v6"), which crashed every submission with a 500 from 2026-12-02
  // 00:57 to 03:28 PKT. Build-time import.meta.env values stay as a
  // fallback, read through STATIC property accesses so Vite inlines each
  // one reliably (dynamic import.meta.env[name] access is not inlined).
  const runtimeEnv = (workerEnv ?? {}) as Record<string, string | undefined>;
  const buildEnv: Record<string, string | undefined> = {
    RESEND_API_KEY: import.meta.env.RESEND_API_KEY,
    RESEND_FROM_EMAIL: import.meta.env.RESEND_FROM_EMAIL,
    CONTACT_TO_EMAIL: import.meta.env.CONTACT_TO_EMAIL,
    ALLOWED_ORIGINS: import.meta.env.ALLOWED_ORIGINS,
    QUOTE_WEBHOOK_URL: import.meta.env.QUOTE_WEBHOOK_URL,
    QUOTE_WEBHOOK_TOKEN: import.meta.env.QUOTE_WEBHOOK_TOKEN,
  };
  const getEnv: EnvReader = (name) => runtimeEnv[name] ?? buildEnv[name];

  const wantsJson = request.headers.get('accept')?.includes('application/json');
  const fail = (message: string, status: number) => wantsJson
    ? new Response(JSON.stringify({ ok: false, message }), { status, headers: { 'content-type': 'application/json' } })
    : new Response(message, { status });

  const allowed = (getEnv('ALLOWED_ORIGINS') || 'https://robertsmeatsandcatering.com,https://www.robertsmeatsandcatering.com,http://localhost:4321')
    .split(',').map((value: string) => value.trim());
  const origin = request.headers.get('origin');
  if (origin && !allowed.includes(origin)) return fail('This submission origin is not allowed.', 403);

  const now = Date.now();
  const form = await request.formData();

  // Honeypot check. The field is named "fax" (not "website") so browser
  // autofill, which fills semantic website fields, cannot false-positive
  // a real visitor; bots that fill every field still trip it.
  if (clean(form.get('fax'))) return fail('The inquiry could not be sent.', 400);

  // Time-based bot check
  const startedAt = Number(form.get('startedAt'));
  if (!startedAt || now - startedAt < 2500) return fail('Please review the form and try again.', 400);

  const data = Object.fromEntries([...form.entries()].map(([key, value]) => [key, clean(value)]));
  const formType = data.formType === 'contact' ? 'contact' : 'quote';
  const required = formType === 'contact' ? contactRequired : quoteRequired;
  if (required.some((field) => !data[field])) return fail('Please complete every required field.', 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return fail('Enter a valid email address.', 400);

  if (formType === 'quote') {
    const guests = Number(data.guestCount);
    if (!Number.isInteger(guests) || guests < 1 || guests > 5000) return fail('Enter a valid guest count.', 400);
  }

  // No-loss delivery: always store the lead via the webhook (e.g. a Google
  // Sheet) when one is configured, and always email it via Resend when
  // Resend is configured. The submission succeeds if either path succeeds,
  // so a lead is never lost just because one service is down.
  const deliverWithWebhook = async () => {
    const endpoint = getEnv('QUOTE_WEBHOOK_URL');
    if (!endpoint) return null;
    const webhookToken = getEnv('QUOTE_WEBHOOK_TOKEN');
    return fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...(webhookToken ? { authorization: `Bearer ${webhookToken}` } : {}) },
      body: JSON.stringify({ ...data, formType, submittedAt: new Date().toISOString(), source: 'robertsmeatsandcatering.com' }),
    });
  };

  const [emailResult, webhookResult] = await Promise.allSettled([
    deliverWithResend(data, formType, getEnv),
    deliverWithWebhook(),
  ]);
  const emailResponse = emailResult.status === 'fulfilled' ? emailResult.value : null;
  const webhookResponse = webhookResult.status === 'fulfilled' ? webhookResult.value : null;
  const emailConfigured = emailResponse !== null || emailResult.status === 'rejected';
  const webhookConfigured = webhookResponse !== null || webhookResult.status === 'rejected';

  if (!emailConfigured && !webhookConfigured) {
    const missing = ['RESEND_API_KEY', 'QUOTE_WEBHOOK_URL'].filter((name) => !getEnv(name));
    return fail(`Online inquiry delivery is not configured yet (missing: ${missing.join(', ') || 'unknown'}).`, 503);
  }

  const emailOk = emailResponse?.ok === true;
  const webhookOk = webhookResponse?.ok === true;
  const emailDetail = emailResult.status === 'rejected' ? 'network error' : `status ${emailResponse?.status ?? 'not configured'}`;
  if (!emailOk) console.error('Lead email delivery failed', emailDetail);
  if (!webhookOk && webhookConfigured) console.error('Lead webhook storage failed', webhookResult.status === 'rejected' ? 'network error' : `status ${webhookResponse?.status ?? 'not configured'}`);

  if (!emailOk && !webhookOk) return fail(`The inquiry could not be delivered (email ${emailDetail}).`, 502);

  cookies.set('quote_submitted', 'yes', {
    httpOnly: true,
    sameSite: 'strict',
    secure: new URL(request.url).protocol === 'https:',
    path: '/thank-you/',
    maxAge: 300,
  });

  return wantsJson
    ? new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } })
    : Response.redirect(new URL('/thank-you/', request.url), 303);
};

// Never let an unexpected throw become an HTML 500 page: the form reads
// JSON, and an HTML error hides the cause behind a generic message (this
// masked the locals.runtime crash for hours on 2026-12-02).
export const POST: APIRoute = async (context) => {
  try {
    return await handlePost(context);
  } catch (error) {
    const detail = error instanceof Error ? error.message.slice(0, 160) : 'unknown error';
    console.error('Lead form handler crashed', detail);
    const wantsJson = context.request.headers.get('accept')?.includes('application/json');
    const message = `The inquiry could not be sent (server error: ${detail}).`;
    return wantsJson
      ? new Response(JSON.stringify({ ok: false, message }), { status: 500, headers: { 'content-type': 'application/json' } })
      : new Response(message, { status: 500 });
  }
};
