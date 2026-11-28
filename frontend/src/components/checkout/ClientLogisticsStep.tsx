import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { CHECKOUT_CLIENT_AVATAR } from '../../data/checkoutData';
import { MaterialIcon } from '../common/MaterialIcon';

export interface ClientDetailsForm {
  fullName: string;
  corporateEntity: string;
  gstin: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  facility: 'primary' | 'alternate';
}

interface ClientLogisticsStepProps {
  logisticsProtocol: 'flatbed' | 'airfreight';
  onChangeLogisticsProtocol: (protocol: 'flatbed' | 'airfreight') => void;
  clientDetails?: ClientDetailsForm;
  onChangeClientDetails?: (next: ClientDetailsForm) => void;
}

export const ClientLogisticsStep: React.FC<ClientLogisticsStepProps> = ({
  logisticsProtocol,
  onChangeLogisticsProtocol,
  clientDetails: controlledDetails,
  onChangeClientDetails,
}) => {
  const { showToast } = useStore();
  const [localFacility, setLocalFacility] = useState<'primary' | 'alternate'>('primary');
  const [localFullName, setLocalFullName] = useState('Rajeshwar V. Singhania');
  const [localCorpEntity, setLocalCorpEntity] = useState('Singhania Apex Holdings LLP');
  const [localGstin, setLocalGstin] = useState('27AABCS1429B1Z2');
  const [localPhone, setLocalPhone] = useState('98200 12345');
  const [localAddress, setLocalAddress] = useState(
    'Penthouse Bay 4, Villa Apex, Nargis Dutt Road, Pali Hill'
  );
  const [localCity, setLocalCity] = useState('Mumbai');
  const [localStateName, setLocalStateName] = useState('Maharashtra');
  const [localPincode, setLocalPincode] = useState('400050');

  const facility = controlledDetails?.facility ?? localFacility;
  const fullName = controlledDetails?.fullName ?? localFullName;
  const corpEntity = controlledDetails?.corporateEntity ?? localCorpEntity;
  const gstin = controlledDetails?.gstin ?? localGstin;
  const phone = controlledDetails?.phone ?? localPhone;
  const address = controlledDetails?.address ?? localAddress;
  const city = controlledDetails?.city ?? localCity;
  const stateName = controlledDetails?.state ?? localStateName;
  const pincode = controlledDetails?.pincode ?? localPincode;

  const updateField = <K extends keyof ClientDetailsForm>(key: K, value: ClientDetailsForm[K]) => {
    if (controlledDetails && onChangeClientDetails) {
      onChangeClientDetails({ ...controlledDetails, [key]: value });
      return;
    }
    if (key === 'facility') setLocalFacility(value as 'primary' | 'alternate');
    if (key === 'fullName') setLocalFullName(value as string);
    if (key === 'corporateEntity') setLocalCorpEntity(value as string);
    if (key === 'gstin') setLocalGstin(value as string);
    if (key === 'phone') setLocalPhone(value as string);
    if (key === 'address') setLocalAddress(value as string);
    if (key === 'city') setLocalCity(value as string);
    if (key === 'state') setLocalStateName(value as string);
    if (key === 'pincode') setLocalPincode(value as string);
  };

  const setFacility = (val: 'primary' | 'alternate') => updateField('facility', val);
  const setFullName = (val: string) => updateField('fullName', val);
  const setCorpEntity = (val: string) => updateField('corporateEntity', val);
  const setGstin = (val: string) => updateField('gstin', val);
  const setPhone = (val: string) => updateField('phone', val);
  const setAddress = (val: string) => updateField('address', val);
  const setCity = (val: string) => updateField('city', val);
  const setStateName = (val: string) => updateField('state', val);
  const setPincode = (val: string) => updateField('pincode', val);

  return (
    <section className="bg-surface-container-low rounded-xl p-space-lg md:p-space-xl shadow-xl relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-secondary-container via-primary-container to-transparent" />

      <div className="flex flex-wrap items-start justify-between gap-space-md mb-space-lg">
        <div className="flex items-center gap-space-md">
          <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center font-headline-sm text-headline-sm text-secondary-container shrink-0">
            1
          </div>
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface uppercase tracking-tight font-bold">
              Client Logistics &amp; Chassis Assignment
            </h2>
            <p className="font-body-sm text-body-sm text-outline">
              Verify VIP credentials, tax exemption, and delivery destination
            </p>
          </div>
        </div>
        <span className="font-label-telemetry text-[11px] px-space-sm py-1 rounded bg-secondary-container/10 text-secondary-fixed-dim uppercase tracking-wider shrink-0">
          STEP 01 OF 03
        </span>
      </div>

      {/* VIP Logged In Profile Badge */}
      <div className="bg-surface-container rounded-lg p-space-md mb-space-lg flex flex-wrap items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-md">
          <div className="relative shrink-0">
            <img
              src={CHECKOUT_CLIENT_AVATAR}
              alt="Close up photographic portrait of an executive Indian collector with tailored black sports coat against atmospheric dark brushed titanium automotive atelier backdrop with neon blue highlights"
              className="w-12 h-12 rounded-full object-cover shadow-md"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-secondary-container" />
          </div>
          <div>
            <div className="flex items-center gap-space-xs">
              <span className="font-headline-sm text-[16px] text-on-surface font-bold">
                Rajesh Singhania
              </span>
              <MaterialIcon name="verified" className="text-secondary-container text-[18px]" />
            </div>
            <div className="flex flex-wrap items-center gap-space-sm font-label-telemetry text-[11px] text-outline">
              <span className="text-secondary font-semibold">APEX BLACK TIER</span>
              <span>•</span>
              <span>CLIENT ID: APX-9821</span>
              <span>•</span>
              <span className="text-on-surface-variant font-mono">GST ITC ENABLED</span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => showToast('Enclave switching requires hardware key authentication.')}
          className="px-space-md py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-telemetry text-[11px] uppercase tracking-wider transition-colors"
        >
          Switch Enclave
        </button>
      </div>

      {/* Destination Garage Selection */}
      <div className="mb-space-lg">
        <label className="block font-label-telemetry text-label-telemetry text-on-surface uppercase mb-space-sm tracking-wider">
          Select Commission Receiving Facility
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <button
            type="button"
            onClick={() => setFacility('primary')}
            className={`text-left relative rounded-lg p-space-md cursor-pointer transition-all shadow-md ${
              facility === 'primary'
                ? 'bg-surface-container ring-1 ring-secondary-container/60'
                : 'bg-surface-container-low opacity-80 hover:opacity-100'
            }`}
          >
            {facility === 'primary' && (
              <div className="absolute top-3 right-3 flex items-center justify-center w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container">
                <MaterialIcon name="check" className="text-[14px] font-bold" />
              </div>
            )}
            <div className="flex items-center gap-space-xs font-label-telemetry text-[10px] text-secondary uppercase tracking-widest mb-1">
              <MaterialIcon name="home_pin" className="text-[14px]" />
              <span>PRIMARY REGISTERED GARAGE</span>
            </div>
            <h4 className="font-headline-sm text-[15px] text-on-surface font-semibold mb-1">
              Villa Apex, Pali Hill
            </h4>
            <p className="font-body-sm text-body-sm text-outline leading-snug">
              Nargis Dutt Road, Bandra West
              <br />
              Mumbai, Maharashtra — 400050
            </p>
            <div className="mt-2 font-label-telemetry text-[10px] text-tertiary">
              Hydraulic Ramp Access: Verified
            </div>
          </button>

          <button
            type="button"
            onClick={() => setFacility('alternate')}
            className={`relative rounded-lg p-space-md cursor-pointer transition-all flex flex-col justify-center items-center text-center min-h-[110px] ${
              facility === 'alternate'
                ? 'bg-surface-container ring-1 ring-secondary-container/60 opacity-100'
                : 'bg-surface-container-low hover:bg-surface-container opacity-80 hover:opacity-100'
            }`}
          >
            {facility === 'alternate' && (
              <div className="absolute top-3 right-3 flex items-center justify-center w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container">
                <MaterialIcon name="check" className="text-[14px] font-bold" />
              </div>
            )}
            <MaterialIcon name="add_location_alt" className="text-secondary-container text-[24px] mb-1" />
            <span className="font-label-telemetry text-label-telemetry text-on-surface uppercase tracking-wider">
              Showroom / PDI Track Facility
            </span>
            <span className="font-body-sm text-[12px] text-outline mt-0.5">
              Bespoke dynamometer delivery point
            </span>
          </button>
        </div>
      </div>

      {/* Address Form Fields */}
      <div className="space-y-space-md mb-space-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <div>
            <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
              Legal Client Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors"
            />
          </div>
          <div>
            <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
              Corporate Entity (Optional)
            </label>
            <input
              type="text"
              value={corpEntity}
              onChange={(e) => setCorpEntity(e.target.value)}
              className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-label-telemetry text-[11px] uppercase tracking-wider text-outline">
                GSTIN Number (Input Tax Credit)
              </label>
              <span className="font-label-telemetry text-[10px] text-secondary uppercase font-semibold">
                28% CESS ELIGIBLE
              </span>
            </div>
            <div className="relative">
              <input
                type="text"
                value={gstin}
                onChange={(e) => setGstin(e.target.value.toUpperCase())}
                className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-label-telemetry text-[13px] text-secondary uppercase tracking-wider focus:outline-none focus:bg-surface-container-high transition-colors"
              />
              <MaterialIcon
                name="verified"
                className="absolute right-3 top-2.5 text-secondary-container text-[18px]"
              />
            </div>
          </div>

          <div>
            <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
              Emergency Dispatch Phone
            </label>
            <div className="relative flex">
              <span className="inline-flex items-center px-space-md rounded-l-lg bg-surface-container-high text-outline font-label-telemetry text-label-telemetry">
                +91
              </span>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-surface-container rounded-r-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
            Street Address / Estate / Private Bay
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
          <div>
            <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors"
            />
          </div>
          <div>
            <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
              State
            </label>
            <input
              type="text"
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
              className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors"
            />
          </div>
          <div>
            <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
              Pincode
            </label>
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-label-telemetry text-[13px] text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Delivery Method Radio Cards */}
      <div>
        <label className="block font-label-telemetry text-label-telemetry text-on-surface uppercase mb-space-sm tracking-wider">
          Select Marque Logistics Protocol
        </label>
        <div className="space-y-space-sm">
          <div
            role="radio"
            aria-checked={logisticsProtocol === 'flatbed'}
            tabIndex={0}
            onClick={() => onChangeLogisticsProtocol('flatbed')}
            onKeyDown={(e) => e.key === 'Enter' && onChangeLogisticsProtocol('flatbed')}
            className={`flex flex-col sm:flex-row sm:items-start justify-between gap-space-md p-space-md rounded-lg cursor-pointer transition-all ${
              logisticsProtocol === 'flatbed'
                ? 'bg-surface-container shadow-md ring-1 ring-secondary-container/40'
                : 'bg-surface-container-low hover:bg-surface-container opacity-80 hover:opacity-100'
            }`}
          >
            <div className="flex items-start gap-space-md">
              <div
                className={`mt-1 flex items-center justify-center w-4 h-4 rounded-full shrink-0 ${
                  logisticsProtocol === 'flatbed' ? 'bg-secondary-container' : 'bg-surface-variant'
                }`}
              >
                {logisticsProtocol === 'flatbed' && (
                  <div className="w-1.5 h-1.5 rounded-full bg-surface-container-lowest" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-space-xs">
                  <span className="font-headline-sm text-[15px] text-on-surface font-bold">
                    Apex White-Glove Enclosed Carrier
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-primary-container/20 text-primary text-[10px] font-label-telemetry uppercase tracking-wider font-semibold">
                    PREMIUM DEFAULT
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-outline mt-0.5">
                  Zero-kilometer hydraulic covered transporter with climate telemetry and full
                  indemnity Lloyd&apos;s transit cover.
                </p>
                <span className="inline-flex items-center gap-1 font-label-telemetry text-[11px] text-secondary mt-1">
                  <MaterialIcon name="schedule" className="text-[14px]" />
                  Expected Dispatch: Within 18 Hours
                </span>
              </div>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <span className="font-currency-display text-[16px] text-secondary-container font-bold uppercase">
                COMPLIMENTARY
              </span>
              <div className="font-label-telemetry text-[10px] text-outline">
                Tier Black Privilege
              </div>
            </div>
          </div>

          <div
            role="radio"
            aria-checked={logisticsProtocol === 'airfreight'}
            tabIndex={0}
            onClick={() => onChangeLogisticsProtocol('airfreight')}
            onKeyDown={(e) => e.key === 'Enter' && onChangeLogisticsProtocol('airfreight')}
            className={`flex flex-col sm:flex-row sm:items-start justify-between gap-space-md p-space-md rounded-lg cursor-pointer transition-all ${
              logisticsProtocol === 'airfreight'
                ? 'bg-surface-container shadow-md ring-1 ring-secondary-container/40'
                : 'bg-surface-container-low hover:bg-surface-container opacity-80 hover:opacity-100'
            }`}
          >
            <div className="flex items-start gap-space-md">
              <div
                className={`mt-1 flex items-center justify-center w-4 h-4 rounded-full shrink-0 ${
                  logisticsProtocol === 'airfreight'
                    ? 'bg-secondary-container'
                    : 'bg-surface-variant'
                }`}
              >
                {logisticsProtocol === 'airfreight' && (
                  <div className="w-1.5 h-1.5 rounded-full bg-surface-container-lowest" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-space-xs">
                  <span className="font-headline-sm text-[15px] text-on-surface font-semibold">
                    Express Airfreight Component Courier
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-tertiary-fixed text-[10px] font-label-telemetry uppercase tracking-wider">
                    BLUEDART APEX 1
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-outline mt-0.5">
                  Hand-couriered titanium &amp; telemetry payloads via pressurized domestic aviation
                  lanes.
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <span className="font-currency-display text-[16px] text-on-surface font-semibold">
                ₹1,800
              </span>
              <div className="font-label-telemetry text-[10px] text-outline">Same-Day Air Cargo</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
