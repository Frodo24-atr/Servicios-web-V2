import {
  ContactServiceOption,
  ContactSpecificServiceOption,
  Language,
  ParsedRoute,
} from '../types';
import {
  ALL_SOLUTIONS,
  getCalculatorPath,
  getCategoryById,
  getCategoryBySlug,
  getCategoryPath,
  getContactPath,
  getHomePath,
  getServiceById,
  getServiceBySlugs,
  getServicePath,
  getSolutionsHubPath,
  isValidCategoryId,
  isValidServiceId,
  SOLUTION_CATEGORIES,
} from '../data/solutions/index';

export interface BreadcrumbItem {
  label: string;
  href: string | null;
}

export interface StaticRouteEntry {
  pathname: string;
  route: ParsedRoute;
}

function normalizePathname(rawPath: string): string {
  const withoutHash = rawPath.split('#')[0];
  const withoutQuery = withoutHash.split('?')[0];
  if (!withoutQuery || withoutQuery === '/') return '/';
  const clean = withoutQuery.replace(/\/+$/, '');
  return clean.startsWith('/') ? clean : `/${clean}`;
}

export function detectLanguageFromPathname(pathname: string): Language | null {
  const clean = normalizePathname(pathname);
  if (clean === '/en' || clean.startsWith('/en/')) return 'en';
  if (
    clean === '/soluciones' ||
    clean.startsWith('/soluciones/') ||
    clean === '/cotizador' ||
    clean === '/contacto'
  ) {
    return 'es';
  }
  return null;
}

/**
 * Parsea cualquier URL de Vértice Web Studio en ES (/) o EN (/en)
 * hacia una estructura tipada y determinista.
 */
export function parseRoute(pathname: string, fallbackLang: Language = 'es'): ParsedRoute {
  const clean = normalizePathname(pathname);

  if (clean === '/') {
    return { page: 'home', lang: fallbackLang };
  }

  if (clean === '/en') {
    return { page: 'home', lang: 'en' };
  }

  // English routes (/en/...)
  if (clean.startsWith('/en/')) {
    const rest = clean.slice('/en/'.length);
    const segments = rest.split('/').filter(Boolean);

    if (segments.length === 1) {
      if (segments[0] === 'solutions') return { page: 'solutions', lang: 'en' };
      if (segments[0] === 'calculator') return { page: 'calculator', lang: 'en' };
      if (segments[0] === 'contact') return { page: 'contact', lang: 'en' };
    }

    if (segments[0] === 'solutions' && segments.length === 2) {
      const cat = getCategoryBySlug(segments[1], 'en');
      if (cat) return { page: 'category', lang: 'en', categoryId: cat.id };
    }

    if (segments[0] === 'solutions' && segments.length === 3) {
      const svc = getServiceBySlugs(segments[1], segments[2], 'en');
      if (svc) {
        return { page: 'service', lang: 'en', categoryId: svc.categoryId, serviceId: svc.id };
      }
    }

    return { page: 'not-found', lang: 'en', pathname: clean };
  }

  // Spanish routes (/soluciones, /cotizador, /contacto)
  const segments = clean.slice(1).split('/').filter(Boolean);

  if (segments.length === 1) {
    if (segments[0] === 'soluciones') return { page: 'solutions', lang: 'es' };
    if (segments[0] === 'cotizador') return { page: 'calculator', lang: 'es' };
    if (segments[0] === 'contacto') return { page: 'contact', lang: 'es' };
  }

  if (segments[0] === 'soluciones' && segments.length === 2) {
    const cat = getCategoryBySlug(segments[1], 'es');
    if (cat) return { page: 'category', lang: 'es', categoryId: cat.id };
  }

  if (segments[0] === 'soluciones' && segments.length === 3) {
    const svc = getServiceBySlugs(segments[1], segments[2], 'es');
    if (svc) {
      return { page: 'service', lang: 'es', categoryId: svc.categoryId, serviceId: svc.id };
    }
  }

  return { page: 'not-found', lang: fallbackLang, pathname: clean };
}

/**
 * Devuelve la ruta equivalente exacta para el idioma destino (preservando search/hash si se pasa).
 */
export function getPathForRoute(route: ParsedRoute, targetLang: Language): string {
  switch (route.page) {
    case 'home':
      return getHomePath(targetLang);
    case 'solutions':
      return getSolutionsHubPath(targetLang);
    case 'category':
      return getCategoryPath(route.categoryId, targetLang);
    case 'service':
      return getServicePath(route.serviceId, targetLang);
    case 'calculator':
      return getCalculatorPath(targetLang);
    case 'contact':
      return getContactPath(targetLang);
    case 'not-found':
      return getHomePath(targetLang);
  }
}

export function getAlternatePathForLanguage(
  currentPathname: string,
  targetLang: Language,
  search = '',
  hash = ''
): string {
  const parsed = parseRoute(currentPathname, targetLang);
  const nextPath = getPathForRoute(parsed, targetLang);
  return `${nextPath}${search}${hash}`;
}

export function buildBreadcrumbsForRoute(route: ParsedRoute, lang: Language): BreadcrumbItem[] {
  const homeLabel = lang === 'en' ? 'Home' : 'Inicio';
  const solutionsLabel = lang === 'en' ? 'Solutions' : 'Soluciones';

  switch (route.page) {
    case 'solutions':
      return [
        { label: homeLabel, href: getHomePath(lang) },
        { label: solutionsLabel, href: null },
      ];
    case 'category': {
      const cat = getCategoryById(route.categoryId);
      return [
        { label: homeLabel, href: getHomePath(lang) },
        { label: solutionsLabel, href: getSolutionsHubPath(lang) },
        { label: cat.shortName[lang], href: null },
      ];
    }
    case 'service': {
      const cat = getCategoryById(route.categoryId);
      const svc = getServiceById(route.serviceId);
      return [
        { label: homeLabel, href: getHomePath(lang) },
        { label: solutionsLabel, href: getSolutionsHubPath(lang) },
        { label: cat.shortName[lang], href: getCategoryPath(cat.id, lang) },
        { label: svc.shortName[lang], href: null },
      ];
    }
    case 'calculator':
      return [
        { label: homeLabel, href: getHomePath(lang) },
        { label: lang === 'en' ? 'Web Estimator' : 'Cotizador Web', href: null },
      ];
    case 'contact':
      return [
        { label: homeLabel, href: getHomePath(lang) },
        { label: lang === 'en' ? 'Contact' : 'Contacto', href: null },
      ];
    default:
      return [{ label: homeLabel, href: getHomePath(lang) }];
  }
}

export interface ParsedContactQuery {
  area?: ContactServiceOption;
  specificService?: ContactSpecificServiceOption;
}

const GENERAL_AREA_OPTIONS = new Set<string>(['multiple', 'undecided', 'other']);
const GENERAL_SPECIFIC_OPTIONS = new Set<string>(['multiple', 'unsure', 'other']);

export function parseContactQuery(search: string): ParsedContactQuery {
  if (!search) return {};
  const params = new URLSearchParams(search);
  const rawArea = params.get('area')?.trim() ?? '';
  const rawService = params.get('service')?.trim() ?? '';

  const result: ParsedContactQuery = {};

  if (isValidServiceId(rawService)) {
    const svc = getServiceById(rawService);
    result.area = svc.categoryId;
    result.specificService = svc.id;
    return result;
  }

  if (isValidCategoryId(rawArea) || GENERAL_AREA_OPTIONS.has(rawArea)) {
    result.area = rawArea as ContactServiceOption;
  }

  if (GENERAL_SPECIFIC_OPTIONS.has(rawService)) {
    result.specificService = rawService as ContactSpecificServiceOption;
  }

  return result;
}

/**
 * Listado completo de todas las rutas estáticas válidas (ES + EN) para
 * generación de HTML de metadatos post-build, sitemap y testing automatizado.
 */
export function getAllStaticRoutes(): StaticRouteEntry[] {
  const entries: StaticRouteEntry[] = [];
  const langs: Language[] = ['es', 'en'];

  for (const lang of langs) {
    entries.push({
      pathname: getHomePath(lang),
      route: { page: 'home', lang },
    });
    entries.push({
      pathname: getSolutionsHubPath(lang),
      route: { page: 'solutions', lang },
    });

    for (const category of SOLUTION_CATEGORIES) {
      entries.push({
        pathname: getCategoryPath(category.id, lang),
        route: { page: 'category', lang, categoryId: category.id },
      });
    }

    for (const service of ALL_SOLUTIONS) {
      entries.push({
        pathname: getServicePath(service.id, lang),
        route: {
          page: 'service',
          lang,
          categoryId: service.categoryId,
          serviceId: service.id,
        },
      });
    }

    entries.push({
      pathname: getCalculatorPath(lang),
      route: { page: 'calculator', lang },
    });
    entries.push({
      pathname: getContactPath(lang),
      route: { page: 'contact', lang },
    });
  }

  return entries;
}
