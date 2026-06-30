import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Sun, Utensils, Handshake } from 'lucide-react';

export function VibeSection() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="py-24 md:py-32 bg-limestone border-y border-navy/5 relative z-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12"
        >
          {/* Pillar 1 */}
          <motion.div variants={item} className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-navy/5 flex items-center justify-center mb-8 text-gold">
              <Sun className="w-10 h-10 stroke-[1.5]" />
            </div>
            <h3 className="font-display font-bold text-2xl text-navy mb-4 tracking-tight">The Terrace</h3>
            <p className="font-sans text-navy/70 leading-relaxed max-w-xs">
              Big, sunny, and made for lingering over lunch. Watch the square go by from the best seats in the house.
            </p>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div variants={item} className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-navy/5 flex items-center justify-center mb-8 text-gold">
              <Utensils className="w-10 h-10 stroke-[1.5]" />
            </div>
            <h3 className="font-display font-bold text-2xl text-navy mb-4 tracking-tight">The Food</h3>
            <p className="font-sans text-navy/70 leading-relaxed max-w-xs">
              Honest ingredients, generous portions, made fresh to order. Served from 9am to 5pm, without the rush.
            </p>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div variants={item} className="flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-navy/5 flex items-center justify-center mb-8 text-gold">
              <Handshake className="w-10 h-10 stroke-[1.5]" />
            </div>
            <h3 className="font-display font-bold text-2xl text-navy mb-4 tracking-tight">The Company</h3>
            <p className="font-sans text-navy/70 leading-relaxed max-w-xs">
              A place where holiday-makers return every morning, and staff who'll remember your usual order by Tuesday.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
