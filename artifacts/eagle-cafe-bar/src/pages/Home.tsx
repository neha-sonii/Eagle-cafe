import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { VibeSection } from '@/components/VibeSection';
import { MenuSection } from '@/components/MenuSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { VisitSection } from '@/components/VisitSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="w-full bg-[#FDFAF3] min-h-screen">
      <Navbar />
      <Hero />
      <VibeSection />
      <MenuSection />
      <ReviewsSection />
      <VisitSection />
      <Footer />
    </main>
  );
}
