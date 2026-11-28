import React from 'react';
import { Link } from 'react-router-dom';
import {
  CERTIFIED_PARTNERS_LIST,
  FOOTER_CONCIERGE_LINKS,
  FOOTER_SHOWROOM_LINKS,
} from '../../data/navigation';
import { ApexLogo } from '../common/ApexLogo';
import { MaterialIcon } from '../common/MaterialIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-surface-container-lowest text-on-surface-variant font-body-sm text-body-sm">
      <div className="max-w-[1440px] mx-auto px-space-md md:px-margin pt-space-xl pb-space-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl mb-space-xl">
          {/* Brand Summary */}
          <div>
            <div className="flex items-center gap-space-sm mb-space-md">
              <ApexLogo className="h-7 w-auto" />
              <span className="font-headline-sm text-headline-sm uppercase tracking-wider text-on-surface font-bold">
                APEX<span className="text-secondary-container">MOTORS</span>
              </span>
            </div>
            <p className="text-outline text-body-sm leading-relaxed mb-space-md">
              ApexMotors is India&apos;s premier hyper-luxury automotive marque &amp; atelier, engineering
              bespoke vehicle access, genuine OEM motorsport parts, and track-grade telemetry across
              the subcontinent.
            </p>
            <div className="flex items-center gap-space-xs font-label-telemetry text-[11px] text-secondary">
              <MaterialIcon name="verified" className="text-[16px]" />
              <span>ISO 9001:2015 CERTIFIED ATELIER</span>
            </div>
          </div>

          {/* Atelier Showroom Links */}
          <div>
            <h4 className="font-label-telemetry text-label-telemetry uppercase tracking-widest text-on-surface font-bold mb-space-md">
              Atelier Showroom
            </h4>
            <ul className="space-y-space-sm font-body-sm">
              {FOOTER_SHOWROOM_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-secondary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* VIP Concierge Links */}
          <div>
            <h4 className="font-label-telemetry text-label-telemetry uppercase tracking-widest text-on-surface font-bold mb-space-md">
              VIP Concierge &amp; Atelier
            </h4>
            <ul className="space-y-space-sm font-body-sm">
              {FOOTER_CONCIERGE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-secondary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Certified Partners */}
          <div>
            <h4 className="font-label-telemetry text-label-telemetry uppercase tracking-widest text-on-surface font-bold mb-space-md">
              Certified Partners
            </h4>
            <ul className="space-y-space-sm font-body-sm">
              {CERTIFIED_PARTNERS_LIST.map((partner) => (
                <li key={partner}>
                  <span className="text-on-surface font-semibold">{partner}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Dispatch Network */}
          <div>
            <h4 className="font-label-telemetry text-label-telemetry uppercase tracking-widest text-on-surface font-bold mb-space-md">
              Apex Dispatch Network
            </h4>
            <p className="text-outline text-body-sm mb-space-sm">
              Atelier Hub: Bandra Kurla Complex, G-Block, Mumbai 400051
            </p>
            <p className="text-outline text-body-sm mb-space-md">
              Private Line: +91 (022) 6940-APEX
            </p>
            <div className="flex items-center gap-space-sm text-secondary-container">
              <Link
                to="/"
                aria-label="Apex Global Channel"
                className="p-space-xs rounded bg-surface-container hover:bg-surface-container-high transition-colors"
              >
                <MaterialIcon name="public" className="text-[18px]" />
              </Link>
              <Link
                to="/catalog"
                aria-label="Direct Telemetry Dispatch"
                className="p-space-xs rounded bg-surface-container hover:bg-surface-container-high transition-colors"
              >
                <MaterialIcon name="rss_feed" className="text-[18px]" />
              </Link>
              <Link
                to="/checkout"
                aria-label="Encrypted Chat"
                className="p-space-xs rounded bg-surface-container hover:bg-surface-container-high transition-colors"
              >
                <MaterialIcon name="chat_bubble" className="text-[18px]" />
              </Link>
              <a
                href="mailto:concierge@apexmotors.in"
                aria-label="Official Mail Desk"
                className="p-space-xs rounded bg-surface-container hover:bg-surface-container-high transition-colors"
              >
                <MaterialIcon name="mail" className="text-[18px]" />
              </a>
            </div>
          </div>
        </div>

        {/* Enclave Trust Strip */}
        <div className="py-space-md bg-surface-container-low/60 rounded-xl px-space-lg mb-space-lg flex flex-wrap items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-lg flex-wrap font-label-telemetry text-[11px] text-outline">
            <div className="flex items-center gap-space-xs text-on-surface">
              <MaterialIcon name="security" className="text-secondary text-[18px]" />
              <span>PCI-DSS LEVEL 1 VERIFIED</span>
            </div>
            <div className="flex items-center gap-space-xs text-on-surface">
              <MaterialIcon name="payments" className="text-secondary text-[18px]" />
              <span>RAZORPAY 256-BIT ENCRYPTED</span>
            </div>
            <div className="flex items-center gap-space-xs text-on-surface">
              <MaterialIcon name="workspace_premium" className="text-secondary text-[18px]" />
              <span>100% GENUINE OEM CERTIFICATE</span>
            </div>
            <div className="flex items-center gap-space-xs text-on-surface">
              <MaterialIcon name="shield_with_heart" className="text-secondary text-[18px]" />
              <span>GLOBAL UNDERWRITER WARRANTY</span>
            </div>
          </div>
          <div className="font-label-telemetry text-[10px] text-tertiary-fixed-dim uppercase tracking-wider">
            SECURE ENCLAVE NODE #BOM-9921
          </div>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-space-md pt-space-md text-outline font-label-telemetry text-[11px]">
          <div>© 2025 APEXMOTORS AUTOMOTIVE ATELIER PRIVATE LIMITED. ALL RIGHTS RESERVED.</div>
          <div className="flex flex-wrap items-center gap-space-lg">
            <Link to="/checkout" className="hover:text-on-surface transition-colors">
              PRIVACY POLICY
            </Link>
            <Link to="/checkout" className="hover:text-on-surface transition-colors">
              TERMS OF COMMISSION
            </Link>
            <Link to="/catalog" className="hover:text-on-surface transition-colors">
              RERA &amp; IMPORT COMPLIANCE
            </Link>
            <Link to="/vehicles/porsche-911-gt3-rs" className="hover:text-on-surface transition-colors">
              SYSTEM TELEMETRY
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
