import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  GT3_RS_CERTIFICATIONS,
  GT3_RS_SPEC_SECTIONS,
  GT3_RS_TRACK_REVIEWS,
} from '../../data/vehicleDetailData';
import { MaterialIcon } from '../common/MaterialIcon';

type DossierTab = 'specs' | 'certs' | 'reviews';

export const TechnicalDossierTabs: React.FC = () => {
  const { showToast } = useStore();
  const [activeTab, setActiveTab] = useState<DossierTab>('specs');

  const tabs: { id: DossierTab; label: string }[] = [
    { id: 'specs', label: 'Technical Dossier' },
    { id: 'certs', label: 'OEM Certification & Warranty' },
    { id: 'reviews', label: 'Driver Telemetry & Track Feedback (48)' },
  ];

  return (
    <div className="mt-space-xl flex flex-col gap-space-lg">
      {/* Navigation Tabs Ribbon */}
      <div className="flex items-center gap-space-lg bg-surface-container-lowest/80 p-2 rounded-xl backdrop-blur-md overflow-x-auto">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={
                active
                  ? 'px-space-md py-2.5 rounded-lg bg-secondary-container text-on-secondary-container font-label-telemetry text-label-telemetry uppercase tracking-wider font-bold transition-all whitespace-nowrap'
                  : 'px-space-md py-2.5 rounded-lg hover:bg-surface-container text-on-surface-variant hover:text-on-surface font-label-telemetry text-label-telemetry uppercase tracking-wider font-semibold transition-all whitespace-nowrap'
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Comprehensive Technical Specifications */}
      {activeTab === 'specs' && (
        <div className="flex flex-col gap-space-md">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
            {GT3_RS_SPEC_SECTIONS.map((section) => (
              <div
                key={section.title}
                className="bg-surface-container-low p-space-md rounded-xl shadow-lg flex flex-col gap-3"
              >
                <div className="flex items-center gap-2 text-secondary font-label-telemetry text-label-telemetry uppercase tracking-widest font-bold">
                  <MaterialIcon name={section.icon} className="text-[18px]" />
                  <span>{section.title}</span>
                </div>
                <div className="space-y-2.5 font-body-sm text-body-sm text-outline">
                  {section.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex justify-between gap-2 py-1 bg-surface-container-lowest/40 px-2 rounded"
                    >
                      <span>{row.label}</span>
                      <span
                        className={`text-right ${
                          row.accent ? 'text-secondary font-bold' : 'text-on-surface font-semibold'
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Nürburgring Benchmark Visualization */}
          <div className="bg-surface-container-low rounded-xl p-space-lg shadow-xl flex flex-col md:flex-row items-center justify-between gap-space-lg">
            <div className="flex flex-col max-w-lg">
              <span className="font-label-telemetry text-label-telemetry text-secondary uppercase tracking-widest font-bold">
                Lap Record Benchmark
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">
                6:49.328 Nürburgring Nordschleife
              </h3>
              <p className="font-body-md text-body-md text-outline mt-2">
                Factory baseline recorded by Jörg Bergmeister on Michelin Pilot Sport Cup 2 R
                tyres. Validated with Apex GPS Telemetry Loggers.
              </p>
            </div>

            <div className="w-full md:w-80 h-28 bg-surface-container-lowest p-3 rounded-lg flex flex-col justify-between shrink-0">
              <div className="flex justify-between text-[10px] font-label-telemetry text-outline">
                <span>SECTOR 1: 02:11.4</span>
                <span className="text-secondary">MAX G-FORCE: 1.84G</span>
              </div>
              <svg className="w-full h-14 overflow-visible" viewBox="0 0 300 60">
                <path
                  d="M0,45 Q30,10 60,35 T120,20 T180,45 T240,5 T300,25"
                  fill="none"
                  stroke="#00D2FF"
                  strokeWidth="2.5"
                />
                <path
                  d="M0,45 Q30,10 60,35 T120,20 T180,45 T240,5 T300,25 L300,60 L0,60 Z"
                  fill="url(#telemetryGrad)"
                  opacity="0.2"
                />
                <circle cx="240" cy="5" fill="#00D2FF" r="4" />
                <defs>
                  <linearGradient id="telemetryGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#00D2FF" />
                    <stop offset="100%" stopColor="#00D2FF" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="flex justify-between text-[10px] font-label-telemetry text-outline">
                <span>Schwedenkreuz: 284 km/h</span>
                <span>Döttinger Höhe: 291 km/h</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Certification & Warranty */}
      {activeTab === 'certs' && (
        <div className="flex flex-col gap-space-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            {GT3_RS_CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="bg-surface-container-low p-space-md rounded-xl flex items-start gap-space-md"
              >
                <MaterialIcon name={cert.icon} className="text-[36px] text-secondary shrink-0" />
                <div>
                  <h4 className="font-headline-sm text-[18px] text-on-surface font-bold">
                    {cert.title}
                  </h4>
                  <p className="font-body-sm text-body-sm text-outline mt-1">{cert.description}</p>
                  <div className="mt-3 flex items-center gap-2 font-label-telemetry text-[11px] text-secondary">
                    <span>{cert.meta}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Driver Telemetry & Track Feedback */}
      {activeTab === 'reviews' && (
        <div className="flex flex-col gap-space-md">
          <div className="bg-surface-container-low p-space-lg rounded-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-space-md">
              <div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  Verified Driver Lap Records
                </h4>
                <p className="font-body-sm text-body-sm text-outline">
                  Buddh International Circuit (BIC) &amp; Kari Motor Speedway logs
                </p>
              </div>
              <button
                type="button"
                onClick={() => showToast('OBD-II / VBOX telemetry upload portal ready.')}
                className="px-space-md py-2 rounded bg-primary-container text-on-primary-container font-label-telemetry text-[11px] uppercase tracking-wider font-bold"
              >
                Submit Your Lap Telemetry
              </button>
            </div>
            <div className="space-y-space-md">
              {GT3_RS_TRACK_REVIEWS.map((review) => (
                <div
                  key={review.name}
                  className="p-space-md bg-surface-container-lowest/60 rounded-xl flex flex-col gap-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-space-sm">
                      <div className="w-8 h-8 rounded-full bg-secondary-container/20 flex items-center justify-center font-bold text-secondary text-[12px]">
                        {review.initials}
                      </div>
                      <div>
                        <span className="font-headline-sm text-[14px] text-on-surface font-bold">
                          {review.name}
                        </span>
                        <span className="text-outline text-[11px] ml-2">{review.location}</span>
                      </div>
                    </div>
                    <span className="font-label-telemetry text-[12px] text-secondary-container font-bold">
                      {review.lapTime}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{review.quote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
