import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NotificationToastProps {
  visible: boolean;
  title: string;
  message: string;
  onClose: () => void;
  duration?: number;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({
  visible,
  title,
  message,
  onClose,
  duration = 5500,
}) => {
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [visible, duration, onClose]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-4 right-4 sm:left-6 sm:right-auto z-50 max-w-sm w-auto pointer-events-auto"
        >
          <div className="relative overflow-hidden rounded-2xl bg-white/95 dark:bg-[#0e0e14]/95 backdrop-blur-xl border border-stone-200/90 dark:border-amber-400/30 shadow-2xl shadow-black/15 dark:shadow-black/60 p-4 flex items-start gap-3.5">
            <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
              <CheckCircle2 className="w-4 h-4" />
            </div>

            <div className="min-w-0 flex-1 pr-1">
              <p className="text-xs sm:text-sm font-bold text-stone-950 dark:text-white leading-snug">
                {title}
              </p>
              <p className="text-xs text-stone-600 dark:text-neutral-300 mt-0.5 leading-relaxed break-words">
                {message}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="p-1 rounded-lg text-stone-400 hover:text-stone-700 dark:text-neutral-400 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>

            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: duration / 1000, ease: 'linear' }}
              className=" origin-left absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-emerald-400 via-amber-400 to-amber-500"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
