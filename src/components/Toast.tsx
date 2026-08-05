import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Star, Bookmark } from 'lucide-react';

interface ToastProps {
  message: string | null;
  type?: 'success' | 'rating' | 'favorite';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  if (!message) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        onClick={onClose}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-700 cursor-pointer max-w-md"
      >
        <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
          {type === 'rating' ? (
            <Star className="w-5 h-5 fill-amber-400" />
          ) : type === 'favorite' ? (
            <Bookmark className="w-5 h-5" />
          ) : (
            <CheckCircle2 className="w-5 h-5" />
          )}
        </div>
        <span className="text-xs font-semibold tracking-tight">{message}</span>
      </motion.div>
    </AnimatePresence>
  );
};
