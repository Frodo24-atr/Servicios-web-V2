import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  Cpu,
  Globe,
  Layers,
  Workflow,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { getServiceAreas, getWebFormatComparison } from '../data/servicesData';
import { ServiceAreaId } from '../types';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  selectedArea: ServiceAreaId;
  onSelectArea: (area: ServiceAreaId) => void;
  onConsultArea: (area: ServiceAreaId) => void;
  onGoToCalculator: () => void;
}

const AREA_ICONS: Record<ServiceAreaId, React.ElementType> = {
  web: Globe,
  systems: Layers,
  automation: Cpu,
  digitalization: Workflow,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedArea,
  onSelectArea,
  onConsultArea,
  onGoToCalculator,
}) => {
  const { lang, t } = useApp();
  const [showWebComparison, setShowWebComparison] = useState(false);

  const areas = getServiceAreas(lang);
  const comparisonRows = getWebFormatComparison(lang);
  const activeService = areas.find((a) => a.id === selectedArea) ?? areas[0];
  const ActiveIcon = AREA_ICONS[activeService.id];

  useEffect(() => {
    if (selectedArea !== 'web' && showWebComparison) {
      setShowWebComparison(false);
    }
  }, [selectedArea, showWebComparison]);

  return (
    <section
      id="servicios"
      className="py-20 md:py-28 bg-[#fafaf8] dark:bg-[#09090b] border-b border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="max-w-3xl mb-12">
          <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] mb-3">
            {t('services_kicker')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight [text-wrap:balance]">
            {t('services_headline')}
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {t('services_subhead')}
          </p>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            {t('services_note_custom')}
          </p>
        </Reveal>

        {/* 4-Area Interactive Selector (Clean Segmented Bar with High Contrast in Dark & Light) */}
        <div
          role="tablist"
          aria-label={t('nav_services')}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mb-8"
        >
          {areas.map((area) => {
            const isActive = area.id === activeService.id;
            const Icon = AREA_ICONS[area.id];
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectArea(area.id)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-lg border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] ${
                  isActive
                    ? 'bg-zinc-950 text-zinc-50 border-zinc-950 dark:bg-[#d4af6a] dark:text-[#09090b] dark:border-[#d4af6a]'
                    : 'bg-white dark:bg-[#111115] text-zinc-800 dark:text-zinc-200 border-zinc-200 dark:border-white/[0.08] hover:border-zinc-400 dark:hover:border-[#d4af6a]/45'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive
                      ? 'text-[#e5c787] dark:text-[#09090b]'
                      : 'text-[#9a6f26] dark:text-[#d4af6a]'
                  }`}
                />
                <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                  <span className="font-mono text-xs mr-1.5 opacity-75">{area.index}.</span>
                  {area.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Single-Elevation Detail Panel (No nested cards-inside-cards) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white dark:bg-[#111115] p-6 sm:p-8 lg:p-10"
          >
            {/* Top Row: Area Title, Summary & Primary Action */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-white/[0.08]">
              <div className="max-w-3xl space-y-3">
                <div className="flex items-center gap-2.5 text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                  <ActiveIcon className="w-4 h-4 shrink-0" />
                  <span>
                    {activeService.index} · {activeService.engagementModel}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight">
                  {activeService.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {activeService.summary}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onConsultArea(activeService.id)}
                  className="btn-gold-primary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md cursor-pointer whitespace-nowrap"
                >
                  <span>{activeService.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                {activeService.hasCalculator && (
                  <button
                    type="button"
                    onClick={onGoToCalculator}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200/80 dark:hover:bg-white/[0.09] border border-zinc-300/80 dark:border-white/[0.1] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Calculator className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0" />
                    <span>{t('services_cta_calculator')}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Middle Grid: Problem Solved + Practical Benefits vs Application Examples */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h4 className="text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a] mb-2">
                    {t('services_problem_label')}
                  </h4>
                  <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {activeService.problemSolved}
                  </p>
                </div>

                <div className="pt-6 border-t border-zinc-200 dark:border-white/[0.08]">
                  <h4 className="text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a] mb-4">
                    {t('services_benefits_label')}
                  </h4>
                  <ul className="space-y-3">
                    {activeService.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 lg:pl-8 lg:border-l border-zinc-200 dark:border-white/[0.08]">
                <h4 className="text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a] mb-4">
                  {t('services_examples_label')}
                </h4>
                <ul className="divide-y divide-zinc-200/80 dark:divide-white/[0.07]">
                  {activeService.examples.map((example, idx) => (
                    <li
                      key={example}
                      className="py-2.5 flex items-baseline gap-3 text-sm text-zinc-800 dark:text-zinc-200"
                    >
                      <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Optional Web Format Comparison Table (scoped cleanly to Web & E-commerce) */}
            {activeService.id === 'web' && (
              <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-white/[0.08]">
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
                      className="mt-4 overflow-x-auto rounded-lg border border-zinc-200 dark:border-white/[0.09]"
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
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
