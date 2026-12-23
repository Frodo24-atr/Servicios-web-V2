export type Language = 'es' | 'en';
export type Theme = 'dark' | 'light';

/** Las 4 áreas principales de negocio de Vértice Web Studio */
export type ServiceAreaId = 'web' | 'systems' | 'automation' | 'digitalization';

/** Formatos específicos del simulador orientativo de desarrollo web */
export type WebTierId = 'basic' | 'multipage' | 'ecommerce';

/** Clasificación obligatoria y transparente del portfolio */
export type ProjectKind = 'real' | 'conceptual';

export type PortfolioFilterId = 'all' | 'real' | 'conceptual';

export interface LocalizedText {
  es: string;
  en: string;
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

export type ContactServiceOption = ServiceAreaId | 'undecided';

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: ContactServiceOption;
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
