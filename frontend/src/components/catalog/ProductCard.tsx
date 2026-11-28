import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { CatalogItem } from '../../types/marketplace';
import { formatINR } from '../../utils/formatters';
import { MaterialIcon } from '../common/MaterialIcon';

interface ProductCardProps {
  item: CatalogItem;
  viewMode: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ item, viewMode }) => {
  const navigate = useNavigate();
  const { wishlistIds, toggleWishlist, toggleCompare, addToCart, showToast } = useStore();
  const isWishlisted = wishlistIds.includes(item.id);

  const getBadgeClasses = (variant: CatalogItem['badges'][number]['variant']) => {
    switch (variant) {
      case 'secondary':
        return 'bg-secondary-container/90 backdrop-blur-md text-on-secondary-container font-bold';
      case 'primary':
        return 'bg-primary-container text-on-primary-container font-bold';
      case 'discount':
        return 'bg-secondary-container/20 text-secondary-container font-semibold';
      default:
        return 'bg-surface-container-lowest/80 backdrop-blur-md text-secondary font-semibold';
    }
  };

  const handlePrimaryClick = () => {
    if (item.primaryAction === 'Configure & Buy' || item.primaryAction === 'Reserve Now') {
      navigate(item.detailRoute ?? '/vehicles/porsche-911-gt3-rs');
      return;
    }
    const qty = item.primaryAction === 'Add Set of 4' ? 4 : 1;
    addToCart(
      {
        id: item.id,
        title: item.title,
        subtitle: item.subtitle,
        partCode: item.codeLeft,
        warrantyLabel: '2-YR WARRANTY',
        unitPrice: item.price,
        image: item.image,
        imageAlt: item.imageAlt,
      },
      qty
    );
  };

  const handleSecondaryClick = () => {
    if (item.secondaryAction === 'Compare Specs') {
      toggleCompare({
        id: item.id,
        title: item.title,
        specSummary: item.compareSpecSummary,
        thumb: item.compareThumb,
      });
      return;
    }
    if (item.secondaryAction === 'Add to Cart' || item.secondaryAction === 'Add Single') {
      addToCart({
        id: item.id,
        title: item.title,
        subtitle: item.subtitle,
        partCode: item.codeLeft,
        warrantyLabel: '2-YR WARRANTY',
        unitPrice: item.price,
        image: item.image,
        imageAlt: item.imageAlt,
      });
      return;
    }
    if (item.secondaryAction === 'Instant Checkout') {
      addToCart({
        id: item.id,
        title: item.title,
        subtitle: item.subtitle,
        partCode: item.codeLeft,
        warrantyLabel: '2-YR WARRANTY',
        unitPrice: item.price,
        image: item.image,
        imageAlt: item.imageAlt,
      });
      navigate('/checkout');
      return;
    }
    showToast(`${item.title} — ${item.secondaryAction} dossier opened.`);
  };

  return (
    <article
      className={`group relative flex ${
        viewMode === 'list' ? 'flex-col md:flex-row' : 'flex-col'
      } bg-surface-container-low/90 backdrop-blur-md rounded-xl overflow-hidden shadow-xl hover:shadow-[0_20px_40px_rgba(0,102,255,0.25)] transition-all duration-300`}
    >
      {/* Image Viewport */}
      <div
        className={`relative bg-surface-container-lowest overflow-hidden ${
          viewMode === 'list' ? 'w-full md:w-80 h-56 md:h-auto shrink-0' : 'w-full h-56'
        }`}
      >
        <div className="absolute top-3 left-3 z-20 flex flex-wrap gap-1.5">
          {item.badges.map((badge) => (
            <span
              key={badge.label}
              className={`px-2 py-0.5 rounded font-label-telemetry text-[10px] uppercase tracking-wider ${getBadgeClasses(
                badge.variant
              )}`}
            >
              {badge.label}
            </span>
          ))}
        </div>

        <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => toggleWishlist(item.id, item.title)}
            className={`p-1.5 rounded-full bg-surface-container-lowest/80 hover:bg-surface-container-high transition-colors ${
              isWishlisted ? 'text-error' : 'text-on-surface hover:text-error'
            }`}
            title="Add to Wishlist"
          >
            <MaterialIcon name="favorite" filled={isWishlisted} className="text-[18px]" />
          </button>
          <button
            type="button"
            onClick={() =>
              toggleCompare({
                id: item.id,
                title: item.title,
                specSummary: item.compareSpecSummary,
                thumb: item.compareThumb,
              })
            }
            className="p-1.5 rounded-full bg-surface-container-lowest/80 text-secondary-container hover:text-on-surface hover:bg-surface-container-high transition-colors"
            title="Compare Vehicle"
          >
            <MaterialIcon name="compare_arrows" className="text-[18px]" />
          </button>
        </div>

        <Link to={item.detailRoute ?? '/vehicles/porsche-911-gt3-rs'} className="block w-full h-full">
          <img
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent" />
        </Link>
      </div>

      {/* Content Deck */}
      <div className="p-space-md flex flex-col flex-1">
        <div className="flex items-center justify-between text-outline font-label-telemetry text-[10px] uppercase tracking-wider mb-1 gap-2">
          <span className="truncate">{item.codeLeft}</span>
          <span className="text-secondary font-semibold shrink-0">{item.codeRight}</span>
        </div>

        <Link to={item.detailRoute ?? '/vehicles/porsche-911-gt3-rs'}>
          <h3 className="font-headline-sm text-headline-sm text-on-surface uppercase font-bold group-hover:text-secondary transition-colors">
            {item.title}
          </h3>
        </Link>
        <p className="font-body-sm text-body-sm text-outline-variant mb-space-sm">{item.subtitle}</p>

        {/* Spec Micro-Grid */}
        <div className="grid grid-cols-3 gap-1 bg-surface-container-lowest/70 p-2 rounded-lg mb-space-md text-center font-label-telemetry">
          {item.specs.map((spec, idx) => (
            <div key={spec.label} className={idx === 1 ? 'border-x border-surface-container-high' : ''}>
              <span className="text-[10px] text-outline uppercase block">{spec.label}</span>
              <span
                className={`text-[13px] font-bold ${
                  spec.highlight ? 'text-secondary' : 'text-on-surface'
                }`}
              >
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-space-xs">
          <div className="flex items-baseline justify-between mb-space-sm">
            {item.originalPrice ? (
              <div className="flex flex-col">
                <span className="font-label-telemetry text-[10px] uppercase text-outline line-through">
                  {formatINR(item.originalPrice)}
                </span>
                <span className="font-label-telemetry text-[9px] uppercase text-secondary">
                  {item.priceLabel}
                </span>
              </div>
            ) : (
              <span className="font-label-telemetry text-[10px] uppercase text-outline">
                {item.priceLabel}
              </span>
            )}
            <span className="font-currency-display text-currency-display-mobile xl:text-currency-display text-on-surface font-bold">
              {formatINR(item.price)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-space-xs">
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="py-2.5 px-space-sm bg-primary-container hover:bg-gradient-to-r hover:from-primary-container hover:to-secondary-container text-on-primary-container font-label-telemetry text-label-telemetry uppercase tracking-wider rounded font-bold transition-all text-center"
            >
              {item.primaryAction}
            </button>
            <button
              type="button"
              onClick={handleSecondaryClick}
              className="py-2.5 px-space-sm bg-surface-container hover:bg-surface-container-high text-on-surface font-label-telemetry text-label-telemetry uppercase tracking-wider rounded transition-colors text-center flex items-center justify-center gap-1"
            >
              {item.secondaryAction === 'Add to Cart' && (
                <MaterialIcon name="shopping_cart" className="text-[16px]" />
              )}
              <span>{item.secondaryAction}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
