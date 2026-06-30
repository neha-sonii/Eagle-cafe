import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import img1 from '@/assets/special-1.jpg';
import img2 from '@/assets/special-2.jpg';
import img3 from '@/assets/special-3.jpg';
import img4 from '@/assets/special-4.jpg';
import img5 from '@/assets/special-5.jpg';
import img6 from '@/assets/special-6.jpg';

const specials = [
  {
    id: 1,
    name: "The Full Monty",
    desc: "Bacon, sausage, egg, black pudding, mushrooms & toast",
    price: "£9.50",
    img: img1
  },
  {
    id: 2,
    name: "BBQ Pulled Pork Wrap",
    desc: "Slow-cooked pork, crispy onions, chips & salad",
    price: "£8.90",
    img: img2
  },
  {
    id: 3,
    name: "Chicken Caesar Salad",
    desc: "Parmesan, croutons & house Caesar dressing",
    price: "£9.90",
    img: img3
  },
  {
    id: 4,
    name: "Steak & Pepper Wrap",
    desc: "Seared steak strips, peppers, crispy onions & chips",
    price: "£9.90",
    img: img4
  },
  {
    id: 5,
    name: "Coronation Chicken Jacket",
    desc: "Jacket potato, coronation chicken & side salad",
    price: "£7.50",
    img: img5
  },
  {
    id: 6,
    name: "Fluffy Pancakes",
    desc: "Mixed berries, whipped cream & maple syrup",
    price: "£7.00",
    img: img6
  }
];

export function SpecialsSection() {
  return (
    <section className="py-16 md:py-32 bg-limestone text-navy relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        
        <div className="text-center mb-12 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-6xl font-bold mb-4 md:mb-6 tracking-tight"
          >
            Chef's Specials
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif italic text-base md:text-2xl text-terracotta max-w-2xl mx-auto"
          >
            The dishes worth crossing the square for
          </motion.p>
        </div>

        {/* Mobile Horizontal Scroll / Desktop Grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 overflow-x-auto md:overflow-visible pb-8 md:pb-0 snap-x snap-mandatory hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
          {specials.map((dish, i) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="min-w-[85vw] md:min-w-0 flex-shrink-0 snap-center group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6 bg-navy/5">
                <img 
                  src={dish.img} 
                  alt={dish.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 border border-black/5 rounded-2xl pointer-events-none"></div>
              </div>
              <div className="px-2">
                <div className="flex justify-between items-baseline mb-2 gap-4">
                  <h3 className="font-display font-bold text-xl md:text-2xl leading-tight">{dish.name}</h3>
                  <span className="font-mono font-medium text-gold text-lg">{dish.price}</span>
                </div>
                <p className="font-sans text-navy/60 text-sm md:text-base leading-relaxed line-clamp-2">
                  {dish.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 flex justify-center"
        >
          <Link 
            href="/menu" 
            className="bg-gold text-navy hover:bg-gold/90 font-bold text-sm tracking-widest uppercase px-10 rounded-full h-14 flex items-center justify-center shadow-lg transition-transform hover:-translate-y-1"
          >
            View Full Menu
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
