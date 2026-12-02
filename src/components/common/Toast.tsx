import React from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3 px-4 sm:px-5 py-3 rounded-2xl bg-white/95 dark:bg-[#121822]/95 text-slate-900 dark:text-white backdrop-blur-[24px] border border-slate-200 dark:border-white/20 shadow-[0_15px_40px_rgba(15,23,42,0.15)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.8)] text-xs sm:text-sm max-w-[calc(100vw-2rem)] animate-in fade-in slide-in-from-bottom-3 duration-200">
      <div className="w-6 h-6 rounded-full bg-emerald-500/15 dark:bg-emerald-500/20 border border-emerald-500/35 dark:border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
        <Check className="w-3.5 h-3.5" />
      </div>
      <span className="font-medium break-words">{message}</span>
      <button 
        onClick={onClose}
        aria-label="Dismiss notification"
        className="ml-2 text-slate-400 dark:text-white/50 hover:text-slate-700 dark:hover:text-white text-xs cursor-pointer shrink-0"
      >
        ✕
      </button>
    </div>
  );
};
