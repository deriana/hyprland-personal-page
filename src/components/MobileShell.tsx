import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  CloudDrizzle,
  CloudLightning,
  CloudRain,
  CloudSun,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Loader2,
  Mail,
  MapPin,
  Moon,
  Music,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Search,
  Shuffle,
  Sun,
  Terminal,
  User,
} from 'lucide-react';
import avatarImg from '../assets/avatar.jpg';
import profileBanner from '../assets/profile-banner.png';
import { PROFILE } from '../data/portfolio';
import { THEME_PALETTES, type ThemePalette } from '../data/themes';
import type { AppId } from '../types/window';
import type { MusicTrack } from './MusicModal';
import { FileManagerApp } from './apps/FileManagerApp';
import {
  AboutApp,
  ContactApp,
  ProjectsApp,
  ResumeApp,
} from './apps/PortfolioApps';
import { TerminalApp } from './apps/TerminalApp';

interface MobileShellProps {
  theme: ThemePalette;
  colorMode: 'light' | 'dark';
  onToggleColorMode: () => void;
  onSelectTheme: (theme: ThemePalette) => void;
  onSyncWallpaperPalette: () => void;
  currentTrack: MusicTrack | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onOpenMusicModal: () => void;
  onOpenWallpaperModal: () => void;
  onOpenLauncher: () => void;
  onResetSession: () => void;
  activeApp: AppId | null;
  onOpenApp: (appId: AppId) => void;
  onCloseApp: () => void;
}

interface MobileWeather {
  temp: number;
  label: string;
  code: number;
  city: string;
}

function describeWeather(code: number): string {
  if (code === 0) return 'Clear';
  if (code <= 3) return 'Cloudy';
  if (code <= 48) return 'Foggy';
  if (code <= 57) return 'Drizzle';
  if (code <= 67 || (code >= 80 && code <= 82)) return 'Rain';
  if (code >= 95) return 'Storm';
  return 'Cloudy';
}

function MobileWeatherIcon({ code, className }: { code: number; className?: string }) {
  if (code === 0) return <Sun className={className} />;
  if (code <= 3) return <CloudSun className={className} />;
  if (code <= 57) return <CloudDrizzle className={className} />;
  if (code >= 95) return <CloudLightning className={className} />;
  return <CloudRain className={className} />;
}

const APP_TITLES: Record<AppId, string> = {
  about: 'About Me',
  projects: 'Projects',
  files: 'Files',
  terminal: 'Terminal',
  resume: 'Resume',
  contact: 'Contact',
};

export const MobileShell: React.FC<MobileShellProps> = ({
  theme,
  colorMode,
  onToggleColorMode,
  onSelectTheme,
  onSyncWallpaperPalette,
  currentTrack,
  isPlaying,
  onTogglePlay,
  onOpenMusicModal,
  onOpenWallpaperModal,
  onOpenLauncher,
  onResetSession,
  activeApp,
  onOpenApp,
  onCloseApp,
}) => {
  const [now, setNow] = useState(() => new Date());
  const [weather, setWeather] = useState<MobileWeather | null>(null);
  const [wxLoading, setWxLoading] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(t);
  }, []);

  const fetchWeather = (lat: number, lon: number) => {
    setWxLoading(true);
    Promise.all([
      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=auto`
      ).then((r) => r.json()),
      fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
      )
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ])
      .then(([wx, geo]) => {
        const temp = Math.round(wx.current?.temperature_2m ?? 28);
        const code = Number(wx.current?.weather_code ?? 1);
        const city =
          geo?.city || geo?.locality || geo?.principalSubdivision || 'Local';
        setWeather({ temp, label: describeWeather(code), code, city });
      })
      .catch(() => {})
      .finally(() => setWxLoading(false));
  };

  const requestWeather = () => {
    if (!navigator.geolocation) return;
    setWxLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
      () => setWxLoading(false),
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  useEffect(() => {
    if (navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((res) => {
          if (res.state === 'granted') requestWeather();
        })
        .catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const handleShuffleTheme = () => {
    const others = THEME_PALETTES.filter((t) => t.id !== theme.id);
    const next = others[Math.floor(Math.random() * others.length)] || THEME_PALETTES[0];
    onSelectTheme(next);
  };

  const appGrid: { id: AppId; label: string; icon: React.ReactNode; accent?: boolean }[] = [
    { id: 'about', label: 'About', icon: <User className="w-6 h-6" />, accent: true },
    { id: 'projects', label: 'Projects', icon: <Briefcase className="w-6 h-6" /> },
    { id: 'files', label: 'Files', icon: <FolderOpen className="w-6 h-6" /> },
    { id: 'terminal', label: 'Terminal', icon: <Terminal className="w-6 h-6" /> },
    { id: 'resume', label: 'Resume', icon: <FileText className="w-6 h-6" /> },
    { id: 'contact', label: 'Contact', icon: <Mail className="w-6 h-6" /> },
  ];

  return (
    <div className="fixed inset-0 z-20 flex flex-col">
      {/* Smartphone Top Status Bar */}
      <header
        className="h-11 px-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs font-bold backdrop-blur-md shrink-0 z-50"
        style={{
          backgroundColor:
            colorMode === 'light'
              ? 'rgba(252, 252, 253, 0.78)'
              : `color-mix(in srgb, ${theme.swatches[0]} 75%, transparent)`,
          color: colorMode === 'light' ? theme.swatches[0] : theme.swatches[4],
        }}
      >
        <span className="font-mono-code text-xs font-extrabold justify-self-start">{timeStr}</span>

        {/* Dynamic Island Music Pill */}
        <button
          onClick={onOpenMusicModal}
          className="justify-self-center flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] max-w-[155px] transition active:scale-95"
          style={{
            backgroundColor: theme.swatches[0],
            color: theme.swatches[4],
          }}
        >
          <Music
            className={`w-3 h-3 shrink-0 ${isPlaying && currentTrack ? 'animate-pulse' : ''}`}
            style={{ color: theme.swatches[3] }}
          />
          <span className="truncate">
            {currentTrack ? currentTrack.title : 'Music'}
          </span>
        </button>

        <div className="justify-self-end flex items-center gap-1">
          <button
            onClick={onOpenWallpaperModal}
            className="p-1.5 rounded-full hover:bg-black/10 transition"
            title="Wallpaper"
          >
            <ImageIcon className="w-4 h-4" />
          </button>
          <button
            onClick={onToggleColorMode}
            className="p-1.5 rounded-full hover:bg-black/10 transition"
            title="Toggle Light / Dark"
          >
            {colorMode === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={onOpenLauncher}
            className="p-1.5 rounded-full hover:bg-black/10 transition"
            title="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Home Screen */}
      <main className="flex-1 overflow-y-auto hypr-scroll px-4 pt-4 pb-8 space-y-4">
        {/* Hero Clock */}
        <div className="text-center py-2 select-none">
          <div
            className="text-5xl font-black tracking-tight tabular-nums leading-none"
            style={{
              color: theme.swatches[4],
              textShadow: `0 4px 20px ${theme.swatches[0]}`,
            }}
          >
            {timeStr}
          </div>
          <div
            className="inline-block mt-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold backdrop-blur-md"
            style={{
              backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 65%, transparent)`,
              color: theme.swatches[4],
            }}
          >
            {dateStr}
          </div>
        </div>

        {/* Profile Card */}
        <div
          onClick={() => onOpenApp('about')}
          className="rice-card overflow-hidden cursor-pointer active:scale-[0.99] transition"
        >
          <div className="h-20 relative overflow-hidden">
            <img
              src={profileBanner}
              alt="Profile banner"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${theme.swatches[0]}cc 0%, transparent 65%)`,
              }}
            />
          </div>
          <div className="px-3.5 pb-3.5 -mt-8 relative flex items-end justify-between gap-3">
            <div className="flex items-end gap-3 min-w-0">
              <div className="relative shrink-0">
                <img
                  src={avatarImg}
                  alt={PROFILE.fullName}
                  className="w-14 h-14 rounded-2xl border-2 object-cover shadow-md"
                  style={{ borderColor: theme.swatches[3] }}
                />
                <span
                  className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2"
                  style={{ borderColor: 'var(--card)' }}
                />
              </div>
              <div className="pt-7 min-w-0">
                <h2 className="text-sm font-black truncate">{PROFILE.fullName}</h2>
                <p className="text-[11px] opacity-75 truncate">{PROFILE.role}</p>
              </div>
            </div>
            <span
              className="text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0"
              style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
            >
              About →
            </span>
          </div>
        </div>

        {/* 2-Column Widgets: Music + Weather */}
        <div className="grid grid-cols-2 gap-3">
          {/* Music Widget */}
          <div
            onClick={onOpenMusicModal}
            className="rice-card p-3 flex flex-col justify-between gap-2 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-65">
                Music
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onTogglePlay();
                }}
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div>
              <p className="text-xs font-extrabold truncate">
                {currentTrack ? currentTrack.title : 'Select Music'}
              </p>
              <p className="text-[10px] opacity-65 truncate">
                {currentTrack ? currentTrack.author : 'Tap to search'}
              </p>
            </div>
          </div>

          {/* Weather Widget */}
          <div
            onClick={requestWeather}
            className="rice-card p-3 flex flex-col justify-between gap-2 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-65">
                {weather ? weather.label : 'Weather'}
              </span>
              {wxLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" style={{ color: theme.swatches[3] }} />
              ) : (
                <MobileWeatherIcon
                  code={weather?.code ?? 1}
                  className="w-4 h-4"
                />
              )}
            </div>
            <div>
              <div className="text-lg font-black leading-none">
                {weather ? `${weather.temp}°C` : '--°C'}
              </div>
              <p className="text-[10px] opacity-70 truncate mt-1 flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5 shrink-0" />
                {weather ? weather.city : 'Enable location'}
              </p>
            </div>
          </div>
        </div>

        {/* Social Links Row */}
        <div className="rice-card p-2.5 grid grid-cols-4 gap-2 text-center">
          {[
            { label: 'GitHub', href: `https://${PROFILE.github}` },
            { label: 'Instagram', href: `https://${PROFILE.instagram}` },
            { label: 'LinkedIn', href: `https://${PROFILE.linkedin}` },
            { label: 'HF', href: `https://${PROFILE.huggingface}` },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 rounded-xl text-[11px] font-extrabold transition active:scale-95"
              style={{ backgroundColor: 'var(--card-muted)' }}
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* App Icon Grid (Smartphone Launcher Style) */}
        <div className="grid grid-cols-3 gap-3 pt-1">
          {appGrid.map((app) => (
            <button
              key={app.id}
              onClick={() => onOpenApp(app.id)}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition cursor-pointer"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-md"
                style={{
                  backgroundColor: app.accent ? theme.swatches[3] : 'var(--card)',
                  color: app.accent ? theme.swatches[0] : 'var(--card-text)',
                }}
              >
                {app.icon}
              </div>
              <span
                className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 55%, transparent)`,
                  color: theme.swatches[4],
                }}
              >
                {app.label}
              </span>
            </button>
          ))}
        </div>

        {/* Compact Palette & Reset Row */}
        <div className="rice-card p-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Palette className="w-4 h-4 shrink-0" style={{ color: theme.swatches[3] }} />
            <div className="flex gap-1">
              {theme.swatches.map((hex) => (
                <span
                  key={hex}
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={onSyncWallpaperPalette}
              className="px-2.5 py-1 rounded-full text-[10px] font-extrabold"
              style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
            >
              Sync
            </button>
            <button
              onClick={handleShuffleTheme}
              className="p-1.5 rounded-full"
              style={{ backgroundColor: 'var(--card-muted)' }}
              title="Shuffle Theme"
            >
              <Shuffle className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onResetSession}
              className="p-1.5 rounded-full text-rose-400"
              style={{ backgroundColor: 'var(--card-muted)' }}
              title="Reset Session"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Fullscreen App Sheet */}
      {activeApp && (
        <div
          className="fixed inset-x-0 top-11 bottom-0 z-40 flex flex-col hypr-window-enter"
          style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
        >
          {/* App Navigation Bar */}
          <div
            className="h-11 px-3 flex items-center justify-between border-b shrink-0"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--card-border)',
            }}
          >
            <button
              onClick={onCloseApp}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold"
              style={{ backgroundColor: 'var(--card-muted)' }}
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Home
            </button>
            <span className="text-xs font-black">{APP_TITLES[activeApp]}</span>
            <div className="w-14" />
          </div>

          {/* App Content */}
          <div className="flex-1 min-h-0 overflow-hidden">
            {activeApp === 'about' && (
              <AboutApp theme={theme} onOpenApp={onOpenApp} />
            )}
            {activeApp === 'projects' && (
              <ProjectsApp theme={theme} isMaximized={false} />
            )}
            {activeApp === 'files' && (
              <FileManagerApp theme={theme} onOpenApp={onOpenApp} />
            )}
            {activeApp === 'terminal' && (
              <TerminalApp
                theme={theme}
                onOpenApp={onOpenApp}
                onSelectWorkspace={() => {}}
                onSelectTheme={onSelectTheme}
              />
            )}
            {activeApp === 'resume' && <ResumeApp theme={theme} />}
            {activeApp === 'contact' && <ContactApp theme={theme} />}
          </div>

          {/* Bottom Phone Home Gesture Bar */}
          <div
            onClick={onCloseApp}
            className="h-6 flex items-center justify-center shrink-0 cursor-pointer"
            style={{ backgroundColor: 'var(--app-surface)' }}
            title="Tap to return Home"
          >
            <span
              className="w-28 h-1 rounded-full opacity-40"
              style={{ backgroundColor: 'var(--card-text)' }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
