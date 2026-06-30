import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Link } from 'wouter';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EagleLogo } from '@/components/EagleLogo';
import heroImg from '@/assets/hero.jpg';

export function Hero() {
  const scrollToVisit = () => {
    const el = document.getElementById('visit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-center items-center bg-navy">
      {/* Background Image & Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Eagle Cafe Bar Terrace" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/65 to-navy/40"></div>
      </div>

      {/* Very faint background logo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-[0.06] mix-blend-overlay w-[80vw] max-w-[800px] pointer-events-none">
        <EagleLogo variant="light" hideText className="w-full h-full text-limestone" />
      </div>

      <div className="container relative z-10 px-4 max-w-5xl text-center mt-28 md:mt-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center"
        >
          <motion.h1 
            variants={itemVariants}
            className="font-display text-[2.75rem] leading-[1.1] sm:text-6xl md:text-7xl lg:text-[90px] font-bold text-white mb-6 tracking-tight drop-shadow-[0_2px_24px_rgba(0,0,0,0.7)]"
          >
            Your Spot in<br />Bonanza Square.
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="font-serif italic text-lg sm:text-xl md:text-3xl text-gold mb-10 md:mb-12 max-w-2xl mx-auto tracking-wide drop-shadow-[0_1px_12px_rgba(0,0,0,0.8)] px-2"
          >
            Great food, great company, on Benalmádena's sunniest terrace.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 w-full sm:w-auto">
            <Link 
              href="/menu" 
              className="bg-gold text-navy hover:bg-gold/90 font-bold text-sm tracking-widest uppercase px-10 rounded-full h-14 flex items-center justify-center w-full sm:w-auto shadow-xl transition-all hover:scale-105"
            >
              Explore Our Menu
            </Link>
            <Button 
              size="lg" 
              variant="outline"
              onClick={scrollToVisit}
              className="border-2 border-limestone/30 bg-limestone/10 backdrop-blur-sm text-limestone hover:bg-limestone hover:text-navy font-bold text-sm tracking-widest uppercase px-10 rounded-full h-14 w-full sm:w-auto transition-all"
            >
              Find Us
            </Button>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 bg-navy/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-xl"
          >
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-current" />
              ))}
            </div>
            <span className="text-[10px] tracking-wider uppercase font-semibold text-limestone/90 font-sans">
              100% recommended &middot; 64 Google reviews
            </span>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
