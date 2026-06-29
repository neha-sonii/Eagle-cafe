import React from 'react';
import { motion } from 'framer-motion';
import { EagleLogo } from '@/components/EagleLogo';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import heroImg from '@assets/657508892_1509300037745893_2982270782658547809_n_1782749001266.jpg';

export function Hero() {
  const scrollToVisit = () => {
    const el = document.getElementById('visit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-center items-center bg-[#FDFAF3]">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Delicious wrap at Eagle Cafe Bar" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A]/70 via-[#0D1B2A]/50 to-[#FDFAF3]"></div>
      </div>

      {/* Large Watermark Logo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-10 mix-blend-overlay w-[600px] h-[600px] pointer-events-none">
        <EagleLogo className="w-full h-full text-[#F4A822]" aria-hidden="true" />
      </div>

      <div className="container relative z-10 px-4 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-display text-5xl md:text-7xl lg:text-[80px] font-bold text-[#FDFAF3] leading-tight mb-6">
            Sun. Food.<br />Bonanza Square.
          </h1>
          
          <p className="font-serif italic text-2xl md:text-3xl text-[#F4A822] mb-10 max-w-2xl mx-auto drop-shadow-md">
            Bar &middot; Grill &middot; Café &mdash; Benalmádena Costa, Spain
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              onClick={scrollToVisit}
              className="bg-[#F4A822] text-[#0D1B2A] hover:bg-[#F4A822]/90 font-bold text-lg px-8 rounded-full h-14 w-full sm:w-auto shadow-lg shadow-black/20 transition-transform hover:scale-105"
            >
              Find Us on the Terrace &rarr;
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              asChild
              className="border-2 border-[#FDFAF3] bg-transparent text-[#FDFAF3] hover:bg-[#FDFAF3] hover:text-[#0D1B2A] font-bold text-lg px-8 rounded-full h-14 w-full sm:w-auto transition-colors"
            >
              <a href="tel:+34722645666">Call to Book</a>
            </Button>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="inline-flex items-center gap-2 bg-[#2E6B3E]/90 backdrop-blur px-5 py-2.5 rounded-full border border-white/10 shadow-xl"
          >
            <div className="flex text-[#F4A822]">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <span className="text-sm font-medium text-[#FDFAF3] font-sans">
              100% recommended &middot; 64 Google reviews
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center text-[#FDFAF3]/60"
      >
        <span className="text-xs uppercase tracking-widest font-semibold mb-2">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-current to-transparent"></div>
      </motion.div>
    </section>
  );
}
