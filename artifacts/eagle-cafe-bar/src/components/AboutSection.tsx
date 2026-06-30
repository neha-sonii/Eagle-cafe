import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import aboutImg from '@/assets/about-interior.jpg';

export function AboutSection() {
  const scrollToVisit = () => {
    const el = document.getElementById('visit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-32 bg-navy text-limestone overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Image - 60% on desktop */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 relative"
          >
            <div className="aspect-[4/5] md:aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden relative shadow-2xl">
              <img 
                src={aboutImg} 
                alt="Eagle Cafe Bar Interior" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none"></div>
            </div>
            
            {/* Decorative block */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-olive rounded-2xl -z-10 hidden md:block opacity-50"></div>
          </motion.div>

          {/* Text - 40% on desktop */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <span className="font-sans font-bold text-gold tracking-[0.2em] uppercase text-sm mb-6 block">
              Our Story
            </span>
            
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 md:mb-8">
              A little place that leaves a big impression
            </h2>
            
            <div className="font-sans text-limestone/70 text-base md:text-lg leading-relaxed space-y-4 md:space-y-6 mb-8 md:mb-10">
              <p>
                Eagle Cafe Bar started as a simple idea — great food, brilliant coffee, and a sunny terrace where people actually want to stay. Tucked into the heart of Bonanza Square in Benalmádena Costa, we've become the place holiday-makers return to every morning, and the spot locals call their own.
              </p>
              <p>
                We keep it honest: everything made fresh, nothing rushed, and staff who'll remember your name by Tuesday.
              </p>
              <p className="font-serif italic text-xl md:text-2xl text-limestone/90 pt-4 border-t border-white/10">
                Come for breakfast, stay for lunch, leave happy. We've been doing this one table at a time since day one.
              </p>
            </div>

            <div>
              <Button 
                onClick={scrollToVisit}
                className="bg-gold text-navy hover:bg-gold/90 font-bold tracking-widest uppercase text-sm px-8 rounded-full h-14"
              >
                Visit Us
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
