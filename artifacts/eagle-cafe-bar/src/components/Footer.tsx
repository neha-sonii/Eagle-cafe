import React from 'react';
import { EagleLogo } from '@/components/EagleLogo';

export function Footer() {
  return (
    <footer className="bg-[#0D1B2A] border-t border-white/10 text-[#FDFAF3] py-16 text-center">
      <div className="container mx-auto px-4">
        <EagleLogo className="w-10 h-10 text-[#F4A822] mx-auto mb-6" aria-hidden="true" />
        
        <p className="font-sans font-medium mb-2 opacity-90">
          Eagle Cafe Bar &middot; Bonanza Square, Benalmádena &middot; Open 6 days a week &middot; 9am–5pm
        </p>
        
        <p className="font-serif italic text-[#F4A822] text-xl mb-8">
          Great food. Great service. Great company.
        </p>
        
        <div className="flex justify-center gap-6 text-sm opacity-60 font-mono">
          <a href="tel:+34722645666" className="hover:text-[#F4A822] transition-colors">
            +34 722 64 56 66
          </a>
          <span>&middot;</span>
          <a href="mailto:Theeaglebar1@gmail.com" className="hover:text-[#F4A822] transition-colors">
            Theeaglebar1@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
