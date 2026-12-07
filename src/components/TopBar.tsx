import React, { useEffect, useState } from 'react';
import {
  BatteryCharging,
  Bell,
  Calendar as CalendarIcon,
  Camera,
  ChevronDown,
  CloudDrizzle,
  Cpu,
  FolderOpen,
  LayoutGrid,
  MemoryStick,
  Music,
  Pause,
  Play,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
} from 'lucide-react';
import type { ThemePalette } from '../data/themes';
import type { AppId, WindowInstance } from '../types/window';

interface TopBarProps {
  activeWorkspace: number;
  onSelectWorkspace: (ws: number) => void;
  windows: WindowInstance[];
  onOpenApp: (appId: AppId) => void;
  onOpenLauncher: () => void;
  theme: ThemePalette;
  isPlaying: boolean;
  onTogglePlay: () => void;
  showWidgets: boolean;
  onToggleWidgets: () => void;
  onScreenshot: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeWorkspace,
  onSelectWorkspace,
  windows,
  onOpenApp,
  onOpenLauncher,
  theme,
  isPlaying,
  onTogglePlay,
  showWidgets,
  onToggleWidgets,
  onScreenshot,
}) => {
  const [now, setNow] = useState(new Date());
  const [showNotif, setShowNotif] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-9 px-3 flex items-center justify-between text-xs font-semibold backdrop-blur-md border-b"
      style={{
        backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 82%, transparent)`,
        borderColor: `color-mix(in srgb, ${theme.swatches[3]} 28%, transparent)`,
        color: theme.swatches[4],
      }}
    >
      {/* Left section: Workspace label + Music pill */}
      <div className="flex items-center gap-2 min-w-0">
        <button
          onClick={onOpenLauncher}
          title="Open App Launcher (Ctrl+K)"
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full transition hover:brightness-110 cursor-pointer"
          style={{
            backgroundColor: `color-mix(in srgb, ${theme.swatches[1]} 85%, transparent)`,
            border: `1px solid color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
          }}
        >
          <LayoutGrid className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          <span>Workspace {activeWorkspace}</span>
        </button>

        <button
          onClick={onTogglePlay}
          className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full transition hover:brightness-110 cursor-pointer max-w-[230px]"
          style={{
            backgroundColor: `color-mix(in srgb, ${theme.swatches[1]} 75%, transparent)`,
            border: `1px solid color-mix(in srgb, ${theme.swatches[3]} 25%, transparent)`,
          }}
          title="Play / Pause Music"
        >
          {isPlaying ? (
            <Pause className="w-3 h-3 shrink-0" style={{ color: theme.swatches[3] }} />
          ) : (
            <Play className="w-3 h-3 shrink-0" style={{ color: theme.swatches[3] }} />
          )}
          <Music className="w-3 h-3 shrink-0 opacity-75" />
          <span className="truncate">{theme.trackTitle}</span>
          <ChevronDown className="w-3 h-3 shrink-0 opacity-60" />
        </button>
      </div>

      {/* Center section: Weather + Workspace Dots + Time & Date */}
      <div className="flex items-center gap-2.5">
        <div className="hidden lg:flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/5">
          <Volume2 className="w-3.5 h-3.5 opacity-80" />
          <Sun className="w-3.5 h-3.5 opacity-80" />
        </div>

        <div className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5">
          <CloudDrizzle className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          <span>29°C</span>
        </div>

        {/* Workspace Switcher Dots */}
        <div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{
            backgroundColor: `color-mix(in srgb, ${theme.swatches[1]} 85%, transparent)`,
            border: `1px solid color-mix(in srgb, ${theme.swatches[3]} 30%, transparent)`,
          }}
        >
          {[1, 2, 3, 4, 5].map((ws) => {
            const isActive = ws === activeWorkspace;
            const hasWindows = windows.some((w) => w.workspace === ws && !w.isMinimized);
            return (
              <button
                key={ws}
                onClick={() => onSelectWorkspace(ws)}
                title={`Workspace ${ws}`}
                className="relative flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <span
                  className="block rounded-full transition-all duration-200"
                  style={{
                    width: isActive ? '20px' : '7px',
                    height: '7px',
                    backgroundColor: isActive
                      ? theme.swatches[4]
                      : hasWindows
                        ? theme.swatches[3]
                        : `color-mix(in srgb, ${theme.swatches[2]} 55%, transparent)`,
                  }}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5">
          <span className="font-mono-code tracking-tight">{timeStr}</span>
          <span className="hidden sm:inline-flex items-center gap-1 opacity-80">
            <CalendarIcon className="w-3 h-3" />
            {dateStr}
          </span>
        </div>
      </div>

      {/* Right section: Quick App Triggers + System Stats + Notifications */}
      <div className="flex items-center gap-1.5 relative">
        <div
          className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: `color-mix(in srgb, ${theme.swatches[1]} 75%, transparent)`,
          }}
        >
          <button
            onClick={() => onOpenApp('terminal')}
            title="Open Terminal (fish)"
            className="p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          </button>
          <button
            onClick={() => onOpenApp('files')}
            title="Open File Manager"
            className="p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
          >
            <FolderOpen className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          </button>
          <button
            onClick={onOpenLauncher}
            title="App Launcher (Ctrl+K)"
            className="p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onToggleWidgets}
            title={showWidgets ? 'Hide Desktop Widgets' : 'Show Desktop Widgets'}
            className="p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
          >
            <Sparkles
              className="w-3.5 h-3.5"
              style={{ color: showWidgets ? theme.swatches[3] : undefined }}
            />
          </button>
          <button
            onClick={onScreenshot}
            title="Hyprshot (Capture)"
            className="p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 font-mono-code text-[11px]">
          <span className="flex items-center gap-1">
            <Cpu className="w-3 h-3" style={{ color: theme.swatches[3] }} /> 20%
          </span>
          <span className="flex items-center gap-1">
            <MemoryStick className="w-3 h-3" style={{ color: theme.swatches[3] }} /> 55%
          </span>
          <span className="flex items-center gap-1">
            <BatteryCharging className="w-3 h-3 text-emerald-400" /> 100%
          </span>
        </div>

        <button
          onClick={() => setShowNotif((s) => !s)}
          className="flex items-center gap-1 px-2 py-1 rounded-full font-bold text-[11px] transition hover:brightness-110 cursor-pointer"
          style={{
            backgroundColor: theme.swatches[3],
            color: theme.swatches[0],
          }}
          title="Notifications & Tips"
        >
          <Bell className="w-3 h-3" />
          <span>3</span>
        </button>

        {showNotif && (
          <div
            className="absolute right-0 top-10 w-72 rice-card p-3 z-50 text-xs"
            style={{ color: theme.swatches[0] }}
          >
            <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-black/10">
              <span className="font-extrabold">Hyprland Notifications</span>
              <button
                onClick={() => setShowNotif(false)}
                className="text-[11px] opacity-60 hover:opacity-100 cursor-pointer"
              >
                Tutup
              </button>
            </div>
            <ul className="space-y-2">
              <li className="p-2 rounded-lg bg-black/5">
                <p className="font-bold">Selamat datang di HyprShell!</p>
                <p className="opacity-75 mt-0.5">
                  Coba buka Terminal, File Manager, atau ganti tema di widget Palette.
                </p>
              </li>
              <li className="p-2 rounded-lg bg-black/5">
                <p className="font-bold">Shortcut Keyboard</p>
                <p className="opacity-75 mt-0.5">
                  Tekan <kbd className="px-1 py-0.5 rounded bg-black/10 font-mono-code">Ctrl+K</kbd> untuk App Launcher.
                </p>
              </li>
              <li className="p-2 rounded-lg bg-black/5">
                <p className="font-bold">Status Portfolio</p>
                <p className="opacity-75 mt-0.5">
                  Open for Senior / Staff Engineering & Consulting.
                </p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};
