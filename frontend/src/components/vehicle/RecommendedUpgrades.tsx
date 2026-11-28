import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { GT3_RS_UPGRADES } from '../../data/vehicleDetailData';
import { formatINR } from '../../utils/formatters';

export const RecommendedUpgrades: React.FC = () => {
  const { addToCart } = useStore();

  return (
    <div className="mt-space-lg flex flex-col gap-space-md">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <span className="font-label-telemetry text-label-telemetry text-secondary uppercase tracking-widest font-bold">
            Motorsport Atelier Parts
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">
            Recommended Upgrades for GT3 RS
          </h2>
        </div>
        <Link
          to="/catalog?category=performance-accessories"
          className="font-label-telemetry text-[12px] text-secondary hover:underline uppercase tracking-wider"
        >
          Browse All GT3 RS Accessories →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
        {GT3_RS_UPGRADES.map((item) => (
          <div
            key={item.id}
            className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between group hover:bg-surface-container transition-all"
          >
            <div>
              <div className="aspect-[16/10] rounded-lg overflow-hidden bg-surface-container-lowest mb-space-sm">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label-telemetry text-[10px] text-secondary uppercase tracking-widest">
                  {item.brand}
                </span>
                <h4 className="font-headline-sm text-[16px] text-on-surface font-bold">
                  {item.title}
                </h4>
                <p className="font-body-sm text-[13px] text-outline line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-space-md pt-space-xs">
              <span className="font-currency-display-mobile text-[18px] text-on-surface font-bold">
                {formatINR(item.price)}
              </span>
              <button
                type="button"
                onClick={() =>
                  addToCart({
                    id: item.id,
                    title: item.title,
                    subtitle: item.brand,
                    partCode: '992 GT3 RS SPEC',
                    warrantyLabel: '2-YR WARRANTY',
                    unitPrice: item.price,
                    image: item.image,
                    imageAlt: item.imageAlt,
                  })
                }
                className="px-space-md py-1.5 rounded bg-surface-container-high hover:bg-secondary-container hover:text-on-secondary-container font-label-telemetry text-[11px] uppercase tracking-wider font-semibold transition-all"
              >
                Configure &amp; Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
