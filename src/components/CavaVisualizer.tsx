import React, { useEffect, useState } from 'react';
import type { ThemePalette } from '../data/themes';

interface CavaVisualizerProps {
  theme: ThemePalette;
  isPlaying: boolean;
}

const BAR_COUNT = 56;

export const CavaVisualizer: React.FC<CavaVisualizerProps> = ({ theme, isPlaying }) => {
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: BAR_COUNT }, (_, i) => 12 + ((i * 7) % 28))
  );
  const [lyricIndex, setLyricIndex] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setBars((prev) =>
        prev.map((_, i) => {
          const wave = Math.sin(Date.now() / 220 + i * 0.4) * 14 + 22;
          const jitter = Math.random() * 14;
          return Math.max(6, Math.min(48, Math.round(wave + jitter)));
        })
      );
    }, 110);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    const t = setInterval(() => {
      setLyricIndex((i) => (i + 1) % theme.lyrics.length);
    }, 4500);
    return () => clearInterval(t);
  }, [isPlaying, theme.lyrics.length]);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-10 pointer-events-none flex flex-col items-center">
      {/* Floating Lyric Line */}
      <div className="mb-2 px-4 text-center">
        <p
          className="text-sm sm:text-base font-extrabold tracking-tight"
          style={{
            color: theme.swatches[4],
            textShadow: `0 2px 10px ${theme.swatches[0]}, 0 0 2px ${theme.swatches[0]}`,
          }}
        >
          {theme.lyrics[lyricIndex]}
        </p>
        <p
          className="text-[11px] font-semibold opacity-80"
          style={{ color: theme.swatches[3] }}
        >
          {theme.trackTitle} — {theme.trackArtist}
        </p>
      </div>

      {/* Cava Audio Bars */}
      <div className="w-full h-11 px-2 flex items-end justify-between gap-[3px] opacity-80">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm transition-all duration-100"
            style={{
              height: `${isPlaying ? h : 6}px`,
              background: `linear-gradient(to top, ${theme.swatches[2]}, ${theme.swatches[4]})`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
