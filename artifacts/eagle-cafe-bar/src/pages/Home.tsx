import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { SpecialsSection } from '@/components/SpecialsSection';
import { VibeSection } from '@/components/VibeSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { AboutSection } from '@/components/AboutSection';
import { GallerySection } from '@/components/GallerySection';
import { VisitSection } from '@/components/VisitSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="w-full bg-limestone min-h-screen font-sans text-navy">
      <Navbar />
      <Hero />
      <SpecialsSection />
      <VibeSection />
      <ReviewsSection />
      <AboutSection />
      <GallerySection />
      <VisitSection />
      <Footer />
    </div>
  );
}
