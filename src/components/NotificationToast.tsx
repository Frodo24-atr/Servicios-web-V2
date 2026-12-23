import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/ThemeLanguageContext';

interface NotificationToastProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({
  visible,
  onClose,
  title,
  message,
}) => {
  const { t } = useApp();

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onClose, 6000);
    return () => window.clearTimeout(timer);
  }, [visible, onClose]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-lg border border-zinc-200 dark:border-white/[0.12] bg-white dark:bg-[#141419] p-4 shadow-xl flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{title}</p>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-0.5 leading-relaxed">
              {message}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('toast_close')}
            className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
