import React, { useEffect, useState } from 'react';
import {
  Calendar as CalendarIcon,
  Camera,
  FolderOpen,
  Image as ImageIcon,
  Info,
  LayoutGrid,
  Moon,
  Music,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ThemePalette } from '../data/themes';
import type { AppId } from '../types/window';
import type { MusicTrack } from './MusicModal';

interface TopBarProps {
  onOpenApp: (appId: AppId) => void;
  onOpenLauncher: () => void;
  theme: ThemePalette;
  colorMode: 'light' | 'dark';
  onToggleColorMode: () => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  volume: number;
  isMuted: boolean;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
  currentTrack: MusicTrack | null;
  onOpenMusicModal: () => void;
  showWidgets: boolean;
  onToggleWidgets: () => void;
  onOpenWallpaperModal: () => void;
  onScreenshot: () => void;
  onResetSession: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenApp,
  onOpenLauncher,
  theme,
  colorMode,
  onToggleColorMode,
  isPlaying,
  onTogglePlay,
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute,
  currentTrack,
  onOpenMusicModal,
  showWidgets,
  onToggleWidgets,
  onOpenWallpaperModal,
  onScreenshot,
  onResetSession,
}) => {
  const [now, setNow] = useState(new Date());
  const [showNotif, setShowNotif] = useState(false);
  const [showVolume, setShowVolume] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10000);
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

  const islandStyle: React.CSSProperties =
    colorMode === 'light'
      ? {
          backgroundColor: 'rgba(252, 252, 253, 0.84)',
          borderColor: `color-mix(in srgb, ${theme.swatches[0]} 14%, transparent)`,
          color: theme.swatches[0],
        }
      : {
          backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 78%, transparent)`,
          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 32%, transparent)`,
          color: theme.swatches[4],
        };

  return (
    <header className="fixed top-2.5 left-3 right-3 z-50 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs font-semibold pointer-events-none">
      {/* Left Island: App Launcher + Music Pill */}
      <div
        className="pointer-events-auto justify-self-start flex items-center gap-1.5 px-2 py-1 rounded-full backdrop-blur-md border shadow-lg min-w-0 max-w-full"
        style={islandStyle}
      >
        <button
          onClick={onOpenLauncher}
          title="Open App Launcher (Ctrl+K)"
          className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full transition hover:brightness-110 cursor-pointer"
          style={{
            backgroundColor: `color-mix(in srgb, ${theme.swatches[1]} 85%, transparent)`,
            border: `1px solid color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
          }}
        >
          <LayoutGrid className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          <span>Apps</span>
        </button>

        <div className="hidden sm:flex items-center gap-1 pl-1.5 pr-2 py-0.5 rounded-full hover:bg-white/10 transition max-w-[230px] relative">
          <button
            onClick={onTogglePlay}
            className="p-0.5 rounded-full hover:bg-white/15 transition cursor-pointer shrink-0"
            title={isPlaying ? 'Pause Music' : 'Play Music'}
          >
            {isPlaying ? (
              <Pause className="w-3 h-3" style={{ color: theme.swatches[3] }} />
            ) : (
              <Play className="w-3 h-3" style={{ color: theme.swatches[3] }} />
            )}
          </button>
          <button
            onClick={onOpenMusicModal}
            className="flex items-center gap-1.5 min-w-0 cursor-pointer"
            title="Search & Play Music"
          >
            <Music className="w-3 h-3 shrink-0 opacity-75" />
            <span className="truncate">
              {currentTrack ? currentTrack.title : 'Select Music'}
            </span>
          </button>

          <button
            onClick={() => setShowVolume((v) => !v)}
            className="p-1 ml-0.5 rounded-full hover:bg-white/15 transition cursor-pointer shrink-0"
            title={`Volume: ${isMuted ? 'Muted' : `${volume}%`}`}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-3.5 h-3.5 opacity-75" />
            ) : volume < 50 ? (
              <Volume1 className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
            ) : (
              <Volume2 className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
            )}
          </button>

          {showVolume && (
            <div
              className="absolute left-0 top-10 px-3 py-2.5 rounded-2xl border-[2px] backdrop-blur-xl shadow-2xl flex items-center gap-2.5 z-50 w-52 hypr-window-enter"
              style={{
                backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 90%, transparent)`,
                borderColor: theme.swatches[3],
                color: theme.swatches[4],
              }}
            >
              <button
                onClick={onToggleMute}
                className="p-1 rounded-full hover:bg-white/10 transition cursor-pointer shrink-0"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-3.5 h-3.5 opacity-75" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                className="w-full h-1.5 rounded-full cursor-pointer accent-current"
                style={{ color: theme.swatches[3] }}
              />
              <span className="text-[11px] font-mono-code w-8 text-right shrink-0">
                {isMuted ? 0 : volume}%
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Center Island: Time & Date only */}
      <div
        className="pointer-events-auto justify-self-center flex items-center gap-2 px-3.5 py-1 rounded-full backdrop-blur-md border shadow-lg"
        style={islandStyle}
      >
        <span className="font-mono-code tracking-tight">{timeStr}</span>
        <span className="hidden sm:inline-flex items-center gap-1 opacity-80">
          <CalendarIcon className="w-3 h-3" />
          {dateStr}
        </span>
      </div>

      {/* Right Island: Quick App Triggers + Tips */}
      <div
        className="pointer-events-auto justify-self-end flex items-center gap-1 px-2 py-1 rounded-full backdrop-blur-md border shadow-lg relative"
        style={islandStyle}
      >
        <div className="hidden sm:flex items-center gap-0.5">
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
            onClick={onOpenWallpaperModal}
            title="Change Wallpaper (Safebooru / Danbooru)"
            className="p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          </button>
          <button
            onClick={onToggleColorMode}
            title={colorMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
          >
            {colorMode === 'dark' ? (
              <Sun className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
            ) : (
              <Moon className="w-3.5 h-3.5" style={{ color: theme.swatches[2] }} />
            )}
          </button>
          <button
            onClick={onScreenshot}
            title="Hyprshot (Capture)"
            className="p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          onClick={() => setShowNotif((s) => !s)}
          className="flex items-center justify-center p-1 rounded-full transition hover:brightness-110 cursor-pointer"
          style={{
            backgroundColor: theme.swatches[3],
            color: theme.swatches[0],
          }}
          title="Hyprland Tips & Shortcuts"
        >
          <Info className="w-3.5 h-3.5" />
        </button>

        {showNotif && (
          <div className="absolute right-0 top-10 w-72 rice-card p-3 z-50 text-xs">
            <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-black/10">
              <span className="font-extrabold">Hyprland Tips</span>
              <button
                onClick={() => setShowNotif(false)}
                className="text-[11px] opacity-60 hover:opacity-100 cursor-pointer"
              >
                Close
              </button>
            </div>
            <ul className="space-y-2">
              <li className="p-2 rounded-lg bg-black/5">
                <p className="font-bold">Welcome to HyprShell!</p>
                <p className="opacity-75 mt-0.5">
                  Try opening Terminal, File Manager, or switching themes in the Palette widget.
                </p>
              </li>
              <li className="p-2 rounded-lg bg-black/5">
                <p className="font-bold">Keyboard Shortcuts</p>
                <p className="opacity-75 mt-0.5">
                  Press <kbd className="px-1 py-0.5 rounded bg-black/10 font-mono-code">Ctrl+K</kbd> for App Launcher.
                </p>
              </li>
              <li className="p-2 rounded-lg bg-black/5">
                <p className="font-bold">Portfolio Status</p>
                <p className="opacity-75 mt-0.5">
                  Open for Senior / Staff Engineering & Consulting.
                </p>
              </li>
            </ul>
            <button
              onClick={() => {
                onResetSession();
                setShowNotif(false);
              }}
              className="mt-2.5 w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl border text-[11px] font-bold text-rose-400 hover:bg-rose-500/15 transition cursor-pointer"
              style={{ borderColor: 'var(--card-border)' }}
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Session to Default</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
