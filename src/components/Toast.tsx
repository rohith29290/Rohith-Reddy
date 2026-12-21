import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!message) {
      return;
    }
    const timer = window.setTimeout(onDismiss, 4500);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 left-5 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-white/[0.12] bg-[#171717] px-4 py-3 text-xs leading-relaxed text-[#F5F5F5] shadow-2xl"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
          <span className="flex-1">{message}</span>
          <button
            type="button"
            onClick={onDismiss}
            className="text-[#A1A1AA] hover:text-[#F5F5F5]"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
