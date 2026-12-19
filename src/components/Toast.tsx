import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Toast() {
  const toast = useStore((state) => state.toast);
  const clearToast = useStore((state) => state.clearToast);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(clearToast, 2600);
    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-3 bg-deep text-cream px-5 py-3.5 rounded-full shadow-xl text-sm"
          role="status"
        >
          <span className="w-6 h-6 rounded-full bg-saffron text-deep grid place-items-center"><Check size={14} strokeWidth={3} /></span>
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
