import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EagleLogo } from '@/components/EagleLogo';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToVisit = () => {
    const el = document.getElementById('visit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isScrolled && (
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed top-0 left-0 right-0 z-50 bg-[#0D1B2A]/95 backdrop-blur-md border-b border-white/10"
        >
          <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-6xl">
            <div className="flex items-center gap-3">
              <EagleLogo className="w-6 h-6 text-[#F4A822]" aria-hidden="true" />
              <span className="font-display font-bold text-xl text-[#F4A822] hidden sm:block">
                Eagle Cafe Bar
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                className="hidden sm:inline-flex text-[#FDFAF3] hover:text-[#F4A822] hover:bg-white/5 rounded-full border border-white/20"
                asChild
              >
                <a href="tel:+34722645666">Call to Book</a>
              </Button>
              <Button 
                onClick={scrollToVisit}
                className="bg-[#F4A822] text-[#0D1B2A] hover:bg-[#F4A822]/90 font-semibold rounded-full"
              >
                Find Us &rarr;
              </Button>
            </div>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
