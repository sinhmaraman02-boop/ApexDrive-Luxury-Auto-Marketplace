import React from 'react';
import { useStore } from '../../context/StoreContext';
import { MaterialIcon } from './MaterialIcon';

export const ToastBanner: React.FC = () => {
  const { toastMessage, dismissToast } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-space-sm rounded-xl bg-surface-container-highest/95 backdrop-blur-2xl px-space-md py-3 shadow-[0_12px_36px_rgba(0,0,0,0.75)] ring-1 ring-secondary-container/40"
    >
      <span className="h-2 w-2 rounded-full bg-secondary-container animate-pulse" />
      <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-on-surface">
        {toastMessage}
      </span>
      <button
        type="button"
        onClick={dismissToast}
        className="text-outline hover:text-on-surface transition-colors ml-1"
        aria-label="Dismiss notification"
      >
        <MaterialIcon name="close" className="text-[16px]" />
      </button>
    </div>
  );
};
