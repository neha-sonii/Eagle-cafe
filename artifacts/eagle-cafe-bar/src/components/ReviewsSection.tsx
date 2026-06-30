import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Sarah M.",
    text: "Absolutely loved this place. The full English was perfect and the terrace is gorgeous in the morning sun. Came back three times during our holiday.",
  },
  {
    name: "James T.",
    text: "Best burger we had in Benalmádena. Staff were brilliant and remembered our order the next day. Highly recommend.",
  },
  {
    name: "Lisa & Dave",
    text: "Hidden gem at Bonanza Square. The pulled pork wrap is incredible. Perfect spot for lunch every day of our trip.",
  },
  {
    name: "Mark R.",
    text: "Great food, great value, great atmosphere. The terrace is lovely and the staff make you feel so welcome. We'll be back next year.",
  }
];

export function ReviewsSection() {
  return (
    <section className="py-16 md:py-32 bg-limestone relative z-10 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-navy mb-4 tracking-tight"
            >
              Don't take our word for it
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-serif italic text-xl text-navy/70"
            >
              100% of visitors recommend Eagle Cafe Bar on Google
            </motion.p>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:block text-right"
          >
            <p className="font-sans font-semibold text-terracotta tracking-widest uppercase text-sm">
              64 reviews &middot; 5.0 Stars
            </p>
          </motion.div>
        </div>

        {/* Horizontal Carousel */}
        <div className="flex overflow-x-auto pb-12 snap-x snap-mandatory hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0 gap-6 md:gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: "easeOut" }}
              className="min-w-[88vw] sm:min-w-[85vw] md:min-w-[400px] flex-shrink-0 snap-start bg-white/60 p-6 md:p-12 border border-navy/10 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative"
            >
              <div className="absolute top-0 left-8 w-12 h-1 bg-olive"></div>
              <div className="flex gap-1 mb-8 text-gold">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="font-serif text-lg md:text-2xl text-navy leading-relaxed mb-8 md:mb-10">
                "{review.text}"
              </p>
              <div className="font-sans text-sm font-bold tracking-widest uppercase text-navy/50">
                &mdash; {review.name}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="md:hidden text-center mt-4">
            <p className="font-sans font-semibold text-terracotta tracking-widest uppercase text-sm">
              64 reviews &middot; Not one complaint
            </p>
        </div>
      </div>
    </section>
  );
}
