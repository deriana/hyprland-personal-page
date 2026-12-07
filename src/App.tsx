import React, { useCallback, useEffect, useState } from 'react';
import {
  Briefcase,
  FileText,
  FolderOpen,
  LayoutGrid,
  Mail,
  Terminal,
  User,
} from 'lucide-react';
import { AppLauncher } from './components/AppLauncher';
import { CavaVisualizer } from './components/CavaVisualizer';
import { DesktopWidgets } from './components/DesktopWidgets';
import { HyprWindow } from './components/HyprWindow';
import { TopBar } from './components/TopBar';
import { WallpaperBackdrop } from './components/WallpaperBackdrop';
import { FileManagerApp } from './components/apps/FileManagerApp';
import {
  AboutApp,
  ContactApp,
  ProjectsApp,
  ResumeApp,
} from './components/apps/PortfolioApps';
import { TerminalApp } from './components/apps/TerminalApp';
import { THEME_PALETTES, type ThemePalette } from './data/themes';
import type { AppId, WindowInstance } from './types/window';

const APP_META: Record<
  AppId,
  { title: string; width: number; height: number }
> = {
  terminal: { title: 'kitty — fish', width: 680, height: 430 },
  files: { title: 'Thunar — ~/', width: 760, height: 470 },
  about: { title: 'About Deryana — Portfolio', width: 740, height: 500 },
  projects: { title: 'Projects Showcase', width: 780, height: 520 },
  resume: { title: 'Resume.pdf — Curriculum Vitae', width: 700, height: 500 },
  contact: { title: 'Contact & Collaboration', width: 620, height: 470 },
};

export function App() {
  const [themeHistory, setThemeHistory] = useState<ThemePalette[]>([
    THEME_PALETTES[0],
  ]);
  const theme = themeHistory[themeHistory.length - 1];

  const [activeWorkspace, setActiveWorkspace] = useState(1);
  const [showWidgets, setShowWidgets] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [flashMsg, setFlashMsg] = useState<string | null>(null);
  const [topZ, setTopZ] = useState(30);

  const [windows, setWindows] = useState<WindowInstance[]>(() => {
    const isSmall = typeof window !== 'undefined' && window.innerWidth < 900;
    return [
      {
        id: 'win-init-term',
        appId: 'terminal',
        title: APP_META.terminal.title,
        workspace: 1,
        x: isSmall ? 12 : Math.max(270, Math.round((window.innerWidth - 680) / 2)),
        y: isSmall ? 52 : 68,
        width: isSmall ? Math.min(window.innerWidth - 24, 620) : 680,
        height: isSmall ? 380 : 420,
        isMaximized: false,
        isMinimized: false,
        isFloating: false,
        zIndex: 25,
      },
    ];
  });

  // Sync CSS custom properties with active theme
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--ink', theme.swatches[0]);
    root.setProperty('--deep', theme.swatches[1]);
    root.setProperty('--mid', theme.swatches[2]);
    root.setProperty('--accent', theme.swatches[3]);
    root.setProperty('--surface', theme.swatches[4]);
  }, [theme]);

  const handleSelectTheme = useCallback((next: ThemePalette) => {
    setThemeHistory((prev) =>
      prev[prev.length - 1].id === next.id ? prev : [...prev, next]
    );
  }, []);

  const handleUndoTheme = useCallback(() => {
    setThemeHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const openApp = useCallback(
    (appId: AppId) => {
      setTopZ((z) => z + 1);
      const nextZ = topZ + 1;

      setWindows((prev) => {
        const existing = prev.find(
          (w) => w.appId === appId && w.workspace === activeWorkspace
        );
        if (existing) {
          return prev.map((w) =>
            w.id === existing.id
              ? { ...w, isMinimized: false, zIndex: nextZ }
              : w
          );
        }

        const meta = APP_META[appId];
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const isSmall = vw < 900;
        const w = isSmall ? Math.min(vw - 20, meta.width) : Math.min(meta.width, vw - 520);
        const h = Math.min(meta.height, vh - 140);
        const offset = (prev.filter((x) => x.workspace === activeWorkspace).length % 5) * 24;
        const x = isSmall
          ? 10
          : Math.max(268, Math.round((vw - w) / 2) + offset - 20);
        const y = Math.max(50, 62 + offset);

        const newWin: WindowInstance = {
          id: `win-${appId}-${Date.now()}`,
          appId,
          title: meta.title,
          workspace: activeWorkspace,
          x,
          y,
          width: Math.max(320, w),
          height: Math.max(280, h),
          isMaximized: false,
          isMinimized: false,
          isFloating: false,
          zIndex: nextZ,
        };
        return [...prev, newWin];
      });
    },
    [activeWorkspace, topZ]
  );

  // Global keyboard shortcuts (Ctrl+K launcher, Alt+1..5 workspace)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setLauncherOpen((o) => !o);
      } else if (e.altKey && ['1', '2', '3', '4', '5'].includes(e.key)) {
        e.preventDefault();
        setActiveWorkspace(Number(e.key));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const focusWindow = (id: string) => {
    setTopZ((z) => z + 1);
    const nextZ = topZ + 1;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w))
    );
  };

  const handleScreenshot = () => {
    setFlashMsg('Hyprshot: Screenshot saved to ~/Pictures/hyprshot.png');
    setTimeout(() => setFlashMsg(null), 2400);
  };

  const visibleWindows = windows.filter((w) => w.workspace === activeWorkspace);
  const highestZ = visibleWindows.reduce((m, w) => Math.max(m, w.zIndex), 0);

  const dockItems: { id: AppId; label: string; icon: React.ReactNode }[] = [
    { id: 'terminal', label: 'Terminal', icon: <Terminal className="w-4 h-4" /> },
    { id: 'files', label: 'Files', icon: <FolderOpen className="w-4 h-4" /> },
    { id: 'about', label: 'About', icon: <User className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'resume', label: 'Resume', icon: <FileText className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <WallpaperBackdrop theme={theme} />

      <TopBar
        activeWorkspace={activeWorkspace}
        onSelectWorkspace={setActiveWorkspace}
        windows={windows}
        onOpenApp={openApp}
        onOpenLauncher={() => setLauncherOpen(true)}
        theme={theme}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        showWidgets={showWidgets}
        onToggleWidgets={() => setShowWidgets((s) => !s)}
        onScreenshot={handleScreenshot}
      />

      {showWidgets && (
        <DesktopWidgets
          theme={theme}
          onSelectTheme={handleSelectTheme}
          onUndoTheme={handleUndoTheme}
          canUndoTheme={themeHistory.length > 1}
          onOpenApp={openApp}
        />
      )}

      {/* Windows Layer */}
      {visibleWindows.map((win) => (
        <HyprWindow
          key={win.id}
          win={win}
          isActive={win.zIndex === highestZ}
          theme={theme}
          onFocus={() => focusWindow(win.id)}
          onClose={() =>
            setWindows((prev) => prev.filter((w) => w.id !== win.id))
          }
          onMinimize={() =>
            setWindows((prev) =>
              prev.map((w) =>
                w.id === win.id ? { ...w, isMinimized: true } : w
              )
            )
          }
          onToggleMaximize={() =>
            setWindows((prev) =>
              prev.map((w) =>
                w.id === win.id ? { ...w, isMaximized: !w.isMaximized } : w
              )
            )
          }
          onToggleFloating={() =>
            setWindows((prev) =>
              prev.map((w) =>
                w.id === win.id ? { ...w, isFloating: !w.isFloating } : w
              )
            )
          }
          onMove={(x, y) =>
            setWindows((prev) =>
              prev.map((w) => (w.id === win.id ? { ...w, x, y } : w))
            )
          }
        >
          {win.appId === 'terminal' && (
            <TerminalApp
              theme={theme}
              onOpenApp={openApp}
              onSelectWorkspace={setActiveWorkspace}
              onSelectTheme={handleSelectTheme}
            />
          )}
          {win.appId === 'files' && (
            <FileManagerApp theme={theme} onOpenApp={openApp} />
          )}
          {win.appId === 'about' && (
            <AboutApp theme={theme} onOpenApp={openApp} />
          )}
          {win.appId === 'projects' && <ProjectsApp theme={theme} />}
          {win.appId === 'resume' && <ResumeApp theme={theme} />}
          {win.appId === 'contact' && <ContactApp theme={theme} />}
        </HyprWindow>
      ))}

      {/* Floating Hyprland Dock (Bottom Center) */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-40">
        <div
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl border-[2.5px] backdrop-blur-md shadow-xl"
          style={{
            backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 82%, transparent)`,
            borderColor: theme.swatches[3],
          }}
        >
          <button
            onClick={() => setLauncherOpen(true)}
            title="Rofi Launcher (Ctrl+K)"
            className="p-2 rounded-xl transition hover:scale-110 cursor-pointer"
            style={{
              backgroundColor: theme.swatches[3],
              color: theme.swatches[0],
            }}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>

          <div className="w-px h-5 bg-white/20 mx-0.5" />

          {dockItems.map((item) => {
            const openWin = visibleWindows.find((w) => w.appId === item.id);
            return (
              <button
                key={item.id}
                onClick={() => openApp(item.id)}
                title={item.label}
                className="relative flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold transition hover:scale-105 hover:bg-white/15 cursor-pointer"
                style={{ color: theme.swatches[4] }}
              >
                {item.icon}
                <span className="hidden md:inline text-[11px]">{item.label}</span>
                {openWin && (
                  <span
                    className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-3 h-1 rounded-full"
                    style={{
                      backgroundColor: openWin.isMinimized
                        ? theme.swatches[2]
                        : theme.swatches[3],
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <CavaVisualizer theme={theme} isPlaying={isPlaying} />

      <AppLauncher
        isOpen={launcherOpen}
        onClose={() => setLauncherOpen(false)}
        onOpenApp={openApp}
        onSelectTheme={handleSelectTheme}
        theme={theme}
      />

      {/* Hyprshot Toast */}
      {flashMsg && (
        <div
          className="fixed top-12 left-1/2 -translate-x-1/2 z-[120] rice-card px-4 py-2 text-xs font-extrabold"
          style={{ color: theme.swatches[0] }}
        >
          {flashMsg}
        </div>
      )}
    </div>
  );
}

export default App;
