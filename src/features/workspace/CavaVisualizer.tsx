import React, { useEffect, useRef } from 'react';
import type { ThemePalette } from '../../data/themes';
import type { MusicTrack } from './MusicModal';

interface CavaVisualizerProps {
  theme: ThemePalette;
  isPlaying: boolean;
  currentTrack?: MusicTrack | null;
}

const BAR_COUNT = 48;

export const CavaVisualizer: React.FC<CavaVisualizerProps> = React.memo(
  ({ theme, isPlaying, currentTrack }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const isPlayingRef = useRef(isPlaying);
    const themeRef = useRef(theme);

    useEffect(() => {
      isPlayingRef.current = isPlaying;
    }, [isPlaying]);

    useEffect(() => {
      themeRef.current = theme;
    }, [theme]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const heights = new Float32Array(BAR_COUNT).fill(4);
      const velocities = new Float32Array(BAR_COUNT).fill(0);
      let rafId = 0;
      const startTime = performance.now();

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize);

      const draw = (now: number) => {
        const rect = canvas.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        if (w > 0 && h > 0) {
          ctx.clearRect(0, 0, w, h);

          const t = (now - startTime) / 1000;
          const playing = isPlayingRef.current;
          const pal = themeRef.current;

          const totalGap = w * 0.42;
          const gap = totalGap / (BAR_COUNT + 1);
          const barW = Math.max(3, (w - totalGap) / BAR_COUNT);
          const radius = barW / 2;

          // Beat pulse envelope
          const beat = playing
            ? 0.65 + 0.35 * Math.pow(Math.abs(Math.sin(t * 2.4)), 1.6)
            : 0;

          const grad = ctx.createLinearGradient(0, h, 0, 4);
          grad.addColorStop(0, `${pal.swatches[2]}55`);
          grad.addColorStop(0.55, `${pal.swatches[3]}cc`);
          grad.addColorStop(1, pal.swatches[4]);

          ctx.fillStyle = grad;
          ctx.shadowColor = `${pal.swatches[3]}66`;
          ctx.shadowBlur = playing ? 10 : 0;

          for (let i = 0; i < BAR_COUNT; i++) {
            const norm = i / (BAR_COUNT - 1);
            const arch = 0.35 + 0.65 * Math.sin(norm * Math.PI);

            let target = 4;
            if (playing) {
              const wave1 = Math.sin(t * 3.8 + i * 0.34);
              const wave2 = Math.cos(t * 2.1 - i * 0.21);
              const wave3 = Math.sin(t * 5.7 + i * 0.52) * 0.45;
              const energy = (wave1 * 0.45 + wave2 * 0.35 + wave3 * 0.2 + 1) * 0.5;
              target = 6 + energy * arch * beat * (h - 10);
            } else {
              // Gentle idle breathing ripple
              const idle = (Math.sin(t * 1.4 + i * 0.25) + 1) * 0.5;
              target = 3.5 + idle * 3.5 * arch;
            }

            // Damped spring-lerp interpolation for silky 60fps motion
            const stiffness = playing ? 0.18 : 0.08;
            const damping = 0.72;
            const force = (target - heights[i]) * stiffness;
            velocities[i] = (velocities[i] + force) * damping;
            heights[i] = Math.max(3, Math.min(h - 4, heights[i] + velocities[i]));

            const barH = heights[i];
            const x = gap + i * (barW + gap);
            const y = h - barH;

            ctx.beginPath();
            ctx.roundRect(x, y, barW, barH, radius);
            ctx.fill();
          }
        }

        rafId = requestAnimationFrame(draw);
      };

      rafId = requestAnimationFrame(draw);
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <div className="fixed bottom-0 left-0 right-0 z-10 pointer-events-none flex flex-col items-center">
        {currentTrack && (
          <div className="mb-1 px-4 text-center max-w-xl">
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
              {currentTrack.author} • YouTube Music
            </p>
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="w-full h-14 block opacity-90"
          aria-hidden="true"
        />
      </div>
    );
  }
);
