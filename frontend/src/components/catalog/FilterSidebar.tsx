import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BRAND_FILTERS,
  CATALOG_CATEGORIES_TREE,
  CONDITION_FILTERS,
  DISPATCH_FILTERS,
  POWERTRAIN_FILTERS,
} from '../../data/catalogData';
import { MaterialIcon } from '../common/MaterialIcon';

interface FilterSidebarProps {
  selectedBrands: string[];
  onToggleBrand: (brand: string) => void;
  minRating: number;
  onChangeRating: (rating: number) => void;
  onResetFilters: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedBrands,
  onToggleBrand,
  minRating,
  onChangeRating,
  onResetFilters,
}) => {
  const [minPrice, setMinPrice] = useState('₹ 50,00,000');
  const [maxPrice, setMaxPrice] = useState('₹ 4,50,00,000');
  const [checkedCategories, setCheckedCategories] = useState<string[]>(() =>
    CATALOG_CATEGORIES_TREE.flatMap((g) =>
      g.items.filter((i) => i.defaultChecked).map((i) => i.label)
    )
  );
  const [checkedPowertrains, setCheckedPowertrains] = useState<string[]>(() =>
    POWERTRAIN_FILTERS.filter((p) => p.defaultChecked).map((p) => p.name)
  );
  const [checkedConditions, setCheckedConditions] = useState<string[]>(() =>
    CONDITION_FILTERS.filter((c) => c.defaultChecked).map((c) => c.name)
  );
  const [checkedDispatch, setCheckedDispatch] = useState<string[]>(() =>
    DISPATCH_FILTERS.filter((d) => d.defaultChecked).map((d) => d.name)
  );

  const toggleInList = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  return (
    <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-space-md">
      <div className="bg-surface-container-low/90 backdrop-blur-xl p-space-md rounded-xl shadow-sm">
        <div className="flex items-center justify-between mb-space-md">
          <div className="flex items-center gap-space-xs">
            <MaterialIcon name="tune" className="text-secondary text-[20px]" />
            <h2 className="font-headline-sm text-headline-sm uppercase text-on-surface font-bold text-[18px]">
              Parameters
            </h2>
          </div>
          <button
            type="button"
            onClick={onResetFilters}
            className="font-label-telemetry text-[10px] text-outline hover:text-secondary uppercase"
          >
            Reset
          </button>
        </div>

        {/* Price Dual Slider Module */}
        <div className="space-y-space-sm pb-space-md mb-space-md bg-surface-container-lowest/60 p-space-sm rounded-lg">
          <div className="flex items-center justify-between">
            <label className="font-label-telemetry text-label-telemetry uppercase text-on-surface font-semibold">
              Price Deck (INR)
            </label>
            <span className="font-label-telemetry text-[10px] text-secondary">₹5K - ₹4.5CR</span>
          </div>
          <div className="relative py-2">
            <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-container to-secondary-container rounded-full"
                style={{ width: '78%', marginLeft: '5%' }}
              />
            </div>
            <div className="absolute top-1 left-[5%] w-3.5 h-3.5 rounded-full bg-surface-container-lowest ring-2 ring-secondary-container cursor-pointer shadow" />
            <div className="absolute top-1 left-[83%] w-3.5 h-3.5 rounded-full bg-surface-container-lowest ring-2 ring-secondary-container cursor-pointer shadow" />
          </div>
          <div className="grid grid-cols-2 gap-space-xs font-label-telemetry text-[11px]">
            <div>
              <span className="text-outline text-[9px] block">MIN (₹)</span>
              <input
                type="text"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full bg-surface-container rounded px-2 py-1 text-on-surface text-[11px] focus:outline-none focus:ring-1 focus:ring-secondary-container"
              />
            </div>
            <div>
              <span className="text-outline text-[9px] block">MAX (₹)</span>
              <input
                type="text"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-surface-container rounded px-2 py-1 text-on-surface text-[11px] focus:outline-none focus:ring-1 focus:ring-secondary-container"
              />
            </div>
          </div>
        </div>

        {/* Category Tree Accordion */}
        <div className="space-y-space-xs mb-space-md">
          <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline block mb-space-xs">
            Categories
          </span>
          {CATALOG_CATEGORIES_TREE.map((group) => (
            <details
              key={group.id}
              open={group.defaultOpen}
              className="group bg-surface-container/50 rounded-lg p-space-xs"
            >
              <summary className="flex items-center justify-between cursor-pointer font-label-telemetry text-label-telemetry uppercase text-on-surface select-none py-1">
                <div className="flex items-center gap-space-xs">
                  <MaterialIcon name={group.icon} className="text-[16px] text-secondary" />
                  <span>{group.label}</span>
                </div>
                <MaterialIcon
                  name="expand_more"
                  className="text-[16px] group-open:rotate-180 transition-transform"
                />
              </summary>
              <div className="mt-2 space-y-1.5 pl-space-md font-body-sm text-body-sm text-on-surface-variant">
                {group.items.map((item) => (
                  <label
                    key={item.label}
                    className="flex items-center justify-between cursor-pointer hover:text-secondary"
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={checkedCategories.includes(item.label)}
                        onChange={() =>
                          toggleInList(checkedCategories, setCheckedCategories, item.label)
                        }
                        className="rounded accent-primary-container"
                      />
                      {item.label}
                    </span>
                    <span className="font-label-telemetry text-[10px] text-outline">
                      {item.count}
                    </span>
                  </label>
                ))}
              </div>
            </details>
          ))}
        </div>

        {/* Brand / Marque Filter */}
        <div className="space-y-space-xs mb-space-md pt-space-xs">
          <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline block mb-space-xs">
            Brand / Marque
          </span>
          <div className="space-y-1.5 font-body-sm text-body-sm">
            {BRAND_FILTERS.map((brand) => (
              <label
                key={brand.name}
                className="flex items-center justify-between cursor-pointer hover:text-secondary"
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand.name)}
                    onChange={() => onToggleBrand(brand.name)}
                    className="rounded accent-primary-container"
                  />
                  {brand.name}
                </span>
                <span className="font-label-telemetry text-[10px] text-outline">{brand.count}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Powertrain Configuration */}
        <div className="space-y-space-xs mb-space-md pt-space-xs">
          <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline block mb-space-xs">
            Powertrain Configuration
          </span>
          <div className="space-y-1.5 font-body-sm text-body-sm">
            {POWERTRAIN_FILTERS.map((pt) => (
              <label
                key={pt.name}
                className="flex items-center gap-2 cursor-pointer hover:text-secondary"
              >
                <input
                  type="checkbox"
                  checked={checkedPowertrains.includes(pt.name)}
                  onChange={() =>
                    toggleInList(checkedPowertrains, setCheckedPowertrains, pt.name)
                  }
                  className="rounded accent-primary-container"
                />
                <span>{pt.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Condition & Certification */}
        <div className="space-y-space-xs mb-space-md pt-space-xs">
          <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline block mb-space-xs">
            Condition &amp; Certification
          </span>
          <div className="space-y-1.5 font-body-sm text-body-sm">
            {CONDITION_FILTERS.map((c) => (
              <label
                key={c.name}
                className="flex items-center gap-2 cursor-pointer hover:text-secondary"
              >
                <input
                  type="checkbox"
                  checked={checkedConditions.includes(c.name)}
                  onChange={() => toggleInList(checkedConditions, setCheckedConditions, c.name)}
                  className="rounded accent-primary-container"
                />
                <span>{c.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Dispatch Status */}
        <div className="space-y-space-xs mb-space-md pt-space-xs">
          <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline block mb-space-xs">
            Dispatch Status
          </span>
          <div className="space-y-1.5 font-body-sm text-body-sm">
            {DISPATCH_FILTERS.map((d) => (
              <label
                key={d.name}
                className="flex items-center gap-2 cursor-pointer hover:text-secondary"
              >
                <input
                  type="checkbox"
                  checked={checkedDispatch.includes(d.name)}
                  onChange={() => toggleInList(checkedDispatch, setCheckedDispatch, d.name)}
                  className="rounded accent-primary-container"
                />
                <span className="flex items-center gap-1.5">
                  {d.dot && <span className="w-1.5 h-1.5 rounded-full bg-secondary-container" />}
                  {d.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Client Rating */}
        <div className="space-y-space-xs pt-space-xs">
          <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline block mb-space-xs">
            Client Rating
          </span>
          <div className="space-y-1.5 font-body-sm text-body-sm">
            <label className="flex items-center justify-between cursor-pointer hover:text-secondary">
              <span className="flex items-center gap-1.5">
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === 4}
                  onChange={() => onChangeRating(4)}
                  className="accent-primary-container"
                />
                <span className="flex text-secondary">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <MaterialIcon key={i} name="star" className="text-[16px]" />
                  ))}
                </span>
                <span>4★ &amp; above</span>
              </span>
              <span className="font-label-telemetry text-[10px] text-outline">1,920</span>
            </label>
            <label className="flex items-center justify-between cursor-pointer hover:text-secondary">
              <span className="flex items-center gap-1.5">
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === 3}
                  onChange={() => onChangeRating(3)}
                  className="accent-primary-container"
                />
                <span className="flex text-secondary">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <MaterialIcon key={i} name="star" className="text-[16px]" />
                  ))}
                </span>
                <span>3★ &amp; above</span>
              </span>
              <span className="font-label-telemetry text-[10px] text-outline">538</span>
            </label>
          </div>
        </div>
      </div>

      {/* Telemetry Concierge Promo Box */}
      <div className="bg-gradient-to-br from-surface-container-high to-surface-container-low p-space-md rounded-xl text-on-surface shadow-md">
        <div className="flex items-center gap-space-xs text-secondary-container mb-space-xs font-label-telemetry text-[11px] uppercase tracking-widest font-bold">
          <MaterialIcon name="bolt" className="text-[18px]" />
          Custom Allocation
        </div>
        <p className="font-body-sm text-body-sm text-outline mb-space-md leading-relaxed">
          Need an unlisted Ferrari Icona, GT3 RS allocation slot, or bespoke magnesium racing rims?
          Speak to our private desk.
        </p>
        <Link
          to="/vehicles/porsche-911-gt3-rs"
          className="inline-flex items-center justify-center w-full py-2 px-space-md bg-surface-container text-secondary hover:bg-secondary-container hover:text-on-secondary-container font-label-telemetry text-[11px] uppercase tracking-wider rounded-lg transition-all font-bold"
        >
          Request Telemetry Allocation
        </Link>
      </div>
    </aside>
  );
};
