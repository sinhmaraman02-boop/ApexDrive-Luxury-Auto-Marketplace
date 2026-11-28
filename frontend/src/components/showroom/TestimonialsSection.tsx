import React from 'react';
import { TESTIMONIALS } from '../../data/showroomData';
import { MaterialIcon } from '../common/MaterialIcon';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="w-full py-space-xl bg-surface-container-lowest/40">
      <div className="max-w-[1440px] mx-auto px-space-md md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <span className="text-secondary font-label-telemetry text-label-telemetry uppercase tracking-widest block mb-1">
              PROVEN DISPATCH INTEGRITY
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface tracking-tight">
              VIP Client Testimonials
            </h2>
          </div>
          <div className="flex items-center gap-space-sm bg-surface-container-low px-space-md py-2 rounded-xl w-max">
            <div className="flex text-[#FFD700]">
              {Array.from({ length: 5 }).map((_, i) => (
                <MaterialIcon key={i} name="star" filled className="text-[20px]" />
              ))}
            </div>
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
              4.9 / 5
            </span>
            <span className="text-outline font-label-telemetry text-[11px] uppercase">
              (820+ Verified Marque Owners)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-space-lg rounded-2xl bg-surface-container-low flex flex-col justify-between shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between mb-space-md">
                  <div className="flex text-[#FFD700]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <MaterialIcon key={i} name="star" filled className="text-[16px]" />
                    ))}
                  </div>
                  <span className="px-2 py-0.5 rounded bg-surface-container text-secondary font-label-telemetry text-[10px] uppercase font-bold tracking-wider">
                    VERIFIED OWNER
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant italic mb-space-lg leading-relaxed">
                  {t.quote}
                </p>
              </div>
              <div className="flex items-center gap-space-sm pt-space-sm">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-surface-container shrink-0">
                  <img
                    src={t.avatar}
                    alt={t.avatarAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-headline-sm text-body-md text-on-surface font-bold uppercase">
                    {t.name}
                  </h4>
                  <span className="font-label-telemetry text-[11px] text-outline uppercase block">
                    {t.vehicleAndCity}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
