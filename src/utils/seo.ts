import { Language, ParsedRoute } from '../types';
import { SiteConfig } from '../config/siteConfig';
import { translate } from '../i18n/translations';
import { getCategoryById, getServiceById } from '../data/solutions/index';
import { buildBreadcrumbsForRoute, getPathForRoute } from './router';

export interface SeoAlternateLink {
  hreflang: 'es' | 'en' | 'x-default';
  href: string;
}

export interface ResolvedSeoMetadata {
  lang: Language;
  title: string;
  description: string;
  robots: 'index, follow' | 'noindex, nofollow';
  canonicalUrl: string | null;
  alternates: SeoAlternateLink[];
  ogLocale: 'es_AR' | 'en_US';
  jsonLd: Record<string, unknown>;
}

function buildAbsoluteUrl(origin: string, pathname: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  if (pathname === '/') return `${cleanOrigin}/`;
  return `${cleanOrigin}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

/**
 * Compatibilidad directa con la vista principal (Home).
 */
export function buildSeoMetadata(lang: Language, config: SiteConfig): ResolvedSeoMetadata {
  return buildRouteSeoMetadata({ page: 'home', lang }, lang, config);
}

/**
 * Resuelve metadatos SEO únicos por ruta sin inventar dominios canónicos ni emitir
 * señales contradictorias en dominios temporales (*.vercel.app).
 * Incluye hreflang real (ES / EN / x-default) y Schema.org Service + BreadcrumbList.
 */
export function buildRouteSeoMetadata(
  route: ParsedRoute,
  lang: Language,
  config: SiteConfig
): ResolvedSeoMetadata {
  const hasCanonical = Boolean(config.seo.canonicalOrigin);
  const isIndexableRoute = route.page !== 'not-found';
  const robots: 'index, follow' | 'noindex, nofollow' =
    config.seo.allowIndexing && hasCanonical && isIndexableRoute
      ? 'index, follow'
      : 'noindex, nofollow';

  const currentPath = getPathForRoute(route, lang);
  const canonicalUrl =
    hasCanonical && isIndexableRoute
      ? buildAbsoluteUrl(config.seo.canonicalOrigin, currentPath)
      : null;

  const alternates: SeoAlternateLink[] =
    hasCanonical && isIndexableRoute
      ? [
          {
            hreflang: 'es',
            href: buildAbsoluteUrl(config.seo.canonicalOrigin, getPathForRoute(route, 'es')),
          },
          {
            hreflang: 'en',
            href: buildAbsoluteUrl(config.seo.canonicalOrigin, getPathForRoute(route, 'en')),
          },
          {
            hreflang: 'x-default',
            href: buildAbsoluteUrl(config.seo.canonicalOrigin, getPathForRoute(route, 'es')),
          },
        ]
      : [];

  let title = translate(lang, 'seo_title');
  let description = translate(lang, 'seo_description');

  const providerOrg: Record<string, unknown> = {
    '@type': 'ProfessionalService',
    name: config.brandName,
    areaServed: ['AR', 'LATAM'],
  };
  if (hasCanonical) {
    providerOrg.url = buildAbsoluteUrl(config.seo.canonicalOrigin, '/');
  }
  if (config.contact.email) {
    providerOrg.email = config.contact.email;
  }

  let jsonLd: Record<string, unknown> = {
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

  const buildBreadcrumbGraph = (): Record<string, unknown> | null => {
    if (route.page === 'home' || route.page === 'not-found') return null;
    const crumbs = buildBreadcrumbsForRoute(route, lang);
    return {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((item, idx) => {
        const entry: Record<string, unknown> = {
          '@type': 'ListItem',
          position: idx + 1,
          name: item.label,
        };
        if (hasCanonical) {
          entry.item = buildAbsoluteUrl(
            config.seo.canonicalOrigin,
            item.href ?? currentPath
          );
        }
        return entry;
      }),
    };
  };

  if (route.page === 'solutions') {
    title =
      lang === 'en'
        ? 'Digital & Technology Solutions Catalog | Vértice Web Studio'
        : 'Soluciones Tecnológicas y Servicios a Medida | Vértice Web Studio';
    description =
      lang === 'en'
        ? 'Explore our 20 specialized services across Web Development, Business Systems, Automation & AI, and Industrial Digitalization.'
        : 'Explorá nuestras 20 soluciones especializadas en Desarrollo Web, Sistemas a Medida, Automatización con IA y Digitalización Empresarial e Industrial.';

    const breadcrumbNode = buildBreadcrumbGraph();
    jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: title,
          description,
          ...(canonicalUrl ? { url: canonicalUrl } : {}),
        },
        ...(breadcrumbNode ? [breadcrumbNode] : []),
      ],
    };
  } else if (route.page === 'category') {
    const cat = getCategoryById(route.categoryId);
    title = cat.seo.title[lang];
    description = cat.seo.description[lang];
    const breadcrumbNode = buildBreadcrumbGraph();
    jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: cat.name[lang],
          description,
          serviceType: cat.name[lang],
          provider: providerOrg,
          areaServed: ['AR', 'LATAM'],
          ...(canonicalUrl ? { url: canonicalUrl } : {}),
        },
        ...(breadcrumbNode ? [breadcrumbNode] : []),
      ],
    };
  } else if (route.page === 'service') {
    const svc = getServiceById(route.serviceId);
    const cat = getCategoryById(route.categoryId);
    title = svc.seo.title[lang];
    description = svc.seo.description[lang];
    const breadcrumbNode = buildBreadcrumbGraph();
    jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: svc.name[lang],
          description,
          category: cat.name[lang],
          serviceType: svc.name[lang],
          provider: providerOrg,
          areaServed: ['AR', 'LATAM'],
          ...(canonicalUrl ? { url: canonicalUrl } : {}),
        },
        ...(breadcrumbNode ? [breadcrumbNode] : []),
      ],
    };
  } else if (route.page === 'calculator') {
    title =
      lang === 'en'
        ? 'Interactive Web Project Estimator | Vértice Web Studio'
        : 'Cotizador Web Interactivo Orientativo | Vértice Web Studio';
    description =
      lang === 'en'
        ? 'Estimate an indicative reference in USD for landing pages, corporate websites, and custom e-commerce projects.'
        : 'Estimá una referencia orientativa en USD para landing pages, sitios web corporativos y tiendas online a medida.';
    const breadcrumbNode = buildBreadcrumbGraph();
    jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: title,
          description,
          applicationCategory: 'BusinessApplication',
          ...(canonicalUrl ? { url: canonicalUrl } : {}),
        },
        ...(breadcrumbNode ? [breadcrumbNode] : []),
      ],
    };
  } else if (route.page === 'contact') {
    title =
      lang === 'en'
        ? 'Contact & Project Discovery | Vértice Web Studio'
        : 'Contacto y Diagnóstico Inicial | Vértice Web Studio';
    description =
      lang === 'en'
        ? 'Tell us about your website, business system, automation, or digitalization project and request a tailored proposal.'
        : 'Contanos sobre tu proyecto web, sistema interno, automatización o digitalización empresarial para coordinar un diagnóstico inicial.';
    const breadcrumbNode = buildBreadcrumbGraph();
    jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          name: title,
          description,
          ...(canonicalUrl ? { url: canonicalUrl } : {}),
        },
        ...(breadcrumbNode ? [breadcrumbNode] : []),
      ],
    };
  } else if (route.page === 'not-found') {
    title =
      lang === 'en'
        ? 'Page Not Found | Vértice Web Studio'
        : 'Página no encontrada | Vértice Web Studio';
    description =
      lang === 'en'
        ? 'The requested URL does not exist. Browse our solutions catalog or return to the homepage.'
        : 'La dirección solicitada no existe. Explorá nuestras soluciones o volvé al inicio de Vértice Web Studio.';
  }

  return {
    lang,
    title,
    description,
    robots,
    canonicalUrl,
    alternates,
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

  // Sync hreflang alternate links strictly when a canonical domain is active
  document
    .querySelectorAll('link[rel="alternate"][data-vertice-hreflang="true"]')
    .forEach((node) => node.remove());

  for (const alt of meta.alternates) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = alt.hreflang;
    link.href = alt.href;
    link.setAttribute('data-vertice-hreflang', 'true');
    document.head.appendChild(link);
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
