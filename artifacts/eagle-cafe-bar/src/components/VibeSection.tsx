import React from 'react';
import { motion, type Variants } from 'framer-motion';

export function VibeSection() {
  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-24 bg-[#FDFAF3] border-b border-[#0D1B2A]/5 relative z-10">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
        >
          {/* Tile 1 */}
          <motion.div variants={item} className="flex flex-col items-center text-center">
            <div className="text-5xl mb-6 text-[#F4A822]">☀️</div>
            <h3 className="font-display font-bold text-2xl text-[#0D1B2A] mb-3">The Terrace</h3>
            <p className="font-sans text-lg text-[#0D1B2A]/70 leading-relaxed">
              Big, sunny, and made for lingering over lunch.
            </p>
          </motion.div>

          {/* Tile 2 */}
          <motion.div variants={item} className="flex flex-col items-center text-center">
            <div className="text-5xl mb-6 text-[#F4A822]">🍳</div>
            <h3 className="font-display font-bold text-2xl text-[#0D1B2A] mb-3">The Food</h3>
            <p className="font-sans text-lg text-[#0D1B2A]/70 leading-relaxed">
              Great quality, made fresh. 9am to 5pm, no rush.
            </p>
          </motion.div>

          {/* Tile 3 */}
          <motion.div variants={item} className="flex flex-col items-center text-center">
            <div className="text-5xl mb-6 text-[#F4A822]">🤝</div>
            <h3 className="font-display font-bold text-2xl text-[#0D1B2A] mb-3">The Company</h3>
            <p className="font-sans text-lg text-[#0D1B2A]/70 leading-relaxed">
              Staff who remember your name by Tuesday.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
