import React, { useState, useEffect } from 'react';
import { getPortfolioProjects } from '../data/portfolioData';
import { PortfolioProject } from '../types';
import { ArrowUpRight, Eye, ExternalLink, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
  onRequestQuoteForCategory: (categoryId: string) => void;
  initialFilter?: string;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectProject,
  onRequestQuoteForCategory,
  initialFilter = 'all',
}) => {
  const [activeFilter, setActiveFilter] = useState<string>(initialFilter);
  const { lang, t } = useApp();

  useEffect(() => {
    if (initialFilter) {
      setActiveFilter(initialFilter);
    }
  }, [initialFilter]);

  const portfolioProjects = getPortfolioProjects(lang);
  const filteredProjects =
    activeFilter === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeFilter);

  const countByCategory = (cat: string) =>
    cat === 'all'
      ? portfolioProjects.length
      : portfolioProjects.filter((p) => p.category === cat).length;

  const filters = [
    {
      id: 'all',
      label: lang === 'en' ? `All (${countByCategory('all')})` : `Todos (${countByCategory('all')})`,
    },
    {
      id: 'basic',
      label: `${t('portfolio_filter_basic')} (${countByCategory('basic')})`,
    },
    {
      id: 'multipage',
      label: `${t('portfolio_filter_multipage')} (${countByCategory('multipage')})`,
    },
    {
      id: 'ecommerce',
      label: `${t('portfolio_filter_ecommerce')} (${countByCategory('ecommerce')})`,
    },
  ];

  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 bg-stone-100/75 dark:bg-[#09090d] border-b border-stone-200/80 dark:border-white/[0.07] transition-colors relative overflow-hidden"
    >
      {/* Subtle Ambient Gold Pool */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 w-[500px] h-[500px] bg-amber-500/[0.07] rounded-full blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <Reveal direction="up" delay={40} className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-amber-800 dark:text-amber-200/90 bg-amber-500/10 dark:bg-amber-400/[0.08] px-3.5 py-1.5 rounded-full border border-amber-600/25 dark:border-amber-300/25 mb-3">
              <span>{t('portfolio_kicker_1')}</span>
              <span aria-hidden="true" className="text-amber-500/60">
                ·
              </span>
              <span>{t('portfolio_kicker_2')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-950 dark:text-white tracking-tight [text-wrap:balance] break-words">
              {t('portfolio_headline')}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-stone-600 dark:text-neutral-300/90 break-words">
              {t('portfolio_subhead')}
            </p>
          </Reveal>

          {/* Animated Filter Tabs */}
          <Reveal direction="up" delay={100} className="self-start lg:self-end">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-stone-200/65 dark:bg-neutral-900/90 backdrop-blur-xl rounded-2xl border border-stone-300/70 dark:border-white/[0.12] shadow-xs">
              {filters.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative px-3.5 py-2 text-xs rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-stone-950 dark:text-stone-950 font-extrabold'
                        : 'text-stone-700 dark:text-neutral-200 hover:text-stone-950 dark:hover:text-white font-semibold'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolio-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-white dark:bg-amber-100 border border-amber-500/40 dark:border-amber-300/60 -z-10 shadow-sm"
                      />
                    )}
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Immersive Animated Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <SpotlightCard
                  tilt
                  maxTilt={3.2}
                  className="bg-white/95 dark:bg-[#0e0e14]/90 backdrop-blur-xl rounded-3xl border border-stone-200/90 dark:border-white/[0.08] hover:border-amber-500/50 dark:hover:border-amber-400/40 shadow-md hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col group h-full"
                >
                  {/* Mini Browser Top Frame */}
                  <div className="px-4 py-2.5 border-b border-stone-200/80 dark:border-white/[0.07] bg-stone-100/80 dark:bg-black/40 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-stone-300 dark:bg-white/20" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/70" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
                    </div>
                    {project.liveUrl && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                        {lang === 'en' ? 'LIVE SITE' : 'WEB EN VIVO'}
                      </span>
                    )}
                  </div>

                  {/* Image Preview with Interactive Glass HUD */}
                  <div
                    className="relative aspect-4/3 overflow-hidden bg-neutral-900 cursor-pointer"
                    onClick={() => onSelectProject(project)}
                  >
                    <img
                      src={project.image}
                      alt={`Mockup ${project.title}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/92 via-[#070709]/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 backdrop-blur-[2px]">
                      {/* Mini KPI Preview Row on Hover */}
                      <div className="grid grid-cols-3 gap-1.5">
                        {project.results.map((r, rIdx) => (
                          <div
                            key={rIdx}
                            className="px-2 py-1.5 rounded-xl bg-black/70 border border-amber-300/25 text-center backdrop-blur-md"
                          >
                            <span className="block text-xs font-mono font-extrabold text-amber-300">
                              {r.metric}
                            </span>
                            <span className="block text-[9px] text-neutral-300 truncate">
                              {r.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Quick Action Buttons */}
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProject(project);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs font-extrabold text-neutral-950 shadow-lg transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          {t('portfolio_examine_btn')}
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold text-white backdrop-blur-md shadow-lg transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            {lang === 'en' ? 'Visit' : 'Abrir'}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="min-w-0">
                      {/* Category & Industry kicker */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-neutral-400 font-medium mb-1.5">
                        <span className="text-amber-700 dark:text-amber-300 font-bold">
                          {project.categoryLabel}
                        </span>
                        <span aria-hidden="true" className="text-stone-300 dark:text-neutral-700">
                          ·
                        </span>
                        <span className="truncate">{project.industry}</span>
                      </div>

                      <h3
                        onClick={() => onSelectProject(project)}
                        className="text-lg sm:text-xl font-bold text-stone-950 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-300 cursor-pointer transition-colors break-words"
                      >
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm text-stone-600 dark:text-neutral-300 line-clamp-3 leading-relaxed break-words">
                        {project.description}
                      </p>

                      {/* Tech Stack Mini Pills */}
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-stone-100 dark:bg-white/[0.04] text-stone-700 dark:text-neutral-300 border border-stone-200/80 dark:border-white/[0.07]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Result Highlight + Inspect Action */}
                    <div className="pt-3.5 border-t border-stone-200/80 dark:border-white/[0.07] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-xl sm:text-2xl font-extrabold text-gold-gradient font-mono tabular-nums block">
                          {project.results[0].metric}
                        </span>
                        <span className="text-xs text-stone-500 dark:text-neutral-400 truncate block">
                          {project.results[0].label}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-2.5 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 rounded-xl transition-colors"
                            title={lang === 'en' ? 'Open live website' : 'Abrir sitio web en vivo'}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="p-2.5 text-stone-500 dark:text-neutral-400 group-hover:text-neutral-950 dark:group-hover:text-neutral-950 group-hover:bg-amber-400 rounded-xl border border-stone-200 dark:border-white/10 group-hover:border-amber-400 transition-all cursor-pointer"
                          aria-label={`View details for ${project.title}`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Obsidian & Gold Diagnostic Banner */}
        <Reveal direction="up" delay={120}>
          <SpotlightCard className="mt-14 p-6 sm:p-9 rounded-3xl bg-gradient-to-r from-[#0e0e12] via-[#16130d] to-[#0e0e12] text-white flex flex-col sm:flex-row items-center justify-between gap-6 border border-amber-400/30 shadow-2xl">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-amber-300 mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Bespoke Engineering' : 'Ingeniería a Medida'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold break-words">
                {t('portfolio_banner_title')}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-1 break-words">
                {t('portfolio_banner_desc')}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onRequestQuoteForCategory(activeFilter === 'all' ? 'basic' : activeFilter)
              }
              className="btn-liquid-gold w-full sm:w-auto px-6 py-3.5 text-sm font-bold rounded-xl whitespace-nowrap shrink-0 cursor-pointer text-center"
            >
              {t('portfolio_banner_cta')}
            </button>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
};
