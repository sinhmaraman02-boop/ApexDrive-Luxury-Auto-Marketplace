import React from 'react';
import { Link } from 'react-router-dom';
import { HERO_FEATURED_IMAGE, HERO_METRICS } from '../../data/showroomData';
import { MaterialIcon } from '../common/MaterialIcon';
import { QuickFinderBar } from './QuickFinderBar';

export const HeroSection: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[480px] bg-gradient-to-b from-primary-container/20 via-secondary-container/10 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-96 -left-32 w-96 h-96 bg-primary/10 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-72 -right-32 w-96 h-96 bg-secondary-container/10 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-[1440px] mx-auto px-space-md md:px-margin pt-space-xl pb-space-lg">
        {/* Overline Telemetry Stream */}
        <div className="flex items-center gap-space-sm mb-space-md">
          <span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded bg-surface-container-high text-secondary font-label-telemetry text-label-telemetry uppercase tracking-widest shadow-sm">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary-container animate-pulse" />
            ATELIER 2025 ALLOCATIONS ACTIVE
          </span>
          <span className="text-outline font-label-telemetry text-[11px] uppercase tracking-wider hidden sm:inline-block">
            NODE // BOM-NORTH-DOCK
          </span>
        </div>

        {/* Hero Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center mb-space-xl">
          {/* Left: Copy & Kinetic CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero uppercase tracking-tight text-on-surface mb-space-md">
              Drive Your Passion. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-container via-primary to-secondary">
                Experience Excellence.
              </span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-space-lg">
              India&apos;s premier marketplace for supercars, superbikes, OEM performance parts, and
              bespoke automotive engineering. Curated, certified, and air-freighted directly to your
              private garage.
            </p>

            {/* Primary & Secondary CTA Cluster */}
            <div className="flex flex-wrap items-center gap-space-md mb-space-xl">
              <Link
                to="/catalog"
                className="relative group inline-flex items-center justify-center gap-space-sm px-space-xl py-4 rounded-xl bg-primary-container text-on-primary-container font-headline-sm text-headline-sm uppercase tracking-wider transition-all duration-300 hover:bg-gradient-to-r hover:from-primary-container hover:to-secondary-container shadow-[0_0_30px_rgba(0,102,255,0.45)] hover:shadow-[0_0_40px_rgba(0,210,255,0.6)]"
              >
                <MaterialIcon name="speed" className="text-[20px]" />
                <span>Explore Vehicles</span>
              </Link>
              <Link
                to="/catalog?category=performance-accessories"
                className="inline-flex items-center justify-center gap-space-sm px-space-lg py-4 rounded-xl bg-surface-container-high/80 backdrop-blur-xl text-on-surface font-headline-sm text-headline-sm uppercase tracking-wider transition-all duration-300 hover:bg-surface-bright hover:text-secondary group shadow-sm"
              >
                <span>Shop Performance Parts</span>
                <MaterialIcon
                  name="arrow_forward"
                  className="text-[20px] transition-transform duration-200 group-hover:translate-x-1 text-secondary-container"
                />
              </Link>
            </div>

            {/* Micro Spec Stat Badges */}
            <div className="flex flex-wrap items-center gap-space-lg text-outline font-label-telemetry text-label-telemetry">
              <div className="flex items-center gap-2">
                <MaterialIcon name="verified_user" className="text-secondary-container text-[18px]" />
                <span className="text-on-surface font-semibold">100-PT PDI CERTIFIED</span>
              </div>
              <div className="flex items-center gap-2">
                <MaterialIcon name="flight_takeoff" className="text-secondary-container text-[18px]" />
                <span className="text-on-surface font-semibold">GLOBAL AIR LOGISTICS</span>
              </div>
              <div className="flex items-center gap-2">
                <MaterialIcon name="shield" className="text-secondary-container text-[18px]" />
                <span className="text-on-surface font-semibold">ESCROW SECURE BILLING</span>
              </div>
            </div>
          </div>

          {/* Right: Cinematic Hero Stage & Telemetry Floating Card */}
          <div className="lg:col-span-5 relative">
            <Link
              to="/vehicles/porsche-911-gt3-rs"
              className="block relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-surface-container-low group"
            >
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                role="img"
                aria-label="Futuristic hypercar in an ultra-modern carbon showroom bathed in coherent cyan and electric blue light, dramatic reflections on carbon fiber bodywork, studio lighting, hyper realistic 8k render."
                style={{ backgroundImage: `url('${HERO_FEATURED_IMAGE}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />

              {/* Live Vehicle Telemetry Card Floater */}
              <div className="absolute bottom-4 left-4 right-4 p-space-md rounded-xl bg-surface-container-lowest/80 backdrop-blur-xl shadow-lg flex items-center justify-between">
                <div>
                  <span className="font-label-telemetry text-[10px] text-secondary tracking-widest uppercase block">
                    FEATURED SPECIMEN
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold uppercase">
                    911 GT3 RS (992)
                  </span>
                  <p className="font-body-sm text-[12px] text-outline">
                    Allocation Ready • Mumbai Port
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-label-telemetry text-[10px] text-outline uppercase block">
                    COMMISSION
                  </span>
                  <span className="font-currency-display-mobile text-currency-display-mobile text-secondary-container font-bold">
                    ₹3.85 Cr
                  </span>
                </div>
              </div>

              {/* Monogram badge */}
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md flex items-center gap-1.5 font-label-telemetry text-[10px] text-on-surface font-bold">
                <span className="w-2 h-2 rounded-full bg-secondary-container" />
                <span>LIVE ATELIER FEED</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Floating Vehicle Quick-Finder Selector Bar */}
        <QuickFinderBar />

        {/* Hero Metrics Ticker Row */}
        <div className="mt-space-xl grid grid-cols-2 md:grid-cols-4 gap-space-md pt-space-lg">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-1 shadow-sm"
            >
              <div className="flex items-center gap-space-xs text-secondary-container">
                <MaterialIcon name={metric.icon} className="text-[22px]" />
                <span className="font-headline-md text-headline-md font-bold text-on-surface">
                  {metric.value}
                </span>
              </div>
              <span className="font-label-telemetry text-label-telemetry uppercase tracking-wider text-outline">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
