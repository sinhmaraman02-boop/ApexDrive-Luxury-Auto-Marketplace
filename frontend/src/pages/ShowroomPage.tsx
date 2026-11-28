import React from 'react';
import { ConciergeBanner } from '../components/showroom/ConciergeBanner';
import { CuratedCollections } from '../components/showroom/CuratedCollections';
import { FinancialTelemetrySection } from '../components/showroom/FinancialTelemetrySection';
import { HeroSection } from '../components/showroom/HeroSection';
import { NewsletterSection } from '../components/showroom/NewsletterSection';
import { PartnersStrip } from '../components/showroom/PartnersStrip';
import { ShowcaseInventory } from '../components/showroom/ShowcaseInventory';
import { TestimonialsSection } from '../components/showroom/TestimonialsSection';

export const ShowroomPage: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <CuratedCollections />
      <ShowcaseInventory />
      <div id="emi-modeler">
        <FinancialTelemetrySection />
      </div>
      <PartnersStrip />
      <ConciergeBanner />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  );
};
