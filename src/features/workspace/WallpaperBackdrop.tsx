import React from 'react';
import wallpaperImg from '../../assets/wallpaper.webp';
import type { ThemePalette } from '../../data/themes';

interface WallpaperBackdropProps {
  theme: ThemePalette;
  wallpaperUrl?: string | null;
}

export const WallpaperBackdrop: React.FC<WallpaperBackdropProps> = ({
  theme,
  wallpaperUrl,
}) => {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden"
      style={{
        backgroundColor: theme.swatches[0],
      }}
    >
      {/* Main wallpaper image — static blur on img avoids full-screen backdrop-filter recompositing on mobile */}
      <img
        src={wallpaperUrl || wallpaperImg}
        alt="Desktop wallpaper"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none blur-[4px] md:blur-[6px] scale-[1.04]"
      />

      {/* Subtle dimming so widgets & icons pop cleanly */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.22)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 55% 40%, transparent 20%, ${theme.swatches[0]}99 100%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundColor: theme.swatches[0],
          opacity: 0.24,
        }}
      />
    </div>
  );
};
