import {
  CalculatorPreviewKey,
  Language,
  QuoteConfig,
  WebTierId,
} from '../types';
import { getCalculatorAddons, getCalculatorTiers } from '../data/calculatorData';

export const QUOTE_STORAGE_KEY = 'vertice-web-quote-v2';

export const DEFAULT_QUOTE_CONFIG: QuoteConfig = {
  tier: 'basic',
  addons: [],
  isExpress: false,
};

const VALID_TIERS: readonly WebTierId[] = ['basic', 'multipage', 'ecommerce'];

export function isValidWebTier(value: unknown): value is WebTierId {
  return typeof value === 'string' && (VALID_TIERS as readonly string[]).includes(value);
}

export function sanitizeAddonsForTier(tier: WebTierId, addonIds: readonly string[]): string[] {
  const validIds = new Set<string>(
    getCalculatorAddons('es')
      .filter((addon) => addon.applicableTiers.includes(tier))
      .map((addon) => addon.id)
  );
  const seen = new Set<string>();
  const result: string[] = [];
  for (const id of addonIds) {
    if (validIds.has(id) && !seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  return result;
}

export function normalizeQuoteConfig(raw: Partial<QuoteConfig> | null | undefined): QuoteConfig {
  const tier: WebTierId = isValidWebTier(raw?.tier) ? raw.tier : DEFAULT_QUOTE_CONFIG.tier;
  const addons = Array.isArray(raw?.addons) ? sanitizeAddonsForTier(tier, raw.addons) : [];
  const isExpress = Boolean(raw?.isExpress);
  return { tier, addons, isExpress };
}

export function isDefaultQuoteConfig(config: QuoteConfig): boolean {
  return (
    config.tier === DEFAULT_QUOTE_CONFIG.tier &&
    config.addons.length === 0 &&
    config.isExpress === DEFAULT_QUOTE_CONFIG.isExpress
  );
}

export interface QuoteBreakdown {
  basePriceUsd: number;
  addonsPriceUsd: number;
  expressPriceUsd: number;
  totalUsd: number;
  timelineLabel: string;
}

export function calculateQuoteBreakdown(config: QuoteConfig, lang: Language): QuoteBreakdown {
  const tiers = getCalculatorTiers(lang);
  const addons = getCalculatorAddons(lang);
  const tierConfig = tiers[config.tier];
  const validAddons = sanitizeAddonsForTier(config.tier, config.addons);

  const addonsPriceUsd = validAddons.reduce((sum, id) => {
    const match = addons.find((a) => a.id === id);
    return sum + (match ? match.priceUsd : 0);
  }, 0);

  const expressPriceUsd = config.isExpress ? tierConfig.expressPriceUsd : 0;
  const totalUsd = tierConfig.basePriceUsd + addonsPriceUsd + expressPriceUsd;
  const timelineLabel = config.isExpress
    ? tierConfig.expressTimeline
    : tierConfig.standardTimeline;

  return {
    basePriceUsd: tierConfig.basePriceUsd,
    addonsPriceUsd,
    expressPriceUsd,
    totalUsd,
    timelineLabel,
  };
}

export function parseQuoteFromSearch(search: string): QuoteConfig | null {
  if (!search) return null;
  const params = new URLSearchParams(search);
  const tierParam = params.get('tier');
  if (!isValidWebTier(tierParam)) return null;

  const addonsParam = params.get('addons');
  const addonsList = addonsParam
    ? addonsParam
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  const expressParam = params.get('express');

  return normalizeQuoteConfig({
    tier: tierParam,
    addons: addonsList,
    isExpress: expressParam === '1' || expressParam === 'true',
  });
}

export function buildShareableQuoteUrl(
  config: QuoteConfig,
  origin: string,
  pathname: string
): string {
  const normalized = normalizeQuoteConfig(config);
  const params = new URLSearchParams();
  params.set('tier', normalized.tier);
  if (normalized.addons.length > 0) {
    params.set('addons', normalized.addons.join(','));
  }
  if (normalized.isExpress) {
    params.set('express', '1');
  }
  return `${origin}${pathname}?${params.toString()}#cotizador`;
}

export interface MinimalStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function resolveInitialQuote(
  search: string,
  storage?: MinimalStorage | null
): { config: QuoteConfig; source: 'url' | 'storage' | 'default' } {
  const fromUrl = parseQuoteFromSearch(search);
  if (fromUrl) {
    return { config: fromUrl, source: 'url' };
  }

  if (storage) {
    try {
      const raw = storage.getItem(QUOTE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<QuoteConfig>;
        return { config: normalizeQuoteConfig(parsed), source: 'storage' };
      }
    } catch {
      // Ignore malformed storage payload
    }
  }

  return { config: { ...DEFAULT_QUOTE_CONFIG }, source: 'default' };
}

export function saveQuoteToStorage(config: QuoteConfig, storage?: MinimalStorage | null): void {
  if (!storage) return;
  try {
    storage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(normalizeQuoteConfig(config)));
  } catch {
    // Ignore private mode / quota errors
  }
}

export function toggleAccordionPreview(
  current: CalculatorPreviewKey | null,
  target: CalculatorPreviewKey
): CalculatorPreviewKey | null {
  return current === target ? null : target;
}

export function reconcileExpandedPreview(
  current: CalculatorPreviewKey | null,
  validKeys: readonly CalculatorPreviewKey[]
): CalculatorPreviewKey | null {
  if (!current) return null;
  return validKeys.includes(current) ? current : null;
}

export function buildCalculatorWhatsAppUrl(
  config: QuoteConfig,
  lang: Language,
  whatsappNumber: string
): string {
  const normalized = normalizeQuoteConfig(config);
  const tiers = getCalculatorTiers(lang);
  const addons = getCalculatorAddons(lang);
  const tier = tiers[normalized.tier];
  const breakdown = calculateQuoteBreakdown(normalized, lang);
  const selectedAddonItems = normalized.addons
    .map((id) => addons.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  if (lang === 'en') {
    const addonsText =
      selectedAddonItems.length > 0
        ? selectedAddonItems.map((a) => `- ${a.name} (+$${a.priceUsd} USD)`).join('\n')
        : '- None selected';
    const message = [
      'Hello Vértice Web Studio, I generated an indicative web estimate on your site and would like to review it:',
      '',
      `Base format: ${tier.name} ($${tier.basePriceUsd} USD)`,
      'Modules:',
      addonsText,
      `Priority: ${normalized.isExpress ? `Priority (+$${tier.expressPriceUsd} USD)` : 'Standard'} (${breakdown.timelineLabel})`,
      `Indicative total: $${breakdown.totalUsd} USD (non-binding reference)`,
    ].join('\n');
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  const addonsText =
    selectedAddonItems.length > 0
      ? selectedAddonItems.map((a) => `- ${a.name} (+$${a.priceUsd} USD)`).join('\n')
      : '- Ninguno seleccionado';
  const message = [
    'Hola Vértice Web Studio, armé una estimación orientativa en su cotizador web y me gustaría conversarla:',
    '',
    `Formato base: ${tier.name} ($${tier.basePriceUsd} USD)`,
    'Módulos:',
    addonsText,
    `Prioridad: ${normalized.isExpress ? `Prioritaria (+$${tier.expressPriceUsd} USD)` : 'Estándar'} (${breakdown.timelineLabel})`,
    `Referencia orientativa total: $${breakdown.totalUsd} USD (no vinculante)`,
  ].join('\n');

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
