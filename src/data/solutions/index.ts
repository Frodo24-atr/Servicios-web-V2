import {
  Language,
  ServiceAreaId,
  ServiceId,
  SolutionCategoryDefinition,
  SolutionServiceDefinition,
} from '../../types';
import { SOLUTION_CATEGORIES } from './categories';
import { WEB_SERVICES } from './webServices';
import { SYSTEMS_SERVICES } from './systemsServices';
import { AUTOMATION_SERVICES } from './automationServices';
import { DIGITALIZATION_SERVICES } from './digitalizationServices';

export { SOLUTION_CATEGORIES };

/**
 * Fuente única centralizada de los 20 servicios comerciales individuales
 * de Vértice Web Studio, alimentando Home, Megamenú, Páginas de categoría,
 * Páginas individuales, Footer, Formulario de contacto, SEO y Sitemap.
 */
export const ALL_SOLUTIONS: SolutionServiceDefinition[] = [
  ...WEB_SERVICES,
  ...SYSTEMS_SERVICES,
  ...AUTOMATION_SERVICES,
  ...DIGITALIZATION_SERVICES,
];

const CATEGORY_MAP = new Map<ServiceAreaId, SolutionCategoryDefinition>(
  SOLUTION_CATEGORIES.map((cat) => [cat.id, cat])
);

const SERVICE_MAP = new Map<ServiceId, SolutionServiceDefinition>(
  ALL_SOLUTIONS.map((svc) => [svc.id, svc])
);

export function getCategoryById(id: ServiceAreaId): SolutionCategoryDefinition {
  const match = CATEGORY_MAP.get(id);
  if (!match) {
    throw new Error(`Unknown solution category id: ${id}`);
  }
  return match;
}

export function getCategoryBySlug(
  slug: string,
  lang: Language
): SolutionCategoryDefinition | undefined {
  return SOLUTION_CATEGORIES.find((cat) => cat.slug[lang] === slug);
}

export function getServiceById(id: ServiceId): SolutionServiceDefinition {
  const match = SERVICE_MAP.get(id);
  if (!match) {
    throw new Error(`Unknown service id: ${id}`);
  }
  return match;
}

export function isValidServiceId(value: unknown): value is ServiceId {
  return typeof value === 'string' && SERVICE_MAP.has(value as ServiceId);
}

export function isValidCategoryId(value: unknown): value is ServiceAreaId {
  return typeof value === 'string' && CATEGORY_MAP.has(value as ServiceAreaId);
}

export function getServicesByCategory(categoryId: ServiceAreaId): SolutionServiceDefinition[] {
  return ALL_SOLUTIONS.filter((svc) => svc.categoryId === categoryId);
}

export function getServiceBySlugs(
  categorySlug: string,
  serviceSlug: string,
  lang: Language
): SolutionServiceDefinition | undefined {
  const category = getCategoryBySlug(categorySlug, lang);
  if (!category) return undefined;
  return ALL_SOLUTIONS.find(
    (svc) => svc.categoryId === category.id && svc.slug[lang] === serviceSlug
  );
}

export function getRelatedSolutions(service: SolutionServiceDefinition): SolutionServiceDefinition[] {
  return service.relatedServices
    .map((id) => SERVICE_MAP.get(id))
    .filter((item): item is SolutionServiceDefinition => Boolean(item));
}

/** Construcción canónica de rutas internas en ES y EN */
export function getHomePath(lang: Language): string {
  return lang === 'en' ? '/en' : '/';
}

export function getSolutionsHubPath(lang: Language): string {
  return lang === 'en' ? '/en/solutions' : '/soluciones';
}

export function getCategoryPath(categoryId: ServiceAreaId, lang: Language): string {
  const cat = getCategoryById(categoryId);
  return lang === 'en' ? `/en/solutions/${cat.slug.en}` : `/soluciones/${cat.slug.es}`;
}

export function getServicePath(serviceId: ServiceId, lang: Language): string {
  const svc = getServiceById(serviceId);
  const cat = getCategoryById(svc.categoryId);
  return lang === 'en'
    ? `/en/solutions/${cat.slug.en}/${svc.slug.en}`
    : `/soluciones/${cat.slug.es}/${svc.slug.es}`;
}

export function getCalculatorPath(lang: Language, tier?: 'basic' | 'multipage' | 'ecommerce'): string {
  const base = lang === 'en' ? '/en/calculator' : '/cotizador';
  return tier ? `${base}?tier=${tier}` : base;
}

export function getContactPath(
  lang: Language,
  params?: { area?: string; service?: string }
): string {
  const base = lang === 'en' ? '/en/contact' : '/contacto';
  if (!params?.area && !params?.service) return base;
  const search = new URLSearchParams();
  if (params.area) search.set('area', params.area);
  if (params.service) search.set('service', params.service);
  return `${base}?${search.toString()}`;
}
