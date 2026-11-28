import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { CLEARING_INSTITUTIONS, PAYMENT_METHODS } from '../../data/checkoutData';
import { MaterialIcon } from '../common/MaterialIcon';

type PaymentMethodId = (typeof PAYMENT_METHODS)[number]['id'];

interface PaymentClearingStepProps {
  paymentMethod?: PaymentMethodId;
  onChangePaymentMethod?: (method: PaymentMethodId) => void;
}

export const PaymentClearingStep: React.FC<PaymentClearingStepProps> = ({
  paymentMethod: controlledMethod,
  onChangePaymentMethod,
}) => {
  const { showToast } = useStore();
  const [localMethod, setLocalMethod] = useState<PaymentMethodId>('upi');
  const [vpa, setVpa] = useState('rajesh.singhania@okhdfcbank');

  const activeMethod = controlledMethod ?? localMethod;
  const setActiveMethod = (method: PaymentMethodId) => {
    if (onChangePaymentMethod) {
      onChangePaymentMethod(method);
    } else {
      setLocalMethod(method);
    }
  };

  const applyHandle = (handle: string) => {
    const base = vpa.split('@')[0] || 'rajesh.singhania';
    setVpa(`${base}${handle}`);
  };

  return (
    <section className="bg-surface-container-low rounded-xl p-space-lg md:p-space-xl shadow-xl relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-secondary via-secondary-container to-transparent" />

      <div className="flex flex-wrap items-start justify-between gap-space-md mb-space-lg">
        <div className="flex items-center gap-space-md">
          <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center font-headline-sm text-headline-sm text-secondary-container shrink-0">
            2
          </div>
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface uppercase tracking-tight font-bold">
              Payment &amp; Clearing Integration
            </h2>
            <p className="font-body-sm text-body-sm text-outline">
              Razorpay Vaulted Gateway • 256-Bit Encrypted Indian Banking Node
            </p>
          </div>
        </div>
        <span className="font-label-telemetry text-[11px] px-space-sm py-1 rounded bg-secondary-container/10 text-secondary-fixed-dim uppercase tracking-wider shrink-0">
          STEP 02 OF 03
        </span>
      </div>

      {/* Payment Method Segmented Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-space-xs bg-surface-container p-1 rounded-xl mb-space-lg">
        {PAYMENT_METHODS.map((method) => {
          const active = activeMethod === method.id;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => setActiveMethod(method.id)}
              className={
                active
                  ? 'py-2.5 px-space-sm rounded-lg bg-surface-container-high text-secondary-container font-label-telemetry text-[11px] uppercase tracking-wider font-bold shadow-md flex items-center justify-center gap-1.5'
                  : 'py-2.5 px-space-sm rounded-lg hover:bg-surface-container-high/60 text-on-surface-variant font-label-telemetry text-[11px] uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5'
              }
            >
              <MaterialIcon name={method.icon} className="text-[16px]" />
              <span>{method.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Payment Method Body */}
      {activeMethod === 'upi' && (
        <div className="bg-surface-container rounded-xl p-space-lg mb-space-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-space-lg items-center">
            {/* Dynamic QR Code Card */}
            <div className="md:col-span-5 flex flex-col items-center text-center p-space-md rounded-lg bg-surface-container-low shadow-sm">
              <div className="p-3 bg-on-surface rounded-lg shadow-inner mb-space-sm">
                <svg className="w-36 h-36 text-surface-container-lowest" fill="currentColor" viewBox="0 0 100 100">
                  <rect height="28" rx="2" width="28" x="5" y="5" />
                  <rect fill="#dfe2ee" height="20" width="20" x="9" y="9" />
                  <rect height="12" width="12" x="13" y="13" />
                  <rect height="28" rx="2" width="28" x="67" y="5" />
                  <rect fill="#dfe2ee" height="20" width="20" x="71" y="9" />
                  <rect height="12" width="12" x="75" y="13" />
                  <rect height="28" rx="2" width="28" x="5" y="67" />
                  <rect fill="#dfe2ee" height="20" width="20" x="9" y="71" />
                  <rect height="12" width="12" x="13" y="75" />
                  <rect height="6" width="6" x="38" y="8" />
                  <rect height="12" width="6" x="48" y="12" />
                  <rect height="6" width="8" x="38" y="24" />
                  <rect height="6" width="6" x="10" y="38" />
                  <rect height="6" width="10" x="22" y="44" />
                  <rect height="24" rx="2" width="24" x="38" y="38" />
                  <rect fill="#dfe2ee" height="12" width="12" x="44" y="44" />
                  <circle cx="50" cy="50" fill="#0066ff" r="3" />
                  <rect height="6" width="10" x="68" y="38" />
                  <rect height="10" width="6" x="84" y="44" />
                  <rect height="6" width="10" x="38" y="68" />
                  <rect height="16" width="6" x="54" y="72" />
                  <rect height="8" width="12" x="68" y="68" />
                  <rect height="10" width="16" x="74" y="82" />
                  <rect height="4" width="16" x="44" y="88" />
                </svg>
              </div>
              <div className="font-label-telemetry text-[11px] text-secondary tracking-widest uppercase font-bold">
                SCAN VIA ANY BANKING APP
              </div>
              <div className="flex items-center gap-2 mt-2">
                {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                  <span
                    key={app}
                    className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-telemetry text-[9px] font-semibold"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>

            {/* VPA Input Deck */}
            <div className="md:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-space-xs">
                <label className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline">
                  Or Authorize via Virtual Payment Address (VPA)
                </label>
                <span className="font-label-telemetry text-[10px] text-secondary">
                  INSTANT COLLECT REQUEST
                </span>
              </div>
              <div className="relative flex items-center mb-space-md">
                <input
                  type="text"
                  value={vpa}
                  onChange={(e) => setVpa(e.target.value)}
                  className="w-full bg-surface-container-low rounded-lg px-space-md pr-28 py-3 font-label-telemetry text-body-md text-on-surface focus:outline-none focus:bg-surface-container-highest transition-colors tracking-wide"
                />
                <button
                  type="button"
                  onClick={() => showToast(`VPA ${vpa} verified via NPCI instant rails.`)}
                  className="absolute right-2 px-space-md py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-bright text-secondary font-label-telemetry text-[11px] uppercase tracking-wider font-semibold transition-colors"
                >
                  Verify VPA
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-space-xs mb-space-md font-label-telemetry text-[10px] text-outline">
                <span className="uppercase">Fast Select:</span>
                {['@hdfcbank', '@icici', '@axisbank', '@paytm'].map((handle) => (
                  <button
                    key={handle}
                    type="button"
                    onClick={() => applyHandle(handle)}
                    className="px-2 py-1 rounded bg-surface-container-low hover:text-on-surface transition-colors"
                  >
                    {handle}
                  </button>
                ))}
              </div>

              <div className="p-space-sm rounded-lg bg-surface-container-low flex items-center gap-space-sm text-body-sm text-on-surface-variant">
                <MaterialIcon name="bolt" className="text-secondary-container text-[18px] shrink-0" />
                <span>
                  High-value UPI threshold cleared for authorized private banking accounts up to
                  ₹25,00,000.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeMethod === 'netbanking' && (
        <div className="bg-surface-container rounded-xl p-space-lg mb-space-lg space-y-space-md">
          <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline block">
            Select Corporate / Private Wealth RTGS Desk
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            {['HDFC Imperia Private', 'ICICI Wealth RTGS', 'Axis Burgundy Corporate', 'Kotak Privy League'].map(
              (bank) => (
                <button
                  key={bank}
                  type="button"
                  onClick={() => showToast(`${bank} clearing corridor selected.`)}
                  className="p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container-high text-left font-label-telemetry text-[12px] text-on-surface uppercase tracking-wider flex items-center justify-between transition-colors"
                >
                  <span>{bank}</span>
                  <MaterialIcon name="arrow_forward" className="text-[16px] text-secondary" />
                </button>
              )
            )}
          </div>
        </div>
      )}

      {activeMethod === 'cards' && (
        <div className="bg-surface-container rounded-xl p-space-lg mb-space-lg space-y-space-md">
          <div className="flex items-center justify-between">
            <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline">
              Tokenized Vault Card (Amex Centurion / Infinite)
            </span>
            <span className="font-label-telemetry text-[10px] text-secondary">PCI-DSS TOKENIZED</span>
          </div>
          <div className="p-space-md rounded-lg bg-surface-container-low flex items-center justify-between">
            <div>
              <div className="font-headline-sm text-[15px] text-on-surface font-bold">
                AMEX CENTURION •••• 9001
              </div>
              <div className="font-label-telemetry text-[11px] text-outline">
                RAJESHWAR V SINGHANIA • EXP 09/28
              </div>
            </div>
            <span className="px-2 py-1 rounded bg-secondary-container/15 text-secondary font-label-telemetry text-[10px] font-bold">
              PRIMARY
            </span>
          </div>
        </div>
      )}

      {activeMethod === 'escrow' && (
        <div className="bg-surface-container rounded-xl p-space-lg mb-space-lg space-y-space-sm">
          <div className="font-headline-sm text-[15px] text-on-surface font-bold uppercase">
            Apex Escrow &amp; Syndicated Marque Financing
          </div>
          <p className="font-body-sm text-body-sm text-outline">
            Funds remain in a SEBI-compliant RBI nodal escrow account until 120-point PDI sign-off
            and hydraulic flatbed handover at your registered facility.
          </p>
        </div>
      )}

      {/* Alternative Bank Badges */}
      <div className="flex flex-wrap items-center justify-between gap-space-md p-space-md rounded-lg bg-surface-container/60">
        <div className="flex items-center gap-space-md flex-wrap">
          <span className="font-label-telemetry text-[10px] text-outline uppercase tracking-wider">
            ACCEPTED CLEARING INSTITUTIONS:
          </span>
          {CLEARING_INSTITUTIONS.map((bank) => (
            <span key={bank} className="font-label-telemetry text-[11px] text-on-surface font-semibold">
              {bank}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-space-sm font-label-telemetry text-[10px] text-secondary-container">
          <MaterialIcon name="lock_clock" className="text-[16px]" />
          <span>RAZORPAY 256-BIT ENCLAVE</span>
        </div>
      </div>
    </section>
  );
};
