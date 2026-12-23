import React, { useEffect } from 'react';
import { PortfolioProject } from '../types';
import {
  X,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';
import { getPortfolioProjects } from '../data/portfolioData';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestSimilar: (serviceId: string) => void;
  onSelectProject?: (project: PortfolioProject) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onRequestSimilar,
  onSelectProject,
}) => {
  const { lang, t } = useApp();
  const allProjects = getPortfolioProjects(lang);
  const currentIndex = project ? allProjects.findIndex((p) => p.id === project.id) : -1;

  const handleNavigate = (dir: -1 | 1) => {
    if (!onSelectProject || currentIndex === -1) return;
    const nextIdx = (currentIndex + dir + allProjects.length) % allProjects.length;
    onSelectProject(allProjects[nextIdx]);
  };

  useEffect(() => {
    if (!project) return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handleNavigate(-1);
      if (e.key === 'ArrowRight') handleNavigate(1);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, currentIndex]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-[#faf8f5] dark:bg-[#0d0d12] rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-stone-300 dark:border-amber-400/25 transition-colors"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            {/* Top bar with Case Navigation & Close */}
            <div className="shrink-0 flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-stone-200 dark:border-white/10 bg-stone-100/90 dark:bg-[#08080b]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-neutral-400 min-w-0">
                <span className="hidden sm:inline">{t('modal_kicker')}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="text-amber-700 dark:text-amber-300 font-bold truncate">
                  {project.categoryLabel}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 ml-2">
                {onSelectProject && allProjects.length > 1 && (
                  <div className="flex items-center gap-1 mr-2">
                    <button
                      type="button"
                      onClick={() => handleNavigate(-1)}
                      className="p-1.5 rounded-lg bg-white dark:bg-white/[0.06] border border-stone-200 dark:border-white/10 text-stone-700 dark:text-neutral-200 hover:border-amber-400/50 cursor-pointer transition-colors"
                      title={lang === 'en' ? 'Previous project' : 'Proyecto anterior'}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-[11px] font-mono text-stone-500 dark:text-neutral-400 px-1">
                      {currentIndex + 1}/{allProjects.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleNavigate(1)}
                      className="p-1.5 rounded-lg bg-white dark:bg-white/[0.06] border border-stone-200 dark:border-white/10 text-stone-700 dark:text-neutral-200 hover:border-amber-400/50 cursor-pointer transition-colors"
                      title={lang === 'en' ? 'Next project' : 'Siguiente proyecto'}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-stone-500 hover:text-stone-950 dark:text-neutral-400 dark:hover:text-white rounded-lg hover:bg-stone-200 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-7 space-y-6">
              {/* Header Title & Client */}
              <div className="min-w-0">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-stone-950 dark:text-white break-words">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-neutral-400 mt-1 break-words">
                  {t('modal_client')}{' '}
                  <span className="font-semibold text-stone-900 dark:text-amber-100">
                    {project.client}
                  </span>{' '}
                  · {t('modal_industry')}{' '}
                  <span className="font-semibold text-stone-900 dark:text-amber-100">
                    {project.industry}
                  </span>
                </p>
              </div>

              {/* Screenshot Display with Smoked Browser Frame */}
              <div className="rounded-2xl overflow-hidden border border-stone-300 dark:border-amber-400/20 shadow-xl bg-[#08080b]">
                <div className="bg-[#111116] px-3.5 py-2.5 flex items-center justify-between gap-2 border-b border-white/10">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="mx-auto px-3 py-1 rounded-full bg-black/60 border border-white/10 max-w-sm w-full text-center">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-mono text-emerald-300 hover:text-emerald-200 transition-colors truncate max-w-full group"
                        title={project.liveUrl}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                        <span className="truncate underline underline-offset-2">
                          {project.liveUrl}
                        </span>
                        <ExternalLink className="w-3 h-3 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    ) : (
                      <span className="text-[10px] sm:text-xs font-mono text-neutral-400 truncate block">
                        https://demo.{project.id}.verticeweb.com
                      </span>
                    )}
                  </div>
                  <div className="w-12 shrink-0 hidden sm:block" />
                </div>
                <img
                  src={project.image}
                  alt={`Live view of ${project.title}`}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[420px] object-cover object-top"
                />
              </div>

              {/* Quantified Results Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-amber-500/[0.08] border border-amber-500/25">
                {project.results.map((res, i) => (
                  <div key={i} className="text-center sm:text-left min-w-0">
                    <span className="block text-xl sm:text-2xl font-extrabold text-gold-gradient font-mono tabular-nums">
                      {res.metric}
                    </span>
                    <span className="text-xs text-stone-600 dark:text-neutral-300 break-words">
                      {res.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Challenge and Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="p-4 rounded-2xl border border-stone-200 dark:border-white/10 bg-white dark:bg-white/[0.03]">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-300 mb-1.5">
                    {t('modal_challenge_title')}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-neutral-300 leading-relaxed break-words">
                    {project.challenge}
                  </p>
                </div>
                <div className="p-4 rounded-2xl border border-stone-200 dark:border-white/10 bg-white dark:bg-white/[0.03]">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-300 mb-1.5">
                    {t('modal_solution_title')}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-neutral-300 leading-relaxed break-words">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Modules Implemented */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-widest text-stone-500 dark:text-neutral-400">
                  {t('modal_modules_title')}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.liveFeatures.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-stone-700 dark:text-neutral-300"
                    >
                      <CheckCircle className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" />
                      <span className="break-words">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack tags */}
              <div>
                <span className="text-xs font-semibold text-stone-500 dark:text-neutral-400 uppercase tracking-widest block mb-2">
                  {t('modal_tech_title')}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tTag, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono bg-amber-500/10 text-amber-800 dark:text-amber-200 px-2.5 py-0.5 rounded-lg border border-amber-500/25"
                    >
                      {tTag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Action Footer */}
            <div className="shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t border-stone-200 dark:border-white/10 bg-stone-100/90 dark:bg-[#08080b]">
              <p className="text-xs text-stone-600 dark:text-neutral-400 text-center sm:text-left break-words">
                {t('modal_footer_text')}
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 transition-all rounded-xl w-full sm:w-auto shadow-sm text-center"
                  >
                    <span>{lang === 'en' ? 'Visit Live Website' : 'Abrir Web en Vivo'}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestSimilar(project.category);
                  }}
                  className="btn-liquid-gold inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl w-full sm:w-auto cursor-pointer text-center"
                >
                  <span>{t('modal_cta_btn')}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
