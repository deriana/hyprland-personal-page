import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar as CalendarIcon,
  FolderOpen,
  Image as ImageIcon,
  Info,
  LayoutGrid,
  Moon,
  Power,
  Music,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Terminal,
  User,
  Volume1,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { ThemePalette } from '../../data/themes';
import type { AppId } from '../../types/window';
import type { MusicTrack } from './MusicModal';

interface TopBarProps {
  activeWorkspace: number;
  onSelectWorkspace: (ws: number) => void;
  onOpenApp: (appId: AppId) => void;
  onOpenLauncher: () => void;
  theme: ThemePalette;
  colorMode: 'light' | 'dark';
  onToggleColorMode: (e?: React.MouseEvent<HTMLElement>) => void;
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
  onSwitchSimpleMode: () => void;
  onResetSession: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeWorkspace,
  onSelectWorkspace,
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
  onSwitchSimpleMode,
  onResetSession,
}) => {
  const [now, setNow] = useState(() => new Date());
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
  const iconAccent =
    colorMode === 'light'
      ? `color-mix(in srgb, ${theme.swatches[2]} 65%, ${theme.swatches[0]})`
      : theme.swatches[3];

  return (
    <header className="fixed top-2.5 left-4 right-4 z-50 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs font-semibold pointer-events-none">
      {/* Left Island: App Launcher + Music Pill */}
      <div
        className="pointer-events-auto justify-self-start flex items-center gap-1.5 px-2 py-1 rounded-full backdrop-blur-md shadow-lg min-w-0 max-w-full"
        style={islandStyle}
      >
        <button
          onClick={onOpenLauncher}
          title="Open App Launcher (Ctrl+K)"
          className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full transition hover:brightness-110 cursor-pointer"
          style={{
            backgroundColor:
              colorMode === 'light'
                ? `color-mix(in srgb, ${theme.swatches[3]} 22%, white)`
                : `color-mix(in srgb, ${theme.swatches[1]} 85%, transparent)`,
          }}
        >
          <LayoutGrid className="w-3.5 h-3.5" style={{ color: iconAccent }} />
          <span>Apps</span>
        </button>

        <div className="hidden sm:flex items-center gap-1 pl-1.5 pr-2 py-0.5 rounded-full hover:bg-white/10 transition max-w-[150px] lg:max-w-[220px] relative">
          <button
            onClick={onTogglePlay}
            className="p-0.5 rounded-full hover:bg-white/15 transition cursor-pointer shrink-0"
            title={isPlaying ? 'Pause Music' : 'Play Music'}
          >
            {isPlaying ? (
              <Pause className="w-3 h-3" style={{ color: iconAccent }} />
            ) : (
              <Play className="w-3 h-3" style={{ color: iconAccent }} />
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
              <Volume1 className="w-3.5 h-3.5" style={{ color: iconAccent }} />
            ) : (
              <Volume2 className="w-3.5 h-3.5" style={{ color: iconAccent }} />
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

      {/* Center Island: Time | Workspace Pills | Date */}
      <div
        className="pointer-events-auto justify-self-center flex items-center gap-2 px-2.5 py-1 rounded-full backdrop-blur-md shadow-lg"
        style={islandStyle}
      >
        <span className="font-mono-code tracking-tight px-1">{timeStr}</span>

        <span
          className="w-px h-3.5 opacity-20"
          style={{ backgroundColor: 'currentColor' }}
          aria-hidden="true"
        />

        <div
          className="flex items-center justify-center gap-1.5 px-1"
          role="tablist"
          aria-label="Hyprland Workspaces"
        >
          {[
            { id: 1, label: 'DevOps & AI', shortcut: 'Alt+1' },
            { id: 2, label: 'Desktop', shortcut: 'Alt+2' },
            { id: 3, label: 'Terminal', shortcut: 'Alt+3' },
          ].map((ws) => {
            const isActive = activeWorkspace === ws.id;
            return (
              <button
                key={ws.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Workspace ${ws.id}: ${ws.label} (${ws.shortcut})`}
                onClick={() => onSelectWorkspace(ws.id)}
                title={`Workspace ${ws.id}: ${ws.label} (${ws.shortcut})`}
                className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                  isActive ? 'w-6' : 'w-2.5 hover:opacity-90'
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: theme.swatches[3],
                        boxShadow: `0 0 10px ${theme.swatches[3]}88`,
                      }
                    : {
                        backgroundColor:
                          colorMode === 'light' ? 'rgba(0, 0, 0, 0.25)' : 'rgba(255, 255, 255, 0.28)',
                      }
                }
              />
            );
          })}
        </div>

        <span
          className="hidden xl:block w-px h-3.5 opacity-20"
          style={{ backgroundColor: 'currentColor' }}
          aria-hidden="true"
        />

        <span className="hidden xl:inline-flex items-center gap-1 opacity-80 pr-1">
          <CalendarIcon className="w-3 h-3" />
          {dateStr}
        </span>
      </div>

      {/* Right Island: Quick App Triggers + Tips */}
      <div
        className="pointer-events-auto justify-self-end flex items-center gap-1 px-2 py-1 rounded-full backdrop-blur-md shadow-lg relative"
        style={islandStyle}
      >
        {(() => {
          const tooltipStyle: React.CSSProperties = {
            backgroundColor:
              colorMode === 'light'
                ? 'rgba(252, 252, 253, 0.96)'
                : `color-mix(in srgb, ${theme.swatches[0]} 94%, #000)`,
            color: colorMode === 'light' ? theme.swatches[0] : theme.swatches[4],
            borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
          };
          const tipClass =
            'pointer-events-none opacity-0 -translate-y-1 group-hover/tip:opacity-100 group-hover/tip:translate-y-0 transition-all duration-150 absolute top-full mt-2.5 px-2.5 py-1 rounded-lg text-[10px] font-semibold whitespace-nowrap z-50 border shadow-xl backdrop-blur-xl flex items-center gap-1.5';

          return (
            <>
              <div className="hidden sm:flex items-center gap-0.5">
                <button
                  onClick={() => onOpenApp('terminal')}
                  aria-label="Open Terminal (fish)"
                  className="group/tip relative p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5" style={{ color: iconAccent }} />
                  <span className={`${tipClass} left-1/2 -translate-x-1/2`} style={tooltipStyle}>
                    <span>Terminal</span>
                    <span className="opacity-55 font-mono-code text-[9px]">fish</span>
                  </span>
                </button>
                <button
                  onClick={() => onOpenApp('files')}
                  aria-label="Open File Manager"
                  className="group/tip relative p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
                >
                  <FolderOpen className="w-3.5 h-3.5" style={{ color: iconAccent }} />
                  <span className={`${tipClass} left-1/2 -translate-x-1/2`} style={tooltipStyle}>
                    <span>Files</span>
                    <span className="opacity-55 font-mono-code text-[9px]">Thunar</span>
                  </span>
                </button>
                <button
                  onClick={onOpenLauncher}
                  aria-label="App Launcher (Ctrl+K)"
                  className="group/tip relative p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span className={`${tipClass} left-1/2 -translate-x-1/2`} style={tooltipStyle}>
                    <span>Launcher</span>
                    <span className="opacity-55 font-mono-code text-[9px]">Ctrl+K</span>
                  </span>
                </button>
                <button
                  onClick={onToggleWidgets}
                  aria-label={showWidgets ? 'Hide Desktop Widgets' : 'Show Desktop Widgets'}
                  className="group/tip relative p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
                >
                  <Sparkles
                    className="w-3.5 h-3.5"
                    style={{ color: showWidgets ? iconAccent : undefined }}
                  />
                  <span className={`${tipClass} left-1/2 -translate-x-1/2`} style={tooltipStyle}>
                    {showWidgets ? 'Hide Widgets' : 'Show Widgets'}
                  </span>
                </button>
                <button
                  onClick={onOpenWallpaperModal}
                  aria-label="Change Wallpaper"
                  className="group/tip relative p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5" style={{ color: iconAccent }} />
                  <span className={`${tipClass} left-1/2 -translate-x-1/2`} style={tooltipStyle}>
                    Wallpaper
                  </span>
                </button>
                <button
                  onClick={onSwitchSimpleMode}
                  aria-label="Exit to Landing Page"
                  className={`group/tip relative p-1 rounded-full hover:bg-rose-500/20 transition cursor-pointer ${
                    colorMode === 'light'
                      ? 'text-rose-600 hover:text-rose-700'
                      : 'text-rose-300 hover:text-rose-200'
                  }`}
                >
                  <Power className="w-3.5 h-3.5" />
                  <span className={`${tipClass} left-1/2 -translate-x-1/2`} style={tooltipStyle}>
                    Exit Workspace
                  </span>
                </button>
                <button
                  onClick={onToggleColorMode}
                  aria-label={colorMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  className="group/tip relative p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
                >
                  {colorMode === 'dark' ? (
                    <Sun className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
                  ) : (
                    <Moon className="w-3.5 h-3.5" style={{ color: theme.swatches[2] }} />
                  )}
                  <span className={`${tipClass} right-0`} style={tooltipStyle}>
                    {colorMode === 'dark' ? 'Light Mode' : 'Dark Mode'}
                  </span>
                </button>
              </div>

              <button
                onClick={() => setShowNotif((s) => !s)}
                aria-label="System Guide & Tips"
                className="group/tip relative flex items-center justify-center p-1 rounded-full transition hover:brightness-110 cursor-pointer"
                style={{
                  backgroundColor: theme.swatches[3],
                  color: theme.swatches[0],
                }}
              >
                <Info className="w-3.5 h-3.5" />
                <span className={`${tipClass} right-0`} style={tooltipStyle}>
                  System Guide
                </span>
              </button>
            </>
          );
        })()}
      </div>

      {/* Rendered outside the backdrop-blur-md island so its own backdrop-blur-2xl blurs the desktop behind it */}
      {showNotif && (
        <>
          <div
            className="fixed inset-0 z-40 pointer-events-auto"
            onClick={() => setShowNotif(false)}
            aria-hidden="true"
          />
          <div
            className="pointer-events-auto absolute right-0 top-10 w-80 rounded-2xl p-3.5 z-50 text-xs hypr-window-enter backdrop-blur-2xl saturate-150 shadow-[0_18px_48px_rgba(0,0,0,0.45)]"
            style={{
              backgroundColor:
                colorMode === 'light'
                  ? 'rgba(252, 252, 253, 0.88)'
                  : `color-mix(in srgb, ${theme.swatches[0]} 78%, transparent)`,
              color: colorMode === 'light' ? theme.swatches[0] : theme.swatches[4],
            }}
          >
            <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                >
                  <Info className="w-3 h-3" />
                </span>
                <div>
                  <p className="font-extrabold leading-none">Quick Guide</p>
                  <p className="text-[10px] opacity-60 mt-0.5">HyprShell Portfolio</p>
                </div>
              </div>
              <button
                onClick={() => setShowNotif(false)}
                className="p-1 rounded-full hover:bg-white/10 opacity-70 hover:opacity-100 transition cursor-pointer"
                title="Close"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Start Buttons */}
            <div className="grid grid-cols-2 gap-1.5 mb-2.5">
              {[
                {
                  label: 'About Me',
                  icon: <User className="w-3.5 h-3.5" />,
                  action: () => onOpenApp('about'),
                },
                {
                  label: 'Projects',
                  icon: <Briefcase className="w-3.5 h-3.5" />,
                  action: () => onOpenApp('projects'),
                },
                {
                  label: 'Play Music',
                  icon: <Music className="w-3.5 h-3.5" />,
                  action: onOpenMusicModal,
                },
                {
                  label: 'Wallpaper',
                  icon: <ImageIcon className="w-3.5 h-3.5" />,
                  action: onOpenWallpaperModal,
                },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    item.action();
                    setShowNotif(false);
                  }}
                  className={`group flex items-center gap-2 px-2.5 py-2 rounded-xl text-left font-bold transition-all duration-150 border border-transparent hover:-translate-y-0.5 hover:shadow-md active:scale-95 cursor-pointer ${
                    colorMode === 'light'
                      ? 'hover:bg-black/10 hover:border-black/10'
                      : 'hover:bg-white/15 hover:border-white/15'
                  }`}
                  style={{ backgroundColor: 'var(--card-muted)' }}
                >
                  <span
                    className="transition-transform duration-150 group-hover:scale-110"
                    style={{ color: iconAccent }}
                  >
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </div>

            {/* Helpful Tips */}
            <ul className="space-y-1.5">
              <li
                className="p-2.5 rounded-xl flex items-start gap-2"
                style={{ backgroundColor: 'var(--card-muted)' }}
              >
                <LayoutGrid className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: iconAccent }} />
                <div>
                  <p className="font-bold">App Launcher</p>
                  <p className="opacity-70 text-[11px] mt-0.5">
                    Click the bottom Dock or press{' '}
                    <kbd className="px-1.5 py-0.5 rounded bg-black/25 font-mono-code text-[10px]">
                      Ctrl+K
                    </kbd>{' '}
                    to open any app.
                  </p>
                </div>
              </li>
              <li
                className="p-2.5 rounded-xl flex items-start gap-2"
                style={{ backgroundColor: 'var(--card-muted)' }}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: iconAccent }} />
                <div>
                  <p className="font-bold">Personalize Rice</p>
                  <p className="opacity-70 text-[11px] mt-0.5">
                    Use the Palette widget on the left to sync colors with your wallpaper.
                  </p>
                </div>
              </li>
            </ul>

            <button
              onClick={() => {
                onResetSession();
                setShowNotif(false);
              }}
              className="mt-2.5 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-[11px] font-bold text-rose-400 hover:bg-rose-500/15 transition cursor-pointer"
              style={{ backgroundColor: 'var(--card-muted)' }}
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Session to Default</span>
            </button>
          </div>
        </>
      )}
    </header>
  );
};
