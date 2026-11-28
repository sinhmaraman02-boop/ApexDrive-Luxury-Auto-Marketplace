import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { MaterialIcon } from '../common/MaterialIcon';

export const NewsletterSection: React.FC = () => {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Telemetry dispatch registered. Welcome to Apex Black Access.');
    setEmail('');
  };

  return (
    <section className="w-full py-space-xl">
      <div className="max-w-[1440px] mx-auto px-space-md md:px-margin">
        <div className="p-space-lg md:p-space-xl rounded-2xl bg-surface-container-high/60 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-space-xl">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-secondary font-label-telemetry text-label-telemetry uppercase tracking-wider mb-2">
              <MaterialIcon name="sports_score" className="text-[18px]" />
              <span>PRIVATE ACCESS TELEMETRY</span>
            </div>
            <h3 className="font-headline-md text-headline-md uppercase text-on-surface font-bold tracking-tight mb-space-xs">
              Private Track-Day Invites &amp; Inventory Drops
            </h3>
            <p className="font-body-md text-body-md text-outline">
              Receive unlisted allocations, exclusive invitations to Apex Track Sessions at BIC
              &amp; Madras Motor Race Track, and private sales before public listing.
            </p>
          </div>
          <div className="w-full md:w-auto flex-1 max-w-md">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-space-xs">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter private email address..."
                className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline-variant font-body-sm text-body-sm px-space-md py-3.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary-container"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-space-lg py-3.5 rounded-xl bg-primary-container text-on-primary-container font-label-telemetry text-label-telemetry uppercase tracking-wider font-bold hover:bg-secondary-container hover:text-on-secondary-container transition-all whitespace-nowrap shadow-md"
              >
                Request Access
              </button>
            </form>
            <span className="font-label-telemetry text-[10px] text-outline mt-2 block tracking-wider uppercase">
              Zero spam. Encrypted dispatch channel only.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
