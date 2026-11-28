import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { ApiClientError } from '../../services/api';
import { MaterialIcon } from '../common/MaterialIcon';

export const AuthModal: React.FC = () => {
  const { authModalOpen, closeAuthModal, login, register } = useAuth();
  const { showToast } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [gstin, setGstin] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!authModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      if (mode === 'login') {
        const user = await login(email, password);
        showToast(`Welcome back, ${user.name}. Apex Enclave unlocked.`);
      } else {
        const user = await register({
          name,
          email,
          password,
          phone: phone || undefined,
          gstin: gstin || undefined,
        });
        showToast(`Enclave account created for ${user.name}.`);
      }
    } catch (err) {
      if (err instanceof ApiClientError) {
        const detailMsg = err.details?.[0]?.message;
        setErrorMsg(detailMsg || err.message);
      } else {
        setErrorMsg('Unable to reach ApexMotors authentication server.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-space-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-md bg-surface-container-low rounded-2xl p-space-xl shadow-[0_24px_80px_rgba(0,0,0,0.85)] ring-1 ring-surface-variant/60">
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Close authentication modal"
          className="absolute top-4 right-4 p-2 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container transition-colors"
        >
          <MaterialIcon name="close" className="text-[20px]" />
        </button>

        <div className="flex items-center gap-space-xs mb-2">
          <span className="inline-block w-2 h-2 rounded-full bg-secondary-container" />
          <span className="font-label-telemetry text-[10px] uppercase tracking-[0.2em] text-secondary">
            Apex Black Enclave
          </span>
        </div>

        <h2
          id="auth-modal-title"
          className="font-headline-sm text-headline-sm text-on-surface font-bold uppercase tracking-tight mb-1"
        >
          {mode === 'login' ? 'Client Enclave Sign In' : 'Register VIP Profile'}
        </h2>
        <p className="font-body-sm text-body-sm text-outline mb-space-lg">
          {mode === 'login'
            ? 'Access your persisted garage wishlist, commissions, and concierge tasks.'
            : 'Create an encrypted ApexMotors account with MongoDB persistence.'}
        </p>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-surface-container mb-space-lg">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg(null);
            }}
            className={`py-2 rounded-lg font-label-telemetry text-[11px] uppercase tracking-wider font-bold transition-all ${
              mode === 'login'
                ? 'bg-secondary-container text-on-secondary-container'
                : 'text-outline hover:text-on-surface'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setErrorMsg(null);
            }}
            className={`py-2 rounded-lg font-label-telemetry text-[11px] uppercase tracking-wider font-bold transition-all ${
              mode === 'register'
                ? 'bg-secondary-container text-on-secondary-container'
                : 'text-outline hover:text-on-surface'
            }`}
          >
            Register
          </button>
        </div>

        {errorMsg && (
          <div className="mb-space-md p-space-sm rounded-lg bg-error/15 ring-1 ring-error/40 text-error font-body-sm text-body-sm flex items-center gap-2">
            <MaterialIcon name="error" className="text-[18px] shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-space-md">
          {mode === 'register' && (
            <div>
              <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rajesh Singhania"
                className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary-container"
              />
            </div>
          )}

          <div>
            <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@apexmotors.in"
              className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary-container"
            />
          </div>

          <div>
            <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
              Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full bg-surface-container rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary-container"
            />
          </div>

          {mode === 'register' && (
            <div className="grid grid-cols-2 gap-space-sm">
              <div>
                <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
                  Phone (Optional)
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9820012345"
                  className="w-full bg-surface-container rounded-lg px-space-md py-2 font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary-container"
                />
              </div>
              <div>
                <label className="block font-label-telemetry text-[11px] uppercase tracking-wider text-outline mb-1">
                  GSTIN (Optional)
                </label>
                <input
                  type="text"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value.toUpperCase())}
                  placeholder="27AABCS1429B1Z2"
                  className="w-full bg-surface-container rounded-lg px-space-md py-2 font-label-telemetry text-[12px] text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary-container"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-primary-container hover:bg-secondary-container text-on-primary-container hover:text-on-secondary-container font-label-telemetry text-[12px] uppercase tracking-wider font-bold transition-all disabled:opacity-50"
          >
            {submitting
              ? 'Authenticating...'
              : mode === 'login'
              ? 'Enter Apex Enclave'
              : 'Create Enclave Account'}
          </button>
        </form>
      </div>
    </div>
  );
};
