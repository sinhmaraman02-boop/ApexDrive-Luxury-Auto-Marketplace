import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { SHOWCASE_ITEMS } from '../../data/showroomData';
import { ShowcaseItem } from '../../types/marketplace';
import { formatINR } from '../../utils/formatters';
import { MaterialIcon } from '../common/MaterialIcon';

export const ShowcaseInventory: React.FC = () => {
  const navigate = useNavigate();
  const { wishlistIds, toggleWishlist, toggleCompare, addToCart } = useStore();

  const handlePrimaryAction = (item: ShowcaseItem) => {
    if (item.category === 'part') {
      addToCart({
        id: item.id,
        title: item.title,
        subtitle: item.brand,
        partCode: item.metaRight,
        warrantyLabel: '2-YR WARRANTY',
        unitPrice: item.price,
        image: item.image,
        imageAlt: item.imageAlt,
      });
      return;
    }
    navigate(item.routeTo ?? '/vehicles/porsche-911-gt3-rs');
  };

  const handleSecondaryAction = (item: ShowcaseItem) => {
    if (item.category === 'part') {
      navigate('/catalog?category=performance-accessories');
      return;
    }
    toggleCompare({
      id: item.id,
      title: item.title,
      specSummary: `${item.specs?.[0]?.value ?? ''} • ${formatINR(item.price)}`,
      thumb: item.image,
    });
  };

  const getBadgeStyle = (variant: ShowcaseItem['badgeVariant']) => {
    if (variant === 'secondary') {
      return 'bg-secondary-container text-on-secondary-container';
    }
    if (variant === 'primary') {
      return 'bg-primary-container text-on-primary-container';
    }
    return itemBadgeNeutral(variant);
  };

  function itemBadgeNeutral(_: ShowcaseItem['badgeVariant']) {
    return 'bg-surface-container-highest text-secondary';
  }

  return (
    <section className="w-full py-space-xl">
      <div className="max-w-[1440px] mx-auto px-space-md md:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <div className="flex items-center gap-2 text-secondary font-label-telemetry text-label-telemetry uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-secondary-container" />
              <span>VERIFIED ATELIER INVENTORY</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface tracking-tight">
              Showcase Machinery &amp; Performance Hardware
            </h2>
          </div>
          <div className="flex items-center gap-space-sm">
            <span className="text-outline font-label-telemetry text-label-telemetry uppercase tracking-wider">
              ALL DISPATCH-VERIFIED
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {SHOWCASE_ITEMS.map((item) => {
            const isWishlisted = wishlistIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-surface-container-low overflow-hidden shadow-xl flex flex-col transition-all duration-300 hover:shadow-[0_10px_35px_rgba(0,102,255,0.2)]"
              >
                <div className="relative aspect-[16/10] bg-surface-container overflow-hidden group">
                  <Link
                    to={item.routeTo ?? '/vehicles/porsche-911-gt3-rs'}
                    className="block w-full h-full"
                  >
                    <div
                      className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      role="img"
                      aria-label={item.imageAlt}
                      style={{ backgroundImage: `url('${item.image}')` }}
                    />
                  </Link>
                  <div
                    className={`absolute top-3 left-3 font-label-telemetry text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${getBadgeStyle(
                      item.badgeVariant
                    )}`}
                  >
                    {item.badge}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item.id, item.title)}
                    className={`absolute top-3 right-3 p-1.5 rounded-full bg-surface-container-lowest/80 transition-colors ${
                      isWishlisted ? 'text-error' : 'text-on-surface hover:text-error'
                    }`}
                    title={item.category === 'part' ? 'Save to Parts List' : 'Save to Garage'}
                  >
                    <MaterialIcon name="favorite" filled={isWishlisted} className="text-[18px]" />
                  </button>
                </div>

                <div className="p-space-lg flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-space-sm mb-1">
                      <span className="font-label-telemetry text-[11px] text-outline uppercase tracking-wider">
                        {item.brand}
                      </span>
                      <span className="font-label-telemetry text-[11px] text-secondary">
                        {item.metaRight}
                      </span>
                    </div>
                    <Link to={item.routeTo ?? '/vehicles/porsche-911-gt3-rs'}>
                      <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface font-bold mb-space-sm hover:text-secondary transition-colors">
                        {item.title}
                      </h3>
                    </Link>

                    {item.specs && (
                      <div className="grid grid-cols-3 gap-2 py-space-sm bg-surface-container rounded-lg px-space-sm mb-space-md text-center">
                        {item.specs.map((spec) => (
                          <div key={spec.label}>
                            <span className="font-label-telemetry text-[9px] text-outline uppercase block">
                              {spec.label}
                            </span>
                            <span
                              className={`font-label-telemetry text-[13px] font-bold ${
                                spec.highlight ? 'text-secondary-container' : 'text-on-surface'
                              }`}
                            >
                              {spec.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.description && (
                      <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between mb-space-md">
                      <span className="font-label-telemetry text-[11px] text-outline uppercase">
                        {item.priceLabel}
                      </span>
                      <span className="font-currency-display text-currency-display-mobile xl:text-currency-display text-on-surface font-bold">
                        {formatINR(item.price)}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-space-sm">
                      <button
                        type="button"
                        onClick={() => handlePrimaryAction(item)}
                        className={
                          item.category === 'part'
                            ? 'py-2.5 rounded-lg bg-secondary-container hover:bg-white text-on-secondary-container font-label-telemetry text-label-telemetry uppercase tracking-wider font-bold transition-all shadow-sm'
                            : 'py-2.5 rounded-lg bg-primary-container hover:bg-secondary-container hover:text-on-secondary-container text-on-primary-container font-label-telemetry text-label-telemetry uppercase tracking-wider font-bold transition-all shadow-sm'
                        }
                      >
                        {item.primaryActionLabel}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSecondaryAction(item)}
                        className="py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-telemetry text-label-telemetry uppercase tracking-wider font-semibold transition-all"
                      >
                        {item.secondaryActionLabel}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Showcase Card 6: Bespoke Atelier Build Slot Card */}
          <div className="rounded-2xl bg-gradient-to-br from-surface-container to-surface-container-low overflow-hidden shadow-xl flex flex-col justify-between p-space-lg relative">
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-primary-container/20 rounded-full blur-3xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-space-md">
                <span className="px-2 py-0.5 rounded bg-primary-container/20 text-secondary font-label-telemetry text-[10px] uppercase font-bold tracking-wider">
                  BESPOKE COMMISSIONS
                </span>
                <MaterialIcon name="tune" className="text-secondary-container" />
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold uppercase mb-space-sm">
                Factory Build Slot Allocation
              </h3>
              <p className="font-body-md text-body-md text-outline mb-space-md">
                Need a tailored specification? Secure guaranteed production allocations for upcoming
                Ferrari, Porsche Sonderwunsch, or Lamborghini Ad Personam commissions.
              </p>
              <div className="space-y-space-xs font-body-sm text-on-surface-variant">
                <div className="flex items-center gap-2">
                  <MaterialIcon name="check" className="text-secondary text-[16px]" />
                  <span>Direct European Factory Liaison</span>
                </div>
                <div className="flex items-center gap-2">
                  <MaterialIcon name="check" className="text-secondary text-[16px]" />
                  <span>Duty &amp; Customs Clearance Managed</span>
                </div>
                <div className="flex items-center gap-2">
                  <MaterialIcon name="check" className="text-secondary text-[16px]" />
                  <span>Air-Freight to Any Indian International Hub</span>
                </div>
              </div>
            </div>
            <div className="pt-space-lg">
              <Link
                to="/checkout"
                className="w-full py-3 rounded-xl bg-surface-container-highest hover:bg-surface-bright text-on-surface font-headline-sm text-body-md uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition-all"
              >
                <span>Initiate Commission</span>
                <MaterialIcon name="arrow_forward" className="text-[18px] text-secondary-container" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
