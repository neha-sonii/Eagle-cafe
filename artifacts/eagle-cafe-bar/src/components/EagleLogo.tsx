import React from 'react';
import { cn } from '@/lib/utils';

interface EagleLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  hideText?: boolean;
}

export function EagleLogo({ variant = 'dark', className, hideText = false }: EagleLogoProps) {
  const textColor = variant === 'light' ? 'text-limestone' : 'text-navy';
  const iconColor = variant === 'light' ? 'text-gold' : 'text-navy';

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className={cn("w-8 h-8", iconColor)}
        aria-hidden="true"
      >
        <path d="M50 5C45 15 25 35 5 45C25 50 35 65 40 90C40 90 50 60 95 45C75 35 55 15 50 5Z" fill="currentColor" />
        <path d="M50 25C40 40 25 50 15 55C30 55 45 65 50 90C55 65 70 55 85 55C75 50 60 40 50 25Z" fill="currentColor" opacity="0.3" />
      </svg>
      {!hideText && (
        <div className={cn("flex flex-col justify-center", textColor)}>
          <span className="font-display font-bold leading-none text-2xl tracking-tight uppercase">Eagle</span>
          <span className="font-display font-medium leading-none text-[0.6rem] tracking-[0.25em] uppercase mt-1">Cafe Bar</span>
        </div>
      )}
    </div>
  );
}
