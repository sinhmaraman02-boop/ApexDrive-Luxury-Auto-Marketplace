import React from 'react';
import { Link } from 'react-router-dom';
import { CURATED_COLLECTIONS } from '../../data/showroomData';
import { MaterialIcon } from '../common/MaterialIcon';

export const CuratedCollections: React.FC = () => {
  return (
    <section className="w-full bg-surface-container-lowest/60 py-space-xl">
      <div className="max-w-[1440px] mx-auto px-space-md md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <div className="flex items-center gap-space-xs text-secondary font-label-telemetry text-label-telemetry uppercase tracking-widest mb-1">
              <span>DISCIPLINE &amp; DOMAINS</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface tracking-tight">
              Curated Collections &amp; Hardware
            </h2>
          </div>
          <p className="font-body-md text-body-md text-outline max-w-md">
            Precision engineered components and homologated track machinery sourced under direct
            factory allocations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {CURATED_COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              to={col.route}
              className="group relative rounded-2xl overflow-hidden bg-surface-container-low aspect-[16/10] shadow-md transition-all duration-300 hover:shadow-2xl"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                role="img"
                aria-label={col.imageAlt}
                style={{ backgroundImage: `url('${col.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-space-lg flex flex-col justify-end">
                <span className="font-label-telemetry text-[10px] text-secondary-container uppercase tracking-widest font-bold">
                  {col.code}
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface font-bold uppercase group-hover:text-secondary-container transition-colors">
                  {col.title}
                </h3>
                <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1 mt-1">
                  <span>{col.subtitle}</span>
                  <MaterialIcon name="chevron_right" className="text-[16px]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
