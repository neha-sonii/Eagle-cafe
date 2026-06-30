import React from 'react';
import { motion } from 'framer-motion';

import g1 from '@/assets/gallery-1.jpg';
import g2 from '@/assets/gallery-2.jpg';
import g3 from '@/assets/gallery-3.jpg';
import g4 from '@/assets/gallery-4.jpg';
import g5 from '@/assets/gallery-5.jpg';
import g6 from '@/assets/gallery-6.jpg';
import g7 from '@/assets/gallery-7.jpg';
import g8 from '@/assets/gallery-8.jpg';

const images = [
  { src: g1, alt: "Tourists having breakfast", className: "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto" },
  { src: g2, alt: "Cafe bar interior", className: "aspect-square" },
  { src: g3, alt: "Fresh food close-up", className: "aspect-[4/3]" },
  { src: g4, alt: "Bonanza Square view", className: "aspect-square" },
  { src: g5, alt: "Friends enjoying drinks", className: "aspect-[3/4]" },
  { src: g6, alt: "Barista pouring coffee", className: "aspect-square" },
  { src: g7, alt: "Outdoor terrace", className: "md:col-span-2 aspect-[2/1]" },
  { src: g8, alt: "Couple at cafe table", className: "aspect-square" },
];

export function GallerySection() {
  return (
    <section id="gallery" className="py-16 md:py-32 bg-limestone text-navy">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-10 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-6xl font-bold mb-4 md:mb-6 tracking-tight"
          >
            Life on the Terrace
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif italic text-base md:text-2xl text-terracotta max-w-2xl mx-auto"
          >
            A little corner of the Costa del Sol worth finding
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 auto-rows-[160px] md:auto-rows-[250px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 4) * 0.1, duration: 0.6 }}
              className={`relative overflow-hidden rounded-xl bg-navy/5 group ${img.className}`}
            >
              <img 
                src={img.src} 
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/10 transition-colors duration-500 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
