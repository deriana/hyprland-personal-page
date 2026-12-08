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
import avatarImg from '../assets/avatar.jpg';
import profileBanner from '../assets/profile-banner.jpg';
import { PROFILE } from '../data/portfolio';
import { THEME_PALETTES, type ThemePalette } from '../data/themes';
import type { AppId } from '../types/window';

interface DesktopWidgetsProps {
  theme: ThemePalette;
  onSelectTheme: (theme: ThemePalette) => void;
  onUndoTheme: () => void;
  canUndoTheme: boolean;
  onOpenApp: (appId: AppId) => void;
  onSyncWallpaperPalette: () => void;
}

interface WeatherData {
  temp: number;
  high: number;
  low: number;
  label: string;
  code: number;
  city: string;
  hourly: { time: string; temp: string; code: number }[];
}

function describeWeatherCode(code: number): string {
  if (code === 0) return 'CLEAR';
  if (code <= 3) return 'CLOUDY';
  if (code <= 48) return 'FOGGY';
  if (code <= 57) return 'DRIZZLE';
  if (code <= 67 || (code >= 80 && code <= 82)) return 'RAIN';
  if (code >= 95) return 'STORM';
  return 'CLOUDY';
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
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherStatus, setWeatherStatus] = useState<'idle' | 'denied' | 'error'>('idle');

  const fetchWeatherForCoords = async (lat: number, lon: number) => {
    setWeatherLoading(true);
    setWeatherStatus('idle');
    try {
      const [wxRes, geoRes] = await Promise.all([
        fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&hourly=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=2`
        ),
        fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=id`
        ).catch(() => null),
      ]);

      const wx = await wxRes.json();
      let city = `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
      if (geoRes && geoRes.ok) {
        const geo = await geoRes.json();
        city = geo.city || geo.locality || geo.principalSubdivision || city;
      }

      const currentTemp = Math.round(wx.current?.temperature_2m ?? 28);
      const currentCode = Number(wx.current?.weather_code ?? 0);
      const high = Math.round(wx.daily?.temperature_2m_max?.[0] ?? currentTemp + 3);
      const low = Math.round(wx.daily?.temperature_2m_min?.[0] ?? currentTemp - 3);

      const times: string[] = wx.hourly?.time || [];
      const temps: number[] = wx.hourly?.temperature_2m || [];
      const codes: number[] = wx.hourly?.weather_code || [];

      const nowMs = Date.now();
      const startIdx = Math.max(
        0,
        times.findIndex((t) => new Date(t).getTime() >= nowMs)
      );

      const hourly = [3, 6, 9, 12].map((offset) => {
        const idx = Math.min(times.length - 1, startIdx + offset);
        const dt = times[idx] ? new Date(times[idx]) : new Date(nowMs + offset * 3600000);
        const label = dt.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
        return {
          time: label,
          temp: `${Math.round(temps[idx] ?? currentTemp)}°`,
          code: Number(codes[idx] ?? currentCode),
        };
      });

      setWeather({
        temp: currentTemp,
        high,
        low,
        label: describeWeatherCode(currentCode),
        code: currentCode,
        city,
        hourly,
      });
    } catch {
      setWeatherStatus('error');
    } finally {
      setWeatherLoading(false);
    }
  };

  const requestLocationWeather = () => {
    if (!navigator.geolocation) {
      setWeatherStatus('error');
      return;
    }
    setWeatherLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeatherForCoords(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        setWeatherLoading(false);
        setWeatherStatus(err.code === err.PERMISSION_DENIED ? 'denied' : 'error');
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  useEffect(() => {
    let mounted = true;
    if (navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((res) => {
          if (mounted && res.state === 'granted') {
            requestLocationWeather();
          }
        })
        .catch(() => {});
    }
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
            unixMode ? 'text-4xl lg:text-5xl font-mono-code' : 'text-6xl lg:text-[76px]'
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
      <div className="hidden md:block fixed left-0 top-14 bottom-16 pl-4 pr-8 pb-6 w-[292px] z-10 pointer-events-none overflow-y-auto no-scrollbar">
        <div className="flex flex-col gap-2.5 w-[244px] pointer-events-auto">
          {/* 1. Profile Card */}
        <div className="rice-card overflow-hidden shrink-0">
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
                    src={avatarImg}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover"
                  />
                </button>
                <span
                  className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-[2px] shadow-sm"
                  style={{ borderColor: 'var(--card)' }}
                  title="Online"
                />
              </div>
              <div className="pt-7 min-w-0 flex-1">
                <h2 className="font-extrabold text-sm leading-tight truncate">
                  {PROFILE.name}
                </h2>
                <p className="text-[10px] opacity-70 font-mono-code truncate">
                  @{PROFILE.host} • {PROFILE.location}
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
      <div className="hidden lg:flex flex-col items-end gap-2.5 fixed right-4 top-14 w-[244px] z-10 pointer-events-auto">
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
                label: 'GitHub',
                handle: PROFILE.github.replace('github.com/', '@'),
                href: `https://${PROFILE.github}`,
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                ),
              },
              {
                label: 'Instagram',
                handle: PROFILE.instagram.replace('instagram.com/', '@'),
                href: `https://${PROFILE.instagram}`,
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                ),
              },
              {
                label: 'LinkedIn',
                handle: PROFILE.linkedin.replace('linkedin.com/in/', '/in/'),
                href: `https://${PROFILE.linkedin}`,
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                ),
              },
              {
                label: 'Hugging Face',
                handle: PROFILE.huggingface.replace('huggingface.co/', '@'),
                href: `https://${PROFILE.huggingface}`,
                icon: <span className="text-xs leading-none shrink-0">🤗</span>,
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
    </>
  );
};
