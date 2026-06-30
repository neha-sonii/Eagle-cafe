import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export function VisitSection() {
  return (
    <section id="visit" className="bg-limestone text-navy py-16 md:py-32 relative border-t border-navy/5">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 md:mb-6 tracking-tight">
              We're at the heart of Bonanza Square
            </h2>
            
            <p className="font-serif italic text-lg md:text-xl text-terracotta mb-8 md:mb-12">
              Drop by for breakfast, stay for lunch. The terrace is waiting.
            </p>

            <div className="space-y-7 md:space-y-10 mb-10 md:mb-12">
              <div className="flex items-start gap-6 group">
                <div className="bg-navy/5 p-4 rounded-full text-gold group-hover:bg-gold group-hover:text-navy transition-colors">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl mb-2">Address</h4>
                  <p className="font-sans text-navy/70 leading-relaxed">Nuevo Plaza Bonanza, Avenida Gamonal<br />Benalmádena Costa 29630</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="bg-navy/5 p-4 rounded-full text-gold group-hover:bg-gold group-hover:text-navy transition-colors">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="w-full">
                  <h4 className="font-display font-bold text-xl mb-4">Hours</h4>
                  <div className="grid grid-cols-2 gap-y-3 gap-x-8 text-sm font-sans max-w-sm">
                    <div className="text-navy/70">Tuesday</div>
                    <div className="font-medium text-navy text-right">9:00 – 17:00</div>
                    
                    <div className="text-terracotta font-semibold">Wednesday</div>
                    <div className="text-terracotta font-semibold text-right">Closed</div>
                    
                    <div className="text-navy/70">Thursday</div>
                    <div className="font-medium text-navy text-right">9:00 – 17:00</div>
                    
                    <div className="text-navy/70">Friday</div>
                    <div className="font-medium text-navy text-right">9:00 – 17:00</div>
                    
                    <div className="text-navy/70">Saturday</div>
                    <div className="font-medium text-navy text-right">9:00 – 17:00</div>
                    
                    <div className="text-navy/70">Sunday</div>
                    <div className="font-medium text-navy text-right">9:00 – 17:00</div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="bg-navy/5 p-4 rounded-full text-gold group-hover:bg-gold group-hover:text-navy transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xl mb-2">Phone</h4>
                  <p className="font-sans text-navy/70">+34 722 64 56 66</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild
                className="bg-navy text-limestone hover:bg-navy/90 font-bold uppercase tracking-widest text-sm rounded-full h-14 px-8"
              >
                <a href="https://maps.google.com/?q=Nuevo+Plaza+Bonanza+Benalmadena+Costa" target="_blank" rel="noopener noreferrer">
                  Get Directions
                </a>
              </Button>
              <Button 
                variant="outline"
                asChild
                className="border-2 border-navy text-navy hover:bg-navy hover:text-limestone font-bold uppercase tracking-widest text-sm rounded-full h-14 px-8"
              >
                <a href="tel:+34722645666">Call Us Now</a>
              </Button>
            </div>
            
            <p className="mt-8 text-sm text-navy/40 font-serif italic">
              Walk-ins always welcome. No fuss.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 w-full h-[280px] sm:h-[400px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl relative bg-navy/5"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3202.8354924716766!2d-4.529881884715878!3d36.59600108044738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd72e27d353982cd%3A0xb3db0a68d4f40d!2sEagle%20Cafe%20Bar!5e0!3m2!1sen!2suk!4v1650000000000!5m2!1sen!2suk" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Eagle Cafe Bar Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
