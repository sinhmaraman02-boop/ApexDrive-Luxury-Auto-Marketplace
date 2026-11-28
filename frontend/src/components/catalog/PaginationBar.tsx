import React from 'react';
import { MaterialIcon } from '../common/MaterialIcon';

interface PaginationBarProps {
  perPage: number;
  onPerPageChange: (value: number) => void;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export const PaginationBar: React.FC<PaginationBarProps> = ({
  perPage,
  onPerPageChange,
  currentPage,
  onPageChange,
}) => {
  const pageSizes = [18, 36, 72];
  const pages = [1, 2, 3, 4];

  return (
    <nav
      aria-label="Catalog pages"
      className="mt-space-xl bg-surface-container-low/90 backdrop-blur-md rounded-xl p-space-md flex flex-col sm:flex-row items-center justify-between gap-space-md shadow-md"
    >
      <div className="flex items-center gap-space-xs font-label-telemetry text-label-telemetry">
        <span className="text-outline uppercase">Per Page:</span>
        {pageSizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => onPerPageChange(size)}
            className={
              perPage === size
                ? 'px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-bold'
                : 'px-2.5 py-1 rounded bg-surface-container text-on-surface hover:text-secondary transition-colors'
            }
          >
            {size}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1.5 font-label-telemetry text-label-telemetry">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          className="p-2 rounded bg-surface-container text-outline hover:text-on-surface transition-colors flex items-center justify-center"
          aria-label="Previous page"
        >
          <MaterialIcon name="chevron_left" className="text-[16px]" />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={
              currentPage === p
                ? 'w-8 h-8 rounded bg-primary-container text-on-primary-container font-bold flex items-center justify-center'
                : 'w-8 h-8 rounded bg-surface-container text-on-surface hover:bg-surface-container-high flex items-center justify-center transition-colors'
            }
          >
            {p}
          </button>
        ))}
        <span className="text-outline px-1">...</span>
        <button
          type="button"
          onClick={() => onPageChange(128)}
          className={
            currentPage === 128
              ? 'w-8 h-8 rounded bg-primary-container text-on-primary-container font-bold flex items-center justify-center'
              : 'w-8 h-8 rounded bg-surface-container text-on-surface hover:bg-surface-container-high flex items-center justify-center transition-colors'
          }
        >
          128
        </button>
        <button
          type="button"
          onClick={() => onPageChange(Math.min(128, currentPage + 1))}
          className="p-2 rounded bg-surface-container text-outline hover:text-on-surface transition-colors flex items-center justify-center"
          aria-label="Next page"
        >
          <MaterialIcon name="chevron_right" className="text-[16px]" />
        </button>
      </div>

      <div className="font-label-telemetry text-[11px] text-outline uppercase">
        JUMP TO RECORD:{' '}
        <span className="text-secondary font-bold">
          PAGE {String(currentPage).padStart(2, '0')} / 128
        </span>
      </div>
    </nav>
  );
};
