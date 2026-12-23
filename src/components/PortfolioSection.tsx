import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, Info } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import { getPortfolioProjects, splitPortfolioByKind } from '../data/portfolioData';
import { PortfolioFilterId, PortfolioProject } from '../types';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
  onRequestConsultation: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectProject,
  onRequestConsultation,
}) => {
  const { lang, t } = useApp();
  const [filter, setFilter] = useState<PortfolioFilterId>('all');

  const allProjects = getPortfolioProjects(lang);
  const { realProjects, conceptualProjects } = splitPortfolioByKind(allProjects);

  const showRealBlock = filter === 'all' || filter === 'real';
  const showConceptualBlock = filter === 'all' || filter === 'conceptual';

  const filterButtons: { id: PortfolioFilterId; label: string; count: number }[] = [
    { id: 'all', label: t('portfolio_filter_all'), count: allProjects.length },
    { id: 'real', label: t('portfolio_filter_real'), count: realProjects.length },
    { id: 'conceptual', label: t('portfolio_filter_conceptual'), count: conceptualProjects.length },
  ];

  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 bg-[#f3f2ee]/65 dark:bg-[#0c0c10] border-b border-zinc-200/80 dark:border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a] mb-3">
              {t('portfolio_kicker')}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-zinc-50 tracking-tight [text-wrap:balance]">
              {t('portfolio_headline')}
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {t('portfolio_subhead')}
            </p>
          </Reveal>

          <div
            role="group"
            aria-label={t('nav_portfolio')}
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-zinc-200/75 dark:bg-[#14141a] border border-zinc-300/80 dark:border-white/[0.08] self-start lg:self-end"
          >
            {filterButtons.map((btn) => {
              const isActive = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(btn.id)}
                  className={`px-3 py-2 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] ${
                    isActive
                      ? 'bg-zinc-950 text-white dark:bg-[#d4af6a] dark:text-[#09090b] font-semibold'
                      : 'text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white font-medium'
                  }`}
                >
                  {btn.label}{' '}
                  <span className="font-mono tabular-nums opacity-75">({btn.count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* BLOCK 1: REAL CLIENT WORK */}
        {showRealBlock && realProjects.length > 0 && (
          <div className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-zinc-300/80 dark:border-white/[0.1]">
              <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                {t('portfolio_real_heading')}
              </h3>
              <p className="text-xs font-mono text-[#9a6f26] dark:text-[#d4af6a]">
                {t('portfolio_real_desc')}
              </p>
            </div>

            <div className="space-y-6">
              {realProjects.map((project) => (
                <article
                  key={project.id}
                  data-project-kind="real"
                  className="rounded-xl border border-zinc-200 dark:border-[#d4af6a]/30 bg-white dark:bg-[#111115] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] bg-zinc-900 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: project.imageObjectPosition || 'center center' }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span className="font-semibold text-[#9a6f26] dark:text-[#d4af6a]">
                          {t('portfolio_badge_real')}
                        </span>
                        <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                          ·
                        </span>
                        <span className="text-zinc-600 dark:text-zinc-400">
                          {project.categoryLabel}
                        </span>
                        <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                          ·
                        </span>
                        <span className="text-zinc-600 dark:text-zinc-400">{project.industry}</span>
                      </div>

                      <h4 className="text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                        {project.title}
                      </h4>

                      <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {project.summary}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {project.stack.map((tech, idx) => (
                          <React.Fragment key={tech}>
                            <span>{tech}</span>
                            {idx < project.stack.length - 1 && (
                              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                                /
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-zinc-200 dark:border-white/[0.08] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="btn-gold-primary inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-md cursor-pointer"
                      >
                        <span>{t('portfolio_btn_inspect')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200/80 dark:hover:bg-white/[0.09] border border-zinc-300/80 dark:border-white/[0.1] rounded-md transition-colors"
                        >
                          <span>{t('portfolio_btn_visit')}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* BLOCK 2: CONCEPTUAL / TECHNICAL DEMOS */}
        {showConceptualBlock && conceptualProjects.length > 0 && (
          <div>
            <div className="pb-4 mb-6 border-b border-zinc-300/80 dark:border-white/[0.1] space-y-2">
              <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">
                {t('portfolio_conceptual_heading')}
              </h3>
              <p className="flex items-start gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-4xl">
                <Info className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-0.5" />
                <span>{t('portfolio_conceptual_disclaimer')}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {conceptualProjects.map((project) => (
                <article
                  key={project.id}
                  data-project-kind="conceptual"
                  className="rounded-xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-zinc-900 overflow-hidden border-b border-zinc-200 dark:border-white/[0.07]">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: project.imageObjectPosition || 'center center' }}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                          {t('portfolio_badge_conceptual')}
                        </span>
                        <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                          ·
                        </span>
                        <span className="text-zinc-500 dark:text-zinc-400">
                          {project.industry}
                        </span>
                      </div>

                      <h4 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50">
                        {project.title}
                      </h4>

                      <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {project.summary}
                      </p>

                      <div className="pt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {project.stack.slice(0, 3).map((tech, idx) => (
                          <React.Fragment key={tech}>
                            <span>{tech}</span>
                            {idx < Math.min(project.stack.length, 3) - 1 && (
                              <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                                /
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-zinc-200/80 dark:border-white/[0.07] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-[#e5c787] hover:text-[#9a6f26] dark:hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm"
                    >
                      <span>{t('portfolio_btn_inspect')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                      >
                        <span>{t('portfolio_btn_visit')}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Quiet Consultation Banner */}
        <Reveal className="mt-14">
          <div className="rounded-xl border border-zinc-200 dark:border-[#d4af6a]/25 bg-zinc-950 dark:bg-[#111116] text-zinc-100 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-1.5">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {t('portfolio_banner_title')}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {t('portfolio_banner_desc')}
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestConsultation}
              className="btn-gold-primary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t('portfolio_banner_cta')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
