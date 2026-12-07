import React from 'react';
import type { ThemePalette } from '../data/themes';

interface WallpaperBackdropProps {
  theme: ThemePalette;
}

export const WallpaperBackdrop: React.FC<WallpaperBackdropProps> = ({ theme }) => {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden transition-all duration-700"
      style={{
        backgroundColor: theme.swatches[0],
        backgroundImage: theme.wallpaperBg,
      }}
    >
      {/* Subtle starry / rune atmosphere inspired by the screenshot */}
      <svg
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="runeGlow" cx="50%" cy="42%" r="45%">
            <stop offset="0%" stopColor={theme.glowPrimary} stopOpacity="0.45" />
            <stop offset="60%" stopColor={theme.glowSecondary} stopOpacity="0.12" />
            <stop offset="100%" stopColor={theme.swatches[0]} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#runeGlow)" />
        {/* Arcane / cyber ring */}
        <circle
          cx="720"
          cy="390"
          r="255"
          fill="none"
          stroke={theme.swatches[3]}
          strokeWidth="1.5"
          strokeDasharray="10 14"
          opacity="0.45"
        />
        <circle
          cx="720"
          cy="390"
          r="295"
          fill="none"
          stroke={theme.swatches[4]}
          strokeWidth="1"
          strokeDasharray="3 18"
          opacity="0.35"
        />
        {/* Floating stars */}
        {[
          [180, 140], [320, 260], [450, 120], [620, 90], [840, 110],
          [1020, 210], [1220, 150], [1310, 340], [240, 620], [1160, 650],
          [530, 720], [920, 700], [380, 480], [1070, 460],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={idx % 3 === 0 ? 2.5 : 1.5}
            fill={theme.swatches[4]}
            opacity={idx % 2 === 0 ? 0.7 : 0.4}
          />
        ))}
      </svg>

      {/* Subtle perspective grid at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-56 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, ${theme.swatches[3]} 1px, transparent 1px), linear-gradient(to bottom, ${theme.swatches[3]} 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(to top, black 10%, transparent 100%)',
        }}
      />
    </div>
  );
};
