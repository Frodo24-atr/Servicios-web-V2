import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { getFaqItems } from '../data/faqData';
import { Reveal } from './Reveal';

export const FaqSection: React.FC = () => {
  const { lang, t } = useApp();
  const items = getFaqItems(lang);
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="py-20 md:py-28 bg-[#fafaf8] dark:bg-[#09090b] border-b border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Header Column */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
              {t('faq_kicker')}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight [text-wrap:balance]">
              {t('faq_headline')}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {t('faq_subhead')}
            </p>
          </Reveal>

          {/* 10 Accessible Accordion Items */}
          <div className="lg:col-span-8 divide-y divide-zinc-200 dark:divide-white/[0.08] border-y border-zinc-200 dark:border-white/[0.08]">
            {items.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full py-5 flex items-start justify-between gap-4 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm"
                    >
                      <span className="flex items-baseline gap-3 min-w-0">
                        <span className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-1">
                            {item.topic}
                            {item.isFlexiblePolicy && ` · ${t('faq_flexible_note')}`}
                          </span>
                          <span className="block text-base font-semibold text-zinc-950 dark:text-zinc-100 group-hover:text-[#9a6f26] dark:group-hover:text-[#e5c787] transition-colors">
                            {item.question}
                          </span>
                        </span>
                      </span>

                      <ChevronDown
                        className={`w-4 h-4 text-zinc-500 dark:text-zinc-400 shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#9a6f26] dark:text-[#d4af6a]' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="pb-5 pl-7 sm:pl-9 pr-4"
                      >
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
