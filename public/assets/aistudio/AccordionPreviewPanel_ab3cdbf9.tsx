import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, CheckCircle2, Sparkles } from 'lucide-react';
import { CalculatorPreviewMeta } from '../data/calculatorPreviews';

interface AccordionPreviewPanelProps {
  preview: CalculatorPreviewMeta | null;
  lang: 'es' | 'en';
  expressTimeLabel?: string;
  /**
   * 'inline' renders inside an existing card (Step 02 add-on rows, matching FAQ accordion).
   * 'drawer' renders as a full-width standalone accordion panel below a multi-column grid (Steps 01 & 03).
   */
  mode?: 'inline' | 'drawer';
}

/**
 * FAQ-style expanding preview panel toggled via button click to reveal
 * a large, high-resolution representative visual with an editorial caption.
 */
export const AccordionPreviewPanel: React.FC<AccordionPreviewPanelProps> = ({
  preview,
  lang,
  expressTimeLabel,
  mode = 'inline',
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [preview?.key]);

  const isDrawer = mode === 'drawer';

  return (
    <AnimatePresence initial={false}>
      {preview && (
        <motion.div
          key={isDrawer ? 'drawer-shell' : `inline-${preview.key}`}
          data-testid={`accordion-preview-${preview.key}`}
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: 'auto',
            opacity: 1,
            transition: {
              height: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.3, ease: 'easeOut' },
            },
          }}
          exit={{
            height: 0,
            opacity: 0,
            transition: {
              height: { duration: 0.32, ease: [0.4, 0, 0.2, 1] },
              opacity: { duration: 0.24, ease: 'easeIn' },
            },
          }}
          className="overflow-hidden will-change-[height,opacity] motion-reduce:transition-none"
        >
          <div
            className={
              isDrawer
                ? 'pt-3 pb-1'
                : 'px-4 pb-4 pt-3 border-t border-stone-200/80 dark:border-white/[0.08]'
            }
          >
            <div
              className={
                isDrawer
                  ? 'rounded-2xl border border-amber-500/45 dark:border-amber-400/35 bg-white dark:bg-[#101016] shadow-xl shadow-black/10 dark:shadow-black/50 overflow-hidden'
                  : 'rounded-xl border border-stone-200/90 dark:border-amber-400/25 bg-[#0c0c11] overflow-hidden shadow-lg shadow-black/25'
              }
            >
              {/* Large High-Resolution Showcase Viewport */}
              <div className="relative h-[220px] sm:h-[310px] w-full overflow-hidden bg-[#09090d]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={preview.key}
                    initial={{ opacity: 0.25, scale: 1.015 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    }}
                    exit={{
                      opacity: 0.2,
                      transition: { duration: 0.16 },
                    }}
                    className="w-full h-full"
                  >
                    {preview.variant === 'express-sprint' ? (
                      <ExpressSprintVisual
                        lang={lang}
                        expressTimeLabel={expressTimeLabel || preview.eyebrow}
                      />
                    ) : preview.image && !imageError ? (
                      <>
                        <img
                          src={preview.image}
                          alt={preview.alt}
                          referrerPolicy="no-referrer"
                          decoding="async"
                          onError={() => setImageError(true)}
                          className="w-full h-full object-cover object-center block"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0c0c11] via-[#0c0c11]/40 to-transparent"
                        />
                      </>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#13131b] to-[#0a0a0e] p-6 text-center">
                        <Sparkles className="w-6 h-6 text-amber-300" />
                        <span className="text-sm font-semibold text-amber-100">
                          {preview.title}
                        </span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Crisp Editorial Caption Strip */}
              <div className="px-4 py-3 sm:px-5 sm:py-3.5 bg-[#0e0e14] border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono font-semibold text-amber-300">
                      {preview.eyebrow}
                    </span>
                    <span aria-hidden="true" className="text-neutral-600">
                      ·
                    </span>
                    <span className="font-bold text-white">{preview.title}</span>
                  </div>
                  <p className="text-xs text-neutral-300 mt-0.5 leading-relaxed">
                    {preview.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface ExpressSprintVisualProps {
  lang: 'es' | 'en';
  expressTimeLabel: string;
}

const ExpressSprintVisual: React.FC<ExpressSprintVisualProps> = ({
  lang,
  expressTimeLabel,
}) => {
  const phases =
    lang === 'en'
      ? [
          { step: '01', label: 'UI/UX Approval', sub: 'Day 1' },
          { step: '02', label: 'Dedicated Dev Sprint', sub: 'Priority Squad' },
          { step: '03', label: 'QA & Priority Launch', sub: 'Live Delivery' },
        ]
      : [
          { step: '01', label: 'Diseño & Aprobación', sub: 'Día 1' },
          { step: '02', label: 'Desarrollo Dedicado', sub: 'Equipo Exclusivo' },
          { step: '03', label: 'QA & Lanzamiento', sub: 'Entrega en Vivo' },
        ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#121118] via-[#0c0b10] to-[#1d1407] p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundSize: '28px 28px',
          backgroundImage:
            'linear-gradient(to right, rgba(245, 208, 138, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(245, 208, 138, 0.09) 1px, transparent 1px)',
        }}
      />

      {/* Top Sprint Header */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
            <Zap className="w-5 h-5" />
          </span>
          <div>
            <span className="block text-[11px] font-mono text-amber-300/90 uppercase tracking-wider">
              {lang === 'en' ? 'Accelerated Engineering Track' : 'Carril de Ingeniería Prioritaria'}
            </span>
            <span className="block text-sm sm:text-base font-extrabold text-white leading-tight mt-0.5">
              {expressTimeLabel}
            </span>
          </div>
        </div>
        <span className="text-xs sm:text-sm font-mono font-extrabold text-emerald-300 tabular-nums shrink-0">
          2× {lang === 'en' ? 'Faster' : 'Más rápido'}
        </span>
      </div>

      {/* Visual Sprint Comparison Bars */}
      <div className="relative z-10 space-y-3 my-2">
        <div>
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-1.5">
            <span>{lang === 'en' ? 'Standard Production Queue' : 'Cronograma Estándar'}</span>
            <span className="font-mono tabular-nums">100%</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-full rounded-full bg-neutral-600/80" />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs text-amber-200 font-semibold mb-1.5">
            <span>
              {lang === 'en' ? 'Express Priority Sprint' : 'Sprint Express Dedicado'}
            </span>
            <span className="font-mono tabular-nums text-amber-300">
              −50% {lang === 'en' ? 'delivery time' : 'tiempo de entrega'}
            </span>
          </div>
          <div className="h-3 rounded-full bg-white/10 overflow-hidden p-0.5">
            <div className="h-full w-[52%] rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 shadow-[0_0_16px_rgba(245,158,11,0.55)]" />
          </div>
        </div>
      </div>

      {/* 3-Milestone Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-2.5">
        {phases.map((phase) => (
          <div
            key={phase.step}
            className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5"
          >
            <div className="flex items-center justify-between text-xs font-mono text-amber-300">
              <span>{phase.step}</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <span className="block text-xs text-white font-bold truncate mt-1">
              {phase.label}
            </span>
            <span className="block text-[11px] text-neutral-400 truncate mt-0.5">
              {phase.sub}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
