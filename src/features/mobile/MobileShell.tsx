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
import { SocialIcon } from '../../shared/components/BrandIcon';
import { pickRandomAzuki } from '../landing/data/landingData';
import avatarImg from '../../assets/avatar.webp';
import profileBanner from '../../assets/profile-banner.webp';
import { PROFILE } from '../../data/portfolio';
import { THEME_PALETTES, type ThemePalette } from '../../data/themes';
import { useWeather } from '../../shared/hooks/useWeather';
import type { AppId } from '../../types/window';
import type { MusicTrack } from '../workspace/MusicModal';
import {
  AboutApp,
  ContactApp,
  ResumeApp,
} from '../apps/PortfolioApps';
import { TerminalApp } from '../apps/TerminalApp';
import { DynamicIslandMusic } from './DynamicIslandMusic';
import { MobileFilesApp } from './MobileFilesApp';
import { MobileProjectsGallery } from './MobileProjectsGallery';

interface MobileShellProps {
  theme: ThemePalette;
  wallpaperUrl?: string | null;
  colorMode: 'light' | 'dark';
  onToggleColorMode: (e?: React.MouseEvent<HTMLElement>) => void;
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
  wallpaperUrl,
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
  const [azukiAvatar] = useState<string>(() => pickRandomAzuki());
  const [now, setNow] = useState(() => new Date());
  const { weather, loading: wxLoading, requestWeather } = useWeather('en');
  const [islandExpanded, setIslandExpanded] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(t);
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
    { id: 'about', label: 'About', icon: <User className="w-[18px] h-[18px]" />, accent: true },
    { id: 'projects', label: 'Projects', icon: <Images className="w-[18px] h-[18px]" /> },
    { id: 'files', label: 'Files', icon: <FolderOpen className="w-[18px] h-[18px]" /> },
    { id: 'terminal', label: 'Terminal', icon: <Terminal className="w-[18px] h-[18px]" /> },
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
          <button
            onClick={onSwitchSimpleMode}
            className="p-1.5 rounded-full hover:bg-black/10 transition text-rose-400 hover:text-rose-300"
            title="Exit Workspace"
            aria-label="Exit Workspace"
          >
            <Power className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Home Screen */}
      <main className="flex-1 overflow-y-auto hypr-scroll px-4 pt-3 pb-28 space-y-3.5">
        {/* Best experienced on Desktop notice (< 768px) */}
        <div
          className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl border text-[11px]"
          style={{
            backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 78%, transparent)`,
            borderColor: 'var(--card-border)',
            color: theme.swatches[4],
          }}
        >
          <span className="font-mono-code opacity-85 truncate">
            Best experienced on Desktop
          </span>
          <button
            type="button"
            onClick={onSwitchSimpleMode}
            className="shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer"
            style={{
              backgroundColor: theme.swatches[3],
              color: theme.swatches[0],
            }}
          >
            Portfolio View
          </button>
        </div>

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
              src={wallpaperUrl || profileBanner}
              alt="Profile banner"
              width={400}
              height={144}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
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
                  src={azukiAvatar}
                  alt={`${PROFILE.fullName} — Azuki oshi`}
                  width={56}
                  height={56}
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    if (e.currentTarget.src !== avatarImg) e.currentTarget.src = avatarImg;
                  }}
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
            const isLightMode = colorMode === 'light';
            return (
              <div
                onClick={() => setIslandExpanded(true)}
                className="rice-card relative overflow-hidden p-3 flex flex-col justify-between gap-2 cursor-pointer"
                style={musicThumb && !isLightMode ? { color: '#ffffff' } : undefined}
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
                        background: isLightMode
                          ? 'linear-gradient(to top, rgba(252,252,253,0.92) 20%, rgba(252,252,253,0.75) 65%, rgba(252,252,253,0.58) 100%)'
                          : `linear-gradient(to top, ${theme.swatches[0]}eb 15%, ${theme.swatches[0]}99 65%, ${theme.swatches[0]}73 100%)`,
                      }}
                    />
                  </>
                )}
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider ${
                      musicThumb && !isLightMode ? 'text-white/85' : 'opacity-65'
                    }`}
                  >
                    <Music
                      className={`w-3 h-3 shrink-0 ${isPlaying && currentTrack ? 'animate-pulse' : ''}`}
                      style={{ color: isLightMode ? theme.swatches[2] : theme.swatches[3] }}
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
                  <p
                    className={`text-[10px] truncate ${
                      musicThumb && !isLightMode ? 'text-white/75' : 'opacity-65'
                    }`}
                  >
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
              label: 'GitHub' as const,
              href: `https://${PROFILE.github}`,
              icon: <SocialIcon platform="GitHub" className="w-5 h-5 fill-current" />,
            },
            {
              label: 'Instagram' as const,
              href: `https://${PROFILE.instagram}`,
              icon: <SocialIcon platform="Instagram" className="w-5 h-5 fill-current" />,
            },
            {
              label: 'LinkedIn' as const,
              href: `https://${PROFILE.linkedin}`,
              icon: <SocialIcon platform="LinkedIn" className="w-5 h-5 fill-current" />,
            },
            {
              label: 'Hugging Face' as const,
              href: `https://${PROFILE.huggingface}`,
              icon: <SocialIcon platform="Hugging Face" className="w-5 h-5 fill-current" />,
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
        <div className="fixed inset-x-0 bottom-2.5 px-4 z-30 pointer-events-none">
          <div
            className="pointer-events-auto mx-auto max-w-[300px] rounded-2xl px-2.5 py-1.5 grid grid-cols-4 gap-1.5 backdrop-blur-xl border shadow-2xl"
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
                className="flex flex-col items-center gap-0.5 active:scale-90 transition cursor-pointer"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md"
                  style={{
                    backgroundColor: app.accent ? theme.swatches[3] : 'var(--card)',
                    color: app.accent ? theme.swatches[0] : 'var(--card-text)',
                  }}
                >
                  {app.icon}
                </div>
                <span
                  className="text-[9px] font-bold leading-none"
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
              <AboutApp theme={theme} wallpaperUrl={wallpaperUrl} onOpenApp={onOpenApp} />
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
