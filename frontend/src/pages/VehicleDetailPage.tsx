import React from 'react';
import { Link } from 'react-router-dom';
import { ConfiguratorConsole } from '../components/vehicle/ConfiguratorConsole';
import { MediaShowcase } from '../components/vehicle/MediaShowcase';
import { RecommendedUpgrades } from '../components/vehicle/RecommendedUpgrades';
import { TechnicalDossierTabs } from '../components/vehicle/TechnicalDossierTabs';

export const VehicleDetailPage: React.FC = () => {
  return (
    <div className="flex flex-col w-full text-on-surface">
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-secondary-container/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-[30%] right-[-100px] w-[500px] h-[500px] bg-primary-container/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-space-md md:px-margin py-space-md">
          {/* Breadcrumbs & Live Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-md font-label-telemetry text-label-telemetry">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-outline">
              <Link to="/" className="hover:text-secondary transition-colors uppercase tracking-widest">
                Home
              </Link>
              <span className="text-surface-variant font-bold">/</span>
              <Link
                to="/catalog?category=supercars"
                className="hover:text-secondary transition-colors uppercase tracking-widest"
              >
                Supercars
              </Link>
              <span className="text-surface-variant font-bold">/</span>
              <Link
                to="/catalog"
                className="hover:text-secondary transition-colors uppercase tracking-widest"
              >
                Porsche
              </Link>
              <span className="text-surface-variant font-bold">/</span>
              <span className="text-on-surface uppercase tracking-widest font-bold">
                911 GT3 RS (992)
              </span>
            </nav>

            <div className="flex items-center gap-space-md">
              <div className="inline-flex items-center gap-2 px-space-sm py-1 rounded bg-secondary-container/10 text-secondary-container font-label-telemetry text-[11px] tracking-wider uppercase font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-container" />
                </span>
                CHASSIS VERIFIED • READY FOR DELIVERY
              </div>
              <span className="text-outline uppercase text-[11px] tracking-widest hidden sm:inline">
                VIN: WP0ZZZ99ZPS298104
              </span>
            </div>
          </div>

          {/* Asymmetrical 12-Column Hero Product Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start mb-space-xl">
            <MediaShowcase />
            <ConfiguratorConsole />
          </div>

          {/* Below the Fold: Technical Dossier & Upgrades */}
          <TechnicalDossierTabs />
          <RecommendedUpgrades />
        </div>
      </div>
    </div>
  );
};
