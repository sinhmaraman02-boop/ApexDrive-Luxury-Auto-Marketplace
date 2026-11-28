import React from 'react';
import { MaterialIcon } from '../common/MaterialIcon';

export type SortOption =
  | 'featured'
  | 'price-desc'
  | 'price-asc'
  | 'rating'
  | 'hp-desc';

interface CatalogToolbarProps {
  activeFilters: string[];
  onRemoveFilter: (chip: string) => void;
  onClearAll: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  visibleCount: number;
}

export const CatalogToolbar: React.FC<CatalogToolbarProps> = ({
  activeFilters,
  onRemoveFilter,
  onClearAll,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  visibleCount,
}) => {
  return (
    <section className="bg-surface-container-low/80 backdrop-blur-xl rounded-xl p-space-md mb-space-lg shadow-md">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-md pb-space-sm">
        <div className="flex flex-wrap items-center gap-space-sm">
          <span className="font-label-telemetry text-label-telemetry uppercase text-outline shrink-0">
            Active Filters:
          </span>
          {activeFilters.map((chip) => (
            <div
              key={chip}
              className="flex items-center gap-1.5 bg-surface-container-high px-space-sm py-1 rounded text-on-surface font-label-telemetry text-[11px] uppercase"
            >
              <span>{chip}</span>
              <button
                type="button"
                onClick={() => onRemoveFilter(chip)}
                className="hover:text-secondary-container transition-colors flex items-center"
                aria-label={`Remove filter ${chip}`}
              >
                <MaterialIcon name="close" className="text-[14px]" />
              </button>
            </div>
          ))}
          {activeFilters.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="font-label-telemetry text-[11px] text-secondary hover:underline uppercase tracking-wider ml-space-xs"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Search & Sorting */}
        <div className="flex flex-wrap items-center gap-space-md">
          <div className="relative min-w-[240px] flex-1 sm:flex-initial">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search filtered records..."
              className="w-full bg-surface-container rounded-lg px-space-md py-1.5 pl-8 font-body-sm text-body-sm text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-1 focus:ring-secondary-container"
            />
            <MaterialIcon
              name="filter_list"
              className="text-[16px] text-outline absolute left-2.5 top-2.5"
            />
          </div>

          <div className="flex items-center gap-space-xs">
            <label
              htmlFor="catalog-sort"
              className="font-label-telemetry text-label-telemetry uppercase text-outline"
            >
              Sort:
            </label>
            <div className="relative">
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="bg-surface-container text-on-surface font-label-telemetry text-label-telemetry rounded-lg px-space-md py-1.5 pr-8 appearance-none focus:outline-none focus:ring-1 focus:ring-secondary-container cursor-pointer uppercase"
              >
                <option value="featured">Featured</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="rating">Customer Ratings</option>
                <option value="hp-desc">Horsepower: Max</option>
              </select>
              <MaterialIcon
                name="expand_more"
                className="text-[16px] text-outline absolute right-2 top-2 pointer-events-none"
              />
            </div>
          </div>

          <div className="flex items-center bg-surface-container p-0.5 rounded-lg">
            <button
              type="button"
              aria-label="Grid view"
              onClick={() => onViewModeChange('grid')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'grid'
                  ? 'bg-surface-container-high text-secondary'
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              <MaterialIcon name="grid_view" className="text-[18px]" />
            </button>
            <button
              type="button"
              aria-label="List view"
              onClick={() => onViewModeChange('list')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'list'
                  ? 'bg-surface-container-high text-secondary'
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              <MaterialIcon name="view_list" className="text-[18px]" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-outline font-label-telemetry text-[11px] pt-space-xs">
        <div>
          Showing <span className="text-on-surface font-bold">1–{visibleCount}</span> of{' '}
          <span className="text-on-surface font-bold">2,458</span> products
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary" />
          <span>LATENCY: 14MS • ENCRYPTED CATALOG STREAM</span>
        </div>
      </div>
    </section>
  );
};
