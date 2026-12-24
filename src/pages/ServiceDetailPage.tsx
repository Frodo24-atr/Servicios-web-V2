import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Info,
  Layers,
  Plug,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { ServiceId } from '../types';
import { useApp } from '../context/ThemeLanguageContext';
import {
  getCalculatorPath,
  getCategoryById,
  getCategoryPath,
  getContactPath,
  getRelatedSolutions,
  getServiceById,
  getServicePath,
} from '../data/solutions/index';
import { getCalculatorTiers } from '../data/calculatorData';
import { buildBreadcrumbsForRoute } from '../utils/router';
import { AppLink } from '../components/AppLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceIcon } from '../components/ServiceIcon';
import { ServiceDemoLoader } from '../components/demos/ServiceDemoLoader';

interface ServiceDetailPageProps {
  serviceId: ServiceId;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId }) => {
  const { lang } = useApp();
  const service = getServiceById(serviceId);
  const category = getCategoryById(service.categoryId);
  const related = getRelatedSolutions(service);
  const tiers = getCalculatorTiers(lang);
  const linkedTier = service.calculatorTier ? tiers[service.calculatorTier] : null;
  const breadcrumbs = buildBreadcrumbsForRoute(
    { page: 'service', lang, categoryId: service.categoryId, serviceId: service.id },
    lang
  );

  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const contactHref = getContactPath(lang, {
    area: service.categoryId,
    service: service.id,
  });

  const calculatorHref = service.calculatorTier
    ? getCalculatorPath(lang, service.calculatorTier)
    : null;

  return (
    <article
      data-testid={`service-page-${service.id}`}
      className="pt-24 pb-20 md:pt-28 md:pb-24 bg-[#fafaf8] dark:bg-[#09090b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-20">
        {/* A. BREADCRUMBS + B. HERO ESPECÍFICO */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-5">
            <Breadcrumbs items={breadcrumbs} />

            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              <ServiceIcon name={service.icon} className="w-4 h-4" />
              <span>
                {service.number} · {category.name[lang]} · {service.name[lang]}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-zinc-50 tracking-tight leading-[1.08] [text-wrap:balance]">
              {service.heroTitle[lang]}
            </h1>

            <p className="text-base sm:text-lg font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed max-w-3xl">
              {service.heroSubtitle[lang]}
            </p>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
              {service.heroDescription[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <AppLink
                href={contactHref}
                data-testid="service-hero-primary-cta"
                className="btn-gold-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold"
              >
                <span>{service.ctaPrimary[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>

              {calculatorHref ? (
                <AppLink
                  href={calculatorHref}
                  data-testid="service-hero-calculator-cta"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold border border-zinc-300 dark:border-white/[0.12] bg-white dark:bg-[#111115] text-zinc-900 dark:text-zinc-100 hover:border-[#9a6f26]/60 dark:hover:border-[#d4af6a]/45 transition-colors"
                >
                  <Calculator className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a]" />
                  <span>{service.ctaSecondary[lang]}</span>
                </AppLink>
              ) : (
                <a
                  href="#demostracion"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold border border-zinc-300 dark:border-white/[0.12] bg-white dark:bg-[#111115] text-zinc-900 dark:text-zinc-100 hover:border-[#9a6f26]/60 dark:hover:border-[#d4af6a]/45 transition-colors"
                >
                  <span>{service.ctaSecondary[lang]}</span>
                </a>
              )}
            </div>
          </div>

          {/* Compact Executive Summary Card */}
          <aside className="lg:col-span-4 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/[0.08] pb-3">
              <span className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                {lang === 'en' ? 'Solution Summary' : 'Ficha rápida de la solución'}
              </span>
              <span className="text-xs font-mono text-zinc-400">#{service.number}</span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="block font-mono text-zinc-500 dark:text-zinc-400">
                  {lang === 'en' ? 'Primary benefit' : 'Beneficio principal'}
                </span>
                <p className="text-zinc-800 dark:text-zinc-200 mt-1 leading-relaxed font-medium">
                  {service.primaryBenefit[lang]}
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-200/80 dark:border-white/[0.06]">
                <span className="block font-mono text-zinc-500 dark:text-zinc-400">
                  {lang === 'en' ? 'Budgeting model' : 'Modalidad de presupuesto'}
                </span>
                {linkedTier ? (
                  <p className="text-sm font-bold font-mono text-zinc-950 dark:text-[#e5c787] mt-1">
                    {lang === 'en' ? 'From' : 'Desde'} ${linkedTier.basePriceUsd} USD ·{' '}
                    <span className="font-sans font-normal text-xs text-zinc-500 dark:text-zinc-400">
                      {linkedTier.standardTimeline}
                    </span>
                  </p>
                ) : service.pricingModel === 'recurring-optional' ? (
                  <p className="text-zinc-800 dark:text-zinc-200 mt-1 font-medium">
                    {lang === 'en'
                      ? 'Optional recurring care or on-demand support'
                      : 'Abono recurrente opcional o soporte a demanda'}
                  </p>
                ) : (
                  <p className="text-zinc-800 dark:text-zinc-200 mt-1 font-medium">
                    {lang === 'en'
                      ? 'Scoped custom after technical diagnosis'
                      : 'Presupuesto a medida tras diagnóstico técnico'}
                  </p>
                )}
              </div>

              <div className="pt-2 border-t border-zinc-200/80 dark:border-white/[0.06]">
                <AppLink
                  href={getCategoryPath(category.id, lang)}
                  className="text-[#9a6f26] dark:text-[#e5c787] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>
                    {lang === 'en'
                      ? `View all in ${category.shortName.en}`
                      : `Ver toda la categoría ${category.shortName.es}`}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </AppLink>
              </div>
            </div>
          </aside>
        </header>

        {/* C. PROBLEMAS QUE RESUELVE */}
        <section aria-labelledby="problems-heading" className="space-y-6">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en' ? '01 · Common operational friction' : '01 · Problemas que resuelve'}
            </p>
            <h2
              id="problems-heading"
              className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight mt-1"
            >
              {lang === 'en'
                ? 'Situations this solution is built to fix'
                : 'Situaciones reales que esta solución ayuda a resolver'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.problems[lang].map((problem, idx) => (
              <div
                key={problem}
                className="rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-5 flex items-start gap-3.5"
              >
                <span className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {problem}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* D. PRESENTACIÓN DE LA SOLUCIÓN + DIFERENCIACIÓN */}
        <section aria-labelledby="solution-heading" className="space-y-6">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en' ? '02 · How the solution works' : '02 · Presentación de la solución'}
            </p>
            <h2
              id="solution-heading"
              className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight mt-1"
            >
              {lang === 'en'
                ? 'Clear scope, day-to-day operation, and honest boundaries'
                : 'Qué desarrollamos, cómo opera y qué alcance real tiene'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                label: lang === 'en' ? 'What we build' : 'Qué desarrollamos',
                body: service.solution.whatWeBuild[lang],
              },
              {
                label: lang === 'en' ? 'How it works' : 'Cómo funciona',
                body: service.solution.howItWorks[lang],
              },
              {
                label: lang === 'en' ? 'Processes improved' : 'Qué procesos mejora',
                body: service.solution.processesImproved[lang],
              },
              {
                label: lang === 'en' ? 'Business adaptation' : 'Cómo se adapta a tu negocio',
                body: service.solution.businessAdaptation[lang],
              },
              {
                label: lang === 'en' ? 'What you provide' : 'Qué necesita aportar el cliente',
                body: service.solution.clientInputs[lang],
              },
              {
                label: lang === 'en' ? 'Honest limitations' : 'Alcance y limitaciones',
                body: service.solution.limitations[lang],
              },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-5 space-y-2"
              >
                <h3 className="text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a]">
                  {card.label}
                </h3>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-[#d4af6a]/40 bg-[#d4af6a]/10 p-4 sm:p-5 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#9a6f26] dark:text-[#e5c787] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
              {service.differentiationNote[lang]}
            </p>
          </div>

          {service.scopeDisclaimer && (
            <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
                {service.scopeDisclaimer[lang]}
              </p>
            </div>
          )}
        </section>

        {/* F. DEMOSTRACIÓN VISUAL INTERACTIVA */}
        <section id="demostracion" aria-labelledby="demo-heading" className="space-y-5 scroll-mt-24">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en' ? '03 · Interactive visual preview' : '03 · Demostración visual interactiva'}
            </p>
            <h2
              id="demo-heading"
              className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight mt-1"
            >
              {lang === 'en'
                ? 'Explore how this solution works in practice'
                : 'Explorá cómo se organiza esta solución en la práctica'}
            </h2>
          </div>

          <ServiceDemoLoader
            categoryId={service.categoryId}
            serviceId={service.id}
            caption={service.demoCaption[lang]}
            lang={lang}
          />
        </section>

        {/* E. FUNCIONALIDADES PRINCIPALES, OPCIONALES, INTEGRACIONES Y REQUISITOS */}
        <section aria-labelledby="features-heading" className="space-y-6">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en' ? '04 · Capabilities & modular scope' : '04 · Funcionalidades y alcance modular'}
            </p>
            <h2
              id="features-heading"
              className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight mt-1"
            >
              {lang === 'en'
                ? 'Core modules, optional extensions, and external requirements'
                : 'Base principal, módulos opcionales e integraciones'}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
              {lang === 'en'
                ? 'Each item is scoped transparently in your written proposal—not every optional module is bundled in a base budget.'
                : 'Cada bloque se acuerda por escrito según tu presupuesto y prioridad; los módulos opcionales e integraciones se definen según el alcance elegido.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 space-y-4">
              <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 inline-flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a]" />
                <span>{lang === 'en' ? 'Core capabilities' : 'Funcionalidades principales'}</span>
              </h3>
              <ul className="space-y-2.5">
                {service.features.core[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 space-y-3">
                <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 inline-flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a]" />
                  <span>{lang === 'en' ? 'Optional modules' : 'Funcionalidades opcionales'}</span>
                </h3>
                <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {service.features.optional[lang].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#9a6f26] dark:text-[#d4af6a] font-mono">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-5 space-y-2.5">
                  <h3 className="text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a] inline-flex items-center gap-1.5">
                    <Plug className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Additional integrations' : 'Integraciones adicionales'}</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {service.features.integrations[lang].map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-5 space-y-2.5">
                  <h3 className="text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300 inline-flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-[#9a6f26] dark:text-[#d4af6a]" />
                    <span>{lang === 'en' ? 'External requirements' : 'Servicios externos necesarios'}</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {service.features.externalRequirements[lang].map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* G. SECTORES Y CASOS DE USO + H. BENEFICIOS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                {lang === 'en' ? '05 · Sectors & practical applications' : '05 · Sectores y casos de uso'}
              </p>
              <h2 className="text-2xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight mt-1">
                {lang === 'en' ? 'Where this solution fits best' : 'Ejemplos de aplicación según rubro'}
              </h2>
            </div>

            <div className="space-y-3">
              {service.useCases.map((uc) => (
                <div
                  key={uc.sector.es}
                  className="rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-5 space-y-1.5"
                >
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                    {uc.sector[lang]}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {uc.application[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 space-y-4">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en' ? '06 · Practical benefits' : '06 · Beneficios concretos'}
            </p>
            <h2 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
              {lang === 'en' ? 'What improves in day-to-day work' : 'Qué mejora en tu operación diaria'}
            </h2>
            <ul className="space-y-3">
              {service.benefits[lang].map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* I. PROCESO DE IMPLEMENTACIÓN */}
        <section aria-labelledby="workflow-heading" className="space-y-6">
          <div>
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en' ? '07 · Implementation workflow' : '07 · Proceso de implementación'}
            </p>
            <h2
              id="workflow-heading"
              className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight mt-1"
            >
              {lang === 'en' ? 'Step-by-step rollout' : 'Cómo lo implementamos paso a paso'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.workflow.map((step, idx) => (
              <div
                key={step.title.es}
                className="rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-5 space-y-2"
              >
                <span className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                  0{idx + 1} / 0{service.workflow.length}
                </span>
                <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                  {step.title[lang]}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {step.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* J. INVERSIÓN Y PRESUPUESTO */}
        <section
          aria-labelledby="investment-heading"
          className="rounded-xl border border-zinc-200 dark:border-white/[0.1] bg-[#f3f2ee]/80 dark:bg-[#111116] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en' ? '08 · Investment & budgeting' : '08 · Inversión y presupuesto'}
            </p>
            <h2 id="investment-heading" className="text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              {linkedTier
                ? `${lang === 'en' ? 'Indicative base reference:' : 'Referencia base orientativa:'} ${
                    lang === 'en' ? 'From' : 'Desde'
                  } $${linkedTier.basePriceUsd} USD`
                : service.pricingModel === 'recurring-optional'
                ? lang === 'en'
                  ? 'Optional recurring care or on-demand support'
                  : 'Modalidad recurrente opcional o a demanda'
                : lang === 'en'
                ? 'Custom quote based on real technical scope'
                : 'Presupuesto a medida tras diagnóstico técnico'}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {service.investmentNote[lang]}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            {calculatorHref && (
              <AppLink
                href={calculatorHref}
                data-testid="service-investment-calculator-link"
                className="btn-gold-primary inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-semibold"
              >
                <Calculator className="w-4 h-4" />
                <span>{lang === 'en' ? 'Open preconfigured estimator' : 'Abrir cotizador preconfigurado'}</span>
              </AppLink>
            )}
            <AppLink
              href={contactHref}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-md text-sm font-semibold ${
                calculatorHref
                  ? 'border border-zinc-300 dark:border-white/[0.14] bg-white dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 hover:border-[#9a6f26]'
                  : 'btn-gold-primary'
              }`}
            >
              <span>
                {lang === 'en' ? 'Request tailored quote' : 'Solicitar diagnóstico y presupuesto'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>
        </section>

        {/* K. PREGUNTAS FRECUENTES ESPECÍFICAS */}
        <section aria-labelledby="service-faq-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en' ? '09 · Service FAQs' : '09 · Preguntas frecuentes'}
            </p>
            <h2 id="service-faq-heading" className="text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              {lang === 'en' ? `Key questions about ${service.shortName.en}` : `Dudas habituales sobre ${service.shortName.es}`}
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-zinc-200 dark:divide-white/[0.08] border-y border-zinc-200 dark:border-white/[0.08]">
            {service.faq.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question.es} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm"
                  >
                    <span className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-100">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#9a6f26] dark:text-[#d4af6a]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed pr-6">
                      {item.answer[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* L. SERVICIOS RELACIONADOS */}
        <section aria-labelledby="related-heading" className="space-y-5">
          <div>
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {lang === 'en' ? '10 · Complementary solutions' : '10 · Servicios relacionados'}
            </p>
            <h2 id="related-heading" className="text-2xl font-bold text-zinc-950 dark:text-zinc-50 mt-1">
              {lang === 'en' ? 'Solutions that pair well with this service' : 'Soluciones complementarias que suelen integrarse'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((rel) => (
              <AppLink
                key={rel.id}
                href={getServicePath(rel.id, lang)}
                className="group rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-5 hover:border-[#9a6f26]/60 dark:hover:border-[#d4af6a]/45 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="inline-flex p-2 rounded bg-zinc-950/[0.05] dark:bg-[#d4af6a]/12 text-[#9a6f26] dark:text-[#d4af6a]">
                    <ServiceIcon name={rel.icon} className="w-4 h-4" />
                  </span>
                  <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-[#9a6f26] dark:group-hover:text-[#e5c787] transition-colors">
                    {rel.name[lang]}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {rel.shortDescription[lang]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9a6f26] dark:text-[#e5c787]">
                  <span>{lang === 'en' ? 'Explore' : 'Explorar'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </AppLink>
            ))}
          </div>
        </section>

        {/* M. CTA FINAL PERSONALIZADO */}
        <section className="rounded-xl border border-[#d4af6a]/45 bg-[#0e0e13] text-zinc-100 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono text-[#e5c787]">
              {service.name[lang]} · Vértice Web Studio
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight [text-wrap:balance]">
              {service.finalCtaTitle[lang]}
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {service.finalCtaDescription[lang]}
            </p>
          </div>
          <AppLink
            href={contactHref}
            data-testid="service-final-cta"
            className="btn-gold-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <span>{service.finalCtaButton[lang]}</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
        </section>
      </div>
    </article>
  );
};

export default ServiceDetailPage;
