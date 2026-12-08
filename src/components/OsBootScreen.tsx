import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { ThemePalette } from '../data/themes';

interface OsBootScreenProps {
  theme: ThemePalette;
  isMobile: boolean;
  onComplete: () => void;
}

const BOOT_LOGS = [
  `Mounted ${PROFILE.distro} (${PROFILE.kernel})`,
  `Started ${PROFILE.desktop} Wayland compositor`,
  `Initialized ${PROFILE.shell} & Kitty terminal`,
  'Loaded Dynamic Theme Engine & Audio Visualizer',
  'Starting HyprShell Session...',
];

export const OsBootScreen: React.FC<OsBootScreenProps> = ({
  theme,
  isMobile,
  onComplete,
}) => {
  const [step, setStep] = useState(1);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(2), 260),
      setTimeout(() => setStep(3), 520),
      setTimeout(() => setStep(4), 800),
      setTimeout(() => setStep(5), 1100),
      setTimeout(() => setFading(true), 1450),
      setTimeout(() => onComplete(), 1750),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const progress = Math.min(100, Math.round((step / BOOT_LOGS.length) * 100));

  return (
    <div
      onClick={onComplete}
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center p-6 bg-[#07070b] text-white transition-opacity duration-300 cursor-pointer select-none ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      title="Click to skip boot animation"
    >
      <div className="w-full max-w-md space-y-6">
        {/* Boot Logo */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="relative flex items-center justify-center">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl animate-pulse"
              style={{
                backgroundColor: `color-mix(in srgb, ${theme.swatches[3]} 18%, #111118)`,
                border: `1.5px solid color-mix(in srgb, ${theme.swatches[3]} 55%, transparent)`,
              }}
            >
              <Terminal className="w-8 h-8" style={{ color: theme.swatches[3] }} />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-black tracking-tight">
              HyprShell <span style={{ color: theme.swatches[3] }}>{isMobile ? 'Mobile' : 'OS'}</span>
            </h2>
            <p className="text-[11px] font-mono-code text-white/55 mt-0.5">
              {PROFILE.distro} • {PROFILE.kernel}
            </p>
          </div>
        </div>

        {/* Systemd-style [ OK ] Boot Logs */}
        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 font-mono-code text-[11px] space-y-1.5 min-h-[132px]">
          {BOOT_LOGS.slice(0, step).map((line, i) => (
            <div key={line} className="flex items-start gap-2 leading-snug">
              <span className="text-emerald-400 font-bold shrink-0">[ OK ]</span>
              <span className={i === step - 1 ? 'text-white' : 'text-white/70'}>{line}</span>
            </div>
          ))}
        </div>

        {/* Boot Progress Bar */}
        <div className="space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${progress}%`,
                backgroundColor: theme.swatches[3],
              }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono-code text-white/45">
            <span>Booting workspace...</span>
            <span>{progress}% • Tap anywhere to skip</span>
          </div>
        </div>
      </div>
    </div>
  );
};
