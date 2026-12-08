import React, { useRef, useState } from 'react';
import { Maximize2, Minimize2, Minus, Pin, X } from 'lucide-react';
import type { ThemePalette } from '../../data/themes';
import type { WindowInstance } from '../../types/window';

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
  onResize: (width: number, height: number) => void;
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
  onResize,
  children,
}) => {
  const dragRef = useRef<{ startX: number; startY: number; winX: number; winY: number } | null>(
    null
  );
  const resizeRef = useRef<{
    dir: 'right' | 'bottom' | 'corner';
    startX: number;
    startY: number;
    startW: number;
    startH: number;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (win.isMaximized || win.isMinimized || isClosing) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    setIsDragging(true);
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
    const nextY = Math.max(52, Math.min(window.innerHeight - 100, dragRef.current.winY + dy));
    onMove(nextX, nextY);
  };

  const handlePointerUp = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  const handleResizeDown =
    (dir: 'right' | 'bottom' | 'corner') => (e: React.PointerEvent<HTMLDivElement>) => {
      if (win.isMaximized || win.isMinimized || isClosing) return;
      e.stopPropagation();
      onFocus();
      setIsResizing(true);
      resizeRef.current = {
        dir,
        startX: e.clientX,
        startY: e.clientY,
        startW: win.width,
        startH: win.height,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    };

  const handleResizeMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!resizeRef.current || win.isMaximized) return;
    const { dir, startX, startY, startW, startH } = resizeRef.current;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const maxW = Math.max(340, window.innerWidth - win.x - 12);
    const maxH = Math.max(240, window.innerHeight - win.y - 60);
    const nextW =
      dir === 'right' || dir === 'corner'
        ? Math.max(340, Math.min(maxW, startW + dx))
        : startW;
    const nextH =
      dir === 'bottom' || dir === 'corner'
        ? Math.max(240, Math.min(maxH, startH + dy))
        : startH;
    onResize(nextW, nextH);
  };

  const handleResizeUp = () => {
    resizeRef.current = null;
    setIsResizing(false);
  };

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      onClose();
    }, 180);
  };

  const rectStyle: React.CSSProperties = win.isMaximized
    ? {
        left: 10,
        top: 50,
        width: 'calc(100vw - 20px)',
        height: 'calc(100vh - 60px)',
      }
    : {
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
      };

  const transformValue = win.isMinimized
    ? 'translateY(38vh) scale(0.42)'
    : isClosing
      ? 'scale(0.92) translateY(10px)'
      : 'translateY(0) scale(1)';

  return (
    <div
      onMouseDown={onFocus}
      aria-hidden={win.isMinimized}
      style={{
        ...rectStyle,
        zIndex: win.zIndex,
        transform: transformValue,
        opacity: win.isMinimized || isClosing ? 0 : 1,
        pointerEvents: win.isMinimized || isClosing ? 'none' : 'auto',
        borderColor: isActive ? theme.swatches[3] : theme.swatches[1],
        boxShadow: isActive
          ? `0 18px 48px rgba(0,0,0,0.52), 0 0 0 2px ${theme.swatches[0]}`
          : '0 10px 28px rgba(0,0,0,0.35)',
        transition:
          isDragging || isResizing
            ? 'box-shadow 150ms ease, border-color 150ms ease'
            : 'left 280ms cubic-bezier(0.22, 1, 0.36, 1), top 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1), height 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease, box-shadow 150ms ease, border-color 150ms ease',
      }}
      className={`fixed rounded-2xl border-[2.5px] overflow-hidden flex flex-col hypr-window-enter will-change-transform ${
        win.isMaximized ? '' : 'max-w-[calc(100vw-16px)] max-h-[calc(100vh-72px)]'
      }`}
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
            onClick={handleClose}
            title="Close Window"
            className="p-1 rounded-md hover:bg-rose-500/80 transition cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 min-h-0 overflow-hidden">{children}</div>

      {/* Windows-style Resize Handles */}
      {!win.isMaximized && !win.isMinimized && (
        <>
          <div
            onPointerDown={handleResizeDown('right')}
            onPointerMove={handleResizeMove}
            onPointerUp={handleResizeUp}
            className="absolute top-9 bottom-3 right-0 w-1.5 cursor-ew-resize z-20"
          />
          <div
            onPointerDown={handleResizeDown('bottom')}
            onPointerMove={handleResizeMove}
            onPointerUp={handleResizeUp}
            className="absolute bottom-0 left-3 right-3 h-1.5 cursor-ns-resize z-20"
          />
          <div
            onPointerDown={handleResizeDown('corner')}
            onPointerMove={handleResizeMove}
            onPointerUp={handleResizeUp}
            title="Resize window"
            className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize z-30"
          />
        </>
      )}
    </div>
  );
};
