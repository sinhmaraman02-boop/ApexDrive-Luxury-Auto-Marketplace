import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { GT3_RS_MEDIA, GT3_RS_THUMB_FRONT } from '../../data/vehicleDetailData';
import { MaterialIcon } from '../common/MaterialIcon';

export const MediaShowcase: React.FC = () => {
  const { showToast } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const activeMedia = GT3_RS_MEDIA[activeIndex];

  return (
    <div className="lg:col-span-7 flex flex-col gap-space-md">
      {/* Main Interactive Stage Viewport */}
      <div className="relative w-full aspect-[16/10] bg-surface-container-low rounded-xl overflow-hidden shadow-2xl group">
        <img
          src={activeMedia.src}
          alt={activeMedia.alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-surface-container-lowest/30 pointer-events-none" />

        {/* Top Left Stage Indicators */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
          <div className="flex items-center gap-2 bg-surface-container-highest/80 backdrop-blur-md px-3 py-1 rounded text-on-surface font-label-telemetry text-[11px] uppercase tracking-wider">
            <MaterialIcon name="360" className="text-[16px] text-secondary" />
            <span>Spatial 360° View Active</span>
          </div>
          <div className="bg-surface-container-lowest/70 backdrop-blur-md px-2.5 py-0.5 rounded text-[10px] font-label-telemetry text-outline uppercase tracking-wider w-max">
            Camera Angle: {activeMedia.label} • Orbit +14°
          </div>
        </div>

        {/* Top Right Action Controls */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button
            type="button"
            aria-label="Fullscreen High-Resolution Inspection"
            onClick={() => showToast(`8K Studio Inspection opened: ${activeMedia.label}`)}
            className="p-2.5 rounded-lg bg-surface-container-highest/80 hover:bg-secondary-container hover:text-on-secondary-container text-on-surface backdrop-blur-md transition-all shadow-md"
          >
            <MaterialIcon name="fullscreen" className="text-[20px]" />
          </button>
          <button
            type="button"
            aria-label="Toggle AR Projection View"
            onClick={() => showToast('Spatial AR Garage Projection initialized.')}
            className="p-2.5 rounded-lg bg-surface-container-highest/80 hover:bg-secondary-container hover:text-on-secondary-container text-on-surface backdrop-blur-md transition-all shadow-md"
          >
            <MaterialIcon name="view_in_ar" className="text-[20px]" />
          </button>
        </div>

        {/* Stage Bottom Overlay Bar */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => setIsPlayingAudio((prev) => !prev)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg backdrop-blur-md shadow-lg transition-all group/sound ${
              isPlayingAudio
                ? 'bg-primary-container text-on-primary-container'
                : 'bg-surface-container-high/90 hover:bg-primary-container text-on-surface hover:text-on-primary-container'
            }`}
          >
            <MaterialIcon
              name="volume_up"
              className={`text-[20px] animate-pulse ${
                isPlayingAudio
                  ? 'text-on-primary-container'
                  : 'text-secondary group-hover/sound:text-on-primary-container'
              }`}
            />
            <span className="font-label-telemetry text-[12px] uppercase tracking-wider font-semibold">
              {isPlayingAudio
                ? 'Playing: 9,000 RPM Flat-6... ⏸'
                : 'Listen to Flat-6 9,000 RPM 🔊'}
            </span>
            <span className="text-[10px] font-label-telemetry opacity-80 pl-1 hidden sm:inline">
              00:14 RAW DYNO
            </span>
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-lowest/80 backdrop-blur-md font-label-telemetry text-[11px] text-outline">
            <MaterialIcon name="swipe" className="text-[16px] text-secondary" />
            <span className="uppercase tracking-wider hidden sm:inline">Drag to Rotate Chassis</span>
          </div>
        </div>
      </div>

      {/* 5-Item Thumbnail Gallery Ribbon */}
      <div className="grid grid-cols-5 gap-space-sm">
        {GT3_RS_MEDIA.map((item, index) => {
          const isSelected = index === activeIndex;
          const thumbSrc = index === 0 ? GT3_RS_THUMB_FRONT : item.src;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`relative aspect-[4/3] rounded-lg overflow-hidden bg-surface-container-low shadow-sm transition-all focus:outline-none ${
                isSelected
                  ? 'ring-2 ring-secondary-container ring-offset-2 ring-offset-surface opacity-100'
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <img src={thumbSrc} alt={item.alt} className="w-full h-full object-cover" />
              <span className="absolute bottom-1 left-1.5 font-label-telemetry text-[9px] uppercase tracking-widest text-on-surface bg-surface-container-lowest/80 px-1 py-0.5 rounded">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Apex Verification Telemetry Card */}
      <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md shadow-lg">
        <div className="flex items-center gap-space-md">
          <div className="w-12 h-12 rounded-xl bg-secondary-container/10 flex items-center justify-center shrink-0">
            <MaterialIcon
              name="verified_user"
              filled
              className="text-secondary-container text-[28px]"
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-headline-sm text-[16px] text-on-surface font-bold uppercase tracking-wide">
                Apex Certified Atelier PDI
              </span>
              <span className="bg-secondary/20 text-secondary font-label-telemetry text-[9px] uppercase px-1.5 py-0.5 rounded font-bold">
                111-POINT PASS
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-outline mt-0.5">
              Zero structural collision record • Factory ECU checksum authentic • Full OEM warranty
              active
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => showToast('111-Point Zuffenhausen PDI Audit PDF queued for download.')}
          className="shrink-0 px-space-md py-2 rounded bg-surface-container-high hover:bg-surface-container-highest text-secondary font-label-telemetry text-[11px] tracking-wider uppercase font-semibold transition-all"
        >
          Download Audit PDF
        </button>
      </div>

      {/* Telemetry Quick Spec Barometer */}
      <div className="grid grid-cols-3 gap-space-md bg-surface-container-lowest p-space-md rounded-xl shadow-inner">
        <div className="flex flex-col">
          <span className="font-label-telemetry text-[11px] text-outline uppercase tracking-wider">
            0 — 100 KM/H
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-headline-md text-headline-md font-bold text-on-surface">3.2</span>
            <span className="font-label-telemetry text-secondary text-[12px]">sec</span>
          </div>
          <div className="w-full bg-surface-container h-1 rounded-full mt-2 overflow-hidden">
            <div className="bg-secondary-container h-full w-[94%]" />
          </div>
        </div>

        <div className="flex flex-col">
          <span className="font-label-telemetry text-[11px] text-outline uppercase tracking-wider">
            PEAK POWER
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-headline-md text-headline-md font-bold text-on-surface">525</span>
            <span className="font-label-telemetry text-secondary text-[12px]">PS</span>
          </div>
          <div className="w-full bg-surface-container h-1 rounded-full mt-2 overflow-hidden">
            <div className="bg-primary-container h-full w-[88%]" />
          </div>
        </div>

        <div className="flex flex-col">
          <span className="font-label-telemetry text-[11px] text-outline uppercase tracking-wider">
            AERO DOWNFORCE
          </span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-headline-md text-headline-md font-bold text-on-surface">860</span>
            <span className="font-label-telemetry text-secondary text-[12px]">KG</span>
          </div>
          <div className="w-full bg-surface-container h-1 rounded-full mt-2 overflow-hidden">
            <div className="bg-secondary-container h-full w-[98%]" />
          </div>
        </div>
      </div>
    </div>
  );
};
