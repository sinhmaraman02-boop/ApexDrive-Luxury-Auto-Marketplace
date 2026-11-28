import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { APEX_BRAND_ASSETS, PRIMARY_NAV_ITEMS } from '../../data/navigation';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/formatters';
import { ApexLogo } from '../common/ApexLogo';
import { MaterialIcon } from '../common/MaterialIcon';

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const { cartCount, cartTotal, wishlistIds, compareList, showToast } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const isNavActive = (to: string, matchPaths?: string[]) => {
    const currentFull = `${location.pathname}${location.search}`;
    if (to === '/' && (location.pathname === '/' || location.pathname === '/showroom')) {
      return true;
    }
    if (to.includes('?')) {
      return currentFull === to || Boolean(matchPaths?.includes(location.pathname));
    }
    return location.pathname === to || Boolean(matchPaths?.includes(location.pathname));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      navigate('/catalog');
      return;
    }
    navigate(`/catalog?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-surface-container-lowest/80 backdrop-blur-2xl shadow-[0_1px_8px_rgba(0,0,0,0.4)]">
      {/* Top VIP Telemetry Bar */}
      <div className="w-full bg-surface-container-low/90 backdrop-blur-md px-space-md md:px-margin">
        <div className="max-w-[1440px] mx-auto h-10 flex items-center justify-between font-label-telemetry text-label-telemetry text-on-surface-variant">
          <div className="flex items-center gap-space-md md:gap-space-lg min-w-0">
            <button
              type="button"
              onClick={() => showToast('Region locked to India / INR (₹).')}
              className="flex items-center gap-space-xs text-on-surface hover:text-secondary transition-colors shrink-0"
            >
              <MaterialIcon name="language" className="text-[16px] text-secondary" />
              <span>INDIA / INR (₹)</span>
              <MaterialIcon name="expand_more" className="text-[14px]" />
            </button>
            <div className="h-3 w-px bg-surface-variant hidden sm:block" />
            <div className="hidden sm:flex items-center gap-space-xs text-secondary-container truncate">
              <MaterialIcon name="support_agent" className="text-[16px]" />
              <span>VIP CONCIERGE:</span>
              <span className="text-on-surface font-semibold">+91 98200 APEXX</span>
            </div>
            <div className="h-3 w-px bg-surface-variant hidden xl:block" />
            <div className="hidden xl:flex items-center gap-space-xs">
              <MaterialIcon name="local_shipping" className="text-[16px] text-tertiary" />
              <span>DELIVERY TO:</span>
              <span className="text-on-surface font-semibold underline decoration-secondary-container decoration-1 underline-offset-4">
                MUMBAI 400001
              </span>
            </div>
          </div>

          <div className="flex items-center gap-space-md md:gap-space-lg shrink-0">
            <Link
              to="/checkout"
              className="hidden md:flex items-center gap-space-xs hover:text-primary transition-colors"
            >
              <MaterialIcon name="near_me" className="text-[16px]" />
              <span>TRACK ORDER</span>
            </Link>
            <div className="h-3 w-px bg-surface-variant hidden md:block" />
            <Link
              to="/catalog"
              className="hidden md:flex items-center gap-space-xs hover:text-primary transition-colors"
            >
              <MaterialIcon name="hub" className="text-[16px]" />
              <span>DEALER NETWORK</span>
            </Link>
            <div className="h-3 w-px bg-surface-variant hidden md:block" />
            <div className="flex items-center gap-space-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-container" />
              </span>
              <span className="text-secondary tracking-widest text-[10px] sm:text-[12px]">
                APEX TELEMETRY LIVE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="w-full px-space-md md:px-margin">
        <div className="max-w-[1440px] mx-auto h-20 flex items-center justify-between gap-space-md">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-space-md shrink-0">
            <ApexLogo className="h-8 w-auto" />
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm uppercase tracking-wider text-on-surface font-bold">
                APEX<span className="text-secondary-container">MOTORS</span>
              </span>
              <span className="font-label-telemetry text-[9px] tracking-[0.2em] text-outline uppercase">
                Atelier • Performance
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-space-md xl:gap-space-lg shrink-0">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isNavActive(item.to, item.matchPaths);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={
                    active
                      ? 'h-20 flex items-center font-label-telemetry text-label-telemetry uppercase transition-colors text-secondary border-b-2 border-secondary-container font-semibold whitespace-nowrap'
                      : 'h-20 flex items-center font-label-telemetry text-label-telemetry uppercase text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap'
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-xs xl:max-w-md hidden md:block min-w-0">
            <div className="relative flex items-center bg-surface-container-low rounded-xl px-space-md py-space-xs shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)] focus-within:ring-1 focus-within:ring-secondary-container transition-all">
              <MaterialIcon name="search" className="text-[18px] text-outline mr-space-xs shrink-0" />
              <span className="hidden xl:inline-block bg-surface-container px-space-xs py-0.5 rounded text-[10px] font-label-telemetry text-secondary-fixed-dim uppercase tracking-wider mr-space-xs shrink-0">
                VIN / Part #
              </span>
              <input
                ref={searchInputRef}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full min-w-0 bg-transparent font-body-sm text-body-sm text-on-surface placeholder:text-outline-variant focus:outline-none"
                placeholder="Search chassis, part code, model..."
                type="text"
              />
              <kbd className="font-label-telemetry text-[11px] px-1.5 py-0.5 rounded bg-surface-container-high text-on-surface-variant uppercase tracking-wider shrink-0 ml-1">
                ⌘K
              </kbd>
            </div>
          </form>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-space-sm sm:gap-space-md shrink-0">
            <button
              type="button"
              aria-label="Wishlist"
              onClick={() => navigate('/catalog')}
              className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors hidden sm:block"
            >
              <MaterialIcon name="favorite" className="text-[24px]" />
              <span className="absolute top-0 right-0 bg-primary-container text-on-primary-container font-label-telemetry text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
                {wishlistIds.length}
              </span>
            </button>

            <button
              type="button"
              aria-label="Compare"
              onClick={() => navigate('/catalog')}
              className="relative p-space-xs text-on-surface-variant hover:text-on-surface transition-colors hidden sm:block"
            >
              <MaterialIcon name="compare_arrows" className="text-[24px]" />
              <span className="absolute top-0 right-0 bg-surface-container-highest text-on-surface font-label-telemetry text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
                {compareList.length}
              </span>
            </button>

            <Link
              to="/checkout"
              aria-label="Shopping Cart"
              className="flex items-center gap-space-sm bg-surface-container-low hover:bg-surface-container px-space-sm sm:px-space-md py-space-xs rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition-all group"
            >
              <div className="relative flex items-center justify-center">
                <MaterialIcon
                  name="shopping_bag"
                  className="text-[22px] text-secondary group-hover:text-secondary-container transition-colors"
                />
                <span className="absolute -top-1.5 -right-2 bg-secondary-container text-on-secondary-container font-label-telemetry text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              </div>
              <div className="hidden sm:flex flex-col text-left">
                <span className="font-label-telemetry text-[9px] uppercase tracking-wider text-outline">
                  Cart Total
                </span>
                <span className="font-currency-display-mobile text-[14px] text-on-surface font-bold leading-tight">
                  {formatINR(cartTotal)}
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => (isAuthenticated ? navigate('/garage') : openAuthModal())}
              className="hidden sm:flex items-center gap-space-sm pl-space-xs text-left group"
              aria-label={isAuthenticated ? 'Open Garage & Tasks' : 'Sign in to Apex Enclave'}
            >
              <div className="relative">
                {avatarError ? (
                  <div className="w-8 h-8 rounded-full bg-surface-container-high ring-2 ring-secondary-container/40 flex items-center justify-center font-label-telemetry text-[11px] font-bold text-secondary">
                    {user?.name?.slice(0, 2).toUpperCase() || 'RS'}
                  </div>
                ) : (
                  <img
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-secondary-container/40 group-hover:ring-secondary transition-all"
                    src={APEX_BRAND_ASSETS.profileAvatarUrl}
                    onError={() => setAvatarError(true)}
                  />
                )}
                <span className="absolute -bottom-0.5 -right-0.5 block h-2.5 w-2.5 rounded-full bg-secondary-container ring-2 ring-surface" />
              </div>
              <div className="hidden 2xl:flex flex-col text-left">
                <span className="font-label-telemetry text-[11px] text-on-surface font-bold uppercase tracking-wider group-hover:text-secondary transition-colors">
                  {isAuthenticated && user ? user.name : 'Sign In / Enclave'}
                </span>
                <div className="flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary" />
                  <span className="font-label-telemetry text-[9px] text-secondary uppercase tracking-widest font-semibold">
                    {isAuthenticated && user ? user.tier : 'Guest Session'}
                  </span>
                </div>
              </div>
            </button>

            {/* Mobile Nav Toggle */}
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg bg-surface-container-low text-on-surface hover:text-secondary transition-colors"
            >
              <MaterialIcon name={mobileMenuOpen ? 'close' : 'menu'} className="text-[22px]" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest/95 backdrop-blur-2xl border-t border-surface-variant/40 px-space-md py-space-md">
          <form onSubmit={handleSearchSubmit} className="mb-space-md">
            <div className="relative flex items-center bg-surface-container-low rounded-xl px-space-md py-2">
              <MaterialIcon name="search" className="text-[18px] text-outline mr-space-xs" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent font-body-sm text-body-sm text-on-surface placeholder:text-outline-variant focus:outline-none"
                placeholder="Search chassis, part code, model..."
                type="text"
              />
            </div>
          </form>
          <nav className="grid grid-cols-2 gap-space-xs">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isNavActive(item.to, item.matchPaths);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`px-space-sm py-2.5 rounded-lg font-label-telemetry text-[11px] uppercase tracking-wider ${
                    active
                      ? 'bg-secondary-container/15 text-secondary font-bold'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/vehicles/porsche-911-gt3-rs"
              className="px-space-sm py-2.5 rounded-lg bg-surface-container-low text-secondary font-label-telemetry text-[11px] uppercase tracking-wider font-semibold"
            >
              911 GT3 RS Detail
            </Link>
            <Link
              to="/checkout"
              className="px-space-sm py-2.5 rounded-lg bg-primary-container/20 text-primary font-label-telemetry text-[11px] uppercase tracking-wider font-semibold"
            >
              Secure Checkout
            </Link>
            <Link
              to="/garage"
              className="px-space-sm py-2.5 rounded-lg bg-secondary-container/15 text-secondary font-label-telemetry text-[11px] uppercase tracking-wider font-semibold"
            >
              Garage &amp; Tasks
            </Link>
            {!isAuthenticated && (
              <button
                type="button"
                onClick={openAuthModal}
                className="px-space-sm py-2.5 rounded-lg bg-surface-container-high text-on-surface font-label-telemetry text-[11px] uppercase tracking-wider font-semibold text-left"
              >
                Sign In / Register
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
