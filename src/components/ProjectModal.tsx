import React, { useEffect } from 'react';
import { ArrowRight, Check, ExternalLink, Info, X } from 'lucide-react';
import { useApp } from '../context/ThemeLanguageContext';
import { PortfolioProject } from '../types';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onConsultSimilar: (project: PortfolioProject) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onConsultSimilar,
}) => {
  const { t } = useApp();

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-zinc-200 dark:border-white/[0.12] bg-white dark:bg-[#111115] text-zinc-900 dark:text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#111115]/95 backdrop-blur-md border-b border-zinc-200 dark:border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono min-w-0">
            <span
              className={`font-semibold ${
                project.kind === 'real'
                  ? 'text-[#9a6f26] dark:text-[#d4af6a]'
                  : 'text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {project.kind === 'real'
                ? t('portfolio_badge_real')
                : t('portfolio_badge_conceptual')}
            </span>
            <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
              ·
            </span>
            <span className="text-zinc-500 dark:text-zinc-400 truncate">{project.industry}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('portfolio_modal_close')}
            className="p-2 rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual */}
        <div className="aspect-[16/9] bg-zinc-950 overflow-hidden border-b border-zinc-200 dark:border-white/[0.08]">
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            style={{ objectPosition: project.imageObjectPosition || 'center center' }}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3
              id="project-modal-title"
              className="text-2xl font-bold text-zinc-950 dark:text-zinc-50"
            >
              {project.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {project.kind === 'conceptual' && (
            <div className="flex items-start gap-2.5 p-4 rounded-lg bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-700 dark:text-zinc-300">
              <Info className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-0.5" />
              <span>{t('portfolio_modal_conceptual_note')}</span>
            </div>
          )}

          <div className="space-y-2">
            <h4 className="text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a]">
              {t('portfolio_modal_context')}
            </h4>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {project.context}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold text-[#9a6f26] dark:text-[#d4af6a]">
              {t('portfolio_modal_implementation')}
            </h4>
            <ul className="space-y-2.5">
              {project.implementation.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                >
                  <Check className="w-4 h-4 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-white/[0.08]">
            <h4 className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400">
              {t('portfolio_modal_stack')}
            </h4>
            <p className="text-xs font-mono text-zinc-700 dark:text-zinc-300">
              {project.stack.join(' · ')}
            </p>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-zinc-200 dark:border-white/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200/80 dark:hover:bg-white/[0.09] border border-zinc-300/80 dark:border-white/[0.1] rounded-md transition-colors"
              >
                <span>{t('portfolio_btn_visit')}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={() => onConsultSimilar(project)}
              className="btn-gold-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-md cursor-pointer"
            >
              <span>{t('portfolio_modal_cta')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
