import React from 'react';

interface BrandLogoProps {
  className?: string;
}

/** Geometric D>_ monogram mark matching public/favicon.svg. */
export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-6 h-6 shrink-0' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <path
      d="M16 12H34C45.0457 12 54 20.9543 54 32C54 43.0457 45.0457 52 34 52H16V43.5H22.5V45.5H34C41.4558 45.5 47.5 39.4558 47.5 32C47.5 24.5442 41.4558 18.5 34 18.5H22.5V20.5H16V12Z"
      fill="currentColor"
    />
    <polygon points="16,23 22.5,23 30.5,32 22.5,41 16,41 24,32" fill="currentColor" />
    <rect x="30.5" y="36" width="13" height="5" fill="currentColor" />
  </svg>
);
