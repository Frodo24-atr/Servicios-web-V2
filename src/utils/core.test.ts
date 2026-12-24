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
  buildContactSummaryText,
  buildDirectMailtoUrl,
  buildDirectWhatsAppUrl,
  getSpecificServiceOptionsForArea,
  reconcileSpecificServiceForArea,
  submitContactInquiry,
  validateContactForm,
} from './contactLogic.ts';
import { buildRouteSeoMetadata, buildSeoMetadata } from './seo.ts';
import {
  buildBreadcrumbsForRoute,
  getAllStaticRoutes,
  getAlternatePathForLanguage,
  parseContactQuery,
  parseRoute,
} from './router.ts';
import {
  ALL_SOLUTIONS,
  getServicePath,
  getServicesByCategory,
  isValidServiceId,
  SOLUTION_CATEGORIES,
} from '../data/solutions/index.ts';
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

test('Phase 6 centralized catalog has exact 4 categories x 5 services = 20 complete bilingual services', () => {
  assert.equal(SOLUTION_CATEGORIES.length, 4);
  assert.equal(ALL_SOLUTIONS.length, 20);

  const ids = new Set<string>();
  const esPaths = new Set<string>();
  const enPaths = new Set<string>();

  for (const cat of SOLUTION_CATEGORIES) {
    const services = getServicesByCategory(cat.id);
    assert.equal(services.length, 5, `Category ${cat.id} must have exactly 5 services`);
  }

  for (const svc of ALL_SOLUTIONS) {
    assert.equal(ids.has(svc.id), false, `Duplicate service ID: ${svc.id}`);
    ids.add(svc.id);

    const esPath = getServicePath(svc.id, 'es');
    const enPath = getServicePath(svc.id, 'en');
    assert.equal(esPaths.has(esPath), false, `Duplicate ES path: ${esPath}`);
    assert.equal(enPaths.has(enPath), false, `Duplicate EN path: ${enPath}`);
    esPaths.add(esPath);
    enPaths.add(enPath);

    // Bilingual content completeness
    for (const lang of ['es', 'en'] as const) {
      assert.ok(svc.name[lang].trim().length > 3);
      assert.ok(svc.heroTitle[lang].trim().length > 10);
      assert.ok(svc.problems[lang].length >= 4);
      assert.ok(svc.features.core[lang].length >= 4);
      assert.ok(svc.benefits[lang].length >= 4);
      assert.ok(svc.useCases.length >= 3);
      assert.ok(svc.workflow.length >= 4);
      assert.ok(svc.faq.length >= 4);
      assert.ok(svc.seo.title[lang].trim().length > 15);
      assert.ok(svc.seo.description[lang].trim().length > 40);
    }

    // Related services integrity (no broken references, no self-reference)
    assert.ok(svc.relatedServices.length >= 2);
    for (const relId of svc.relatedServices) {
      assert.notEqual(relId, svc.id, `Service ${svc.id} must not reference itself`);
      assert.equal(isValidServiceId(relId), true, `Broken related service ID ${relId} in ${svc.id}`);
    }
  }

  // Calculator linkage strictly matches Web tiers ($390 / $890 / $1490)
  const calcLinked = ALL_SOLUTIONS.filter((s) => s.pricingModel === 'calculator');
  assert.deepEqual(
    calcLinked.map((s) => [s.id, s.calculatorTier]),
    [
      ['landing-pages', 'basic'],
      ['web-corporativa', 'multipage'],
      ['ecommerce', 'ecommerce'],
    ]
  );

  // Industrial maintenance scope & operational disclaimer check
  const industrial = ALL_SOLUTIONS.find((s) => s.id === 'mantenimiento-industrial');
  assert.ok(industrial);
  const industrialFeatureCount =
    industrial.features.core.es.length +
    industrial.features.optional.es.length +
    industrial.features.integrations.es.length;
  assert.ok(industrialFeatureCount >= 12);
  const industrialCoreBlob = industrial.features.core.es.join(' ');
  assert.ok(industrialCoreBlob.includes('QR') && industrialCoreBlob.includes('repuestos'));
  assert.ok(industrial.scopeDisclaimer?.es && industrial.scopeDisclaimer.es.length > 30);
});

test('Multipage router parses all 56 ES/EN static routes cleanly, translates ES<->EN, and returns 404 on unknown paths', () => {
  const staticRoutes = getAllStaticRoutes();
  // 28 ES routes (1 home + 1 hub + 4 categories + 20 services + 1 calc + 1 contact) x 2 languages = 56
  assert.equal(staticRoutes.length, 56);

  for (const entry of staticRoutes) {
    const parsed = parseRoute(entry.pathname, entry.route.lang);
    assert.deepEqual(parsed, entry.route, `Round-trip failed for ${entry.pathname}`);

    if (entry.route.page !== 'home') {
      const crumbs = buildBreadcrumbsForRoute(parsed, entry.route.lang);
      assert.ok(crumbs.length >= 2, `Breadcrumbs missing for ${entry.pathname}`);
    }
  }

  // Exact Spanish URL checks from Phase 6 specification
  assert.deepEqual(parseRoute('/soluciones/digitalizacion-empresarial/mantenimiento-industrial'), {
    page: 'service',
    lang: 'es',
    categoryId: 'digitalization',
    serviceId: 'mantenimiento-industrial',
  });
  assert.deepEqual(parseRoute('/soluciones/desarrollo-web/ecommerce'), {
    page: 'service',
    lang: 'es',
    categoryId: 'web',
    serviceId: 'ecommerce',
  });

  // Bidirectional ES <-> EN route switching preserving query strings
  assert.equal(
    getAlternatePathForLanguage(
      '/soluciones/digitalizacion-empresarial/mantenimiento-industrial',
      'en'
    ),
    '/en/solutions/business-digitalization/industrial-maintenance'
  );
  assert.equal(
    getAlternatePathForLanguage('/en/calculator', 'es', '?tier=ecommerce'),
    '/cotizador?tier=ecommerce'
  );

  // Unknown routes cleanly resolve to 404
  const notFound = parseRoute('/soluciones/desarrollo-web/servicio-inexistente');
  assert.equal(notFound.page, 'not-found');
});

test('Quote calculator filters incompatible addons and computes exact totals', () => {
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
  assert.equal(breakdown.basePriceUsd, 890);
  assert.equal(breakdown.addonsPriceUsd, 270);
  assert.equal(breakdown.expressPriceUsd, 240);
  assert.equal(breakdown.totalUsd, 1400);
});

test('Quote URL share link and storage persistence round-trip cleanly', () => {
  const config = {
    tier: 'ecommerce' as const,
    addons: ['seo_pro', 'extra_gateway'],
    isExpress: true,
  };
  const url = buildShareableQuoteUrl(config, 'https://example.vercel.app', '/cotizador');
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

test('Dependent Contact form options, URL query prefill, validation, and payload include Area + Specific Service', async () => {
  const queryPrefill = parseContactQuery('?area=digitalization&service=mantenimiento-industrial');
  assert.equal(queryPrefill.area, 'digitalization');
  assert.equal(queryPrefill.specificService, 'mantenimiento-industrial');

  // Reconciles cleanly when user changes area away from digitalization
  assert.equal(reconcileSpecificServiceForArea('web', 'mantenimiento-industrial'), 'unsure');
  assert.equal(
    reconcileSpecificServiceForArea('digitalization', 'mantenimiento-industrial'),
    'mantenimiento-industrial'
  );

  // Specific options dynamically list the 5 services of the chosen area
  const digOptions = getSpecificServiceOptionsForArea('digitalization', 'es');
  assert.ok(digOptions.some((o) => o.value === 'mantenimiento-industrial'));
  assert.equal(digOptions.some((o) => o.value === 'ecommerce'), false);

  const errsEs = validateContactForm(
    {
      name: '',
      email: 'invalid',
      phone: '',
      service: 'web',
      specificService: 'ecommerce',
      budget: '',
      message: 'corto',
    },
    'es'
  );
  assert.ok(errsEs.name);
  assert.ok(errsEs.email);
  assert.ok(errsEs.message);

  const sampleData = {
    name: 'Diego Pérez',
    email: 'diego@pyme.com',
    phone: '+54 9 11 4444-5555',
    service: 'digitalization' as const,
    specificService: 'mantenimiento-industrial' as const,
    budget: '',
    message: 'Buscamos digitalizar órdenes de mantenimiento y ficha QR de maquinaria.',
  };

  assert.deepEqual(validateContactForm(sampleData, 'es'), {});

  const summaryText = buildContactSummaryText(sampleData, 'es');
  assert.ok(summaryText.includes('Digitalización y Optimización Empresarial'));
  assert.ok(summaryText.includes('Mantenimiento Industrial'));

  const waUrl = buildDirectWhatsAppUrl(sampleData, 'es', '5491150977425');
  assert.ok(waUrl.startsWith('https://wa.me/5491150977425?text='));
  assert.ok(decodeURIComponent(waUrl).includes('Mantenimiento Industrial'));

  assert.equal(buildDirectMailtoUrl(sampleData, 'es', ''), null);
  const mailtoUrl = buildDirectMailtoUrl(sampleData, 'es', 'hola@dominio-real.com');
  assert.ok(mailtoUrl && decodeURIComponent(mailtoUrl).includes('Mantenimiento Industrial'));

  // Honest async submit tests
  const unconfigured = await submitContactInquiry(sampleData, 'es', '');
  assert.equal(unconfigured.status, 'unconfigured');

  const serverFail = await submitContactInquiry(
    sampleData,
    'es',
    'https://endpoint.test/submit',
    async () => ({ ok: false, status: 500 })
  );
  assert.equal(serverFail.status, 'error');

  const jsonReject = await submitContactInquiry(
    sampleData,
    'es',
    'https://endpoint.test/submit',
    async () => ({
      ok: true,
      status: 200,
      json: async () => ({ success: false, message: 'Activate email' }),
    })
  );
  assert.equal(jsonReject.status, 'error');

  const netFail = await submitContactInquiry(
    sampleData,
    'es',
    'https://endpoint.test/submit',
    async () => {
      throw new Error('Offline');
    }
  );
  assert.equal(netFail.status, 'error');

  let capturedBody = '';
  const okResult = await submitContactInquiry(
    sampleData,
    'es',
    'https://endpoint.test/submit',
    async (_url, init) => {
      capturedBody = String(init?.body ?? '');
      return { ok: true, status: 200, json: async () => ({ success: true }) };
    }
  );
  assert.equal(okResult.status, 'success');
  assert.ok(capturedBody.includes('Mantenimiento Industrial'));
});

test('SEO metadata is unique across all 56 ES/EN routes, enforces pre-domain noindex, and emits Service + BreadcrumbList + hreflang when live', () => {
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
  assert.equal(preDomainSeo.alternates.length, 0);
  assert.equal('url' in preDomainSeo.jsonLd, false);

  const liveConfig: SiteConfig = {
    ...stagingConfig,
    contact: { ...stagingConfig.contact, email: 'hola@vertice-real.com' },
    seo: {
      canonicalOrigin: 'https://vertice-real.com',
      allowIndexing: true,
    },
  };

  const liveSeoEn = buildSeoMetadata('en', liveConfig);
  assert.equal(liveSeoEn.robots, 'index, follow');
  assert.equal(liveSeoEn.canonicalUrl, 'https://vertice-real.com/en');
  assert.equal(liveSeoEn.alternates.length, 3);
  assert.equal(liveSeoEn.jsonLd.url, 'https://vertice-real.com/en');

  // Verify unique titles and descriptions across all 28 ES routes and all 28 EN routes
  const titlesEs = new Set<string>();
  const titlesEn = new Set<string>();
  const descsEs = new Set<string>();
  const descsEn = new Set<string>();

  for (const entry of getAllStaticRoutes()) {
    const meta = buildRouteSeoMetadata(entry.route, entry.route.lang, liveConfig);
    assert.equal(meta.robots, 'index, follow');
    assert.equal(meta.alternates.length, 3);

    if (entry.route.lang === 'es') {
      assert.equal(titlesEs.has(meta.title), false, `Duplicate ES title: ${meta.title}`);
      assert.equal(descsEs.has(meta.description), false, `Duplicate ES desc on ${entry.pathname}`);
      titlesEs.add(meta.title);
      descsEs.add(meta.description);
    } else {
      assert.equal(titlesEn.has(meta.title), false, `Duplicate EN title: ${meta.title}`);
      assert.equal(descsEn.has(meta.description), false, `Duplicate EN desc on ${entry.pathname}`);
      titlesEn.add(meta.title);
      descsEn.add(meta.description);
    }

    if (entry.route.page === 'service') {
      const graph = meta.jsonLd['@graph'] as Array<Record<string, unknown>>;
      assert.ok(Array.isArray(graph));
      assert.ok(graph.some((node) => node['@type'] === 'Service'));
      assert.ok(graph.some((node) => node['@type'] === 'BreadcrumbList'));
    }
  }
});
