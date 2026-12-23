import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { getMethodologySteps } from '../data/methodologyData';
import { Reveal } from './Reveal';

export const ProcessSection: React.FC = () => {
  const { lang, t } = useApp();
  const steps = getMethodologySteps(lang);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];

  return (
    <section
      id="metodologia"
      className="py-20 md:py-28 bg-[#fafaf8] dark:bg-[#09090b] border-b border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl mb-12">
          <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] mb-3">
            {t('method_kicker')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight [text-wrap:balance]">
            {t('method_headline')}
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {t('method_subhead')}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 6 Interactive Step Selectors */}
          <div
            role="tablist"
            aria-label={t('nav_methodology')}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`p-5 rounded-xl border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] ${
                    isActive
                      ? 'bg-zinc-950 text-zinc-50 border-zinc-950 dark:bg-[#15151c] dark:text-white dark:border-[#d4af6a]/65'
                      : 'bg-white dark:bg-[#111115] text-zinc-900 dark:text-zinc-100 border-zinc-200 dark:border-white/[0.08] hover:border-zinc-400 dark:hover:border-[#d4af6a]/35'
                  }`}
                >
                  <span
                    className={`block text-xs font-mono font-semibold tabular-nums mb-2 ${
                      isActive
                        ? 'text-[#e5c787] dark:text-[#d4af6a]'
                        : 'text-[#9a6f26] dark:text-[#d4af6a]/80'
                    }`}
                  >
                    {step.number} / 06
                  </span>
                  <span className="block text-base font-semibold leading-snug">
                    {step.title}
                  </span>
                  <span
                    className={`block text-xs mt-1.5 leading-relaxed ${
                      isActive
                        ? 'text-zinc-300 dark:text-zinc-300'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {step.shortDescription}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-[#111115] p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-white/[0.08]">
                  <span className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] tabular-nums">
                    {activeStep.number} · {t('nav_methodology')}
                  </span>
                  <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 tabular-nums">
                    {activeIndex + 1} / {steps.length}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                    {activeStep.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {activeStep.details}
                  </p>
                </div>

                <div className="pt-5 border-t border-zinc-200 dark:border-white/[0.08]">
                  <span className="block text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] mb-1">
                    {t('method_deliverable_label')}
                  </span>
                  <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                    {activeStep.deliverable}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
