import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildShareableQuoteUrl,
  calculateQuoteBreakdown,
  DEFAULT_QUOTE_CONFIG,
  parseQuoteFromSearch,
  resolveInitialQuote,
  sanitizeAddonsForTier,
  saveQuoteToStorage,
} from './quoteLogic.ts';
import {
  buildDirectMailtoUrl,
  buildDirectWhatsAppUrl,
  submitContactInquiry,
  validateContactForm,
} from './contactLogic.ts';
import { buildSeoMetadata } from './seo.ts';
import { getPortfolioProjects, splitPortfolioByKind } from '../data/portfolioData.ts';
import { getServiceAreas } from '../data/servicesData.ts';
import { getMethodologySteps } from '../data/methodologyData.ts';
import { getFaqItems } from '../data/faqData.ts';
import type { SiteConfig } from '../config/siteConfig.ts';

test('Portfolio data enforces strict classification: 1 real (The Candy House Pets) + 4 conceptual', () => {
  const esProjects = getPortfolioProjects('es');
  const { realProjects, conceptualProjects } = splitPortfolioByKind(esProjects);

  assert.equal(esProjects.length, 5);
  assert.equal(realProjects.length, 1);
  assert.equal(realProjects[0].id, 'the-candy-house-pets');
  assert.equal(conceptualProjects.length, 4);

  const conceptualIds = conceptualProjects.map((p) => p.id).sort();
  assert.deepEqual(conceptualIds, [
    'fierro-y-fuego',
    'kinetix-athletic-club',
    'valmont-propiedades',
    'veterinaria-san-anton',
  ]);
});

test('Domain catalogs satisfy required counts (4 service areas, 6 methodology steps, 10 FAQs)', () => {
  assert.equal(getServiceAreas('es').length, 4);
  assert.equal(getServiceAreas('en').length, 4);
  assert.equal(getMethodologySteps('es').length, 6);
  assert.equal(getMethodologySteps('en').length, 6);
  assert.equal(getFaqItems('es').length, 10);
  assert.equal(getFaqItems('en').length, 10);
});

test('Quote calculator filters incompatible addons and computes exact totals', () => {
  // cms is only for basic; extra_gateway is only for ecommerce
  assert.deepEqual(sanitizeAddonsForTier('basic', ['cms', 'extra_gateway', 'seo_pro']), [
    'cms',
    'seo_pro',
  ]);
  assert.deepEqual(sanitizeAddonsForTier('ecommerce', ['cms', 'extra_gateway', 'booking']), [
    'extra_gateway',
  ]);

  const breakdown = calculateQuoteBreakdown(
    { tier: 'multipage', addons: ['seo_pro', 'crm_sync', 'cms'], isExpress: true },
    'es'
  );
  // 890 base + 150 seo_pro + 120 crm_sync (cms ignored) + 240 express = 1400
  assert.equal(breakdown.basePriceUsd, 890);
  assert.equal(breakdown.addonsPriceUsd, 270);
  assert.equal(breakdown.expressPriceUsd, 240);
  assert.equal(breakdown.totalUsd, 1400);
});

test('Quote URL share link and storage persistence round-trip cleanly', () => {
  const config = { tier: 'ecommerce' as const, addons: ['seo_pro', 'extra_gateway'], isExpress: true };
  const url = buildShareableQuoteUrl(config, 'https://example.vercel.app', '/');
  const parsed = parseQuoteFromSearch(new URL(url).search);
  assert.deepEqual(parsed, config);

  const mem = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => {
      mem.set(k, v);
    },
  };
  saveQuoteToStorage(config, mockStorage);
  const resolvedFromStorage = resolveInitialQuote('', mockStorage);
  assert.equal(resolvedFromStorage.source, 'storage');
  assert.deepEqual(resolvedFromStorage.config, config);

  const fallbackDefault = resolveInitialQuote('', null);
  assert.equal(fallbackDefault.source, 'default');
  assert.deepEqual(fallbackDefault.config, DEFAULT_QUOTE_CONFIG);
});

test('Contact validation catches missing/invalid fields in ES and EN', () => {
  const errsEs = validateContactForm(
    { name: '', email: 'invalid', phone: '', service: 'web', budget: '', message: 'corto' },
    'es'
  );
  assert.ok(errsEs.name);
  assert.ok(errsEs.email);
  assert.ok(errsEs.message);

  const valid = validateContactForm(
    {
      name: 'Lucía Fernández',
      email: 'lucia@empresa.com',
      phone: '',
      service: 'automation',
      budget: 'USD 1000',
      message: 'Necesitamos automatizar la carga de consultas al CRM.',
    },
    'es'
  );
  assert.deepEqual(valid, {});
});

test('Contact submission never fakes success when unconfigured or failing, and succeeds on HTTP 200', async () => {
  const sampleData = {
    name: 'Diego Pérez',
    email: 'diego@pyme.com',
    phone: '+54 9 11 4444-5555',
    service: 'systems' as const,
    budget: '',
    message: 'Buscamos desarrollar un sistema interno de stock y pedidos.',
  };

  // Unconfigured endpoint -> honest 'unconfigured'
  const unconfigured = await submitContactInquiry(sampleData, 'es', '');
  assert.equal(unconfigured.status, 'unconfigured');

  // HTTP 500 -> honest 'error'
  const serverFail = await submitContactInquiry(
    sampleData,
    'es',
    'https://endpoint.test/submit',
    async () => ({ ok: false, status: 500 })
  );
  assert.equal(serverFail.status, 'error');

  // Endpoint returning JSON success: false -> honest 'error'
  const jsonReject = await submitContactInquiry(
    sampleData,
    'es',
    'https://endpoint.test/submit',
    async () => ({ ok: true, status: 200, json: async () => ({ success: false, message: 'Activate email' }) })
  );
  assert.equal(jsonReject.status, 'error');

  // Network exception -> honest 'error'
  const netFail = await submitContactInquiry(
    sampleData,
    'es',
    'https://endpoint.test/submit',
    async () => {
      throw new Error('Offline');
    }
  );
  assert.equal(netFail.status, 'error');

  // Valid HTTP 200 + success true -> 'success'
  const okResult = await submitContactInquiry(
    sampleData,
    'es',
    'https://endpoint.test/submit',
    async () => ({ ok: true, status: 200, json: async () => ({ success: true }) })
  );
  assert.equal(okResult.status, 'success');

  // Independent channel builders
  assert.equal(buildDirectMailtoUrl(sampleData, 'es', ''), null);
  assert.ok(buildDirectMailtoUrl(sampleData, 'es', 'hola@dominio-real.com')?.startsWith('mailto:hola@dominio-real.com'));
  assert.ok(buildDirectWhatsAppUrl(sampleData, 'es', '5491150977425').startsWith('https://wa.me/5491150977425?text='));
});

test('SEO metadata respects pre-domain noindex (no invented canonical) and switches cleanly when domain is configured', () => {
  const stagingConfig: SiteConfig = {
    brandName: 'Vértice Web Studio',
    regionLabel: { es: 'AR', en: 'AR' },
    contact: {
      whatsappNumber: '5491150977425',
      whatsappDisplay: '+54 9 11 5097-7425',
      whatsappIsProvisional: true,
      email: '',
      formEndpoint: '',
    },
    seo: {
      canonicalOrigin: '',
      allowIndexing: false,
    },
    features: { enableOwnProductsCatalog: false },
  };

  const preDomainSeo = buildSeoMetadata('es', stagingConfig);
  assert.equal(preDomainSeo.robots, 'noindex, nofollow');
  assert.equal(preDomainSeo.canonicalUrl, null);
  assert.equal('url' in preDomainSeo.jsonLd, false);

  const liveConfig: SiteConfig = {
    ...stagingConfig,
    contact: { ...stagingConfig.contact, email: 'hola@vertice-real.com' },
    seo: {
      canonicalOrigin: 'https://vertice-real.com',
      allowIndexing: true,
    },
  };

  const liveSeo = buildSeoMetadata('en', liveConfig);
  assert.equal(liveSeo.robots, 'index, follow');
  assert.equal(liveSeo.canonicalUrl, 'https://vertice-real.com/');
  assert.equal(liveSeo.jsonLd.url, 'https://vertice-real.com/');
  assert.equal(liveSeo.jsonLd.email, 'hola@vertice-real.com');
});
