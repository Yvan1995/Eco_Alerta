import React from 'react';
import { useApp } from '../context/AppContext';

export const Toast = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  const isSuccess = toastMessage.type === 'success';
  const isInfo = toastMessage.type === 'info';

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[9999] w-[90%] max-w-sm animate-fade-in-up">
      <div className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl shadow-xl border backdrop-blur-md transition-all ${
        isSuccess 
          ? 'bg-primary/95 text-on-primary border-primary-fixed-dim/40 shadow-[0_8px_30px_rgba(0,108,73,0.3)]' 
          : 'bg-inverse-surface/95 text-inverse-on-surface border-outline-variant/30 shadow-[0_8px_30px_rgba(33,49,69,0.3)]'
      }`}>
        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
          {isSuccess ? 'check_circle' : 'info'}
        </span>
        <p className="text-sm font-medium leading-snug flex-1">
          {toastMessage.message}
        </p>
      </div>
    </div>
  );
};
