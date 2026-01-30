'use client';

import { Header } from '@/components/header';
import { HeroSection } from '@/components/sections/hero-section';
import { ServicesSection } from '@/components/sections/services-section';
import { ProjectsGallerySection } from '@/components/sections/projects-gallery-section';
import { PropertiesSection } from '@/components/sections/properties-section';
import { PartnersSection } from '@/components/sections/partners-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { StatsSection } from '@/components/sections/stats-section';
import { CTASection } from '@/components/sections/cta-section';
import { Footer } from '@/components/footer';
import { WhatsAppButton } from '@/components/whatsapp-button';

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        <HeroSection />
        <StatsSection />
        <ServicesSection />
        <ProjectsGallerySection />
        <PropertiesSection />
        <PartnersSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
