import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { EagleLogo } from '@/components/EagleLogo';

export function VisitSection() {
  return (
    <section id="visit" className="bg-[#0D1B2A] text-[#FDFAF3] py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] opacity-[0.03] pointer-events-none translate-x-1/3 -translate-y-1/3 rotate-12">
        <EagleLogo className="w-full h-full text-[#F4A822]" aria-hidden="true" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full h-[400px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/5 bg-white/5"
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

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-[#FDFAF3]">
              We're at the heart of Bonanza Square
            </h2>
            
            <p className="font-sans text-lg text-white/70 mb-10">
              Drop by for breakfast, stay for lunch. The terrace is waiting.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-[#2E6B3E]/20 p-2 rounded-full text-[#2E6B3E]">
                  <MapPin className="w-5 h-5 text-[#2E6B3E] drop-shadow-md" style={{ color: '#F4A822' }}/>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Address</h4>
                  <p className="text-white/70">Nuevo Plaza Bonanza, Avenida Gamonal<br />Benalmádena Costa 29630</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 bg-[#2E6B3E]/20 p-2 rounded-full">
                  <Clock className="w-5 h-5 text-[#F4A822]" />
                </div>
                <div className="w-full">
                  <h4 className="font-bold text-lg mb-2">Hours</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm max-w-xs">
                    <div className="text-white/70">Tuesday</div>
                    <div className="font-mono text-white/90 text-right">9:00 – 17:00</div>
                    <div className="text-[#F4A822] font-semibold">Wednesday</div>
                    <div className="text-[#F4A822] font-semibold text-right">Closed</div>
                    <div className="text-white/70">Thursday – Sunday</div>
                    <div className="font-mono text-white/90 text-right">9:00 – 17:00</div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 bg-[#2E6B3E]/20 p-2 rounded-full">
                  <Phone className="w-5 h-5 text-[#F4A822]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone</h4>
                  <p className="text-white/70">+34 722 64 56 66</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 bg-[#2E6B3E]/20 p-2 rounded-full">
                  <Mail className="w-5 h-5 text-[#F4A822]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  <p className="text-white/70">Theeaglebar1@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                asChild
                className="bg-[#F4A822] text-[#0D1B2A] hover:bg-[#F4A822]/90 font-bold text-lg rounded-full h-14"
              >
                <a href="https://maps.google.com/?q=Nuevo+Plaza+Bonanza+Benalmadena+Costa" target="_blank" rel="noopener noreferrer">
                  Get Directions
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                asChild
                className="border-2 border-white/20 bg-transparent text-[#FDFAF3] hover:bg-white/10 hover:text-white font-bold text-lg rounded-full h-14"
              >
                <a href="tel:+34722645666">Call Us Now</a>
              </Button>
            </div>
            
            <p className="mt-6 text-sm text-white/40 italic">
              Walk-ins always welcome. No fuss.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
