import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  CloudDrizzle,
  CloudLightning,
  CloudRain,
  CloudSun,
  Copy,
  FolderOpen,
  Heart,
  Loader2,
  Mail,
  MapPin,
  Palette,
  RefreshCw,
  Shuffle,
  Sun,
  Terminal,
  Undo2,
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

interface DesktopWidgetsProps {
  theme: ThemePalette;
  wallpaperUrl?: string | null;
  onSelectTheme: (theme: ThemePalette) => void;
  onUndoTheme: () => void;
  canUndoTheme: boolean;
  onOpenApp: (appId: AppId) => void;
  onSyncWallpaperPalette: () => void;
}

function WeatherIcon({ code, className }: { code: number; className?: string }) {
  if (code === 0) return <Sun className={className} />;
  if (code <= 3) return <CloudSun className={className} />;
  if (code <= 57) return <CloudDrizzle className={className} />;
  if (code >= 95) return <CloudLightning className={className} />;
  return <CloudRain className={className} />;
}

export const DesktopWidgets: React.FC<DesktopWidgetsProps> = ({
  theme,
  wallpaperUrl,
  onSelectTheme,
  onUndoTheme,
  canUndoTheme,
  onOpenApp,
  onSyncWallpaperPalette,
}) => {
  const [calMonthOffset, setCalMonthOffset] = useState(0);
  const [paletteTab, setPaletteTab] = useState<'Wallpaper' | 'Random'>('Wallpaper');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [liked, setLiked] = useState(false);
  const [unixMode, setUnixMode] = useState(false);
  const clockClickCountRef = React.useRef(0);
  const clockClickTimerRef = React.useRef<number | null>(null);
  const [azukiAvatar] = useState<string>(() => pickRandomAzuki());
  const [now, setNow] = useState(() => new Date());
  const [sessionStart] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('hypr_session_start');
      if (saved) return Number(saved);
      const ts = Date.now();
      localStorage.setItem('hypr_session_start', String(ts));
      return ts;
    } catch {
      return Date.now();
    }
  });
  const [customUptime, setCustomUptime] = useState<string>(() => {
    try {
      return localStorage.getItem('hypr_custom_uptime') || '';
    } catch {
      return '';
    }
  });
  const [editingUptime, setEditingUptime] = useState(false);
  const [uptimeDraft, setUptimeDraft] = useState('');
  const {
    weather,
    loading: weatherLoading,
    status: weatherStatus,
    requestWeather: requestLocationWeather,
  } = useWeather('id');

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(t);
  }, []);

  const elapsedMin = Math.max(0, Math.floor((now.getTime() - sessionStart) / 60000));
  const liveUptime =
    elapsedMin < 60
      ? `${elapsedMin}m`
      : elapsedMin < 1440
        ? `${Math.floor(elapsedMin / 60)}h ${elapsedMin % 60}m`
        : `${Math.floor(elapsedMin / 1440)}d ${Math.floor((elapsedMin % 1440) / 60)}h`;
  const displayUptime = customUptime || liveUptime;

  const saveUptime = () => {
    const val = uptimeDraft.trim();
    setCustomUptime(val);
    try {
      if (val) localStorage.setItem('hypr_custom_uptime', val);
      else localStorage.removeItem('hypr_custom_uptime');
    } catch {
      // ignore
    }
    setEditingUptime(false);
  };

  const hours24 = now.getHours();
  const hours24Str = String(hours24).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const greeting =
    hours24 < 5
      ? 'MIDNIGHT DEPLOY'
      : hours24 >= 5 && hours24 < 12
        ? 'GOOD MORNING'
        : hours24 >= 12 && hours24 < 17
          ? 'GOOD AFTERNOON'
          : hours24 >= 17 && hours24 < 21
            ? 'GOOD EVENING'
            : 'GOOD NIGHT';
  const fullDateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  // Calendar calculation
  const viewDate = new Date(now.getFullYear(), now.getMonth() + calMonthOffset, 1);
  const monthName = viewDate.toLocaleDateString('en-US', { month: 'long' });
  const yearNum = viewDate.getFullYear();
  const firstDay = viewDate.getDay();
  const daysInMonth = new Date(yearNum, viewDate.getMonth() + 1, 0).getDate();
  const todayDate = calMonthOffset === 0 ? now.getDate() : -1;

  const calCells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) calCells.push(d);

  const handleShuffle = () => {
    const others = THEME_PALETTES.filter((t) => t.id !== theme.id);
    const next = others[Math.floor(Math.random() * others.length)] || THEME_PALETTES[0];
    onSelectTheme(next);
  };

  const handleCopyPalette = () => {
    const css = theme.swatches.join(', ');
    navigator.clipboard?.writeText(css);
    setCopiedHex('all');
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <>
      {/* CENTERED HERO CLOCK */}
      <div className="hidden md:flex flex-col items-center fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[5] pointer-events-none select-none text-center">
        <button
          type="button"
          onClick={() => {
            clockClickCountRef.current += 1;
            if (clockClickTimerRef.current) window.clearTimeout(clockClickTimerRef.current);
            if (clockClickCountRef.current >= 3) {
              clockClickCountRef.current = 0;
              setUnixMode(true);
              window.setTimeout(() => setUnixMode(false), 5000);
              return;
            }
            clockClickTimerRef.current = window.setTimeout(() => {
              clockClickCountRef.current = 0;
            }, 650);
          }}
          title="Triple-click for Unix Epoch"
          className={`pointer-events-auto cursor-pointer font-black tracking-tight leading-none tabular-nums drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] transition-transform active:scale-95 ${
            unixMode
              ? 'text-4xl lg:text-5xl font-mono-code'
              : 'text-5xl lg:text-[76px] [@media(max-height:760px)]:text-5xl'
          }`}
          style={{
            color: theme.swatches[4],
          }}
        >
          {unixMode ? Math.floor(now.getTime() / 1000) : `${hours24Str}:${minutes}`}
        </button>
        <div
          className="mt-2.5 px-4 py-1 rounded-full text-[11px] font-bold tracking-wide backdrop-blur-md"
          style={{
            backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 78%, transparent)`,
            color: theme.swatches[4],
          }}
        >
          {unixMode ? 'UNIX EPOCH (SECONDS)' : `${fullDateStr} • ${hours24 < 5 ? 'MIDNIGHT DEPLOY • STILL SHIPPING?' : greeting}`}
        </div>
      </div>

      {/* LEFT WIDGET STACK */}
      <div className="hidden md:block fixed left-0 top-12 bottom-14 pl-3.5 pr-6 pb-4 w-[284px] z-10 pointer-events-none overflow-y-auto no-scrollbar">
        <div className="flex flex-col gap-2.5 w-[244px] pointer-events-auto origin-top-left [@media(max-height:840px)]:scale-[0.88] [@media(max-height:730px)]:scale-[0.78] [@media(max-height:640px)]:scale-[0.70]">
          {/* 1. Profile Card */}
        <div className="rice-card overflow-hidden shrink-0">
          <div className="h-20 relative overflow-hidden">
            <img
              src={wallpaperUrl || profileBanner}
              alt="Profile banner"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${theme.swatches[0]}cc 0%, transparent 65%)`,
              }}
            />
            <span
              className="absolute top-2 right-2 text-[9px] font-extrabold tracking-wider px-2 py-0.5 rounded-full backdrop-blur-md border"
              style={{
                backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 78%, transparent)`,
                borderColor: `color-mix(in srgb, ${theme.swatches[3]} 45%, transparent)`,
                color: theme.swatches[4],
              }}
            >
              {greeting}
            </span>
          </div>

          <div className="px-3 pb-3 -mt-8 relative">
            <div className="flex items-end gap-2.5">
              <div className="relative shrink-0">
                <button
                  onClick={() => onOpenApp('about')}
                  title="Open About Me"
                  className="w-14 h-14 rounded-2xl border-[2.5px] overflow-hidden shadow-lg block cursor-pointer transition-transform duration-200 hover:scale-105"
                  style={{
                    borderColor: theme.swatches[3],
                    backgroundColor: theme.swatches[0],
                  }}
                >
                  <img
                    src={azukiAvatar}
                    alt={`${PROFILE.name} — Azuki oshi`}
                    decoding="async"
                    onError={(e) => {
                      if (e.currentTarget.src !== avatarImg) e.currentTarget.src = avatarImg;
                    }}
                    className="w-full h-full object-cover"
                  />
                </button>
                <span
                  className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-[2px] shadow-sm"
                  style={{ borderColor: 'var(--card)' }}
                  title="Online"
                />
              </div>
              <div className="pt-8 space-y-0.5 min-w-0 flex-1">
                <h2 className="font-extrabold text-sm leading-tight truncate">
                  {PROFILE.name}
                </h2>
                <p className="text-[10px] opacity-70 font-mono-code truncate">
                  @{PROFILE.host} • {PROFILE.location}
                </p>
                <p className="text-[9.5px] opacity-65 font-mono-code truncate">
                  Companion: Azuki
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5 mt-2.5 text-center">
              <div
                onClick={() => {
                  if (!editingUptime) {
                    setUptimeDraft(customUptime);
                    setEditingUptime(true);
                  }
                }}
                title="Click to customize Uptime (leave empty for live)"
                className="rounded-xl py-1 px-1 transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--card-muted)',
                }}
              >
                <div className="text-[8px] font-bold opacity-60">UPTIME</div>
                {editingUptime ? (
                  <input
                    type="text"
                    value={uptimeDraft}
                    onChange={(e) => setUptimeDraft(e.target.value)}
                    onBlur={saveUptime}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveUptime();
                      if (e.key === 'Escape') setEditingUptime(false);
                    }}
                    placeholder={liveUptime}
                    autoFocus
                    onClick={(e) => e.stopPropagation()}
                    className="w-full text-center text-[10px] font-extrabold bg-transparent outline-none border-b border-current"
                  />
                ) : (
                  <div className="text-[10px] font-extrabold truncate">{displayUptime}</div>
                )}
              </div>
              <div
                className="rounded-xl py-1 px-1 transition-colors"
                style={{
                  backgroundColor: 'var(--card-muted)',
                }}
              >
                <div className="text-[8px] font-bold opacity-60">SHELL</div>
                <div className="text-[10px] font-extrabold">fish</div>
              </div>
              <div
                className="rounded-xl py-1 px-1 transition-colors"
                style={{
                  backgroundColor: 'var(--card-muted)',
                }}
              >
                <div className="text-[8px] font-bold opacity-60">WM</div>
                <div className="text-[10px] font-extrabold">Hyprland</div>
              </div>
            </div>

            {/* Quick launch row */}
            <div className="grid grid-cols-4 gap-1.5 mt-2.5">
              <button
                onClick={() => onOpenApp('terminal')}
                className="flex items-center justify-center gap-1 py-1.5 rounded-xl text-[10px] font-bold transition-all hover:-translate-y-0.5 hover:brightness-95 cursor-pointer"
                style={{
                  backgroundColor: 'var(--card-muted)',
                }}
                title="Open Terminal"
              >
                <Terminal className="w-3 h-3" />
              </button>
              <button
                onClick={() => onOpenApp('files')}
                className="flex items-center justify-center gap-1 py-1.5 rounded-xl text-[10px] font-bold transition-all hover:-translate-y-0.5 hover:brightness-95 cursor-pointer"
                style={{
                  backgroundColor: 'var(--card-muted)',
                }}
                title="Open Files"
              >
                <FolderOpen className="w-3 h-3" />
              </button>
              <button
                onClick={() => onOpenApp('projects')}
                className="flex items-center justify-center gap-1 py-1.5 rounded-xl text-[10px] font-bold transition-all hover:-translate-y-0.5 hover:brightness-95 cursor-pointer"
                style={{
                  backgroundColor: 'var(--card-muted)',
                }}
                title="Projects"
              >
                <Briefcase className="w-3 h-3" />
              </button>
              <button
                onClick={() => onOpenApp('about')}
                className="flex items-center justify-center gap-1 py-1.5 rounded-xl text-[10px] font-bold transition-all hover:-translate-y-0.5 hover:brightness-95 cursor-pointer"
                style={{
                  backgroundColor: theme.swatches[3],
                  color: theme.swatches[0],
                }}
                title="About Me"
              >
                <User className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. Calendar Widget */}
        <div className="rice-card p-3 shrink-0">
          <div className="flex items-center justify-between mb-2">
            <div>
              <div className="text-[10px] font-bold opacity-55 uppercase tracking-wider">
                {yearNum}
              </div>
              <h3 className="text-base font-extrabold tracking-tight leading-none">
                {monthName}
              </h3>
            </div>
            <div className="flex items-center gap-1">
              {calMonthOffset !== 0 && (
                <button
                  onClick={() => setCalMonthOffset(0)}
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold hover:brightness-95 cursor-pointer"
                  style={{ backgroundColor: 'var(--card-muted)' }}
                >
                  Today
                </button>
              )}
              <button
                onClick={() => setCalMonthOffset((o) => o - 1)}
                className="w-6 h-6 rounded-full flex items-center justify-center hover:brightness-95 transition cursor-pointer"
                style={{ backgroundColor: 'var(--card-muted)' }}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setCalMonthOffset((o) => o + 1)}
                className="w-6 h-6 rounded-full flex items-center justify-center hover:brightness-95 transition cursor-pointer"
                style={{ backgroundColor: 'var(--card-muted)' }}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center text-[10px] font-bold">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div
                key={i}
                className={`pb-1 text-[9px] uppercase tracking-wider ${
                  i === 0 || i === 6 ? 'opacity-45' : 'opacity-65'
                }`}
              >
                {d}
              </div>
            ))}
            {calCells.map((day, idx) => {
              const isToday = day === todayDate;
              const isWeekend = idx % 7 === 0 || idx % 7 === 6;
              return (
                <div key={idx} className="flex items-center justify-center h-6">
                  {day && (
                    <span
                      className={`w-6 h-6 flex items-center justify-center rounded-full text-[10px] transition ${
                        isToday
                          ? 'font-extrabold shadow-sm'
                          : isWeekend
                            ? 'opacity-60 hover:bg-black/5'
                            : 'hover:bg-black/5'
                      }`}
                      style={
                        isToday
                          ? {
                              backgroundColor: theme.swatches[2],
                              color: '#fff',
                              boxShadow: `0 2px 8px color-mix(in srgb, ${theme.swatches[2]} 55%, transparent)`,
                            }
                          : undefined
                      }
                    >
                      {day}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Palette / Theme Switcher Widget */}
        <div className="rice-card p-3 shrink-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 font-extrabold text-xs">
              <Palette className="w-3.5 h-3.5" />
              <span>Palette</span>
            </div>
            <span
              className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: 'var(--card-muted)',
              }}
            >
              <Check className="w-2.5 h-2.5" /> {theme.name.split(' ')[0]}
            </span>
          </div>

          <div
            className="grid grid-cols-2 gap-1 p-0.5 rounded-full mb-2.5 text-[10px] font-bold"
            style={{ backgroundColor: 'var(--card-muted)' }}
          >
            {(['Wallpaper', 'Random'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setPaletteTab(tab);
                  if (tab === 'Random') handleShuffle();
                  if (tab === 'Wallpaper') onSyncWallpaperPalette();
                }}
                title={
                  tab === 'Wallpaper'
                    ? 'Sync palette colors with active wallpaper'
                    : 'Shuffle theme palette'
                }
                className="py-1 rounded-full transition cursor-pointer"
                style={
                  paletteTab === tab
                    ? { backgroundColor: theme.swatches[1], color: '#fff' }
                    : undefined
                }
              >
                {tab === 'Wallpaper' ? 'Sync Wallpaper' : 'Random'}
              </button>
            ))}
          </div>

          {/* 5 Swatches */}
          <div className="grid grid-cols-5 gap-1.5 mb-2.5">
            {theme.swatches.map((hex) => (
              <button
                key={hex}
                onClick={() => {
                  navigator.clipboard?.writeText(hex);
                  setCopiedHex(hex);
                  setTimeout(() => setCopiedHex(null), 1200);
                }}
                title={`Copy ${hex}`}
                className="group flex flex-col items-center cursor-pointer"
              >
                <div
                  className="w-full h-10 rounded-lg transition group-hover:scale-105"
                  style={{
                    backgroundColor: hex,
                  }}
                />
                <span className="text-[8px] font-mono-code font-bold mt-1 opacity-80">
                  {copiedHex === hex ? 'COPIED' : hex.replace('#', '')}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleShuffle}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-extrabold transition hover:brightness-95 cursor-pointer"
              style={{
                backgroundColor: 'var(--card-muted)',
              }}
            >
              <Shuffle className="w-3 h-3" /> Shuffle
            </button>
            <button
              onClick={() => setLiked((l) => !l)}
              className="p-1.5 rounded-lg transition cursor-pointer"
              style={{ backgroundColor: 'var(--card-muted)' }}
              title="Favorite palette"
            >
              <Heart
                className="w-3.5 h-3.5"
                fill={liked ? theme.swatches[2] : 'none'}
              />
            </button>
            <button
              onClick={handleCopyPalette}
              className="p-1.5 rounded-lg transition cursor-pointer"
              style={{ backgroundColor: 'var(--card-muted)' }}
              title="Copy palette hexes"
            >
              {copiedHex === 'all' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              onClick={onUndoTheme}
              disabled={!canUndoTheme}
              className="p-1.5 rounded-lg transition disabled:opacity-40 cursor-pointer"
              style={{ backgroundColor: 'var(--card-muted)' }}
              title="Undo theme"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        </div>
      </div>

      {/* RIGHT WIDGET STACK */}
      <div className="hidden lg:block fixed right-0 top-12 bottom-14 pr-3.5 pl-6 pb-4 w-[284px] z-10 pointer-events-none overflow-y-auto no-scrollbar">
        <div className="flex flex-col items-end gap-2.5 w-[244px] ml-auto pointer-events-auto origin-top-right [@media(max-height:840px)]:scale-[0.88] [@media(max-height:730px)]:scale-[0.78] [@media(max-height:640px)]:scale-[0.70]">
        {/* Weather Widget (Live Geolocation + Open-Meteo) */}
        <div className="rice-card p-3 w-full">
          <div
            className="rounded-xl p-2.5 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${theme.swatches[4]}, ${theme.swatches[3]})`,
              color: theme.swatches[0],
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[10px] font-extrabold tracking-widest opacity-80">
                  {weather ? weather.label : 'LOCAL WEATHER'}
                </div>
                <div className="text-3xl font-black tracking-tight leading-none mt-1 tabular-nums">
                  {weather ? weather.temp : '--'}
                  <span className="text-base align-top">°C</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: theme.swatches[1],
                    color: '#fff',
                  }}
                >
                  {weatherLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <WeatherIcon code={weather?.code ?? 1} className="w-5 h-5" />
                  )}
                </div>
                <span className="text-[10px] font-bold mt-1">
                  {weather ? `↑ ${weather.high}° ↓ ${weather.low}°` : 'Location'}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-black/15 text-[10px] font-bold gap-1">
              <button
                onClick={requestLocationWeather}
                className="flex items-center gap-1 truncate hover:underline cursor-pointer text-left"
                title="Click to update weather for your location"
              >
                <MapPin className="w-3 h-3 shrink-0" />
                <span className="truncate">
                  {weather
                    ? weather.city
                    : weatherStatus === 'denied'
                      ? 'Location denied'
                      : 'Enable location'}
                </span>
              </button>
              <button
                onClick={requestLocationWeather}
                disabled={weatherLoading}
                className="p-0.5 rounded hover:bg-black/10 transition cursor-pointer shrink-0"
                title="Refresh weather"
              >
                <RefreshCw className={`w-3 h-3 opacity-80 ${weatherLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1 mt-2.5 text-center text-[10px] font-bold">
            {(
              weather?.hourly || [
                { time: '+3h', temp: '--°', code: 1 },
                { time: '+6h', temp: '--°', code: 1 },
                { time: '+9h', temp: '--°', code: 1 },
                { time: '+12h', temp: '--°', code: 1 },
              ]
            ).map((item) => (
              <div
                key={item.time}
                className="flex flex-col items-center gap-0.5 py-1 rounded-lg"
                style={{ backgroundColor: 'var(--card-muted)' }}
              >
                <span className="opacity-65 text-[9px]">{item.time}</span>
                <WeatherIcon code={item.code} className="w-3.5 h-3.5 opacity-80" />
                <span>{item.temp}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Social Media Widget */}
        <div className="rice-card p-3 w-full">
          <div className="flex items-center justify-between mb-2">
            <span className="font-extrabold text-xs tracking-tight">Socials &amp; Contact</span>
            <button
              onClick={() => onOpenApp('contact')}
              title="Open Contact Window"
              className="text-[10px] font-bold px-2 py-0.5 rounded-full hover:brightness-95 transition cursor-pointer"
              style={{
                backgroundColor: 'var(--card-muted)',
              }}
            >
              Message
            </button>
          </div>

          <div className="space-y-1.5">
            {[
              {
                label: 'GitHub' as const,
                handle: PROFILE.github.replace('github.com/', '@'),
                href: `https://${PROFILE.github}`,
                icon: <SocialIcon platform="GitHub" />,
              },
              {
                label: 'Instagram' as const,
                handle: PROFILE.instagram.replace('instagram.com/', '@'),
                href: `https://${PROFILE.instagram}`,
                icon: <SocialIcon platform="Instagram" />,
              },
              {
                label: 'LinkedIn' as const,
                handle: PROFILE.linkedin.replace('linkedin.com/in/', '/in/'),
                href: `https://${PROFILE.linkedin}`,
                icon: <SocialIcon platform="LinkedIn" />,
              },
              {
                label: 'Hugging Face' as const,
                handle: PROFILE.huggingface.replace('huggingface.co/', '@'),
                href: `https://${PROFILE.huggingface}`,
                icon: <SocialIcon platform="Hugging Face" />,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--card-muted)',
                }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: theme.swatches[4],
                      color: theme.swatches[0],
                    }}
                  >
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold leading-tight">
                      {item.label}
                    </div>
                    <div className="text-[9px] font-mono-code opacity-65 truncate">
                      {item.handle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-45 group-hover:opacity-100 transition shrink-0" />
              </a>
            ))}
          </div>

          <button
            onClick={() => onOpenApp('contact')}
            className="mt-2 w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-[10px] font-extrabold transition hover:brightness-95 cursor-pointer"
            style={{
              backgroundColor: theme.swatches[3],
              color: theme.swatches[0],
            }}
          >
            <Mail className="w-3 h-3" />
            <span>{PROFILE.email}</span>
          </button>
        </div>
        </div>
      </div>
    </>
  );
};
