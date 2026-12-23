import React from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CalculatorPreviewMeta } from '../types';

interface AccordionPreviewPanelProps {
  preview: CalculatorPreviewMeta | null;
  mode: 'inline' | 'drawer';
}

export const AccordionPreviewPanel: React.FC<AccordionPreviewPanelProps> = ({
  preview,
  mode,
}) => {
  return (
    <AnimatePresence initial={false}>
      {preview && (
        <motion.div
          key={preview.key}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className={
            mode === 'drawer'
              ? 'mt-3 rounded-lg border border-zinc-200 dark:border-white/[0.1] bg-zinc-50 dark:bg-[#121218] p-4 sm:p-5'
              : 'border-t border-zinc-200 dark:border-white/[0.08] bg-zinc-50/90 dark:bg-[#0d0d12] p-4'
          }
        >
          <div
            className={`grid grid-cols-1 ${
              preview.image ? 'sm:grid-cols-12' : ''
            } gap-4 items-center`}
          >
            {preview.image && (
              <div className="sm:col-span-5 aspect-[16/10] rounded-md overflow-hidden border border-zinc-200 dark:border-white/[0.08] bg-zinc-900">
                <img
                  src={preview.image}
                  alt={preview.imageAlt || preview.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className={preview.image ? 'sm:col-span-7 space-y-2.5' : 'space-y-2.5'}>
              <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                {preview.title}
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {preview.summary}
              </p>
              <ul className="space-y-1.5 pt-1">
                {preview.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300"
                  >
                    <Check className="w-3.5 h-3.5 text-[#9a6f26] dark:text-[#d4af6a] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
