import React from 'react';
import wallpaperImg from '../assets/wallpaper.jpg';
import type { ThemePalette } from '../data/themes';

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
      className="fixed inset-0 z-0 overflow-hidden transition-all duration-700"
      style={{
        backgroundColor: theme.swatches[0],
      }}
    >
      {/* Main wallpaper image */}
      <img
        src={wallpaperUrl || wallpaperImg}
        alt="Desktop wallpaper"
        className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none transition-opacity duration-500"
      />

      {/* Subtle theme-tinted vignette so desktop widgets & windows stay legible */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 55% 40%, transparent 25%, ${theme.swatches[0]}88 100%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          backgroundColor: theme.swatches[0],
          opacity: 0.18,
        }}
      />
    </div>
  );
};
