import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Sarah M.",
    text: "Absolutely loved this place. The full English was perfect and the terrace is gorgeous in the morning sun. Came back three times during our holiday!",
  },
  {
    name: "James T.",
    text: "Best burger we had in Benalmádena. Staff were brilliant — so friendly and remembered our order the next day. Highly recommend.",
  },
  {
    name: "Lisa & Dave",
    text: "Hidden gem at Bonanza Square. The pulled pork wrap is incredible. Perfect spot for lunch every day of our trip.",
  },
  {
    name: "Mark R.",
    text: "Great food, great value, great atmosphere. The terrace is lovely. We'll be back next year without a doubt.",
  }
];

export function ReviewsSection() {
  return (
    <section className="py-24 bg-[#FDFAF3] border-t border-[#0D1B2A]/5 relative z-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-bold text-[#0D1B2A] mb-4"
          >
            Don't take our word for it
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-lg text-[#0D1B2A]/70 max-w-2xl mx-auto"
          >
            100% of visitors recommend Eagle Cafe Bar on Google
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="bg-[#FDFAF3] p-8 border-l-4 border-[#2E6B3E] rounded-r-xl border-y border-r border-[#0D1B2A]/5"
            >
              <div className="flex gap-1 mb-4 text-[#F4A822]">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="font-sans text-[#0D1B2A]/80 text-lg leading-relaxed mb-6 font-medium">
                "{review.text}"
              </p>
              <div className="font-sans font-bold text-[#0D1B2A]">
                &mdash; {review.name}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <p className="font-serif italic text-lg text-[#7B3F1E]">
            64 reviews. Not one complaint.
          </p>
        </div>
      </div>
    </section>
  );
}
