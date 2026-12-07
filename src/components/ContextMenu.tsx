import React, { useEffect, useRef } from 'react';
import {
  Briefcase,
  Camera,
  Eye,
  EyeOff,
  FolderOpen,
  LayoutGrid,
  Music,
  Palette,
  RotateCcw,
  Terminal,
  User,
} from 'lucide-react';
import type { ThemePalette } from '../data/themes';
import type { AppId } from '../types/window';

interface ContextMenuProps {
  position: { x: number; y: number } | null;
  onClose: () => void;
  theme: ThemePalette;
  showWidgets: boolean;
  onOpenApp: (appId: AppId) => void;
  onOpenLauncher: () => void;
  onOpenMusicModal: () => void;
  onToggleWidgets: () => void;
  onNextTheme: () => void;
  onScreenshot: () => void;
  onResetSession: () => void;
}

const MENU_WIDTH = 228;
const MENU_HEIGHT = 330;

export const ContextMenu: React.FC<ContextMenuProps> = ({
  position,
  onClose,
  theme,
  showWidgets,
  onOpenApp,
  onOpenLauncher,
  onOpenMusicModal,
  onToggleWidgets,
  onNextTheme,
  onScreenshot,
  onResetSession,
}) => {
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!position) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [position, onClose]);

  if (!position) return null;

  const left = Math.min(position.x, window.innerWidth - MENU_WIDTH - 12);
  const top = Math.min(position.y, window.innerHeight - MENU_HEIGHT - 12);

  const runAction = (fn: () => void) => {
    fn();
    onClose();
  };

  const itemClass =
    'w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition hover:bg-white/12 cursor-pointer text-left';

  return (
    <div
      ref={menuRef}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        left: Math.max(8, left),
        top: Math.max(8, top),
        width: MENU_WIDTH,
        backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 88%, transparent)`,
        borderColor: theme.swatches[3],
        color: theme.swatches[4],
      }}
      className="fixed z-[110] p-1.5 rounded-2xl border-[2px] backdrop-blur-xl shadow-2xl hypr-window-enter select-none"
    >
      <div className="px-2.5 py-1 mb-1 flex items-center justify-between text-[10px] font-mono-code opacity-60 uppercase tracking-wider">
        <span>HyprShell Menu</span>
        <span>Wayland</span>
      </div>

      <button onClick={() => runAction(() => onOpenApp('terminal'))} className={itemClass}>
        <span className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          Open Terminal
        </span>
        <span className="text-[10px] font-mono-code opacity-50">kitty</span>
      </button>

      <button onClick={() => runAction(() => onOpenApp('files'))} className={itemClass}>
        <span className="flex items-center gap-2">
          <FolderOpen className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          File Manager
        </span>
        <span className="text-[10px] font-mono-code opacity-50">thunar</span>
      </button>

      <button onClick={() => runAction(onOpenLauncher)} className={itemClass}>
        <span className="flex items-center gap-2">
          <LayoutGrid className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          App Launcher
        </span>
        <span className="text-[10px] font-mono-code opacity-50">Ctrl+K</span>
      </button>

      <button onClick={() => runAction(onOpenMusicModal)} className={itemClass}>
        <span className="flex items-center gap-2">
          <Music className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          Music Player
        </span>
      </button>

      <div
        className="my-1.5 h-px opacity-20"
        style={{ backgroundColor: theme.swatches[3] }}
      />

      <button onClick={() => runAction(() => onOpenApp('about'))} className={itemClass}>
        <span className="flex items-center gap-2">
          <User className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          About Me
        </span>
      </button>

      <button onClick={() => runAction(() => onOpenApp('projects'))} className={itemClass}>
        <span className="flex items-center gap-2">
          <Briefcase className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          Projects
        </span>
      </button>

      <div
        className="my-1.5 h-px opacity-20"
        style={{ backgroundColor: theme.swatches[3] }}
      />

      <button onClick={() => runAction(onNextTheme)} className={itemClass}>
        <span className="flex items-center gap-2">
          <Palette className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          Switch Theme
        </span>
        <span className="text-[10px] font-mono-code opacity-60 truncate max-w-[70px]">
          {theme.name}
        </span>
      </button>

      <button onClick={() => runAction(onToggleWidgets)} className={itemClass}>
        <span className="flex items-center gap-2">
          {showWidgets ? (
            <EyeOff className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          ) : (
            <Eye className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          )}
          {showWidgets ? 'Hide Widgets' : 'Show Widgets'}
        </span>
      </button>

      <button onClick={() => runAction(onScreenshot)} className={itemClass}>
        <span className="flex items-center gap-2">
          <Camera className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
          Hyprshot Capture
        </span>
      </button>

      <div
        className="my-1.5 h-px opacity-20"
        style={{ backgroundColor: theme.swatches[3] }}
      />

      <button
        onClick={() => runAction(onResetSession)}
        className={`${itemClass} text-rose-300 hover:bg-rose-500/20`}
      >
        <span className="flex items-center gap-2">
          <RotateCcw className="w-3.5 h-3.5" />
          Reset to Default
        </span>
      </button>
    </div>
  );
};
