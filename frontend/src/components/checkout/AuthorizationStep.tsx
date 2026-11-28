import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/formatters';
import { MaterialIcon } from '../common/MaterialIcon';

interface AuthorizationStepProps {
  netTotalDue: number;
  onAuthorizeOrder?: () => Promise<void>;
  submitting?: boolean;
}

export const AuthorizationStep: React.FC<AuthorizationStepProps> = ({
  netTotalDue,
  onAuthorizeOrder,
  submitting = false,
}) => {
  const { showToast } = useStore();
  const [agreed, setAgreed] = useState(true);

  const handleAuthorize = async () => {
    if (!agreed) {
      showToast('Please accept the ApexMotors Commission Agreement before authorizing.');
      return;
    }
    if (onAuthorizeOrder) {
      await onAuthorizeOrder();
      return;
    }
    showToast(
      `Commission authorized (${formatINR(netTotalDue)}). Dispatch telemetry assigned to #APX-ORD-9844-IN.`
    );
  };

  return (
    <section className="bg-surface-container-low rounded-xl p-space-lg md:p-space-xl shadow-xl relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-container via-surface-variant to-transparent" />

      <div className="flex flex-wrap items-start justify-between gap-space-md mb-space-lg">
        <div className="flex items-center gap-space-md">
          <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center font-headline-sm text-headline-sm text-secondary-container shrink-0">
            3
          </div>
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface uppercase tracking-tight font-bold">
              Authorization &amp; Execution
            </h2>
            <p className="font-body-sm text-body-sm text-outline">
              Final verification of legal homologation and parts warranty
            </p>
          </div>
        </div>
        <span className="font-label-telemetry text-[11px] px-space-sm py-1 rounded bg-secondary-container/10 text-secondary-fixed-dim uppercase tracking-wider shrink-0">
          STEP 03 OF 03
        </span>
      </div>

      {/* Agreement Checkbox */}
      <label className="flex items-start gap-space-md p-space-md rounded-lg bg-surface-container mb-space-lg cursor-pointer group">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 w-4 h-4 rounded bg-surface-container-high text-secondary-container focus:ring-0 focus:outline-none accent-[#0066ff] cursor-pointer"
        />
        <div className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          I hereby execute the{' '}
          <Link to="/vehicles/porsche-911-gt3-rs" className="text-secondary underline underline-offset-2 hover:text-on-surface">
            ApexMotors Commission &amp; Vehicle Parts Agreement
          </Link>
          . I acknowledge that all items contain genuine Porsche and Brembo factory homologation
          codes, covered under our 24-month unlimited mileage track warranty and insured transit
          protocols.
        </div>
      </label>

      {/* Big Kinetic Authorization Button */}
      <button
        type="button"
        disabled={submitting}
        onClick={handleAuthorize}
        className="w-full py-space-md px-space-xl rounded-xl bg-primary-container hover:bg-gradient-to-r hover:from-primary-container hover:to-secondary-container text-on-primary-container font-headline-sm text-headline-sm uppercase tracking-wider font-bold transition-all shadow-[0_4px_24px_rgba(0,102,255,0.4)] hover:shadow-[0_0_32px_rgba(0,210,255,0.5)] flex items-center justify-center gap-space-md disabled:opacity-60"
      >
        <MaterialIcon name="verified_user" className="text-[24px]" />
        <span>{submitting ? 'Authorizing Commission...' : `Authorize & Pay ${formatINR(netTotalDue)}`}</span>
        <MaterialIcon name="arrow_forward" className="text-[20px]" />
      </button>

      <div className="flex flex-wrap items-center justify-center gap-space-lg mt-space-md font-label-telemetry text-[11px] text-outline">
        <div className="flex items-center gap-1">
          <MaterialIcon name="shield" className="text-[16px] text-secondary" />
          <span>PCI-DSS LEVEL 1 CERTIFIED</span>
        </div>
        <div className="flex items-center gap-1">
          <MaterialIcon name="published_with_changes" className="text-[16px] text-secondary" />
          <span>14-DAY FACTORY RETURN OPTION</span>
        </div>
        <div className="flex items-center gap-1">
          <MaterialIcon name="encrypted" className="text-[16px] text-secondary" />
          <span>ZERO CHARGEBACK LIABILITY</span>
        </div>
      </div>
    </section>
  );
};
