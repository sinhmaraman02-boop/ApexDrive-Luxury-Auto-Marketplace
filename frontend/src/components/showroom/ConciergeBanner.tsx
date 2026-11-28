import React from 'react';
import { MaterialIcon } from '../common/MaterialIcon';

export const ConciergeBanner: React.FC = () => {
  return (
    <section className="w-full py-space-xl">
      <div className="max-w-[1440px] mx-auto px-space-md md:px-margin">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-surface-container-high via-surface-container to-surface-container-low p-space-lg md:p-space-xl shadow-2xl">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-secondary-container/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-space-xl">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-space-sm py-1 rounded bg-secondary-container/20 text-secondary font-label-telemetry text-label-telemetry uppercase tracking-wider mb-space-sm">
                <span className="w-2 h-2 rounded-full bg-secondary-container animate-ping" />
                24/7 APEX BLACK VIP DESK ACTIVE
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface font-bold tracking-tight mb-space-sm">
                Speak with an Apex Master Technician or Vehicle Specialist
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Direct technical consultation for bespoke chassis imports, dyno calibration,
                track-day preparations, or immediate flatbed allocation across India.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-space-md shrink-0">
              <a
                href="https://wa.me/919820027399"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-space-sm px-space-xl py-4 rounded-xl bg-[#25D366] text-white font-headline-sm text-body-md uppercase tracking-wider font-bold transition-all duration-300 hover:opacity-90 shadow-[0_0_25px_rgba(37,211,102,0.4)]"
              >
                <MaterialIcon name="chat" className="text-[22px]" />
                <span>Direct WhatsApp Desk</span>
              </a>
              <a
                href="tel:+919820027399"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-space-sm px-space-lg py-4 rounded-xl bg-surface-container-lowest text-on-surface hover:text-secondary font-headline-sm text-body-md uppercase tracking-wider font-bold transition-all shadow-sm"
              >
                <MaterialIcon name="call" className="text-[20px] text-secondary-container" />
                <span>+91 98200 APEXX</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
