import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUICK_FINDER_OPTIONS } from '../../data/showroomData';
import { MaterialIcon } from '../common/MaterialIcon';

type FinderCategory = 'supercars' | 'superbikes' | 'oem-parts';

export const QuickFinderBar: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<FinderCategory>('supercars');
  const [marque, setMarque] = useState(QUICK_FINDER_OPTIONS.marques[0]);
  const [model, setModel] = useState(QUICK_FINDER_OPTIONS.models[0]);
  const [priceBracket, setPriceBracket] = useState(QUICK_FINDER_OPTIONS.priceBrackets[2]);
  const [buildYear, setBuildYear] = useState(QUICK_FINDER_OPTIONS.buildYears[0]);

  const tabs: { id: FinderCategory; label: string; icon: string }[] = [
    { id: 'supercars', label: 'Supercars', icon: 'directions_car' },
    { id: 'superbikes', label: 'Superbikes', icon: 'two_wheeler' },
    { id: 'oem-parts', label: 'OEM Parts', icon: 'build_circle' },
  ];

  const handleSearch = () => {
    const categoryParam = activeTab === 'oem-parts' ? 'oem-spare-parts' : activeTab;
    navigate(`/catalog?category=${categoryParam}&marque=${encodeURIComponent(marque)}`);
  };

  return (
    <div className="w-full -mt-6 lg:-mt-10 relative z-20">
      <div className="p-space-lg rounded-2xl bg-surface-container-low/95 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
        {/* Finder Category Tabs */}
        <div className="flex flex-wrap items-center gap-space-sm mb-space-md">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={
                  active
                    ? 'px-space-md py-2 rounded-lg bg-primary-container text-on-primary-container font-label-telemetry text-label-telemetry uppercase tracking-wider font-bold transition-all'
                    : 'px-space-md py-2 rounded-lg bg-surface-container text-on-surface-variant hover:text-on-surface font-label-telemetry text-label-telemetry uppercase tracking-wider font-semibold transition-all'
                }
              >
                <span className="flex items-center gap-1.5">
                  <MaterialIcon name={tab.icon} className="text-[16px]" />
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Selector Matrix Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md items-end">
          <div className="flex flex-col gap-1.5">
            <label className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline">
              Select Marque
            </label>
            <div className="relative bg-surface-container-high rounded-xl px-space-md py-3 shadow-inner flex items-center justify-between">
              <select
                value={marque}
                onChange={(e) => setMarque(e.target.value)}
                className="w-full bg-transparent font-headline-sm text-body-md text-on-surface focus:outline-none appearance-none cursor-pointer pr-6"
              >
                {QUICK_FINDER_OPTIONS.marques.map((m) => (
                  <option key={m} value={m} className="bg-surface-container-high text-on-surface">
                    {m}
                  </option>
                ))}
              </select>
              <MaterialIcon
                name="expand_more"
                className="text-[18px] text-outline pointer-events-none shrink-0"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline">
              Model / Series
            </label>
            <div className="relative bg-surface-container-high rounded-xl px-space-md py-3 shadow-inner flex items-center justify-between">
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full bg-transparent font-headline-sm text-body-md text-on-surface focus:outline-none appearance-none cursor-pointer pr-6"
              >
                {QUICK_FINDER_OPTIONS.models.map((m) => (
                  <option key={m} value={m} className="bg-surface-container-high text-on-surface">
                    {m}
                  </option>
                ))}
              </select>
              <MaterialIcon
                name="expand_more"
                className="text-[18px] text-outline pointer-events-none shrink-0"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline">
              Price Bracket
            </label>
            <div className="relative bg-surface-container-high rounded-xl px-space-md py-3 shadow-inner flex items-center justify-between">
              <select
                value={priceBracket}
                onChange={(e) => setPriceBracket(e.target.value)}
                className="w-full bg-transparent font-headline-sm text-body-md text-on-surface focus:outline-none appearance-none cursor-pointer pr-6"
              >
                {QUICK_FINDER_OPTIONS.priceBrackets.map((p) => (
                  <option key={p} value={p} className="bg-surface-container-high text-on-surface">
                    {p}
                  </option>
                ))}
              </select>
              <MaterialIcon
                name="expand_more"
                className="text-[18px] text-outline pointer-events-none shrink-0"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline">
              Build Year
            </label>
            <div className="relative bg-surface-container-high rounded-xl px-space-md py-3 shadow-inner flex items-center justify-between">
              <select
                value={buildYear}
                onChange={(e) => setBuildYear(e.target.value)}
                className="w-full bg-transparent font-headline-sm text-body-md text-on-surface focus:outline-none appearance-none cursor-pointer pr-6"
              >
                {QUICK_FINDER_OPTIONS.buildYears.map((y) => (
                  <option key={y} value={y} className="bg-surface-container-high text-on-surface">
                    {y}
                  </option>
                ))}
              </select>
              <MaterialIcon
                name="expand_more"
                className="text-[18px] text-outline pointer-events-none shrink-0"
              />
            </div>
          </div>

          <div className="w-full">
            <button
              type="button"
              onClick={handleSearch}
              className="w-full h-[46px] rounded-xl bg-secondary-container text-on-secondary-container font-headline-sm text-body-md uppercase tracking-wider font-bold flex items-center justify-center gap-space-xs transition-all duration-300 hover:bg-white shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            >
              <MaterialIcon name="search_check" className="text-[20px]" />
              <span>Search 1,420+</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
