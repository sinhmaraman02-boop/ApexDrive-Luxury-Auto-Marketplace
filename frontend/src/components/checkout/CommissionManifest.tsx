import React from 'react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/formatters';
import { MaterialIcon } from '../common/MaterialIcon';

interface CommissionManifestProps {
  promoApplied: boolean;
  onTogglePromo: () => void;
  grossSubtotal: number;
  discountAmount: number;
  shippingFee: number;
  gstIncluded: number;
  netTotalDue: number;
}

export const CommissionManifest: React.FC<CommissionManifestProps> = ({
  promoApplied,
  onTogglePromo,
  grossSubtotal,
  discountAmount,
  shippingFee,
  gstIncluded,
  netTotalDue,
}) => {
  const { cartItems, cartCount, updateCartQuantity, removeCartItem, showToast } = useStore();

  return (
    <div className="lg:col-span-5 flex flex-col gap-space-lg lg:sticky lg:top-[140px]">
      <div className="bg-surface-container-low rounded-xl p-space-lg md:p-space-xl shadow-xl">
        {/* Summary Header */}
        <div className="flex items-center justify-between pb-space-md mb-space-md bg-gradient-to-r from-surface-container-low via-surface-container to-surface-container-low p-2 rounded-lg">
          <div className="flex items-center gap-space-xs font-headline-sm text-headline-sm text-on-surface font-bold uppercase tracking-tight">
            <MaterialIcon name="inventory_2" className="text-secondary-container" />
            <span>Commission Manifest</span>
          </div>
          <span className="font-label-telemetry text-[11px] px-2 py-0.5 rounded bg-surface-container-highest text-secondary uppercase tracking-widest font-bold">
            {cartCount} PAYLOAD ITEMS
          </span>
        </div>

        {/* Cart Items List */}
        <div className="space-y-space-md mb-space-lg">
          {cartItems.length === 0 ? (
            <div className="p-space-lg rounded-lg bg-surface-container text-center font-body-sm text-outline">
              Your Commission Manifest is currently empty. Add hardware or vehicles from the Catalog.
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="p-space-md rounded-lg bg-surface-container flex gap-space-md relative group hover:bg-surface-container-high/60 transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-20 h-20 rounded-lg object-cover shrink-0 bg-surface-container-high"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-headline-sm text-[14px] text-on-surface font-bold truncate leading-tight">
                      {item.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeCartItem(item.id)}
                      className="text-outline hover:text-error transition-colors p-0.5 shrink-0"
                      title="Remove payload item"
                    >
                      <MaterialIcon name="delete_outline" className="text-[18px]" />
                    </button>
                  </div>
                  <div className="font-label-telemetry text-[10px] text-secondary uppercase tracking-wider mt-0.5">
                    {item.subtitle}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="px-1.5 py-0.5 rounded bg-surface-container-lowest font-label-telemetry text-[9px] text-tertiary uppercase">
                      {item.partCode}
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-label-telemetry text-[9px] text-secondary-fixed-dim">
                      <MaterialIcon name="verified" className="text-[12px]" /> {item.warrantyLabel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-space-sm pt-space-xs">
                    <div className="flex items-center bg-surface-container-low rounded px-1.5 py-0.5 gap-2">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="text-outline hover:text-on-surface font-bold text-sm px-1"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="font-label-telemetry text-[11px] text-on-surface font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="text-outline hover:text-on-surface font-bold text-sm px-1"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-currency-display text-[16px] text-on-surface font-bold">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Promo Code Box */}
        <div className="bg-surface-container rounded-lg p-space-sm mb-space-lg flex items-center justify-between gap-space-sm">
          <div className="flex items-center gap-space-sm flex-1 min-w-0">
            <MaterialIcon name="sell" className="text-secondary-container text-[20px] shrink-0" />
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-label-telemetry text-[12px] text-secondary-container font-bold uppercase tracking-wider">
                  APEXVIP5
                </span>
                <span className="px-1.5 py-0.5 rounded bg-secondary-container/20 text-secondary-fixed text-[9px] font-label-telemetry font-bold">
                  {promoApplied ? 'APPLIED (-5%)' : 'AVAILABLE (-5%)'}
                </span>
              </div>
              <span className="font-body-sm text-[11px] text-outline truncate">
                Exclusive Apex Black Club Allocation
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onTogglePromo}
            className="text-outline hover:text-error text-xs font-label-telemetry uppercase tracking-wider p-1 shrink-0"
          >
            {promoApplied ? 'Remove' : 'Apply'}
          </button>
        </div>

        {/* Detailed Price Breakdown */}
        <div className="space-y-space-sm mb-space-lg text-body-sm">
          <div className="flex justify-between items-center text-outline">
            <span className="font-body-sm">Gross Component Subtotal</span>
            <span className="font-currency-display text-[16px] text-on-surface font-semibold">
              {formatINR(grossSubtotal)}
            </span>
          </div>
          {promoApplied && (
            <div className="flex justify-between items-center text-secondary-container">
              <span className="font-body-sm flex items-center gap-1">
                <MaterialIcon name="percent" className="text-[16px]" />
                Apex Black Privilege Discount (5%)
              </span>
              <span className="font-currency-display text-[16px] font-semibold">
                -{formatINR(discountAmount)}
              </span>
            </div>
          )}
          <div className="flex justify-between items-center text-outline">
            <span className="font-body-sm flex items-center gap-1">
              <MaterialIcon name="local_shipping" className="text-[16px]" />
              {shippingFee === 0
                ? 'Enclosed White-Glove Flatbed Logistics'
                : 'Express Airfreight Component Courier'}
            </span>
            <span
              className={`font-label-telemetry text-[11px] uppercase font-bold ${
                shippingFee === 0 ? 'text-secondary' : 'text-on-surface'
              }`}
            >
              {shippingFee === 0 ? 'COMPLIMENTARY' : formatINR(shippingFee)}
            </span>
          </div>
          <div className="flex justify-between items-center text-outline">
            <span className="font-body-sm flex items-center gap-1">
              <MaterialIcon name="receipt_long" className="text-[16px]" />
              Integrated GST &amp; Component Cess (18%/28%)
            </span>
            <span className="font-currency-display text-[15px] text-outline font-medium">
              Included ({formatINR(gstIncluded)})
            </span>
          </div>

          <div className="pt-space-md mt-space-md bg-surface-container p-space-md rounded-xl flex items-baseline justify-between shadow-inner">
            <div>
              <div className="font-label-telemetry text-[11px] text-secondary-container uppercase tracking-widest font-bold">
                NET TOTAL DUE
              </div>
              <div className="font-body-sm text-[11px] text-outline">
                INR inclusive of all customs &amp; duties
              </div>
            </div>
            <div className="text-right">
              <div className="font-currency-display text-[28px] text-white font-bold leading-tight tracking-tight">
                {formatINR(netTotalDue)}
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-3 gap-space-xs text-center pt-space-xs font-label-telemetry text-[10px] text-outline">
          <div className="p-space-sm rounded-lg bg-surface-container flex flex-col items-center gap-1">
            <MaterialIcon name="assignment_return" className="text-secondary text-[20px]" />
            <span className="uppercase font-semibold text-on-surface">14-Day Returns</span>
            <span>Factory sealed</span>
          </div>
          <div className="p-space-sm rounded-lg bg-surface-container flex flex-col items-center gap-1">
            <MaterialIcon name="security" className="text-secondary text-[20px]" />
            <span className="uppercase font-semibold text-on-surface">100% Insured</span>
            <span>Zero client risk</span>
          </div>
          <div className="p-space-sm rounded-lg bg-surface-container flex flex-col items-center gap-1">
            <MaterialIcon name="support_agent" className="text-secondary text-[20px]" />
            <span className="uppercase font-semibold text-on-surface">24/7 Concierge</span>
            <span>Direct VIP line</span>
          </div>
        </div>
      </div>

      {/* Quick Telemetry Dispatch Live Assist Widget */}
      <div className="bg-surface-container-low rounded-xl p-space-md flex items-center justify-between gap-space-sm shadow-md">
        <div className="flex items-center gap-space-sm">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary-container" />
          </span>
          <div>
            <div className="font-label-telemetry text-[11px] text-on-surface font-bold uppercase tracking-wider">
              Assigned Concierge Officer: Vikram D.
            </div>
            <div className="font-body-sm text-[11px] text-outline">
              Standby for custom import clearances &amp; technician scheduling
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => showToast('Direct telemetry ping sent to Officer Vikram D.')}
          className="px-space-md py-1.5 rounded-lg bg-surface-container text-secondary hover:text-on-surface font-label-telemetry text-[11px] uppercase tracking-wider transition-colors shrink-0"
        >
          Direct Ping
        </button>
      </div>
    </div>
  );
};
