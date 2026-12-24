import {
  ContactFormData,
  ContactServiceOption,
  ContactSpecificServiceOption,
  Language,
  ServiceAreaId,
} from '../types';
import { translate } from '../i18n/translations';
import {
  getServiceById,
  getServicesByCategory,
  isValidCategoryId,
  isValidServiceId,
} from '../data/solutions/index';

export type ContactValidationErrors = Partial<Record<'name' | 'email' | 'message', string>>;

export interface SpecificServiceChoice {
  value: ContactSpecificServiceOption;
  label: string;
}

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
    case 'multiple':
      return lang === 'en' ? 'Multiple areas / Combined project' : 'Múltiples áreas / Proyecto integral';
    case 'other':
      return lang === 'en' ? 'Other technology inquiry' : 'Otra consulta tecnológica';
    default:
      return translate(lang, 'contact_opt_undecided');
  }
}

export function getSpecificServiceOptionsForArea(
  area: ContactServiceOption,
  lang: Language
): SpecificServiceChoice[] {
  if (isValidCategoryId(area)) {
    const areaServices = getServicesByCategory(area as ServiceAreaId);
    return [
      {
        value: 'unsure',
        label:
          lang === 'en'
            ? 'Not sure yet / Need guidance within this area'
            : 'Todavía no estoy seguro / Quiero asesoramiento en esta área',
      },
      ...areaServices.map((svc) => ({
        value: svc.id as ContactSpecificServiceOption,
        label: svc.name[lang],
      })),
      {
        value: 'multiple',
        label:
          lang === 'en'
            ? 'Combination of several services'
            : 'Combinación de varios servicios',
      },
      {
        value: 'other',
        label: lang === 'en' ? 'Other specific need' : 'Otra necesidad específica',
      },
    ];
  }

  return [
    {
      value: 'unsure',
      label:
        lang === 'en'
          ? 'Need an initial diagnosis to define scope'
          : 'Necesito un diagnóstico inicial para definir alcance',
    },
    {
      value: 'multiple',
      label:
        lang === 'en'
          ? 'Integral project combining web, systems, or automation'
          : 'Proyecto integral (web, sistema y/o automatización)',
    },
    {
      value: 'other',
      label: lang === 'en' ? 'Other specific need' : 'Otra necesidad específica',
    },
  ];
}

export function reconcileSpecificServiceForArea(
  area: ContactServiceOption,
  currentSpecific: ContactSpecificServiceOption | undefined
): ContactSpecificServiceOption {
  if (!currentSpecific) return 'unsure';
  if (currentSpecific === 'unsure' || currentSpecific === 'multiple' || currentSpecific === 'other') {
    return currentSpecific;
  }
  if (isValidCategoryId(area) && isValidServiceId(currentSpecific)) {
    const svc = getServiceById(currentSpecific);
    if (svc.categoryId === area) return currentSpecific;
  }
  return 'unsure';
}

export function getSpecificServiceLabel(
  specificService: ContactSpecificServiceOption | undefined,
  lang: Language
): string | null {
  if (!specificService) return null;
  if (isValidServiceId(specificService)) {
    return getServiceById(specificService).name[lang];
  }
  if (specificService === 'multiple') {
    return lang === 'en'
      ? 'Combination of several services'
      : 'Combinación de varios servicios';
  }
  if (specificService === 'other') {
    return lang === 'en' ? 'Other specific need' : 'Otra necesidad específica';
  }
  if (specificService === 'unsure') {
    return lang === 'en'
      ? 'To be defined in initial diagnosis'
      : 'A definir en diagnóstico inicial';
  }
  return null;
}

export function buildContactSummaryText(data: ContactFormData, lang: Language): string {
  const serviceLabel = getContactServiceLabel(data.service, lang);
  const specificLabel = getSpecificServiceLabel(data.specificService, lang);

  if (lang === 'en') {
    return [
      'Hello Vértice Web Studio, here are my project inquiry details:',
      '',
      `Name: ${data.name.trim() || 'Not provided'}`,
      `Email: ${data.email.trim() || 'Not provided'}`,
      data.phone.trim() ? `Phone / WhatsApp: ${data.phone.trim()}` : null,
      `Area of interest: ${serviceLabel}`,
      specificLabel ? `Specific service: ${specificLabel}` : null,
      data.budget.trim() ? `Approximate budget: ${data.budget.trim()}` : null,
      `Project details: ${data.message.trim() || 'Initial consultation request'}`,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
  }

  return [
    'Hola Vértice Web Studio, comparto los datos de mi consulta:',
    '',
    `Nombre: ${data.name.trim() || 'No especificado'}`,
    `Correo: ${data.email.trim() || 'No especificado'}`,
    data.phone.trim() ? `Teléfono / WhatsApp: ${data.phone.trim()}` : null,
    `Área de interés: ${serviceLabel}`,
    specificLabel ? `Servicio específico: ${specificLabel}` : null,
    data.budget.trim() ? `Presupuesto aproximado: ${data.budget.trim()}` : null,
    `Detalle del proyecto: ${data.message.trim() || 'Solicitud de diagnóstico inicial'}`,
  ]
    .filter((line): line is string => line !== null)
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
  const specificLabel = getSpecificServiceLabel(data.specificService, lang);
  const scopeTag =
    specificLabel && data.specificService && isValidServiceId(data.specificService)
      ? `${serviceLabel} — ${specificLabel}`
      : serviceLabel;

  const subject =
    lang === 'en'
      ? `Project Inquiry — ${data.name.trim() || 'Prospective Client'} (${scopeTag})`
      : `Consulta de Proyecto — ${data.name.trim() || 'Contacto'} (${scopeTag})`;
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
  const specificLabel = getSpecificServiceLabel(data.specificService, lang);

  const payload = {
    _subject: `Nueva consulta Vértice Web Studio — ${data.name.trim()}`,
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone.trim() || (lang === 'en' ? 'Not provided' : 'No especificado'),
    serviceArea: serviceLabel,
    service: serviceLabel,
    specificService: specificLabel || (lang === 'en' ? 'To be defined' : 'A definir'),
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
