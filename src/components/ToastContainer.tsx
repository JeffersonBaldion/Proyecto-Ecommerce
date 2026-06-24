import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../store';
import { removeToast } from '../store/slices/uiSlice';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer() {
  const toasts = useAppSelector(state => state.ui.toasts);
  const dispatch = useAppDispatch();

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map(toast => (
          <ToastItem key={toast.id} toast={toast} onClose={(id) => dispatch(removeToast(id))} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({ toast, onClose }: { key?: string; toast: any; onClose: (id: string) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-500 shrink-0" />,
  };

  const borderColors = {
    success: 'border-emerald-500/20 bg-white dark:bg-neutral-900 shadow-emerald-500/5',
    error: 'border-rose-500/20 bg-white dark:bg-neutral-900 shadow-rose-500/5',
    info: 'border-blue-500/20 bg-white dark:bg-neutral-900 shadow-blue-500/5',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
      className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-lg ${borderColors[toast.type]} backdrop-blur-md`}
      layout
    >
      {icons[toast.type]}
      <div className="flex-1 text-sm font-medium text-neutral-800 dark:text-neutral-200">
        {toast.text}
      </div>
      <button
        onClick={() => onClose(toast.id)}
        className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
