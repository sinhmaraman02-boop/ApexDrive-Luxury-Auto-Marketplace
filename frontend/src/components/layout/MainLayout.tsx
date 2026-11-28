import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ToastBanner } from '../common/ToastBanner';
import { Footer } from './Footer';
import { Header } from './Header';

export const MainLayout: React.FC = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />
      <main className="w-full pt-[120px] bg-surface min-h-[calc(100vh-120px)] flex-1">
        <Outlet />
      </main>
      <Footer />
      <ToastBanner />
    </div>
  );
};
