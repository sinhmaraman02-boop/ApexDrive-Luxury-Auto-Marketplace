import React, { useMemo, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { calculateMonthlyEmi, formatINR } from '../../utils/formatters';
import { MaterialIcon } from '../common/MaterialIcon';

const TENURE_OPTIONS = [24, 36, 48, 60] as const;

export const FinancialTelemetrySection: React.FC = () => {
  const { showToast } = useStore();
  const [vehiclePrice, setVehiclePrice] = useState(20000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(25);
  const [tenureMonths, setTenureMonths] = useState<number>(48);

  const { downPaymentAmount, monthlyEmi } = useMemo(
    () => calculateMonthlyEmi(vehiclePrice, downPaymentPercent, tenureMonths, 0.0865),
    [vehiclePrice, downPaymentPercent, tenureMonths]
  );

  return (
    <section className="w-full bg-surface-container-lowest py-space-xl relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-space-md md:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          {/* Left Explanation */}
          <div className="lg:col-span-5">
            <span className="text-secondary font-label-telemetry text-label-telemetry uppercase tracking-widest block mb-1">
              ATELIER CAPITAL
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface tracking-tight mb-space-md">
              Bespoke Financial Telemetry
            </h2>
            <p className="font-body-md text-body-md text-outline mb-space-lg">
              ApexMotors Structured Finance provides customized low-drag exotic vehicle leasing,
              bullet amortization, and balloon structures tailored for corporate treasuries and
              family offices.
            </p>
            <div className="space-y-space-md">
              <div className="flex items-start gap-space-sm">
                <div className="p-2 rounded-lg bg-surface-container text-secondary shrink-0">
                  <MaterialIcon name="account_balance" className="text-[20px]" />
                </div>
                <div>
                  <h4 className="font-headline-sm text-body-md font-bold text-on-surface uppercase">
                    Tier-1 Private Bank Syndication
                  </h4>
                  <p className="font-body-sm text-body-sm text-outline">
                    Partnered with HDFC Private, ICICI Emergent, and Standard Chartered Wealth.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-space-sm">
                <div className="p-2 rounded-lg bg-surface-container text-secondary shrink-0">
                  <MaterialIcon name="swap_horiz" className="text-[20px]" />
                </div>
                <div>
                  <h4 className="font-headline-sm text-body-md font-bold text-on-surface uppercase">
                    Guaranteed Future Value (GFV)
                  </h4>
                  <p className="font-body-sm text-body-sm text-outline">
                    Option to trade-in toward the newest model year at locked valuation indexes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Interactive Calculator Engine */}
          <div className="lg:col-span-7">
            <div className="p-space-lg md:p-space-xl rounded-2xl bg-surface-container-low shadow-2xl relative">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-space-lg">
                <div className="flex items-center gap-2">
                  <MaterialIcon name="calculate" className="text-secondary-container" />
                  <span className="font-headline-sm text-headline-sm uppercase text-on-surface font-bold">
                    Dynamic EMI Modeler
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded bg-surface-container-high text-secondary font-label-telemetry text-[11px] font-bold uppercase tracking-wider">
                  INDICATIVE 8.65% P.A.
                </span>
              </div>

              {/* Vehicle Valuation Slider */}
              <div className="mb-space-lg">
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="price-slider"
                    className="font-label-telemetry text-label-telemetry uppercase text-outline"
                  >
                    Vehicle Acquisition Value
                  </label>
                  <span className="font-currency-display-mobile text-currency-display-mobile font-bold text-on-surface">
                    {formatINR(vehiclePrice)}
                  </span>
                </div>
                <input
                  id="price-slider"
                  type="range"
                  min={5000000}
                  max={50000000}
                  step={500000}
                  value={vehiclePrice}
                  onChange={(e) => setVehiclePrice(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-secondary-container"
                />
                <div className="flex justify-between text-[11px] font-label-telemetry text-outline-variant mt-1">
                  <span>₹50 Lakh</span>
                  <span>₹2.5 Crore</span>
                  <span>₹5.0 Crore</span>
                </div>
              </div>

              {/* Down Payment Slider */}
              <div className="mb-space-lg">
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="downpayment-slider"
                    className="font-label-telemetry text-label-telemetry uppercase text-outline"
                  >
                    Down Payment Equity ({downPaymentPercent}%)
                  </label>
                  <span className="font-currency-display-mobile text-currency-display-mobile font-bold text-on-surface">
                    {formatINR(downPaymentAmount)}
                  </span>
                </div>
                <input
                  id="downpayment-slider"
                  type="range"
                  min={15}
                  max={60}
                  step={5}
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-secondary-container"
                />
                <div className="flex justify-between text-[11px] font-label-telemetry text-outline-variant mt-1">
                  <span>15%</span>
                  <span>35%</span>
                  <span>60%</span>
                </div>
              </div>

              {/* Tenure Selectors */}
              <div className="mb-space-xl">
                <span className="font-label-telemetry text-label-telemetry uppercase text-outline block mb-2">
                  Tenure Duration
                </span>
                <div className="grid grid-cols-4 gap-space-sm">
                  {TENURE_OPTIONS.map((months) => {
                    const active = tenureMonths === months;
                    return (
                      <button
                        key={months}
                        type="button"
                        onClick={() => setTenureMonths(months)}
                        className={
                          active
                            ? 'py-2.5 rounded-lg bg-primary-container text-on-primary-container font-label-telemetry text-label-telemetry uppercase tracking-wider font-bold'
                            : 'py-2.5 rounded-lg bg-surface-container font-label-telemetry text-label-telemetry uppercase tracking-wider text-on-surface-variant hover:text-on-surface'
                        }
                      >
                        {months} Mo
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Output Box */}
              <div className="p-space-lg rounded-xl bg-surface-container flex flex-col md:flex-row items-center justify-between gap-space-md">
                <div>
                  <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline block">
                    ESTIMATED STRUCTURED MONTHLY INSTALLMENT
                  </span>
                  <span className="font-display-hero-mobile text-display-hero-mobile text-secondary-container font-bold">
                    {formatINR(monthlyEmi)}
                  </span>
                  <span className="font-body-sm text-[12px] text-outline block mt-0.5">
                    *Excludes local road taxes, RTO, and state green cess
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      `Structured finance dossier submitted (${formatINR(monthlyEmi)}/mo • ${tenureMonths}m).`
                    )
                  }
                  className="w-full md:w-auto px-space-xl py-3.5 rounded-xl bg-primary-container text-on-primary-container font-label-telemetry text-label-telemetry uppercase tracking-wider font-bold hover:bg-secondary-container hover:text-on-secondary-container transition-all whitespace-nowrap shadow-lg"
                >
                  Submit Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
