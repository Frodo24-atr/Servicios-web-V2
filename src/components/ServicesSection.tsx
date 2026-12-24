import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  ChevronDown,
  Layers,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { getWebFormatComparison } from '../data/servicesData';
import { getCalculatorTiers } from '../data/calculatorData';
import {
  getCalculatorPath,
  getCategoryPath,
  getContactPath,
  getServicePath,
  getServicesByCategory,
  getSolutionsHubPath,
  SOLUTION_CATEGORIES,
} from '../data/solutions/index';
import { ServiceAreaId, ServiceId } from '../types';
import { Reveal } from './Reveal';
import { AppLink } from './AppLink';
import { ServiceIcon } from './ServiceIcon';

interface ServicesSectionProps {
  selectedArea: ServiceAreaId;
  onSelectArea: (area: ServiceAreaId) => void;
  onConsultArea: (area: ServiceAreaId) => void;
  onGoToCalculator: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedArea,
  onSelectArea,
}) => {
  const { lang, t } = useApp();
  const [showWebComparison, setShowWebComparison] = useState(false);

  const activeCategory =
    SOLUTION_CATEGORIES.find((c) => c.id === selectedArea) ?? SOLUTION_CATEGORIES[0];
  const categoryServices = getServicesByCategory(activeCategory.id);

  const [activeServiceId, setActiveServiceId] = useState<ServiceId>(categoryServices[0].id);
  const [mobileExpandedId, setMobileExpandedId] = useState<ServiceId | null>(
    categoryServices[0].id
  );

  useEffect(() => {
    const first = getServicesByCategory(selectedArea)[0];
    if (first) {
      setActiveServiceId(first.id);
      setMobileExpandedId(first.id);
    }
    if (selectedArea !== 'web' && showWebComparison) {
      setShowWebComparison(false);
    }
  }, [selectedArea, showWebComparison]);

  const activeService =
    categoryServices.find((s) => s.id === activeServiceId) ?? categoryServices[0];

  const calculatorTiers = getCalculatorTiers(lang);
  const comparisonRows = getWebFormatComparison(lang);

  const getPricingLabel = (svc: typeof activeService): string => {
    if (svc.pricingModel === 'calculator' && svc.calculatorTier) {
      const tier = calculatorTiers[svc.calculatorTier];
      return lang === 'en'
        ? `Indicative reference from $${tier.basePriceUsd} USD`
        : `Referencia orientativa desde $${tier.basePriceUsd} USD`;
    }
    if (svc.pricingModel === 'recurring-optional') {
      return lang === 'en'
        ? 'Optional monthly plan or on-demand support'
        : 'Plan mensual opcional o soporte a demanda';
    }
    return lang === 'en'
      ? 'Custom quote after initial diagnosis'
      : 'Presupuesto a medida según diagnóstico';
  };

  return (
    <section
      id="servicios"
      className="py-20 md:py-28 bg-[#fafaf8] dark:bg-[#09090b] border-b border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] mb-3">
              {lang === 'en'
                ? '01 · SOLUTIONS EXPLORER · 4 AREAS · 20 SERVICES'
                : '01 · EXPLORADOR DE SOLUCIONES · 4 ÁREAS · 20 SERVICIOS'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight [text-wrap:balance]">
              {lang === 'en'
                ? 'What solution does your business need?'
                : '¿Qué solución necesita tu negocio?'}
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {lang === 'en'
                ? 'Select an area to explore our 20 specialized services. Every solution has its own dedicated page with scope, interactive preview, use cases, and consultation flow.'
                : 'Elegí un área para explorar nuestras 20 soluciones especializadas. Cada servicio tiene su página dedicada con alcance real, demostración interactiva, casos de uso y consulta directa.'}
            </p>
          </div>

          <AppLink
            href={getSolutionsHubPath(lang)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] bg-white dark:bg-[#111115] text-zinc-900 dark:text-zinc-100 hover:border-[#9a6f26] dark:hover:border-[#d4af6a]/50 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <Layers className="w-3.5 h-3.5 text-[#9a6f26] dark:text-[#d4af6a]" />
            <span>
              {lang === 'en' ? 'View all 20 solutions' : 'Ver catálogo completo (20)'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </AppLink>
        </Reveal>

        {/* 4 Category Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'en' ? 'Solution categories' : 'Categorías de soluciones'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-8"
        >
          {SOLUTION_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectArea(category.id)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-lg border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] ${
                  isActive
                    ? 'bg-zinc-950 text-zinc-50 border-zinc-950 dark:bg-[#d4af6a] dark:text-[#09090b] dark:border-[#d4af6a]'
                    : 'bg-white dark:bg-[#111115] text-zinc-800 dark:text-zinc-200 border-zinc-200 dark:border-white/[0.08] hover:border-zinc-400 dark:hover:border-[#d4af6a]/45'
                }`}
              >
                <ServiceIcon
                  name={category.icon}
                  className={`w-4 h-4 shrink-0 ${
                    isActive
                      ? 'text-[#e5c787] dark:text-[#09090b]'
                      : 'text-[#9a6f26] dark:text-[#d4af6a]'
                  }`}
                />
                <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                  <span className="font-mono text-xs mr-1.5 opacity-75">{category.order}.</span>
                  {category.shortName[lang]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Explorer Shell */}
        <div className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] overflow-hidden">
          {/* Category Context Strip */}
          <div className="px-5 sm:px-7 py-4 border-b border-zinc-200 dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                {activeCategory.order} · {activeCategory.name[lang]}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-0.5">
                {activeCategory.tagline[lang]}
              </p>
            </div>
            <AppLink
              href={getCategoryPath(activeCategory.id, lang)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-[#e5c787] hover:underline whitespace-nowrap shrink-0"
            >
              <span>
                {lang === 'en' ? 'Open full category page' : 'Ver categoría completa'}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </AppLink>
          </div>

          {/* DESKTOP VIEW: 5 Services Selector List (Left) + Dynamic Preview Panel (Right) */}
          <div className="hidden lg:grid lg:grid-cols-12">
            {/* Left List: 5 Services */}
            <div
              className="lg:col-span-5 border-r border-zinc-200 dark:border-white/[0.08] divide-y divide-zinc-200/80 dark:divide-white/[0.06]"
              role="listbox"
              aria-label={activeCategory.name[lang]}
            >
              {categoryServices.map((svc) => {
                const isSelected = svc.id === activeService.id;
                return (
                  <div
                    key={svc.id}
                    className={`transition-colors ${
                      isSelected
                        ? 'bg-[#d4af6a]/10 dark:bg-[#d4af6a]/[0.09]'
                        : 'hover:bg-zinc-50 dark:hover:bg-white/[0.025]'
                    }`}
                  >
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => setActiveServiceId(svc.id)}
                      onFocus={() => setActiveServiceId(svc.id)}
                      className="w-full text-left px-6 py-4 flex items-start gap-3.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d4af6a]"
                    >
                      <span
                        className={`mt-0.5 p-2 rounded-md border shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-zinc-950 text-[#e5c787] border-zinc-950 dark:bg-[#d4af6a] dark:text-[#09090b] dark:border-[#d4af6a]'
                            : 'bg-zinc-100 dark:bg-white/[0.04] text-[#9a6f26] dark:text-[#d4af6a] border-zinc-200 dark:border-white/[0.08]'
                        }`}
                      >
                        <ServiceIcon name={svc.icon} className="w-4 h-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
                            {svc.name[lang]}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 shrink-0">
                            {svc.number}
                          </span>
                        </span>
                        <span className="block text-xs text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                          {svc.shortDescription[lang]}
                        </span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Panel: Dynamic Preview of Selected Service */}
            <div className="lg:col-span-7 p-8 flex flex-col justify-between bg-white dark:bg-[#111115]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                        <span>
                          {lang === 'en' ? 'SOLUTION' : 'SOLUCIÓN'} {activeService.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{getPricingLabel(activeService)}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
                        {activeService.name[lang]}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {activeService.heroSubtitle[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Primary Benefit Callout */}
                  <div className="rounded-lg border border-[#d4af6a]/30 bg-[#fafaf8] dark:bg-[#0c0c10] p-4">
                    <span className="block text-[11px] font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                      {lang === 'en' ? 'PRIMARY BUSINESS IMPACT' : 'BENEFICIO PRINCIPAL'}
                    </span>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-1 leading-relaxed">
                      {activeService.primaryBenefit[lang]}
                    </p>
                  </div>

                  {/* Key Capabilities */}
                  <div>
                    <h4 className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 mb-3">
                      {lang === 'en' ? 'WHAT THIS SOLUTION INCLUDES' : 'QUÉ INCLUYE ESTA SOLUCIÓN'}
                    </h4>
                    <ul className="grid grid-cols-1 xl:grid-cols-2 gap-2.5">
                      {activeService.features.core[lang].slice(0, 4).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons (real <a href> links) */}
                  <div className="pt-4 border-t border-zinc-200 dark:border-white/[0.08] flex flex-wrap items-center gap-3">
                    <AppLink
                      href={getServicePath(activeService.id, lang)}
                      data-testid="explorer-open-service-link"
                      className="btn-gold-primary inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-md"
                    >
                      <span>{lang === 'en' ? 'Explore solution' : 'Explorar solución'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </AppLink>

                    {activeService.pricingModel === 'calculator' && activeService.calculatorTier ? (
                      <AppLink
                        href={getCalculatorPath(lang, activeService.calculatorTier)}
                        className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-900 dark:text-zinc-100 hover:border-[#9a6f26] dark:hover:border-[#d4af6a]/50 transition-colors"
                      >
                        <Calculator className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a]" />
                        <span>{t('services_cta_calculator')}</span>
                      </AppLink>
                    ) : (
                      <AppLink
                        href={getContactPath(lang, {
                          area: activeService.categoryId,
                          service: activeService.id,
                        })}
                        className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-900 dark:text-zinc-100 hover:border-[#9a6f26] dark:hover:border-[#d4af6a]/50 transition-colors"
                      >
                        <span>
                          {lang === 'en' ? 'Request diagnosis' : 'Solicitar diagnóstico'}
                        </span>
                      </AppLink>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* MOBILE & TABLET VIEW: Accessible Expandable List (Zero Hover-Only Dependency) */}
          <div className="lg:hidden divide-y divide-zinc-200 dark:divide-white/[0.08]">
            {categoryServices.map((svc) => {
              const isOpen = mobileExpandedId === svc.id;
              return (
                <div key={svc.id} className="bg-white dark:bg-[#111115]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setMobileExpandedId(isOpen ? null : svc.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="p-2 rounded-md bg-zinc-100 dark:bg-white/[0.05] text-[#9a6f26] dark:text-[#d4af6a] shrink-0">
                        <ServiceIcon name={svc.icon} className="w-4 h-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
                          {svc.name[lang]}
                        </span>
                        <span className="block text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                          {getPricingLabel(svc)}
                        </span>
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#9a6f26] dark:text-[#d4af6a]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 space-y-4 border-t border-zinc-100 dark:border-white/[0.05] pt-4 bg-[#fafaf8]/60 dark:bg-[#0c0c10]/60">
                      <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {svc.shortDescription[lang]}
                      </p>
                      <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200 border-l-2 border-[#d4af6a] pl-3">
                        {svc.primaryBenefit[lang]}
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <AppLink
                          href={getServicePath(svc.id, lang)}
                          className="btn-gold-primary inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-md"
                        >
                          <span>{lang === 'en' ? 'Explore solution' : 'Explorar solución'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </AppLink>
                        {svc.pricingModel === 'calculator' && svc.calculatorTier && (
                          <AppLink
                            href={getCalculatorPath(lang, svc.calculatorTier)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-md border border-zinc-300 dark:border-white/[0.12] text-zinc-800 dark:text-zinc-200"
                          >
                            <Calculator className="w-3.5 h-3.5 text-[#9a6f26] dark:text-[#d4af6a]" />
                            <span>{lang === 'en' ? 'Estimate' : 'Cotizar'}</span>
                          </AppLink>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Optional Web Format Comparison Table (scoped cleanly to Web & E-commerce) */}
          {activeCategory.id === 'web' && (
            <div className="px-5 sm:px-7 py-5 border-t border-zinc-200 dark:border-white/[0.08] bg-zinc-50/50 dark:bg-white/[0.015]">
              <button
                type="button"
                aria-expanded={showWebComparison}
                onClick={() => setShowWebComparison((prev) => !prev)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-[#e5c787] hover:text-[#9a6f26] dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm"
              >
                <span>
                  {showWebComparison
                    ? t('services_comparison_hide')
                    : t('services_comparison_show')}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    showWebComparison ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {showWebComparison && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="mt-4 overflow-x-auto rounded-lg border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115]"
                  >
                    <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
                      <thead>
                        <tr className="bg-zinc-100/90 dark:bg-white/[0.04] border-b border-zinc-200 dark:border-white/[0.08] text-zinc-900 dark:text-zinc-100">
                          <th className="py-3 px-4 font-semibold">{t('services_table_feature')}</th>
                          <th className="py-3 px-4 font-semibold">One-Page</th>
                          <th className="py-3 px-4 font-semibold">
                            {lang === 'en' ? 'Corporate Multi-Page' : 'Multi-Página'}
                          </th>
                          <th className="py-3 px-4 font-semibold text-[#9a6f26] dark:text-[#d4af6a]">
                            E-Commerce
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200/80 dark:divide-white/[0.06] text-zinc-700 dark:text-zinc-300">
                        {comparisonRows.map((row) => (
                          <tr key={row.feature}>
                            <td className="py-3 px-4 font-medium text-zinc-950 dark:text-zinc-100">
                              {row.feature}
                            </td>
                            <td className="py-3 px-4">{row.basic}</td>
                            <td className="py-3 px-4">{row.multipage}</td>
                            <td className="py-3 px-4">{row.ecommerce}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
