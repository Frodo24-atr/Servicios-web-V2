import React, { useState, useEffect } from 'react';
import { getServicesData, getServiceComparison } from '../data/solutionsData';
import { ServiceTierId } from '../types';
import {
  Check,
  Clock,
  TrendingUp,
  Sparkles,
  Layers,
  ShoppingBag,
  ArrowRight,
  Cpu,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceId: ServiceTierId) => void;
  onExplorePortfolioCategory: (categoryId: ServiceTierId) => void;
  selectedServiceId?: ServiceTierId;
  onTabChange?: (serviceId: ServiceTierId) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForContact,
  onExplorePortfolioCategory,
  selectedServiceId,
  onTabChange,
}) => {
  const [activeTab, setActiveTab] = useState<ServiceTierId>('basic');
  const [showComparison, setShowComparison] = useState(false);
  const { lang, t } = useApp();

  useEffect(() => {
    if (selectedServiceId) {
      setActiveTab(selectedServiceId);
    }
  }, [selectedServiceId]);

  const servicesData = getServicesData(lang);
  const comparisonData = getServiceComparison(lang);
  const activeService = servicesData.find((s) => s.id === activeTab) || servicesData[0];

  const getTierTheme = (id: ServiceTierId) => {
    switch (id) {
      case 'basic':
        return {
          icon: <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-300" />,
          badgeStyle:
            'bg-amber-500/12 text-amber-800 dark:text-amber-200 border-amber-500/30',
        };
      case 'multipage':
        return {
          icon: <Layers className="w-5 h-5 text-amber-700 dark:text-yellow-200" />,
          badgeStyle:
            'bg-yellow-500/12 text-amber-900 dark:text-yellow-200 border-yellow-500/30',
        };
      case 'ecommerce':
        return {
          icon: <ShoppingBag className="w-5 h-5 text-emerald-700 dark:text-emerald-300" />,
          badgeStyle:
            'bg-emerald-500/12 text-emerald-800 dark:text-emerald-200 border-emerald-500/30',
        };
    }
  };

  const currentTheme = getTierTheme(activeService.id);

  return (
    <section
      id="servicios"
      className="py-20 md:py-28 bg-[#faf8f5] dark:bg-[#070709] border-b border-stone-200/80 dark:border-white/[0.07] transition-colors relative overflow-hidden"
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[440px] h-[440px] bg-amber-500/[0.06] rounded-full blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal direction="up" delay={40} className="max-w-3xl mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-amber-800 dark:text-amber-200/90 bg-amber-500/10 dark:bg-amber-400/[0.08] px-3.5 py-1.5 rounded-full border border-amber-600/25 dark:border-amber-300/25 mb-3">
            <span>{t('services_kicker_1')}</span>
            <span aria-hidden="true" className="text-amber-500/60">
              ·
            </span>
            <span>{t('services_kicker_2')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-950 dark:text-white tracking-tight [text-wrap:balance] break-words">
            {t('services_headline')}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-neutral-300/90 leading-relaxed break-words">
            {t('services_subhead')}
          </p>
        </Reveal>

        {/* Interactive Segmented Selector Tabs with Motion Pill */}
        <Reveal
          direction="up"
          delay={100}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 bg-stone-200/65 dark:bg-neutral-900/90 backdrop-blur-xl rounded-2xl max-w-3xl mb-10 border border-stone-300/70 dark:border-white/[0.12]"
        >
          {servicesData.map((service, index) => {
            const isActive = activeTab === service.id;
            return (
              <button
                key={service.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveTab(service.id);
                  onTabChange?.(service.id);
                }}
                className={`relative flex items-center justify-center gap-2 px-4 py-3.5 text-xs sm:text-sm rounded-xl transition-colors cursor-pointer ${
                  isActive
                    ? 'text-stone-950 dark:text-stone-950 font-extrabold'
                    : 'text-stone-700 dark:text-neutral-200 hover:text-stone-950 dark:hover:text-white font-semibold'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="services-active-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-white dark:bg-amber-100 border border-amber-500/40 dark:border-amber-300/60 shadow-sm -z-10"
                  />
                )}
                <span
                  className={`text-xs font-mono font-extrabold ${
                    isActive
                      ? 'text-amber-700 dark:text-amber-800'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  0{index + 1}.
                </span>
                <span className="truncate">{service.name.split(' (')[0]}</span>
              </button>
            );
          })}
        </Reveal>

        {/* Animated Active Service Showcase Deck */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard className="bg-white/90 dark:bg-[#0d0d12]/85 backdrop-blur-2xl rounded-3xl border border-stone-200/90 dark:border-amber-400/18 p-5 sm:p-8 lg:p-10 shadow-xl shadow-black/5 dark:shadow-black/40">
              {/* Top Card Meta Bar */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-stone-200/80 dark:border-white/[0.08]">
                <div className="min-w-0 max-w-3xl">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="p-3.5 rounded-2xl bg-stone-100 dark:bg-white/[0.05] border border-stone-200 dark:border-amber-400/25 shadow-xs shrink-0">
                      {currentTheme.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                        <span
                          className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${currentTheme.badgeStyle}`}
                        >
                          {activeService.badge}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-stone-300 dark:text-neutral-700"
                        >
                          ·
                        </span>
                        <span className="flex items-center gap-1 text-stone-600 dark:text-neutral-400">
                          <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300 shrink-0" />
                          {t('services_delivery_in')} {activeService.timeline}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-950 dark:text-white mt-1.5 break-words">
                        {activeService.name}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-neutral-300 leading-relaxed break-words">
                    {activeService.tagline}
                  </p>
                </div>

                {/* Price & Action */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4 pt-4 lg:pt-0 shrink-0 border-t lg:border-t-0 border-stone-200 dark:border-white/[0.08]">
                  <div className="lg:text-right">
                    <span className="text-[11px] font-semibold text-stone-500 dark:text-neutral-400 uppercase tracking-widest block">
                      {t('services_price_label')}
                    </span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-gold-gradient font-mono">
                      {activeService.startingPrice}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForContact(activeService.id)}
                      className="btn-liquid-gold px-5 py-3 text-sm font-bold rounded-xl cursor-pointer text-center"
                    >
                      {t('services_cta_request')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onExplorePortfolioCategory(activeService.id)}
                      className="px-4 py-3 text-sm font-semibold text-stone-800 dark:text-neutral-200 bg-stone-100 dark:bg-white/[0.05] border border-stone-300/80 dark:border-white/12 hover:border-amber-500/50 dark:hover:border-amber-300/40 rounded-xl transition-all cursor-pointer text-center"
                    >
                      {t('services_cta_view_case')}
                    </button>
                  </div>
                </div>
              </div>

              {/* Recommended For Banner */}
              <div className="py-4 text-xs sm:text-sm text-stone-700 dark:text-neutral-300 border-b border-stone-200/60 dark:border-white/[0.07] break-words">
                <strong className="font-bold text-amber-800 dark:text-amber-200">
                  {t('services_profile_label')}{' '}
                </strong>
                <span>{activeService.recommendedFor}</span>
              </div>

              {/* Two Columns: Key Features Included vs Client Benefits */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-6">
                {/* Column 1: Included Features */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-stone-200 dark:border-white/[0.08]">
                    <h4 className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-widest">
                      {t('services_features_title')}
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    {activeService.features.map((feat, i) => (
                      <SpotlightCard
                        key={i}
                        className="p-4 rounded-2xl bg-stone-50/90 dark:bg-white/[0.03] border border-stone-200/90 dark:border-white/[0.08] hover:border-amber-500/50 dark:hover:border-amber-400/40 transition-colors h-full"
                      >
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 p-1 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 shrink-0">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                          <div className="min-w-0">
                            <h5 className="text-sm font-bold text-stone-900 dark:text-neutral-100 break-words">
                              {feat.title}
                            </h5>
                            <p className="text-xs text-stone-600 dark:text-neutral-400 mt-1 leading-relaxed break-words">
                              {feat.description}
                            </p>
                          </div>
                        </div>
                      </SpotlightCard>
                    ))}
                  </div>
                </div>

                {/* Column 2: Client Benefits */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-stone-200 dark:border-white/[0.08]">
                    <h4 className="text-xs font-bold text-amber-800 dark:text-amber-200 uppercase tracking-widest">
                      {t('services_benefits_title')}
                    </h4>
                  </div>
                  <div className="space-y-3 pt-1">
                    {activeService.benefits.map((benefit, i) => (
                      <SpotlightCard
                        key={i}
                        className="p-4 rounded-2xl bg-gradient-to-r from-stone-50 to-amber-50/40 dark:from-white/[0.03] dark:to-amber-500/[0.05] border border-stone-200/90 dark:border-white/[0.08] hover:border-amber-500/50 dark:hover:border-amber-400/40 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-1.5 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25 shrink-0 mt-0.5">
                            <TrendingUp className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <h5 className="text-sm font-bold text-stone-900 dark:text-neutral-100 break-words">
                              {benefit.title}
                            </h5>
                            <p className="text-xs text-stone-600 dark:text-neutral-300 mt-0.5 leading-relaxed break-words">
                              {benefit.impact}
                            </p>
                          </div>
                        </div>
                      </SpotlightCard>
                    ))}
                  </div>

                  {/* Technologies Included Footer */}
                  <div className="p-4 rounded-2xl bg-stone-100/90 dark:bg-black/40 border border-stone-200 dark:border-white/[0.07] text-xs space-y-2 mt-4">
                    <span className="font-semibold text-stone-900 dark:text-amber-100 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300" />
                      {t('services_stack_label')}
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-0.5 font-mono text-[11px]">
                      {activeService.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="bg-white dark:bg-white/[0.05] px-2.5 py-1 rounded-lg border border-stone-200 dark:border-amber-400/20 text-stone-800 dark:text-amber-200/90 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </AnimatePresence>

        {/* Toggleable Direct Comparison Matrix */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowComparison(!showComparison)}
            className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-stone-800 dark:text-amber-200 bg-white/80 dark:bg-white/[0.04] hover:bg-amber-50/70 dark:hover:bg-amber-400/10 rounded-xl transition-all cursor-pointer border border-stone-300/80 dark:border-amber-400/25 shadow-xs"
          >
            <span>
              {showComparison ? t('services_comparison_hide') : t('services_comparison_show')}
            </span>
            <ArrowRight
              className={`w-4 h-4 transition-transform duration-300 ${
                showComparison ? 'rotate-90' : ''
              }`}
            />
          </button>
        </div>

        <AnimatePresence>
          {showComparison && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.28 }}
              className="mt-6 space-y-2"
            >
              <p className="text-xs text-stone-500 dark:text-neutral-400 sm:hidden flex items-center gap-1">
                {t('services_comparison_swipe_hint')}
              </p>
              <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-amber-400/20 shadow-xl bg-white dark:bg-[#0d0d12]">
                <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[620px]">
                  <thead>
                    <tr className="bg-stone-100 dark:bg-white/[0.04] border-b border-stone-200 dark:border-white/10 text-stone-900 dark:text-white font-semibold text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 sm:px-6">{t('services_table_feature')}</th>
                      <th className="py-3.5 px-4 sm:px-6 text-amber-800 dark:text-amber-300">
                        {servicesData[0].name.split(' (')[0]}
                      </th>
                      <th className="py-3.5 px-4 sm:px-6 text-amber-900 dark:text-yellow-200">
                        {servicesData[1].name.split(' (')[0]}
                      </th>
                      <th className="py-3.5 px-4 sm:px-6 text-emerald-800 dark:text-emerald-300">
                        {servicesData[2].name.split(' (')[0]}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200/80 dark:divide-white/[0.06] text-stone-700 dark:text-neutral-300">
                    {comparisonData.map((row, i) => (
                      <tr
                        key={i}
                        className="hover:bg-amber-50/40 dark:hover:bg-amber-400/[0.04] transition-colors"
                      >
                        <td className="py-3.5 px-4 sm:px-6 font-medium text-stone-900 dark:text-white break-words">
                          {row.feature}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 break-words">{row.basic}</td>
                        <td className="py-3.5 px-4 sm:px-6 break-words">{row.multipage}</td>
                        <td className="py-3.5 px-4 sm:px-6 font-semibold text-emerald-800 dark:text-emerald-300 break-words">
                          {row.ecommerce}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
