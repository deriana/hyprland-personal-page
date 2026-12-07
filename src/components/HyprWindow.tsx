import React, { useRef } from 'react';
import { Maximize2, Minimize2, Minus, Pin, X } from 'lucide-react';
import type { ThemePalette } from '../data/themes';
import type { WindowInstance } from '../types/window';

interface HyprWindowProps {
  win: WindowInstance;
  isActive: boolean;
  theme: ThemePalette;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onToggleFloating: () => void;
  onMove: (x: number, y: number) => void;
  children: React.ReactNode;
}

export const HyprWindow: React.FC<HyprWindowProps> = ({
  win,
  isActive,
  theme,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onToggleFloating,
  onMove,
  children,
}) => {
  const dragRef = useRef<{ startX: number; startY: number; winX: number; winY: number } | null>(
    null
  );

  if (win.isMinimized) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (win.isMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      winX: win.x,
      winY: win.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || win.isMaximized) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const nextX = Math.max(8, Math.min(window.innerWidth - 160, dragRef.current.winX + dx));
    const nextY = Math.max(44, Math.min(window.innerHeight - 100, dragRef.current.winY + dy));
    onMove(nextX, nextY);
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const style: React.CSSProperties = win.isMaximized
    ? {
        left: 12,
        top: 44,
        width: 'calc(100vw - 24px)',
        height: 'calc(100vh - 108px)',
        zIndex: win.zIndex,
      }
    : {
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
      };

  return (
    <div
      onMouseDown={onFocus}
      style={{
        ...style,
        borderColor: isActive ? theme.swatches[3] : theme.swatches[1],
        boxShadow: isActive
          ? `0 18px 48px rgba(0,0,0,0.52), 0 0 0 2px ${theme.swatches[0]}`
          : '0 10px 28px rgba(0,0,0,0.35)',
      }}
      className="fixed rounded-2xl border-[2.5px] overflow-hidden flex flex-col transition-[box-shadow,border-color] duration-150 max-w-[calc(100vw-16px)] max-h-[calc(100vh-100px)]"
    >
      {/* Hyprland Titlebar */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onDoubleClick={onToggleMaximize}
        className="h-9 px-3 flex items-center justify-between shrink-0 cursor-grab active:cursor-grabbing border-b-2"
        style={{
          backgroundColor: isActive ? theme.swatches[0] : theme.swatches[1],
          borderColor: theme.swatches[0],
          color: theme.swatches[4],
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: isActive ? theme.swatches[3] : theme.swatches[2] }}
          />
          <span className="text-xs font-extrabold truncate">{win.title}</span>
          <span className="hidden sm:inline-block text-[9px] font-mono-code px-1.5 py-0.5 rounded bg-white/10 opacity-75">
            WS {win.workspace} • {win.isFloating ? 'float' : 'tile'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onToggleFloating}
            title="Toggle Floating / Tiling"
            className="p-1 rounded-md hover:bg-white/10 transition cursor-pointer"
          >
            <Pin className={`w-3 h-3 ${win.isFloating ? 'opacity-100' : 'opacity-45'}`} />
          </button>
          <button
            onClick={onMinimize}
            title="Minimize"
            className="p-1 rounded-md hover:bg-white/10 transition cursor-pointer"
          >
            <Minus className="w-3 h-3" />
          </button>
          <button
            onClick={onToggleMaximize}
            title={win.isMaximized ? 'Restore' : 'Maximize'}
            className="p-1 rounded-md hover:bg-white/10 transition cursor-pointer"
          >
            {win.isMaximized ? (
              <Minimize2 className="w-3 h-3" />
            ) : (
              <Maximize2 className="w-3 h-3" />
            )}
          </button>
          <button
            onClick={onClose}
            title="Close Window"
            className="p-1 rounded-md hover:bg-rose-500/80 transition cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
    </div>
  );
};
