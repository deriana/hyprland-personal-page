import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  FileText,
  FolderOpen,
  LayoutGrid,
  Mail,
  Power,
  Terminal,
  User,
} from 'lucide-react';
import { CavaVisualizer } from '../features/workspace/CavaVisualizer';
import { DesktopWidgets } from '../features/workspace/DesktopWidgets';
import { HyprWindow } from '../features/workspace/HyprWindow';
import type { MusicTrack } from '../features/workspace/MusicModal';
import { TerminalRiceWorkspace } from '../features/workspace/TerminalRiceWorkspace';
import { DevopsAiWorkspace } from '../features/workspace/DevopsAiWorkspace';
import { TopBar } from '../features/workspace/TopBar';
import { WallpaperBackdrop } from '../features/workspace/WallpaperBackdrop';
import defaultWallpaperImg from '../assets/wallpaper.webp';
import { TerminalApp } from '../features/apps/TerminalApp';
import { THEME_PALETTES, type ThemePalette } from '../data/themes';
import { useKonamiCode } from '../shared/hooks/useKonamiCode';
import { extractPaletteFromImage } from '../shared/utils/extractPalette';
import { readStorage, writeStorage } from '../shared/utils/storage';
import type { AppId, WindowInstance } from '../types/window';
import {
  HyprWindowSkeleton,
  MobileShellSkeleton,
  ModalOverlaySkeleton,
  SimplePortfolioSkeleton,
} from '../shared/components/Skeletons';
import { TerminalIntroLoader } from './TerminalIntroLoader';

const MobileShell = lazy(() =>
  import('../features/mobile/MobileShell').then((m) => ({ default: m.MobileShell }))
);
const AppLauncher = lazy(() =>
  import('../features/workspace/AppLauncher').then((m) => ({ default: m.AppLauncher }))
);
const ContextMenu = lazy(() =>
  import('../features/workspace/ContextMenu').then((m) => ({ default: m.ContextMenu }))
);
const MusicModal = lazy(() =>
  import('../features/workspace/MusicModal').then((m) => ({ default: m.MusicModal }))
);
const WallpaperModal = lazy(() =>
  import('../features/workspace/WallpaperModal').then((m) => ({ default: m.WallpaperModal }))
);
const FileManagerApp = lazy(() =>
  import('../features/apps/FileManagerApp').then((m) => ({ default: m.FileManagerApp }))
);
const AboutApp = lazy(() =>
  import('../features/apps/PortfolioApps').then((m) => ({ default: m.AboutApp }))
);
const ProjectsApp = lazy(() =>
  import('../features/apps/PortfolioApps').then((m) => ({ default: m.ProjectsApp }))
);
const ResumeApp = lazy(() =>
  import('../features/apps/PortfolioApps').then((m) => ({ default: m.ResumeApp }))
);
const ContactApp = lazy(() =>
  import('../features/apps/PortfolioApps').then((m) => ({ default: m.ContactApp }))
);
const SimplePortfolioView = lazy(() =>
  import('../features/landing/SimplePortfolioView').then((m) => ({ default: m.SimplePortfolioView }))
);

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

const STORAGE_KEYS = {
  theme: 'hypr_theme_v2',
  colorMode: 'hypr_color_mode',
  wallpaperUrl: 'hypr_wallpaper_url',
  showWidgets: 'hypr_show_widgets',
  volume: 'hypr_volume',
  isMuted: 'hypr_muted',
  track: 'hypr_music_track',
  workspace: 'hypr_workspace',
  windows: 'hypr_windows',
} as const;

function getModeFromPath(): 'desktop' | 'simple' {
  if (typeof window === 'undefined') return 'simple';
  const path = window.location.pathname.toLowerCase();
  return path.startsWith('/workspace') || path.startsWith('/hyprland') ? 'desktop' : 'simple';
}

export function App() {
  const [themeHistory, setThemeHistory] = useState<ThemePalette[]>(() => [
    readStorage<ThemePalette>(STORAGE_KEYS.theme, THEME_PALETTES[4]),
  ]);
  const theme = themeHistory[themeHistory.length - 1];

  const [activeWorkspace, setActiveWorkspace] = useState<number>(() => {
    const saved = readStorage<number>(STORAGE_KEYS.workspace, 2);
    return saved === 1 || saved === 3 ? saved : 2;
  });
  const [colorMode, setColorMode] = useState<'light' | 'dark'>(() =>
    readStorage<'light' | 'dark'>(STORAGE_KEYS.colorMode, 'dark')
  );
  const [showWidgets, setShowWidgets] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.showWidgets, true)
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [autoplayOnLoad, setAutoplayOnLoad] = useState(false);
  const [volume, setVolume] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.volume, 75)
  );
  const [isMuted, setIsMuted] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.isMuted, false)
  );
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [musicModalOpen, setMusicModalOpen] = useState(false);
  const [wallpaperModalOpen, setWallpaperModalOpen] = useState(false);
  const [customWallpaperUrl, setCustomWallpaperUrl] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.wallpaperUrl, null)
  );
  const [currentTrack, setCurrentTrack] = useState<MusicTrack | null>(() =>
    readStorage<MusicTrack | null>(STORAGE_KEYS.track, null)
  );
  const ytIframeRef = useRef<HTMLIFrameElement | null>(null);
  const shouldPlayRef = useRef(false);
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [mobileActiveApp, setMobileActiveApp] = useState<AppId | null>(null);
  const [contextMenuPos, setContextMenuPos] = useState<{ x: number; y: number } | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'simple'>(() => getModeFromPath());
  const [exitAnim, setExitAnim] = useState<{ active: boolean } | null>(null);
  const [focusHyprlandOnExit, setFocusHyprlandOnExit] = useState(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const [flashMsg, setFlashMsg] = useState<string | null>(null);

  const getDefaultWindows = useCallback((): WindowInstance[] => {
    const isSmall = typeof window !== 'undefined' && window.innerWidth < 900;
    return [
      {
        id: 'win-init-term',
        appId: 'terminal',
        title: APP_META.terminal.title,
        workspace: 2,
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
  }, []);

  const [windows, setWindows] = useState<WindowInstance[]>(() => {
    const saved = readStorage<WindowInstance[] | null>(STORAGE_KEYS.windows, null);
    if (Array.isArray(saved)) return saved;
    return getDefaultWindows();
  });
  const [showIntroLoader, setShowIntroLoader] = useState(true);
  const [konamiActive, setKonamiActive] = useState(false);
  const [topZ, setTopZ] = useState(() =>
    windows.reduce((max, w) => Math.max(max, w.zIndex), 30)
  );

  const handleKonamiTrigger = useCallback(() => {
    setKonamiActive(true);
    window.setTimeout(() => setKonamiActive(false), 3200);
  }, []);

  useKonamiCode(handleKonamiTrigger);

  // Sync CSS custom properties & persist active theme + color mode
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--ink', theme.swatches[0]);
    root.setProperty('--deep', theme.swatches[1]);
    root.setProperty('--mid', theme.swatches[2]);
    root.setProperty('--accent', theme.swatches[3]);
    root.setProperty('--surface', theme.swatches[4]);

    if (colorMode === 'light') {
      root.setProperty('--card', 'rgba(252, 252, 253, 0.86)');
      root.setProperty('--card-text', theme.swatches[0]);
      root.setProperty('--card-border', `color-mix(in srgb, ${theme.swatches[0]} 12%, transparent)`);
      root.setProperty('--card-muted', 'rgba(0, 0, 0, 0.05)');
      root.setProperty('--app-bg', '#F6F7F9');
      root.setProperty('--app-surface', '#FFFFFF');
    } else {
      root.setProperty('--card', `color-mix(in srgb, ${theme.swatches[0]} 82%, transparent)`);
      root.setProperty('--card-text', theme.swatches[4]);
      root.setProperty('--card-border', `color-mix(in srgb, ${theme.swatches[3]} 24%, transparent)`);
      root.setProperty('--card-muted', 'rgba(255, 255, 255, 0.08)');
      root.setProperty('--app-bg', `color-mix(in srgb, ${theme.swatches[0]} 94%, black)`);
      root.setProperty('--app-surface', `color-mix(in srgb, ${theme.swatches[1]} 45%, ${theme.swatches[0]})`);
    }

    writeStorage(STORAGE_KEYS.theme, theme);
    writeStorage(STORAGE_KEYS.colorMode, colorMode);
  }, [theme, colorMode]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.wallpaperUrl, customWallpaperUrl);
  }, [customWallpaperUrl]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.showWidgets, showWidgets);
  }, [showWidgets]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.volume, volume);
  }, [volume]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.isMuted, isMuted);
  }, [isMuted]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.track, currentTrack);
  }, [currentTrack]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.workspace, activeWorkspace);
  }, [activeWorkspace]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.windows, windows);
  }, [windows]);

  const sendYtCommand = useCallback((func: string, args: unknown[] = []) => {
    if (!ytIframeRef.current?.contentWindow) return;
    ytIframeRef.current.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*'
    );
  }, []);

  const handleTogglePlay = useCallback(() => {
    if (!currentTrack) {
      setMusicModalOpen(true);
      return;
    }
    setIsPlaying((prev) => {
      const next = !prev;
      shouldPlayRef.current = next;
      sendYtCommand(next ? 'playVideo' : 'pauseVideo');
      return next;
    });
  }, [currentTrack, sendYtCommand]);

  const handleVolumeChange = useCallback(
    (nextVol: number) => {
      const clamped = Math.max(0, Math.min(100, nextVol));
      setVolume(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
        sendYtCommand('unMute');
      }
      sendYtCommand('setVolume', [clamped]);
    },
    [isMuted, sendYtCommand]
  );

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      sendYtCommand(next ? 'mute' : 'unMute');
      if (!next) sendYtCommand('setVolume', [volume]);
      return next;
    });
  }, [volume, sendYtCommand]);

  const handleSelectTrack = useCallback((track: MusicTrack) => {
    shouldPlayRef.current = true;
    setAutoplayOnLoad(true);
    setCurrentTrack(track);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    setIsBuffering(true);
  }, []);

  const handleSeek = useCallback(
    (seconds: number) => {
      const clamped = Math.max(0, seconds);
      setCurrentTime(clamped);
      sendYtCommand('seekTo', [clamped, true]);
    },
    [sendYtCommand]
  );

  // Listen to YouTube IFrame API infoDelivery events (playerState, currentTime & duration)
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (typeof e.origin !== 'string' || !e.origin.includes('youtube.com')) return;
      try {
        const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        if (data?.event === 'infoDelivery' && data.info) {
          if (typeof data.info.playerState === 'number') {
            if (data.info.playerState === 1) {
              setIsBuffering(false);
              setIsPlaying(true);
            } else if (data.info.playerState === 2) {
              if (document.hidden && shouldPlayRef.current) {
                sendYtCommand('playVideo');
              } else {
                setIsBuffering(false);
                setIsPlaying(false);
              }
            } else if (data.info.playerState === 0) {
              setIsBuffering(false);
              setIsPlaying(false);
            } else if (data.info.playerState === 3) {
              setIsBuffering(true);
            }
          }
          if (typeof data.info.currentTime === 'number' && data.info.currentTime > 0) {
            setCurrentTime(data.info.currentTime);
          }
          if (typeof data.info.duration === 'number' && data.info.duration > 0) {
            setDuration(data.info.duration);
          }
        }
      } catch {
        // ignore non-JSON messages
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [sendYtCommand]);

  // Keep music playing across tab switches & register MediaSession
  useEffect(() => {
    const onVisibilityChange = () => {
      if (shouldPlayRef.current && currentTrack) {
        sendYtCommand('playVideo');
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [currentTrack, sendYtCommand]);

  useEffect(() => {
    if (!('mediaSession' in navigator) || !currentTrack) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentTrack.title,
        artist: currentTrack.author,
        artwork: currentTrack.thumbnail ? [{ src: currentTrack.thumbnail }] : [],
      });
      navigator.mediaSession.setActionHandler('play', () => {
        shouldPlayRef.current = true;
        sendYtCommand('playVideo');
        setIsPlaying(true);
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        shouldPlayRef.current = false;
        sendYtCommand('pauseVideo');
        setIsPlaying(false);
      });
    } catch {
      // ignore if MediaSession is unsupported
    }
  }, [currentTrack, sendYtCommand]);

  // Smooth local 1s tick fallback only after the track is actually playing
  useEffect(() => {
    if (!isPlaying || isBuffering || !currentTrack) return;
    const t = setInterval(() => {
      setCurrentTime((prev) => (duration > 0 ? Math.min(duration, prev + 1) : prev + 1));
    }, 1000);
    return () => clearInterval(t);
  }, [isPlaying, isBuffering, currentTrack, duration]);

  const handleSelectTheme = useCallback((next: ThemePalette) => {
    setThemeHistory((prev) =>
      prev[prev.length - 1].id === next.id ? prev : [...prev, next]
    );
  }, []);

  const handleSelectWallpaper = useCallback(
    async (imageUrl: string, label?: string) => {
      setCustomWallpaperUrl(imageUrl);
      try {
        const extracted = await extractPaletteFromImage(imageUrl, theme, label);
        handleSelectTheme(extracted);
      } catch {
        // Wallpaper still applies even if palette extraction fails
      }
    },
    [theme, handleSelectTheme]
  );

  const handleResetWallpaper = useCallback(() => {
    setCustomWallpaperUrl(null);
    handleSelectTheme(THEME_PALETTES[3]);
  }, [handleSelectTheme]);

  const handleSyncWallpaperPalette = useCallback(async () => {
    const src = customWallpaperUrl || defaultWallpaperImg;
    try {
      const extracted = await extractPaletteFromImage(src, theme, 'Wallpaper Sync');
      handleSelectTheme(extracted);
      setFlashMsg('Palette synced with active wallpaper');
      setTimeout(() => setFlashMsg(null), 1800);
    } catch {
      // ignore
    }
  }, [customWallpaperUrl, theme, handleSelectTheme]);

  useEffect(() => {
    const onPopState = () => {
      setViewMode(getModeFromPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleToggleColorMode = useCallback(() => {
    setColorMode((m) => (m === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleEnterOs = useCallback(() => {
    setExitAnim(null);
    setFocusHyprlandOnExit(false);
    if (window.location.pathname !== '/workspace') {
      window.history.pushState({}, '', '/workspace');
    }
    setViewMode('desktop');
  }, []);

  const handleSwitchSimpleMode = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }

    setFocusHyprlandOnExit(true);

    if (prefersReduced) {
      setViewMode('simple');
      return;
    }

    setExitAnim({ active: false });
    setViewMode('simple');

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setExitAnim((prev) => (prev ? { active: true } : null));
      });
    });

    window.setTimeout(() => {
      setExitAnim(null);
    }, 430);
  }, []);

  const handleResetSession = useCallback(() => {
    try {
      Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
      localStorage.removeItem('hypr_session_start');
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
      }
      setViewMode('simple');
      localStorage.removeItem('hypr_custom_uptime');
    } catch {
      // ignore
    }
    setThemeHistory([THEME_PALETTES[4]]);
    setColorMode('dark');
    setCustomWallpaperUrl(null);
    setCurrentTrack(null);
    setIsPlaying(false);
    setAutoplayOnLoad(false);
    setVolume(75);
    setIsMuted(false);
    setShowWidgets(true);
    setActiveWorkspace(2);
    setWindows(getDefaultWindows());
    setFlashMsg('Session reset to default');
    setTimeout(() => setFlashMsg(null), 2200);
  }, [getDefaultWindows]);

  const handleNextTheme = useCallback(() => {
    const idx = THEME_PALETTES.findIndex((t) => t.id === theme.id);
    const next = THEME_PALETTES[(idx + 1) % THEME_PALETTES.length];
    handleSelectTheme(next);
  }, [theme.id, handleSelectTheme]);

  const handleUndoTheme = useCallback(() => {
    setThemeHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const openApp = useCallback(
    (appId: AppId) => {
      const targetWorkspace = 2;
      if (activeWorkspace !== targetWorkspace) {
        setActiveWorkspace(targetWorkspace);
      }
      setTopZ((z) => z + 1);
      const nextZ = topZ + 1;

      setWindows((prev) => {
        const existing = prev.find(
          (w) => w.appId === appId && w.workspace === targetWorkspace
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
        const offset = (prev.filter((x) => x.workspace === targetWorkspace).length % 5) * 24;
        const x = isSmall
          ? 10
          : Math.max(268, Math.round((vw - w) / 2) + offset - 20);
        const y = Math.max(50, 62 + offset);

        const newWin: WindowInstance = {
          id: `win-${appId}-${Date.now()}`,
          appId,
          title: meta.title,
          workspace: targetWorkspace,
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

  // Global keyboard shortcuts (Ctrl+K launcher, Alt+1..2 workspace)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setLauncherOpen((o) => !o);
      } else if (e.altKey && (e.key === '1' || e.key === '2' || e.key === '3')) {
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

  const visibleWindows = windows.filter((w) => w.workspace === activeWorkspace);
  const highestZ = visibleWindows.reduce((m, w) => Math.max(m, w.zIndex), 0);
  const hasMaximizedWindow = visibleWindows.some((w) => w.isMaximized && !w.isMinimized);
  const [dockNearBottom, setDockNearBottom] = useState(false);

  useEffect(() => {
    if (!hasMaximizedWindow) return;
    const onMove = (e: MouseEvent) => {
      if (e.clientY >= window.innerHeight - 56) {
        setDockNearBottom(true);
      } else if (e.clientY < window.innerHeight - 116) {
        setDockNearBottom(false);
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [hasMaximizedWindow]);

  const isDockHidden = activeWorkspace !== 2 || (hasMaximizedWindow && !dockNearBottom);

  const dockItems: { id: AppId; label: string; icon: React.ReactNode }[] = [
    { id: 'terminal', label: 'Terminal', icon: <Terminal className="w-4 h-4" /> },
    { id: 'files', label: 'Files', icon: <FolderOpen className="w-4 h-4" /> },
    { id: 'about', label: 'About', icon: <User className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'resume', label: 'Resume', icon: <FileText className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> },
  ];

  const handleDesktopContextMenu = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('input, textarea')) return;
    e.preventDefault();
    setContextMenuPos({ x: e.clientX, y: e.clientY });
  }, []);

  return (
    <div
      onContextMenu={isMobile || viewMode === 'simple' ? undefined : handleDesktopContextMenu}
      className={`relative w-screen h-screen overflow-hidden${viewMode !== 'simple' ? ' hypr-section' : ''}`}
    >
      <WallpaperBackdrop theme={theme} wallpaperUrl={customWallpaperUrl} />

      {showIntroLoader && (
        <TerminalIntroLoader onDone={() => setShowIntroLoader(false)} />
      )}

      {viewMode === 'simple' ? (
        <Suspense fallback={<SimplePortfolioSkeleton colorMode={colorMode} />}>
          <SimplePortfolioView
            theme={theme}
            wallpaperUrl={customWallpaperUrl}
            colorMode={colorMode}
            isMobile={isMobile}
            focusHyprlandOnMount={focusHyprlandOnExit}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            isMuted={isMuted}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
            onOpenMusicModal={() => setMusicModalOpen(true)}
            onToggleColorMode={handleToggleColorMode}
            onSwitchToDesktop={handleEnterOs}
          />
        </Suspense>
      ) : isMobile ? (
        <Suspense fallback={<MobileShellSkeleton />}>
          <MobileShell
            theme={theme}
            wallpaperUrl={customWallpaperUrl}
            colorMode={colorMode}
            onToggleColorMode={() => setColorMode((m) => (m === 'dark' ? 'light' : 'dark'))}
            onSelectTheme={handleSelectTheme}
            onSyncWallpaperPalette={handleSyncWallpaperPalette}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            isMuted={isMuted}
            onTogglePlay={handleTogglePlay}
            onSeek={handleSeek}
            onToggleMute={handleToggleMute}
            onSelectTrack={handleSelectTrack}
            onOpenWallpaperModal={() => setWallpaperModalOpen(true)}
            onOpenLauncher={() => setLauncherOpen(true)}
            onSwitchSimpleMode={handleSwitchSimpleMode}
            onResetSession={handleResetSession}
            activeApp={mobileActiveApp}
            onOpenApp={(appId) => setMobileActiveApp(appId)}
            onCloseApp={() => setMobileActiveApp(null)}
          />
        </Suspense>
      ) : (
        <>
          <TopBar
            activeWorkspace={activeWorkspace}
            onSelectWorkspace={(ws) => setActiveWorkspace(ws === 1 || ws === 3 ? ws : 2)}
            onOpenApp={openApp}
            onOpenLauncher={() => setLauncherOpen(true)}
            theme={theme}
            colorMode={colorMode}
            onToggleColorMode={() => setColorMode((m) => (m === 'dark' ? 'light' : 'dark'))}
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
            volume={volume}
            isMuted={isMuted}
            onVolumeChange={handleVolumeChange}
            onToggleMute={handleToggleMute}
            currentTrack={currentTrack}
            onOpenMusicModal={() => setMusicModalOpen(true)}
            showWidgets={showWidgets}
            onToggleWidgets={() => setShowWidgets((s) => !s)}
            onOpenWallpaperModal={() => setWallpaperModalOpen(true)}
            onSwitchSimpleMode={handleSwitchSimpleMode}
            onResetSession={handleResetSession}
          />

      {/* Workspace 1: DevOps & AI Lab (journalctl + k9s + nano yaml) */}
      <div
        className={`fixed inset-0 z-20 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          activeWorkspace === 1 ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          transform: activeWorkspace === 1 ? 'translate3d(0, 0, 0)' : 'translate3d(-100%, 0, 0)',
        }}
      >
        <DevopsAiWorkspace theme={theme} />
      </div>

      {/* Workspace 2: Desktop Widgets & Windows (Center Homepage) */}
      <div
        className={`fixed inset-0 z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          activeWorkspace === 2 ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          transform:
            activeWorkspace === 2
              ? 'translate3d(0, 0, 0)'
              : activeWorkspace < 2
                ? 'translate3d(100%, 0, 0)'
                : 'translate3d(-100%, 0, 0)',
        }}
      >
        {showWidgets && (
          <DesktopWidgets
            theme={theme}
            wallpaperUrl={customWallpaperUrl}
            onSelectTheme={handleSelectTheme}
            onUndoTheme={handleUndoTheme}
            canUndoTheme={themeHistory.length > 1}
            onOpenApp={openApp}
            onSyncWallpaperPalette={handleSyncWallpaperPalette}
          />
        )}

        {/* Windows Layer (Workspace 2) */}
        {windows
          .filter((w) => w.workspace === 2)
          .map((win) => (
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
              onResize={(width, height) =>
                setWindows((prev) =>
                  prev.map((w) => (w.id === win.id ? { ...w, width, height } : w))
                )
              }
            >
              <Suspense fallback={<HyprWindowSkeleton appId={win.appId} />}>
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
                  <AboutApp theme={theme} wallpaperUrl={customWallpaperUrl} onOpenApp={openApp} />
                )}
                {win.appId === 'projects' && (
                  <ProjectsApp theme={theme} isMaximized={win.isMaximized} />
                )}
                {win.appId === 'resume' && <ResumeApp theme={theme} />}
                {win.appId === 'contact' && <ContactApp theme={theme} />}
              </Suspense>
            </HyprWindow>
          ))}
      </div>

      {/* Workspace 3: Full Terminal Rice (btop + cmatrix + cava) */}
      <div
        className={`fixed inset-0 z-20 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          activeWorkspace === 3 ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{
          transform: activeWorkspace === 3 ? 'translate3d(0, 0, 0)' : 'translate3d(100%, 0, 0)',
        }}
      >
        <TerminalRiceWorkspace theme={theme} isPlaying={isPlaying} />
      </div>

      {/* Floating Hyprland Dock (Bottom Center — auto-hides when maximized, reveals on bottom mouse hover) */}
      <div
        className={`fixed left-1/2 -translate-x-1/2 z-[60] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(max-height:740px)]:scale-90 origin-bottom ${
          hasMaximizedWindow || activeWorkspace !== 2
            ? 'bottom-3'
            : 'bottom-14 [@media(max-height:740px)]:bottom-10'
        } ${
          isDockHidden ? 'translate-y-24 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
        }`}
      >
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl backdrop-blur-xl saturate-150 border ${
            colorMode === 'light'
              ? 'border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.12)]'
              : 'border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.35)]'
          }`}
          style={{
            backgroundColor:
              colorMode === 'light'
                ? 'rgba(252, 252, 253, 0.86)'
                : `color-mix(in srgb, ${theme.swatches[0]} 80%, transparent)`,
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

          <div
            className={`w-px h-5 mx-0.5 ${
              colorMode === 'light' ? 'bg-black/15' : 'bg-white/20'
            }`}
          />

          {dockItems.map((item) => {
            const openWin = visibleWindows.find((w) => w.appId === item.id);
            return (
              <button
                key={item.id}
                onClick={() => openApp(item.id)}
                title={item.label}
                className={`relative flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold transition hover:scale-105 cursor-pointer ${
                  colorMode === 'light' ? 'hover:bg-black/5' : 'hover:bg-white/15'
                }`}
                style={{ color: colorMode === 'light' ? theme.swatches[0] : theme.swatches[4] }}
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

          {/* Shutdown / Back to Landing Page */}
          <div
            className={`w-px h-5 mx-0.5 ${
              colorMode === 'light' ? 'bg-black/15' : 'bg-white/15'
            }`}
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={handleSwitchSimpleMode}
            title="Shutdown / Back to Landing Page"
            aria-label="Shutdown and return to landing page"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 hover:bg-rose-500/20 cursor-pointer ${
              colorMode === 'light'
                ? 'text-rose-600 hover:text-rose-700'
                : 'text-rose-300 hover:text-rose-200'
            }`}
          >
            <Power className="w-4 h-4" />
            <span className="hidden lg:inline">Exit</span>
          </button>
        </div>
      </div>

      {activeWorkspace === 2 && (
        <CavaVisualizer theme={theme} isPlaying={isPlaying} currentTrack={currentTrack} />
      )}
        </>
      )}

      <Suspense fallback={<ModalOverlaySkeleton />}>
        {musicModalOpen && (
          <MusicModal
            isOpen={musicModalOpen}
            onClose={() => setMusicModalOpen(false)}
            theme={theme}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            onSeek={handleSeek}
            volume={volume}
            isMuted={isMuted}
            onVolumeChange={handleVolumeChange}
            onToggleMute={handleToggleMute}
            onSelectTrack={handleSelectTrack}
            onTogglePlay={handleTogglePlay}
          />
        )}

        {wallpaperModalOpen && (
          <WallpaperModal
            isOpen={wallpaperModalOpen}
            onClose={() => setWallpaperModalOpen(false)}
            theme={theme}
            onSelectWallpaper={handleSelectWallpaper}
            onResetWallpaper={handleResetWallpaper}
            hasCustomWallpaper={Boolean(customWallpaperUrl)}
          />
        )}
      </Suspense>

      {currentTrack && (
        <iframe
          ref={ytIframeRef}
          key={currentTrack.videoId}
          src={`https://www.youtube.com/embed/${currentTrack.videoId}?autoplay=${autoplayOnLoad ? 1 : 0}&enablejsapi=1&loop=1&playlist=${currentTrack.videoId}`}
          title={currentTrack.title}
          allow="autoplay; encrypted-media"
          onLoad={() => {
            ytIframeRef.current?.contentWindow?.postMessage(
              JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }),
              '*'
            );
            sendYtCommand('setVolume', [volume]);
            if (isMuted) sendYtCommand('mute');
          }}
          className="fixed -left-[9999px] -top-[9999px] w-1 h-1 opacity-0 pointer-events-none"
        />
      )}

      <Suspense fallback={<ModalOverlaySkeleton />}>
        {launcherOpen && (
          <AppLauncher
            isOpen={launcherOpen}
            onClose={() => setLauncherOpen(false)}
            onOpenApp={(appId) => {
              if (isMobile) setMobileActiveApp(appId);
              else openApp(appId);
            }}
            onSelectTheme={handleSelectTheme}
            theme={theme}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {!isMobile && contextMenuPos && (
          <ContextMenu
            position={contextMenuPos}
            onClose={() => setContextMenuPos(null)}
            theme={theme}
            showWidgets={showWidgets}
            onOpenApp={openApp}
            onOpenLauncher={() => setLauncherOpen(true)}
            onOpenMusicModal={() => setMusicModalOpen(true)}
            onToggleWidgets={() => setShowWidgets((s) => !s)}
            onNextTheme={handleNextTheme}
            onResetSession={handleResetSession}
          />
        )}
      </Suspense>

      {/* Hyprshot Toast */}
      {flashMsg && (
        <div
          className="fixed top-12 left-1/2 -translate-x-1/2 z-[120] rice-card px-4 py-2 text-xs font-extrabold"
          style={{ color: theme.swatches[0] }}
        >
          {flashMsg}
        </div>
      )}

      {/* Konami Code Rice Overdrive Achievement + Scanline Overlay */}
      {konamiActive && (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-[190] pointer-events-none opacity-25"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(0,0,0,0.45) 0px, rgba(0,0,0,0.45) 1px, transparent 1px, transparent 3px)',
            }}
          />
          <div
            role="status"
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[195] rounded-2xl px-6 py-4 border shadow-2xl backdrop-blur-2xl text-center hypr-window-enter bg-[#09090B]/95 text-[#FAFAFA] border-white/20"
          >
            <p className="font-mono-code text-[10px] uppercase tracking-widest text-emerald-400">
              Achievement Unlocked
            </p>
            <p className="font-display text-lg font-extrabold mt-1">Hyprland Rice Overdrive</p>
            <p className="font-mono-code text-[11px] text-white/65 mt-1">
              $ sudo pacman -Syu --rice-overdrive
            </p>
          </div>
        </>
      )}

      {/* Smooth Shutdown / Collapse Transition Overlay back to Landing Page */}
      {exitAnim && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] overflow-hidden pointer-events-none"
          style={{
            backgroundColor: colorMode === 'light' ? '#F6F7F9' : theme.swatches[0],
            transform: exitAnim.active ? 'scale(0.78)' : 'scale(1)',
            borderRadius: exitAnim.active ? 24 : 0,
            opacity: exitAnim.active ? 0 : 1,
            transition:
              'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), border-radius 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 380ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <img
            src={customWallpaperUrl || defaultWallpaperImg}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center blur-[6px]"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 55% 40%, transparent 20%, ${theme.swatches[0]}99 100%)`,
            }}
          />
        </div>
      )}
    </div>
  );
}

export default App;
