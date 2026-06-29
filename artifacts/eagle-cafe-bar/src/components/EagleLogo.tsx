import React from 'react';

export function EagleLogo({ className, 'aria-hidden': ariaHidden }: { className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="currentColor"
      className={className}
      aria-hidden={ariaHidden}
    >
      <path d="M49.9 14.1c-1.3 0-2.8.3-4.2.8-21.5 8.1-41.5 28-41.5 28s12.5-9.3 26.2-12.8c-2 8.7-6.5 22.2-6.5 22.2s12.6-9.7 20.3-21c.8-1.2 2.6-1.5 3.9-.7 6 3.6 13.8 8.8 19.3 13.4 5.2 4.4 12.3 11 12.3 11s-4.2-13.6-7.8-22c15.2 5.5 24.3 12.8 24.3 12.8s-20.2-20-41.5-28c-1.6-.6-3.2-.9-4.8-.9z" />
    </svg>
  );
}
