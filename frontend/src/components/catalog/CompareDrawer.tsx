import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { MaterialIcon } from '../common/MaterialIcon';

export const CompareDrawer: React.FC = () => {
  const { compareList, removeCompare, clearCompare } = useStore();

  if (compareList.length === 0) return null;

  return (
    <aside
      aria-label="Compare vehicles drawer"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-4xl bg-surface-container-highest/95 backdrop-blur-2xl rounded-2xl p-space-md shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-md">
          <div className="flex items-center gap-space-xs text-secondary-container">
            <MaterialIcon name="compare_arrows" className="text-[24px]" />
            <div className="flex flex-col">
              <span className="font-label-telemetry text-label-telemetry uppercase font-bold text-on-surface">
                Telemetry Comparison
              </span>
              <span className="font-label-telemetry text-[10px] text-outline">
                {compareList.length} SLOTS OCCUPIED (MAX 3)
              </span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-space-sm">
            {compareList.map((slot) => (
              <div
                key={slot.id}
                className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-lg"
              >
                <div className="w-8 h-8 rounded overflow-hidden bg-surface shrink-0">
                  <img src={slot.thumb} alt={slot.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label-telemetry text-[11px] text-on-surface font-bold uppercase truncate max-w-[130px]">
                    {slot.title}
                  </span>
                  <span className="font-label-telemetry text-[9px] text-secondary font-semibold">
                    {slot.specSummary}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => removeCompare(slot.id)}
                  className="text-outline hover:text-error transition-colors ml-1"
                  aria-label={`Remove ${slot.title} from comparison`}
                >
                  <MaterialIcon name="close" className="text-[14px]" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-space-sm w-full md:w-auto justify-end">
          <button
            type="button"
            onClick={clearCompare}
            className="font-label-telemetry text-label-telemetry text-outline hover:text-on-surface uppercase transition-colors px-2"
          >
            Clear
          </button>
          <Link
            to="/vehicles/porsche-911-gt3-rs"
            className="inline-flex items-center gap-space-xs px-space-md py-2.5 bg-secondary-container text-on-secondary-container hover:bg-secondary font-label-telemetry text-label-telemetry font-bold uppercase tracking-wider rounded-lg shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all"
          >
            <MaterialIcon name="difference" className="text-[18px]" />
            <span>Compare Specs Side-by-Side</span>
          </Link>
        </div>
      </div>
    </aside>
  );
};
