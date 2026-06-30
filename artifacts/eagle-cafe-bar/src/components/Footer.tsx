import React from 'react';
import { EagleLogo } from '@/components/EagleLogo';

export function Footer() {
  return (
    <footer className="bg-navy border-t border-white/10 text-limestone py-12 md:py-20 text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none w-[800px] h-[800px]">
        <EagleLogo variant="light" hideText className="w-full h-full text-gold" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <EagleLogo variant="light" className="mx-auto mb-8 scale-110" />
        
        <p className="font-serif italic text-gold text-xl md:text-3xl mb-8 md:mb-10 max-w-lg mx-auto">
          Great food. Great service. Great company.
        </p>

        <div className="flex justify-center items-center gap-4 md:gap-8 mb-12 text-sm uppercase tracking-widest font-semibold text-limestone/70 flex-wrap">
          <a href="/" className="hover:text-gold transition-colors">Home</a>
          <span className="w-1 h-1 rounded-full bg-gold"></span>
          <a href="/menu" className="hover:text-gold transition-colors">Menu</a>
          <span className="w-1 h-1 rounded-full bg-gold"></span>
          <a href="/#visit" className="hover:text-gold transition-colors">Find Us</a>
        </div>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-3 md:gap-8 text-limestone/60 font-sans text-sm mb-10 md:mb-16">
          <a href="tel:+34722645666" className="hover:text-gold transition-colors flex items-center gap-2">
            +34 722 64 56 66
          </a>
          <span className="hidden md:inline-block">&middot;</span>
          <a href="mailto:Theeaglebar1@gmail.com" className="hover:text-gold transition-colors flex items-center gap-2">
            Theeaglebar1@gmail.com
          </a>
          <span className="hidden md:inline-block">&middot;</span>
          <span>Nuevo Plaza Bonanza, Benalmádena Costa</span>
        </div>

        <div className="pt-8 border-t border-white/10 text-xs text-limestone/40 font-mono tracking-wider">
          &copy; {new Date().getFullYear()} EAGLE CAFE BAR. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
