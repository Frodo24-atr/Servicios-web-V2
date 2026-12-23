/**
 * Configuración centralizada de Vértice Web Studio.
 * Todas las credenciales comerciales, canales y parámetros de dominio se
 * administran mediante variables de entorno (Vite: VITE_*).
 */

export interface SiteConfig {
  brandName: string;
  regionLabel: {
    es: string;
    en: string;
  };
  contact: {
    /** Número provisional en formato E.164 sin "+" (sujeto a verificación pre-lanzamiento) */
    whatsappNumber: string;
    whatsappDisplay: string;
    whatsappIsProvisional: boolean;
    /** Correo profesional definitivo (vacío si aún no está verificado) */
    email: string;
    /** Endpoint HTTPS real para recepción del formulario */
    formEndpoint: string;
  };
  seo: {
    /** Dominio definitivo con https:// y sin barra final. Vacío mientras se use Vercel temporal. */
    canonicalOrigin: string;
    /** true únicamente cuando el sitio corra bajo dominio definitivo */
    allowIndexing: boolean;
  };
  /**
   * Escalabilidad futura: habilita secciones de productos propios / SaaS
   * cuando existan productos publicados sin alterar la arquitectura base.
   */
  features: {
    enableOwnProductsCatalog: boolean;
  };
}

function readEnv(key: string): string {
  try {
    const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> })?.env;
    const value = metaEnv?.[key];
    return typeof value === 'string' ? value.trim() : '';
  } catch {
    return '';
  }
}

function sanitizeOrigin(rawUrl: string): string {
  if (!rawUrl) return '';
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    return parsed.origin.replace(/\/+$/, '');
  } catch {
    return '';
  }
}

function sanitizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  return digits || '5491150977425';
}

const configuredWhatsapp = readEnv('VITE_WHATSAPP_NUMBER');
const configuredWhatsappDisplay = readEnv('VITE_WHATSAPP_DISPLAY');
const configuredEmail = readEnv('VITE_CONTACT_EMAIL');
const configuredFormEndpoint = readEnv('VITE_FORM_ENDPOINT');
const configuredSiteUrl = sanitizeOrigin(readEnv('VITE_SITE_URL'));
const configuredIndexing = readEnv('VITE_ALLOW_INDEXING').toLowerCase() === 'true';

export const siteConfig: SiteConfig = {
  brandName: 'Vértice Web Studio',
  regionLabel: {
    es: 'Argentina y Latinoamérica · Trabajo remoto internacional',
    en: 'Argentina & Latin America · International remote delivery',
  },
  contact: {
    whatsappNumber: sanitizeWhatsappNumber(configuredWhatsapp),
    whatsappDisplay: configuredWhatsappDisplay || '+54 9 11 5097-7425',
    whatsappIsProvisional: !configuredWhatsapp,
    email: configuredEmail,
    formEndpoint: configuredFormEndpoint,
  },
  seo: {
    canonicalOrigin: configuredSiteUrl,
    // Solo permitir indexación si el usuario habilita explícitamente VITE_ALLOW_INDEXING y existe un dominio definitivo.
    allowIndexing: configuredIndexing && Boolean(configuredSiteUrl),
  },
  features: {
    enableOwnProductsCatalog: false,
  },
};
