import { ContactFormData, ContactServiceOption, Language } from '../types';
import { translate } from '../i18n/translations';

export type ContactValidationErrors = Partial<Record<'name' | 'email' | 'message', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  data: ContactFormData,
  lang: Language
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!data.name.trim()) {
    errors.name = translate(lang, 'contact_err_name');
  }

  const email = data.email.trim();
  if (!email) {
    errors.email = translate(lang, 'contact_err_email_req');
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = translate(lang, 'contact_err_email_invalid');
  }

  const message = data.message.trim();
  if (!message) {
    errors.message = translate(lang, 'contact_err_message_req');
  } else if (message.length < 10) {
    errors.message = translate(lang, 'contact_err_message_min');
  }

  return errors;
}

export function getContactServiceLabel(service: ContactServiceOption, lang: Language): string {
  switch (service) {
    case 'web':
      return translate(lang, 'contact_opt_web');
    case 'systems':
      return translate(lang, 'contact_opt_systems');
    case 'automation':
      return translate(lang, 'contact_opt_automation');
    case 'digitalization':
      return translate(lang, 'contact_opt_digitalization');
    default:
      return translate(lang, 'contact_opt_undecided');
  }
}

export function buildContactSummaryText(data: ContactFormData, lang: Language): string {
  const serviceLabel = getContactServiceLabel(data.service, lang);
  if (lang === 'en') {
    return [
      'Hello Vértice Web Studio, here are my project inquiry details:',
      '',
      `Name: ${data.name.trim() || 'Not provided'}`,
      `Email: ${data.email.trim() || 'Not provided'}`,
      data.phone.trim() ? `Phone / WhatsApp: ${data.phone.trim()}` : null,
      `Service area: ${serviceLabel}`,
      data.budget.trim() ? `Approximate budget: ${data.budget.trim()}` : null,
      `Project details: ${data.message.trim() || 'Initial consultation request'}`,
    ]
      .filter((line): line is string => Boolean(line !== null))
      .join('\n');
  }

  return [
    'Hola Vértice Web Studio, comparto los datos de mi consulta:',
    '',
    `Nombre: ${data.name.trim() || 'No especificado'}`,
    `Correo: ${data.email.trim() || 'No especificado'}`,
    data.phone.trim() ? `Teléfono / WhatsApp: ${data.phone.trim()}` : null,
    `Área de interés: ${serviceLabel}`,
    data.budget.trim() ? `Presupuesto aproximado: ${data.budget.trim()}` : null,
    `Detalle del proyecto: ${data.message.trim() || 'Solicitud de diagnóstico inicial'}`,
  ]
    .filter((line): line is string => Boolean(line !== null))
    .join('\n');
}

export function buildDirectWhatsAppUrl(
  data: ContactFormData,
  lang: Language,
  whatsappNumber: string
): string {
  const text = buildContactSummaryText(data, lang);
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildDirectMailtoUrl(
  data: ContactFormData,
  lang: Language,
  recipientEmail: string
): string | null {
  const cleanRecipient = recipientEmail.trim();
  if (!cleanRecipient) return null;

  const serviceLabel = getContactServiceLabel(data.service, lang);
  const subject =
    lang === 'en'
      ? `Project Inquiry — ${data.name.trim() || 'Prospective Client'} (${serviceLabel})`
      : `Consulta de Proyecto — ${data.name.trim() || 'Contacto'} (${serviceLabel})`;
  const body = buildContactSummaryText(data, lang);

  return `mailto:${cleanRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type ContactSubmitResult =
  | { status: 'success' }
  | { status: 'unconfigured' }
  | { status: 'error'; reason: string };

export type FetchLike = (
  input: string,
  init?: RequestInit
) => Promise<{ ok: boolean; status: number; json?: () => Promise<unknown> }>;

/**
 * Envío real y honesto del formulario:
 * - Si no hay endpoint configurado en variables de entorno, devuelve 'unconfigured' (nunca simula éxito).
 * - Si hay endpoint, espera respuesta real del servidor y valida HTTP 2xx + señal de rechazo JSON.
 * - Nunca abre WhatsApp ni mailto automáticamente.
 */
export async function submitContactInquiry(
  data: ContactFormData,
  lang: Language,
  endpoint: string,
  fetchImpl: FetchLike = fetch
): Promise<ContactSubmitResult> {
  const cleanEndpoint = endpoint.trim();
  if (!cleanEndpoint) {
    return { status: 'unconfigured' };
  }

  const serviceLabel = getContactServiceLabel(data.service, lang);
  const payload = {
    _subject: `Nueva consulta Vértice Web Studio — ${data.name.trim()}`,
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone.trim() || (lang === 'en' ? 'Not provided' : 'No especificado'),
    service: serviceLabel,
    budget: data.budget.trim() || (lang === 'en' ? 'To be defined' : 'A definir'),
    message: data.message.trim(),
    language: lang,
  };

  try {
    const response = await fetchImpl(cleanEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        status: 'error',
        reason: `HTTP ${response.status}`,
      };
    }

    if (typeof response.json === 'function') {
      try {
        const body = (await response.json()) as Record<string, unknown> | null;
        if (body && (body.success === false || body.success === 'false' || body.ok === false)) {
          return {
            status: 'error',
            reason: typeof body.message === 'string' ? body.message : 'Endpoint rejected submission',
          };
        }
      } catch {
        // Endpoints returning empty 200/204 without JSON body are treated as valid when response.ok is true.
      }
    }

    return { status: 'success' };
  } catch (err) {
    return {
      status: 'error',
      reason: err instanceof Error ? err.message : 'Network error',
    };
  }
}
