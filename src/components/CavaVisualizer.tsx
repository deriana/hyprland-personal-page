import React, { useMemo } from 'react';
import type { ThemePalette } from '../data/themes';
import type { MusicTrack } from './MusicModal';

interface CavaVisualizerProps {
  theme: ThemePalette;
  isPlaying: boolean;
  currentTrack?: MusicTrack | null;
}

const BAR_COUNT = 32;

export const CavaVisualizer: React.FC<CavaVisualizerProps> = React.memo(
  ({ theme, isPlaying, currentTrack }) => {
    const barConfigs = useMemo(
      () =>
        Array.from({ length: BAR_COUNT }, (_, i) => {
          const duration = 0.75 + ((i * 17) % 11) * 0.08;
          const delay = -(((i * 23) % 19) * 0.12);
          const maxH = 28 + Math.round(Math.sin((i / BAR_COUNT) * Math.PI) * 18);
          return { duration, delay, maxH };
        }),
      []
    );

    const barGradient = `linear-gradient(to top, ${theme.swatches[2]}, ${theme.swatches[4]})`;

    return (
      <div className="fixed bottom-0 left-0 right-0 z-10 pointer-events-none flex flex-col items-center">
        {/* Floating Track Line (only when a track is selected) */}
        {currentTrack && (
          <div className="mb-2 px-4 text-center max-w-xl">
            <p
              className="text-sm sm:text-base font-extrabold tracking-tight truncate"
              style={{
                color: theme.swatches[4],
                textShadow: `0 2px 10px ${theme.swatches[0]}, 0 0 2px ${theme.swatches[0]}`,
              }}
            >
              {currentTrack.title}
            </p>
            <p
              className="text-[11px] font-semibold opacity-80 truncate"
              style={{ color: theme.swatches[3] }}
            >
              {currentTrack.author} • YouTube
            </p>
          </div>
        )}

        {/* GPU-composited Cava Audio Bars */}
        <div
          className="w-full h-12 px-2 flex items-end justify-between gap-1 opacity-80"
          style={{ contain: 'layout style' }}
        >
          {barConfigs.map((cfg, i) => (
            <div
              key={i}
              className={isPlaying ? 'flex-1 rounded-t-sm cava-bar' : 'flex-1 rounded-t-sm transition-transform duration-300'}
              style={{
                height: `${cfg.maxH}px`,
                background: barGradient,
                animationDuration: isPlaying ? `${cfg.duration}s` : undefined,
                animationDelay: isPlaying ? `${cfg.delay}s` : undefined,
                transform: isPlaying ? undefined : 'scaleY(0.14)',
                transformOrigin: 'bottom',
              }}
            />
          ))}
        </div>
      </div>
    );
  }
);
