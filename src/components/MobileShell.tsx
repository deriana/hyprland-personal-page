import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CloudDrizzle,
  CloudLightning,
  CloudRain,
  CloudSun,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Images,
  LayoutList,
  Loader2,
  Mail,
  MapPin,
  Moon,
  Music,
  Palette,
  Pause,
  Play,
  Power,
  RotateCcw,
  Search,
  Shuffle,
  Sun,
  Terminal,
  User,
} from 'lucide-react';
import avatarImg from '../assets/avatar.jpg';
import profileBanner from '../assets/profile-banner.jpg';
import { PROFILE } from '../data/portfolio';
import { THEME_PALETTES, type ThemePalette } from '../data/themes';
import type { AppId } from '../types/window';
import type { MusicTrack } from './MusicModal';
import {
  AboutApp,
  ContactApp,
  ResumeApp,
} from './apps/PortfolioApps';
import { TerminalApp } from './apps/TerminalApp';
import { DynamicIslandMusic } from './mobile/DynamicIslandMusic';
import { MobileFilesApp } from './mobile/MobileFilesApp';
import { MobileProjectsGallery } from './mobile/MobileProjectsGallery';

interface MobileShellProps {
  theme: ThemePalette;
  colorMode: 'light' | 'dark';
  onToggleColorMode: () => void;
  onSelectTheme: (theme: ThemePalette) => void;
  onSyncWallpaperPalette: () => void;
  currentTrack: MusicTrack | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isMuted: boolean;
  onTogglePlay: () => void;
  onSeek: (seconds: number) => void;
  onToggleMute: () => void;
  onSelectTrack: (track: MusicTrack) => void;
  onOpenWallpaperModal: () => void;
  onOpenLauncher: () => void;
  onSwitchSimpleMode: () => void;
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
  projects: 'Projects Gallery',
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
  currentTime,
  duration,
  isMuted,
  onTogglePlay,
  onSeek,
  onToggleMute,
  onSelectTrack,
  onOpenWallpaperModal,
  onOpenLauncher,
  onSwitchSimpleMode,
  onResetSession,
  activeApp,
  onOpenApp,
  onCloseApp,
}) => {
  const [now, setNow] = useState(() => new Date());
  const [weather, setWeather] = useState<MobileWeather | null>(null);
  const [wxLoading, setWxLoading] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);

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
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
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

  const homeApps: { label: string; icon: React.ReactNode; onClick: () => void; accent?: boolean }[] = [
    { label: 'Resume', icon: <FileText className="w-6 h-6" />, onClick: () => onOpenApp('resume') },
    { label: 'Contact', icon: <Mail className="w-6 h-6" />, onClick: () => onOpenApp('contact') },
    { label: 'Wallpaper', icon: <ImageIcon className="w-6 h-6" />, onClick: onOpenWallpaperModal },
    { label: 'Music', icon: <Music className="w-6 h-6" />, onClick: () => setIslandExpanded(true), accent: true },
  ];

  const dockApps: { id: AppId; label: string; icon: React.ReactNode; accent?: boolean }[] = [
    { id: 'about', label: 'About', icon: <User className="w-6 h-6" />, accent: true },
    { id: 'projects', label: 'Projects', icon: <Images className="w-6 h-6" /> },
    { id: 'files', label: 'Files', icon: <FolderOpen className="w-6 h-6" /> },
    { id: 'terminal', label: 'Terminal', icon: <Terminal className="w-6 h-6" /> },
  ];

  return (
    <div className="fixed inset-0 z-20 flex flex-col">
      {/* Smartphone Top Status Bar */}
      <header
        className="h-14 px-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-sm font-bold shrink-0 z-50 transition-colors"
        style={{
          backgroundColor: activeApp ? 'var(--app-surface)' : 'transparent',
          color: activeApp ? 'var(--card-text)' : '#ffffff',
          textShadow: activeApp ? undefined : '0 1px 6px rgba(0, 0, 0, 0.75)',
        }}
      >
        <span className="font-mono-code text-xs sm:text-sm font-extrabold justify-self-start whitespace-nowrap">
          {timeStr}
        </span>

        {/* Real Dynamic Island Music Pill + Seamless Expanded Player */}
        <DynamicIslandMusic
          theme={theme}
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          isMuted={isMuted}
          expanded={islandExpanded}
          onExpandChange={setIslandExpanded}
          onTogglePlay={onTogglePlay}
          onSeek={onSeek}
          onToggleMute={onToggleMute}
          onSelectTrack={onSelectTrack}
        />

        <div className="justify-self-end flex items-center gap-0.5">
          <button
            onClick={onOpenWallpaperModal}
            className="p-2 rounded-full hover:bg-black/10 transition"
            title="Wallpaper"
          >
            <ImageIcon className="w-[18px] h-[18px]" />
          </button>
          <button
            onClick={onToggleColorMode}
            className="p-2 rounded-full hover:bg-black/10 transition"
            title="Toggle Light / Dark"
          >
            {colorMode === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" />
            ) : (
              <Moon className="w-[18px] h-[18px]" />
            )}
          </button>
          <button
            onClick={onOpenLauncher}
            className="p-2 rounded-full hover:bg-black/10 transition"
            title="Search"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>
          <button
            onClick={onSwitchSimpleMode}
            className="p-2 rounded-full hover:bg-black/10 transition text-rose-400 hover:text-rose-300"
            title="Exit Hyprland OS"
            aria-label="Exit Hyprland OS"
          >
            <Power className="w-[18px] h-[18px]" />
          </button>
        </div>
      </header>

      {/* Mobile Home Screen */}
      <main className="flex-1 overflow-y-auto hypr-scroll px-4 pt-3 pb-28 space-y-3.5">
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
          <div className="h-36 relative overflow-hidden">
            <img
              src={profileBanner}
              alt="Profile banner"
              className="w-full h-full object-cover object-center"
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
          {(() => {
            const musicThumb = currentTrack
              ? currentTrack.thumbnail ||
                (currentTrack.videoId
                  ? `https://i.ytimg.com/vi/${currentTrack.videoId}/hqdefault.jpg`
                  : '')
              : '';
            return (
              <div
                onClick={() => setIslandExpanded(true)}
                className="rice-card relative overflow-hidden p-3 flex flex-col justify-between gap-2 cursor-pointer"
                style={musicThumb ? { color: '#ffffff' } : undefined}
              >
                {musicThumb && (
                  <>
                    <img
                      src={musicThumb}
                      alt={currentTrack?.title || 'Music cover'}
                      className="absolute inset-0 w-full h-full object-cover scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to top, ${theme.swatches[0]}eb 15%, ${theme.swatches[0]}99 65%, ${theme.swatches[0]}73 100%)`,
                      }}
                    />
                  </>
                )}
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider ${
                      musicThumb ? 'text-white/85' : 'opacity-65'
                    }`}
                  >
                    <Music
                      className={`w-3 h-3 shrink-0 ${isPlaying && currentTrack ? 'animate-pulse' : ''}`}
                      style={{ color: theme.swatches[3] }}
                    />
                    Music
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onTogglePlay();
                    }}
                    className="w-7 h-7 rounded-full flex items-center justify-center shadow-md"
                    style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <div className="relative z-10">
                  <p className="text-xs font-extrabold truncate">
                    {currentTrack ? currentTrack.title : 'Select Music'}
                  </p>
                  <p className={`text-[10px] truncate ${musicThumb ? 'text-white/75' : 'opacity-65'}`}>
                    {currentTrack ? currentTrack.author : 'Tap to search'}
                  </p>
                </div>
              </div>
            );
          })()}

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
            {
              label: 'GitHub',
              href: `https://${PROFILE.github}`,
              icon: (
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              ),
            },
            {
              label: 'Instagram',
              href: `https://${PROFILE.instagram}`,
              icon: (
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              ),
            },
            {
              label: 'LinkedIn',
              href: `https://${PROFILE.linkedin}`,
              icon: (
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              ),
            },
            {
              label: 'Hugging Face',
              href: `https://${PROFILE.huggingface}`,
              icon: (
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="9" cy="10" r="1" className="fill-current" />
                  <circle cx="15" cy="10" r="1" className="fill-current" />
                  <path d="M8.5 14.2c1 1.3 2.2 1.8 3.5 1.8s2.5-.5 3.5-1.8" />
                </svg>
              ),
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="py-2.5 rounded-xl flex items-center justify-center transition active:scale-95"
              style={{ backgroundColor: 'var(--card-muted)' }}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* App Icon Grid (Smartphone Launcher Style) */}
        <div className="grid grid-cols-4 gap-2.5 pt-1">
          {homeApps.map((app) => (
            <button
              key={app.label}
              onClick={app.onClick}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition cursor-pointer"
            >
              <div
                className="w-14 h-14 rounded-[18px] flex items-center justify-center shadow-lg backdrop-blur-md"
                style={{
                  backgroundColor: app.accent ? theme.swatches[3] : 'var(--card)',
                  color: app.accent ? theme.swatches[0] : 'var(--card-text)',
                }}
              >
                {app.icon}
              </div>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full"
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
              onClick={onSwitchSimpleMode}
              className="px-2.5 py-1 rounded-full text-[10px] font-extrabold inline-flex items-center gap-1"
              style={{ backgroundColor: 'var(--card-muted)' }}
              title="Simple Portfolio Mode"
            >
              <LayoutList className="w-3 h-3" style={{ color: theme.swatches[3] }} />
              Simple
            </button>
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

      {/* Smartphone Floating Bottom Dock */}
      {!activeApp && (
        <div className="fixed inset-x-0 bottom-3 px-4 z-30 pointer-events-none">
          <div
            className="pointer-events-auto mx-auto max-w-sm rounded-3xl px-3 py-2.5 grid grid-cols-4 gap-2 backdrop-blur-xl border shadow-2xl"
            style={{
              backgroundColor:
                colorMode === 'light'
                  ? 'rgba(255, 255, 255, 0.72)'
                  : `color-mix(in srgb, ${theme.swatches[0]} 78%, transparent)`,
              borderColor: 'var(--card-border)',
            }}
          >
            {dockApps.map((app) => (
              <button
                key={app.id}
                onClick={() => onOpenApp(app.id)}
                className="flex flex-col items-center gap-1 active:scale-90 transition cursor-pointer"
              >
                <div
                  className="w-12 h-12 rounded-[16px] flex items-center justify-center shadow-md"
                  style={{
                    backgroundColor: app.accent ? theme.swatches[3] : 'var(--card)',
                    color: app.accent ? theme.swatches[0] : 'var(--card-text)',
                  }}
                >
                  {app.icon}
                </div>
                <span
                  className="text-[10px] font-bold leading-none"
                  style={{
                    color: colorMode === 'light' ? theme.swatches[0] : theme.swatches[4],
                  }}
                >
                  {app.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Fullscreen App Sheet */}
      {activeApp && (
        <div
          className="fixed inset-x-0 top-14 bottom-0 z-40 flex flex-col hypr-window-enter"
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
              <MobileProjectsGallery theme={theme} />
            )}
            {activeApp === 'files' && (
              <MobileFilesApp theme={theme} onOpenApp={onOpenApp} />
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
