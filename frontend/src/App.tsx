import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthModal } from './components/auth/AuthModal';
import { MainLayout } from './components/layout/MainLayout';
import { AuthProvider } from './context/AuthContext';
import { StoreProvider } from './context/StoreContext';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { GarageTasksPage } from './pages/GarageTasksPage';
import { ShowroomPage } from './pages/ShowroomPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <StoreProvider>
        <BrowserRouter>
          <AuthModal />
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<ShowroomPage />} />
              <Route path="/showroom" element={<ShowroomPage />} />
              <Route path="/catalog" element={<CatalogPage />} />
              <Route path="/superbikes" element={<CatalogPage />} />
              <Route path="/oem-spare-parts" element={<CatalogPage />} />
              <Route path="/performance-accessories" element={<CatalogPage />} />
              <Route path="/tyres-wheels" element={<CatalogPage />} />
              <Route path="/electronics" element={<CatalogPage />} />
              <Route path="/vehicles/:slug" element={<VehicleDetailPage />} />
              <Route path="/vehicle/:slug" element={<VehicleDetailPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/garage" element={<GarageTasksPage />} />
              <Route path="/tasks" element={<GarageTasksPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </StoreProvider>
    </AuthProvider>
  );
};

export default App;
