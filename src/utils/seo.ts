import { Language } from '../types';
import { SiteConfig } from '../config/siteConfig';
import { translate } from '../i18n/translations';

export interface ResolvedSeoMetadata {
  lang: Language;
  title: string;
  description: string;
  robots: 'index, follow' | 'noindex, nofollow';
  canonicalUrl: string | null;
  ogLocale: 'es_AR' | 'en_US';
  jsonLd: Record<string, unknown>;
}

/**
 * Resuelve metadatos SEO sin inventar dominios canónicos ni emitir
 * señales contradictorias en dominios temporales (*.vercel.app).
 */
export function buildSeoMetadata(lang: Language, config: SiteConfig): ResolvedSeoMetadata {
  const title = translate(lang, 'seo_title');
  const description = translate(lang, 'seo_description');
  const hasCanonical = Boolean(config.seo.canonicalOrigin);
  const robots: 'index, follow' | 'noindex, nofollow' =
    config.seo.allowIndexing && hasCanonical ? 'index, follow' : 'noindex, nofollow';

  const canonicalUrl = hasCanonical ? `${config.seo.canonicalOrigin}/` : null;

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: config.brandName,
    description,
    areaServed: ['AR', 'LATAM'],
    serviceType: [
      'Desarrollo Web y E-commerce',
      'Sistemas y Aplicaciones Personalizadas',
      'Automatización e Inteligencia Artificial',
      'Digitalización Empresarial',
    ],
  };

  if (canonicalUrl) {
    jsonLd.url = canonicalUrl;
  }

  if (config.contact.email) {
    jsonLd.email = config.contact.email;
  }

  return {
    lang,
    title,
    description,
    robots,
    canonicalUrl,
    ogLocale: lang === 'en' ? 'en_US' : 'es_AR',
    jsonLd,
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applySeoToDocument(meta: ResolvedSeoMetadata): void {
  if (typeof document === 'undefined') return;

  document.documentElement.lang = meta.lang;
  document.title = meta.title;

  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'robots', meta.robots);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:locale', meta.ogLocale);
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);

  const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const existingOgUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');

  if (meta.canonicalUrl) {
    if (existingCanonical) {
      existingCanonical.href = meta.canonicalUrl;
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = meta.canonicalUrl;
      document.head.appendChild(link);
    }
    upsertMeta('property', 'og:url', meta.canonicalUrl);
  } else {
    existingCanonical?.remove();
    existingOgUrl?.remove();
  }

  const scriptId = 'vertice-schema-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(meta.jsonLd);
}
