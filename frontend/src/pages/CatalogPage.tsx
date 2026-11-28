import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { CatalogToolbar, SortOption } from '../components/catalog/CatalogToolbar';
import { CompareDrawer } from '../components/catalog/CompareDrawer';
import { FilterSidebar } from '../components/catalog/FilterSidebar';
import { PaginationBar } from '../components/catalog/PaginationBar';
import { ProductCard } from '../components/catalog/ProductCard';
import { MaterialIcon } from '../components/common/MaterialIcon';
import {
  BRAND_FILTERS,
  CATALOG_ITEMS,
  INITIAL_ACTIVE_FILTERS,
} from '../data/catalogData';
import { catalogApi } from '../services/api';
import { CatalogItem } from '../types/marketplace';

const PATH_CATEGORY_MAP: Record<string, string> = {
  '/superbikes': 'superbikes',
  '/oem-spare-parts': 'oem-spare-parts',
  '/performance-accessories': 'performance-accessories',
  '/tyres-wheels': 'tyres-wheels',
  '/electronics': 'electronics',
};

export const CatalogPage: React.FC = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || PATH_CATEGORY_MAP[location.pathname] || '';
  const urlQuery = searchParams.get('q') || '';

  const [activeFilters, setActiveFilters] = useState<string[]>(INITIAL_ACTIVE_FILTERS);
  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedBrands, setSelectedBrands] = useState<string[]>(() =>
    BRAND_FILTERS.filter((b) => b.defaultChecked).map((b) => b.name)
  );
  const [brandFilterActive, setBrandFilterActive] = useState(false);
  const [minRating, setMinRating] = useState(4);
  const [perPage, setPerPage] = useState(18);
  const [currentPage, setCurrentPage] = useState(1);
  const [catalogItems, setCatalogItems] = useState<CatalogItem[]>(CATALOG_ITEMS);

  useEffect(() => {
    let cancelled = false;
    catalogApi
      .list()
      .then((res) => {
        if (!cancelled && res.items.length > 0) {
          setCatalogItems(res.items);
        }
      })
      .catch(() => {
        // Fallback to local sample data if backend is offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setSearchQuery(urlQuery);
  }, [urlQuery]);

  const handleToggleBrand = (brand: string) => {
    setBrandFilterActive(true);
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleRemoveFilterChip = (chip: string) => {
    setActiveFilters((prev) => prev.filter((c) => c !== chip));
    if (chip === 'Porsche') {
      setSelectedBrands((prev) => prev.filter((b) => b !== 'Porsche'));
    }
  };

  const handleResetAll = () => {
    setActiveFilters([]);
    setSearchQuery('');
    setBrandFilterActive(false);
    setSelectedBrands(BRAND_FILTERS.filter((b) => b.defaultChecked).map((b) => b.name));
    setMinRating(3);
    setSortBy('featured');
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = catalogItems.filter((item) => {
      if (urlCategory && item.category !== urlCategory) {
        return false;
      }
      if (brandFilterActive && selectedBrands.length > 0 && !selectedBrands.includes(item.brand)) {
        return false;
      }
      if (item.rating < minRating) {
        return false;
      }
      if (query) {
        const haystack = `${item.title} ${item.subtitle} ${item.brand} ${item.codeLeft} ${item.codeRight}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'hp-desc') {
      sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  }, [catalogItems, urlCategory, brandFilterActive, selectedBrands, minRating, searchQuery, sortBy]);

  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full max-w-[1440px] mx-auto px-space-md md:px-margin pb-space-xl">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-primary-container/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute top-40 right-10 w-80 h-80 bg-secondary-container/10 rounded-full blur-[100px] pointer-events-none -z-10" />

        {/* Header & Breadcrumbs */}
        <section className="pt-space-md pb-space-lg">
          <div className="flex flex-wrap items-center gap-space-xs font-label-telemetry text-label-telemetry text-outline uppercase tracking-widest mb-space-sm">
            <Link to="/" className="hover:text-secondary transition-colors">
              Home
            </Link>
            <MaterialIcon name="chevron_right" className="text-[14px]" />
            <Link to="/catalog" className="hover:text-secondary transition-colors">
              Marketplace
            </Link>
            <MaterialIcon name="chevron_right" className="text-[14px]" />
            <span className="text-secondary font-semibold">
              Catalog &amp; Performance Inventory
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
            <div>
              <div className="flex items-center gap-space-xs mb-space-xs">
                <span className="inline-flex h-2 w-2 rounded-full bg-secondary-container animate-pulse" />
                <span className="font-label-telemetry text-[11px] uppercase tracking-[0.2em] text-secondary">
                  Verified Atelier Grid • Node 04-IN
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase tracking-tight font-bold">
                Automotive Catalog <span className="text-secondary-container">&amp;</span>{' '}
                Performance Parts
              </h1>
              <p className="font-body-md text-body-md text-outline mt-1 max-w-3xl">
                Browse 2,450+ verified vehicles, genuine OEM components, and race accessories
                engineered for track discipline and hyper-luxury touring.
              </p>
            </div>

            <div className="flex items-center gap-space-sm bg-surface-container-low px-space-md py-space-sm rounded-xl shrink-0 shadow-sm w-max">
              <MaterialIcon name="verified_user" className="text-secondary text-[20px]" />
              <div className="flex flex-col">
                <span className="font-label-telemetry text-[10px] uppercase text-outline">
                  Real-Time Registry
                </span>
                <span className="font-headline-sm text-headline-sm text-on-surface font-bold leading-tight">
                  2,458{' '}
                  <span className="font-label-telemetry text-label-telemetry text-secondary-container font-normal">
                    Active Units
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Control Toolbar */}
        <CatalogToolbar
          activeFilters={
            urlCategory
              ? [...activeFilters, `Category: ${urlCategory.replace(/-/g, ' ')}`]
              : activeFilters
          }
          onRemoveFilter={(chip) => {
            if (chip.startsWith('Category: ')) {
              setSearchParams({});
            } else {
              handleRemoveFilterChip(chip);
            }
          }}
          onClearAll={handleResetAll}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          visibleCount={filteredItems.length > 0 ? Math.max(18, filteredItems.length) : 0}
        />

        {/* Workspace: Sidebar + Product Grid */}
        <div className="flex flex-col lg:flex-row gap-space-lg items-start">
          <FilterSidebar
            selectedBrands={selectedBrands}
            onToggleBrand={handleToggleBrand}
            minRating={minRating}
            onChangeRating={setMinRating}
            onResetFilters={handleResetAll}
          />

          <div className="flex-1 w-full">
            {filteredItems.length === 0 ? (
              <div className="bg-surface-container-low rounded-xl p-space-xl text-center">
                <p className="font-headline-sm text-headline-sm text-on-surface mb-space-sm">
                  No matching chassis or components found
                </p>
                <p className="font-body-sm text-outline mb-space-md">
                  Reset active parameters to view all verified atelier allocations.
                </p>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="px-space-lg py-2.5 rounded-lg bg-primary-container text-on-primary-container font-label-telemetry text-label-telemetry uppercase tracking-wider font-bold"
                >
                  Reset Telemetry Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'list'
                    ? 'grid grid-cols-1 gap-space-lg'
                    : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-lg'
                }
              >
                {filteredItems.map((item) => (
                  <ProductCard key={item.id} item={item} viewMode={viewMode} />
                ))}
              </div>
            )}

            <PaginationBar
              perPage={perPage}
              onPerPageChange={setPerPage}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>

        <CompareDrawer />
      </div>
    </div>
  );
};
