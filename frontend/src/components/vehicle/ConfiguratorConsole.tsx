import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import {
  GT3_RS_COLORS,
  GT3_RS_MEDIA,
  GT3_RS_OPTIONS,
} from '../../data/vehicleDetailData';
import { calculateMonthlyEmi, formatINR } from '../../utils/formatters';
import { MaterialIcon } from '../common/MaterialIcon';

const BASE_PRICE = 38500000;

export const ConfiguratorConsole: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlistIds, showToast } = useStore();
  const [selectedColor, setSelectedColor] = useState(GT3_RS_COLORS[0]);
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>(['weissach']);
  const [pincode, setPincode] = useState('400001');
  const [pincodeState, setPincodeState] = useState<{ valid: boolean; message: string }>({
    valid: true,
    message: 'Enclosed Hydraulic Flatbed available. Delivery: 3-5 days to Mumbai Metropolitan Area.',
  });

  const totalPrice = useMemo(() => {
    const optionsCost = GT3_RS_OPTIONS.filter((opt) => selectedOptionIds.includes(opt.id)).reduce(
      (sum, opt) => sum + opt.price,
      0
    );
    return BASE_PRICE + optionsCost;
  }, [selectedOptionIds]);

  const { monthlyEmi } = useMemo(
    () => calculateMonthlyEmi(totalPrice, 20, 60, 0.0875),
    [totalPrice]
  );

  const toggleOption = (id: string) => {
    if (id === 'weissach') return;
    setSelectedOptionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCheckPincode = () => {
    const clean = pincode.trim();
    if (clean.length === 6 && !Number.isNaN(Number(clean))) {
      setPincodeState({
        valid: true,
        message: `Enclosed Hydraulic Flatbed available for Pincode ${clean}. Delivery: 3-5 days.`,
      });
    } else {
      setPincodeState({
        valid: false,
        message: 'Please input a valid 6-digit Indian PIN code.',
      });
    }
  };

  const handleReserve = () => {
    addToCart({
      id: '911-gt3-rs-token',
      title: `2024 Porsche 911 GT3 RS (${selectedColor.name}) Reservation Token`,
      subtitle: 'Weissach Package • Allocation #APX-POR-992RS',
      partCode: 'CHASSIS #WP0ZZZ99ZPS298104',
      warrantyLabel: '3-YR FACTORY WARRANTY',
      unitPrice: 500000,
      image: GT3_RS_MEDIA[0].src,
      imageAlt: GT3_RS_MEDIA[0].alt,
    });
    navigate('/checkout');
  };

  const isInGarage = wishlistIds.includes('911-gt3-rs');

  return (
    <div className="lg:col-span-5 flex flex-col gap-space-md">
      <div className="bg-surface-container-low rounded-xl p-space-lg shadow-xl flex flex-col gap-space-sm">
        {/* Identity & Rating Header */}
        <div className="flex items-center justify-between text-outline font-label-telemetry text-[11px] uppercase tracking-widest">
          <span>Apex Stock ID: APX-POR-992RS</span>
          <div className="flex items-center gap-1 text-secondary-container">
            <MaterialIcon name="star" filled className="text-[16px]" />
            <span className="text-on-surface font-bold">5.0</span>
            <span className="text-outline">(48 Verified Drivers)</span>
          </div>
        </div>

        <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-on-surface tracking-tight leading-tight">
          2024 Porsche 911 GT3 RS
        </h1>
        <p className="font-body-md text-body-md text-secondary font-medium -mt-1">
          Weissach Package • Carbon Fiber Aerodynamics • Front Axle Lift
        </p>

        {/* Price Structure Box */}
        <div className="mt-space-sm pt-space-sm bg-surface-container-lowest/60 p-space-md rounded-lg flex flex-col">
          <div className="flex items-baseline justify-between">
            <span className="font-label-telemetry text-label-telemetry text-outline uppercase tracking-wider">
              Ex-Showroom India
            </span>
            <button
              type="button"
              onClick={() => showToast('GST (28%) & Compensation Cess (22%) included in Ex-Showroom.')}
              className="font-label-telemetry text-[11px] text-secondary hover:underline"
            >
              GST &amp; Luxury Tax Breakdown
            </button>
          </div>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-currency-display text-currency-display text-on-surface font-bold tracking-tight">
              {formatINR(totalPrice)}
            </span>
            <span className="font-label-telemetry text-[12px] text-outline">INR</span>
          </div>
          <div className="flex items-center gap-2 mt-2 font-label-telemetry text-[11px] text-tertiary">
            <MaterialIcon name="verified" className="text-[16px] text-secondary" />
            <span>Includes 3-Year Factory Warranty &amp; 24/7 Apex VIP Roadside Escort</span>
          </div>
        </div>

        {/* Color Selection Module */}
        <div className="mt-space-sm flex flex-col gap-2">
          <div className="flex items-center justify-between font-label-telemetry text-label-telemetry uppercase tracking-wider">
            <span className="text-outline">Exterior Finish:</span>
            <span className="text-secondary font-bold">{selectedColor.label}</span>
          </div>
          <div className="flex items-center gap-space-sm mt-1">
            {GT3_RS_COLORS.map((color) => {
              const active = color.name === selectedColor.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  onClick={() => setSelectedColor(color)}
                  style={{ backgroundColor: color.hex }}
                  className={`w-8 h-8 rounded-full transition-all ${
                    active
                      ? 'ring-2 ring-secondary-container ring-offset-2 ring-offset-surface-container-low'
                      : 'ring-1 ring-surface-variant hover:ring-2 hover:ring-secondary'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Performance Options */}
        <div className="mt-space-sm flex flex-col gap-2">
          <span className="font-label-telemetry text-label-telemetry text-outline uppercase tracking-wider">
            Performance Options
          </span>
          {GT3_RS_OPTIONS.map((opt) => {
            const checked = selectedOptionIds.includes(opt.id);
            return (
              <label
                key={opt.id}
                className="flex items-center justify-between p-3 rounded-lg bg-surface-container cursor-pointer transition-colors hover:bg-surface-container-high gap-2"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={opt.included}
                    onChange={() => toggleOption(opt.id)}
                    className="w-4 h-4 accent-secondary-container rounded bg-surface-container-highest"
                  />
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm font-semibold text-on-surface">
                      {opt.title}
                    </span>
                    <span
                      className={`font-label-telemetry text-[11px] ${
                        opt.included ? 'text-secondary' : 'text-outline'
                      }`}
                    >
                      {opt.subtitle}
                    </span>
                  </div>
                </div>
                <span
                  className={`font-label-telemetry shrink-0 ${
                    opt.included
                      ? 'text-[11px] text-outline uppercase'
                      : 'text-[12px] text-on-surface font-semibold'
                  }`}
                >
                  {opt.included ? 'Included' : `+${formatINR(opt.price)}`}
                </span>
              </label>
            );
          })}
        </div>

        {/* Estimated EMI */}
        <div className="p-space-md rounded-xl bg-surface-container-lowest flex items-center justify-between mt-space-xs">
          <div className="flex flex-col">
            <span className="font-label-telemetry text-[10px] uppercase tracking-wider text-outline">
              Apex Marque Financing
            </span>
            <span className="font-currency-display-mobile text-currency-display-mobile font-bold text-on-surface mt-0.5">
              {formatINR(monthlyEmi)} <span className="text-body-sm font-normal text-outline">/ mo</span>
            </span>
            <span className="font-label-telemetry text-[10px] text-outline">
              8.75% Per Annum • 60 Months Tenor
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/#emi-modeler')}
            className="px-space-sm py-1.5 rounded bg-surface-container hover:bg-surface-container-high font-label-telemetry text-[11px] uppercase tracking-wider text-secondary transition-all"
          >
            Custom Terms
          </button>
        </div>

        {/* Pincode Logistics */}
        <div className="flex flex-col gap-2 mt-space-xs">
          <span className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline">
            Logistics &amp; Atelier Dispatch
          </span>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <MaterialIcon
                name="pin_drop"
                className="absolute left-3 top-2.5 text-[18px] text-outline"
              />
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter Pincode"
                className="w-full pl-9 pr-3 py-2 bg-surface-container rounded-lg text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary-container font-label-telemetry"
              />
            </div>
            <button
              type="button"
              onClick={handleCheckPincode}
              className="px-space-md py-2 bg-surface-container-high hover:bg-surface-container-highest rounded-lg font-label-telemetry text-[12px] uppercase tracking-wider font-semibold text-on-surface transition-all"
            >
              Check
            </button>
          </div>
          <div
            className={`flex items-center gap-2 font-label-telemetry text-[11px] ${
              pincodeState.valid ? 'text-secondary' : 'text-error'
            }`}
          >
            <MaterialIcon
              name={pincodeState.valid ? 'local_shipping' : 'error'}
              className="text-[14px] shrink-0"
            />
            <span>{pincodeState.message}</span>
          </div>
        </div>

        {/* Primary CTAs */}
        <div className="flex flex-col gap-space-sm mt-space-md pt-space-sm">
          <button
            type="button"
            onClick={handleReserve}
            className="w-full py-4 rounded-xl bg-primary-container hover:bg-gradient-to-r hover:from-primary-container hover:to-secondary-container text-on-primary-container font-headline-sm text-[16px] uppercase tracking-wider font-bold transition-all shadow-xl flex items-center justify-center gap-2"
          >
            <MaterialIcon name="bolt" className="text-[20px]" />
            <span>Reserve Vehicle (₹5,00,000 Token)</span>
          </button>

          <button
            type="button"
            onClick={handleReserve}
            className="w-full py-3 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-telemetry text-[13px] uppercase tracking-wider font-bold transition-all flex items-center justify-center gap-2"
          >
            <MaterialIcon name="account_balance_wallet" className="text-[18px]" />
            <span>Buy Outright ({formatINR(totalPrice)})</span>
          </button>

          <div className="grid grid-cols-2 gap-space-sm mt-1">
            <button
              type="button"
              onClick={() => toggleWishlist('911-gt3-rs', '2024 Porsche 911 GT3 RS')}
              className="py-2.5 px-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label-telemetry text-[11px] uppercase tracking-wider font-semibold transition-all flex items-center justify-center gap-1.5"
            >
              <MaterialIcon
                name={isInGarage ? 'favorite' : 'favorite_border'}
                filled={isInGarage}
                className="text-[16px] text-secondary"
              />
              <span>{isInGarage ? 'Saved in Garage' : 'Add to Garage'}</span>
            </button>
            <button
              type="button"
              onClick={() => showToast('VIP Private Viewing slot requested at BKC Mumbai Atelier.')}
              className="py-2.5 px-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label-telemetry text-[11px] uppercase tracking-wider font-semibold transition-all flex items-center justify-center gap-1.5"
            >
              <MaterialIcon name="calendar_month" className="text-[16px] text-secondary" />
              <span>VIP Atelier Viewing</span>
            </button>
          </div>

          <a
            href="https://wa.me/919820027399"
            target="_blank"
            rel="noreferrer"
            className="mt-2 py-3 px-4 rounded-lg bg-[#005c4b]/30 hover:bg-[#005c4b]/50 text-[#25D366] font-label-telemetry text-[12px] uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition-all"
          >
            <MaterialIcon name="forum" className="text-[18px]" />
            <span>Chat with Assigned Apex Concierge (Dr. Arvind K.)</span>
          </a>
        </div>
      </div>
    </div>
  );
};
