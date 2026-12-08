import React from 'react';
import type { SimpleIcon } from 'simple-icons';

interface BrandIconProps {
  icon: SimpleIcon;
  className?: string;
}

export const BrandIcon: React.FC<BrandIconProps> = ({
  icon,
  className = 'w-3.5 h-3.5 shrink-0 fill-current',
}) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d={icon.path} />
  </svg>
);
