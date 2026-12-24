export type Language = 'es' | 'en';
export type Theme = 'dark' | 'light';

/** Las 4 áreas principales de negocio de Vértice Web Studio */
export type ServiceAreaId = 'web' | 'systems' | 'automation' | 'digitalization';

/** Identificadores únicos de los 20 servicios comerciales individuales */
export type ServiceId =
  // Categoría 1: Desarrollo Web y E-commerce
  | 'landing-pages'
  | 'web-corporativa'
  | 'ecommerce'
  | 'rediseno-web'
  | 'mantenimiento-web'
  // Categoría 2: Sistemas y Aplicaciones
  | 'sistemas-gestion'
  | 'crm'
  | 'turnos-reservas'
  | 'aplicaciones-web'
  | 'plataformas-mvp'
  // Categoría 3: Automatización e IA
  | 'automatizacion-procesos'
  | 'chatbots'
  | 'asistentes-ia'
  | 'integraciones'
  | 'procesamiento-documental'
  // Categoría 4: Digitalización Empresarial e Industrial
  | 'gestion-documental'
  | 'control-vencimientos'
  | 'mantenimiento-industrial'
  | 'procesos-operativos'
  | 'dashboards';

/** Formatos específicos del simulador orientativo de desarrollo web */
export type WebTierId = 'basic' | 'multipage' | 'ecommerce';

/** Clasificación obligatoria y transparente del portfolio */
export type ProjectKind = 'real' | 'conceptual';

export type PortfolioFilterId = 'all' | 'real' | 'conceptual';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface LocalizedList {
  es: string[];
  en: string[];
}

export interface ServiceAreaItem {
  id: ServiceAreaId;
  index: string;
  shortTitle: string;
  title: string;
  summary: string;
  problemSolved: string;
  benefits: string[];
  examples: string[];
  ctaLabel: string;
  hasCalculator: boolean;
  /** Etiqueta de modelo actual: servicio a medida (preparado para futuros productos propios) */
  engagementModel: string;
}

export interface WebFormatComparisonRow {
  feature: string;
  basic: string;
  multipage: string;
  ecommerce: string;
}

export interface PortfolioProject {
  id: string;
  /** Clasificación única centralizada: 'real' o 'conceptual' */
  kind: ProjectKind;
  serviceArea: ServiceAreaId;
  webFormat?: WebTierId;
  title: string;
  industry: string;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  imageObjectPosition?: string;
  liveUrl?: string;
  summary: string;
  context: string;
  implementation: string[];
  stack: string[];
}

export interface MethodologyStep {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  details: string;
  deliverable: string;
}

export interface FaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
  /** Indica si la política comercial se acuerda por proyecto / editable */
  isFlexiblePolicy?: boolean;
}

export type CalculatorPreviewKey =
  | WebTierId
  | 'cms'
  | 'seo_pro'
  | 'multilingual'
  | 'crm_sync'
  | 'booking'
  | 'extra_gateway'
  | 'timeline_standard'
  | 'timeline_express';

export interface CalculatorTierConfig {
  id: WebTierId;
  name: string;
  shortName: string;
  description: string;
  basePriceUsd: number;
  standardTimeline: string;
  expressTimeline: string;
  expressPriceUsd: number;
}

export interface CalculatorAddonOption {
  id: Exclude<CalculatorPreviewKey, WebTierId | 'timeline_standard' | 'timeline_express'>;
  name: string;
  description: string;
  priceUsd: number;
  applicableTiers: WebTierId[];
}

export interface CalculatorPreviewMeta {
  key: CalculatorPreviewKey;
  title: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
}

export interface QuoteConfig {
  tier: WebTierId;
  addons: string[];
  isExpress: boolean;
}

export type ContactServiceOption = ServiceAreaId | 'multiple' | 'undecided' | 'other';

export type ContactSpecificServiceOption =
  | ServiceId
  | 'multiple'
  | 'unsure'
  | 'other'
  | '';

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: ContactServiceOption;
  specificService?: ContactSpecificServiceOption;
  budget: string;
  message: string;
}

/**
 * Escalabilidad futura: contrato base para productos propios o SaaS
 * que Vértice Web Studio comercialice por suscripción más adelante.
 */
export interface FutureDigitalProduct {
  id: string;
  name: string;
  category: ServiceAreaId;
  status: 'planned' | 'beta' | 'available';
  summary: string;
}

/* ============================================================================
 * FASE 6 — ARQUITECTURA MULTIPÁGINA Y CATÁLOGO CENTRALIZADO DE 20 SERVICIOS
 * ============================================================================ */

export type ServiceIconName =
  | 'layout'
  | 'building'
  | 'shopping-bag'
  | 'refresh-cw'
  | 'shield-check'
  | 'layers'
  | 'users'
  | 'calendar'
  | 'smartphone'
  | 'rocket'
  | 'workflow'
  | 'message-square'
  | 'sparkles'
  | 'plug'
  | 'file-scan'
  | 'folder-kanban'
  | 'bell-ring'
  | 'wrench'
  | 'clipboard-check'
  | 'bar-chart';

export type PricingModelType = 'calculator' | 'custom-diagnosis' | 'recurring-optional';

export interface SolutionCategoryDefinition {
  id: ServiceAreaId;
  order: string;
  slug: LocalizedText;
  icon: ServiceIconName;
  name: LocalizedText;
  shortName: LocalizedText;
  tagline: LocalizedText;
  heroTitle: LocalizedText;
  heroDescription: LocalizedText;
  overview: LocalizedText;
  whenToChoose: LocalizedList;
  ctaLabel: LocalizedText;
  seo: {
    title: LocalizedText;
    description: LocalizedText;
  };
}

export interface SolutionUseCase {
  sector: LocalizedText;
  application: LocalizedText;
}

export interface SolutionWorkflowStep {
  title: LocalizedText;
  description: LocalizedText;
}

export interface SolutionFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface SolutionServiceDefinition {
  id: ServiceId;
  number: string;
  categoryId: ServiceAreaId;
  slug: LocalizedText;
  icon: ServiceIconName;
  name: LocalizedText;
  shortName: LocalizedText;
  shortDescription: LocalizedText;
  primaryBenefit: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  heroDescription: LocalizedText;
  ctaPrimary: LocalizedText;
  ctaSecondary: LocalizedText;
  problems: LocalizedList;
  solution: {
    whatWeBuild: LocalizedText;
    howItWorks: LocalizedText;
    processesImproved: LocalizedText;
    businessAdaptation: LocalizedText;
    clientInputs: LocalizedText;
    limitations: LocalizedText;
  };
  /** Diferenciación explícita respecto a servicios cercanos */
  differentiationNote: LocalizedText;
  features: {
    core: LocalizedList;
    optional: LocalizedList;
    integrations: LocalizedList;
    externalRequirements: LocalizedList;
  };
  demoType: ServiceId;
  demoCaption: LocalizedText;
  useCases: SolutionUseCase[];
  benefits: LocalizedList;
  workflow: SolutionWorkflowStep[];
  pricingModel: PricingModelType;
  calculatorTier?: WebTierId;
  investmentNote: LocalizedText;
  faq: SolutionFaqItem[];
  relatedServices: ServiceId[];
  finalCtaTitle: LocalizedText;
  finalCtaDescription: LocalizedText;
  finalCtaButton: LocalizedText;
  /** Nota de responsabilidad opcional (ej. software administrativo vs. seguridad industrial) */
  scopeDisclaimer?: LocalizedText;
  seo: {
    title: LocalizedText;
    description: LocalizedText;
  };
}

export type ParsedRoute =
  | { page: 'home'; lang: Language }
  | { page: 'solutions'; lang: Language }
  | { page: 'category'; lang: Language; categoryId: ServiceAreaId }
  | { page: 'service'; lang: Language; categoryId: ServiceAreaId; serviceId: ServiceId }
  | { page: 'calculator'; lang: Language }
  | { page: 'contact'; lang: Language }
  | { page: 'not-found'; lang: Language; pathname: string };
