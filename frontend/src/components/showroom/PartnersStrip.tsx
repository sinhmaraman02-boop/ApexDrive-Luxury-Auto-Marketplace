import React from 'react';
import { PARTNER_MARQUES } from '../../data/showroomData';

export const PartnersStrip: React.FC = () => {
  return (
    <section className="w-full py-space-lg bg-surface-container">
      <div className="max-w-[1440px] mx-auto px-space-md md:px-margin">
        <div className="flex items-center justify-between gap-space-md mb-space-md">
          <span className="font-label-telemetry text-label-telemetry uppercase tracking-widest text-outline">
            TIER-1 OEM FACTORY PARTNERS &amp; TELEMETRY ALLIES
          </span>
          <span className="font-label-telemetry text-[10px] text-secondary tracking-widest uppercase hidden sm:block">
            DIRECT FACTORY CONTRACTS
          </span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-space-md items-center text-center">
          {PARTNER_MARQUES.map((marque) => (
            <div
              key={marque}
              className="p-space-sm bg-surface-container-low rounded-lg font-headline-sm text-body-md uppercase font-bold text-on-surface-variant hover:text-secondary transition-colors"
            >
              {marque}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
