import React, { useRef, useState } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  isLight: boolean;
  spotlightSize?: number;
}

/**
 * Reusable glass-surface card with a subtle cursor-following radial spotlight.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  isLight,
  spotlightSize = 360,
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      onMouseMove?.(e);
      return;
    }
    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      setSpotlight({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      });
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setSpotlight((s) => ({ ...s, active: false }));
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden glass-surface ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: isLight
            ? `radial-gradient(${spotlightSize}px circle at ${spotlight.x}px ${spotlight.y}px, rgba(0, 0, 0, 0.055), transparent 70%)`
            : `radial-gradient(${spotlightSize}px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255, 255, 255, 0.085), transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
};
