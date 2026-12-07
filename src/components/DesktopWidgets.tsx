import React, { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CloudDrizzle,
  CloudRain,
  Copy,
  FolderOpen,
  Heart,
  MapPin,
  Palette,
  RefreshCw,
  Shuffle,
  Terminal,
  Undo2,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { THEME_PALETTES, type ThemePalette } from '../data/themes';
import type { AppId } from '../types/window';

interface DesktopWidgetsProps {
  theme: ThemePalette;
  onSelectTheme: (theme: ThemePalette) => void;
  onUndoTheme: () => void;
  canUndoTheme: boolean;
  onOpenApp: (appId: AppId) => void;
}

export const DesktopWidgets: React.FC<DesktopWidgetsProps> = ({
  theme,
  onSelectTheme,
  onUndoTheme,
  canUndoTheme,
  onOpenApp,
}) => {
  const [calMonthOffset, setCalMonthOffset] = useState(0);
  const [paletteTab, setPaletteTab] = useState<'Wallpaper' | 'Music' | 'Random'>('Wallpaper');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [liked, setLiked] = useState(false);

  const now = new Date();
  const hours24 = now.getHours();
  const hours12 = String(hours24 % 12 || 12).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  const greeting =
    hours24 < 12 ? 'GOOD MORNING' : hours24 < 17 ? 'GOOD AFTERNOON' : 'GOOD EVENING';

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
      {/* LEFT WIDGET STACK */}
      <div className="hidden md:flex flex-col gap-3 fixed left-4 top-12 bottom-16 w-[238px] z-10 pointer-events-auto overflow-y-auto hypr-scroll pr-1">
        {/* 1. Profile Card */}
        <div className="rice-card overflow-hidden shrink-0">
          <div
            className="h-16 relative flex items-start justify-end p-2"
            style={{
              background: `linear-gradient(135deg, ${theme.swatches[1]}, ${theme.swatches[2]}, ${theme.swatches[3]})`,
            }}
          >
            <span
              className="text-[9px] font-extrabold tracking-wider px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: theme.swatches[0],
                color: theme.swatches[4],
              }}
            >
              {greeting}
            </span>
          </div>

          <div className="px-3 pb-3 -mt-7 relative">
            <div className="flex items-end gap-2.5">
              <button
                onClick={() => onOpenApp('about')}
                title="Open About Me"
                className="w-14 h-14 rounded-xl border-[2.5px] flex items-center justify-center shadow-md shrink-0 cursor-pointer transition hover:scale-105"
                style={{
                  borderColor: theme.swatches[0],
                  backgroundColor: theme.swatches[3],
                  color: theme.swatches[0],
                }}
              >
                <span className="text-xl font-extrabold">{PROFILE.name[0]}</span>
              </button>
              <div className="pt-6 min-w-0">
                <h2 className="font-extrabold text-sm leading-tight truncate">
                  {PROFILE.name}
                </h2>
                <p className="text-[11px] opacity-65 font-mono-code truncate">
                  @{PROFILE.host}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5 mt-2.5 text-center">
              <div
                className="rounded-lg py-1 px-1 border"
                style={{ borderColor: `color-mix(in srgb, ${theme.swatches[0]} 20%, transparent)` }}
              >
                <div className="text-[8px] font-bold opacity-60">UPTIME</div>
                <div className="text-[10px] font-extrabold">{PROFILE.uptime}</div>
              </div>
              <div
                className="rounded-lg py-1 px-1 border"
                style={{ borderColor: `color-mix(in srgb, ${theme.swatches[0]} 20%, transparent)` }}
              >
                <div className="text-[8px] font-bold opacity-60">SHELL</div>
                <div className="text-[10px] font-extrabold">fish</div>
              </div>
              <div
                className="rounded-lg py-1 px-1 border"
                style={{ borderColor: `color-mix(in srgb, ${theme.swatches[0]} 20%, transparent)` }}
              >
                <div className="text-[8px] font-bold opacity-60">DESKTOP</div>
                <div className="text-[10px] font-extrabold">Hyprland</div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-2.5 flex items-center gap-2 text-[10px] font-extrabold">
              <span className="opacity-70">TODAY</span>
              <div
                className="flex-1 h-2 rounded-full overflow-hidden border"
                style={{ borderColor: theme.swatches[0] }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${PROFILE.todayProgress}%`,
                    backgroundColor: theme.swatches[2],
                  }}
                />
              </div>
              <span>{PROFILE.todayProgress}%</span>
            </div>

            {/* Quick launch row */}
            <div className="grid grid-cols-3 gap-1.5 mt-2.5">
              <button
                onClick={() => onOpenApp('terminal')}
                className="flex items-center justify-center gap-1 py-1 rounded-lg text-[10px] font-bold border transition hover:brightness-95 cursor-pointer"
                style={{
                  backgroundColor: theme.swatches[4],
                  borderColor: theme.swatches[0],
                }}
              >
                <Terminal className="w-3 h-3" /> Term
              </button>
              <button
                onClick={() => onOpenApp('files')}
                className="flex items-center justify-center gap-1 py-1 rounded-lg text-[10px] font-bold border transition hover:brightness-95 cursor-pointer"
                style={{
                  backgroundColor: theme.swatches[4],
                  borderColor: theme.swatches[0],
                }}
              >
                <FolderOpen className="w-3 h-3" /> Files
              </button>
              <button
                onClick={() => onOpenApp('about')}
                className="flex items-center justify-center gap-1 py-1 rounded-lg text-[10px] font-bold border transition hover:brightness-95 cursor-pointer"
                style={{
                  backgroundColor: theme.swatches[3],
                  borderColor: theme.swatches[0],
                }}
              >
                <User className="w-3 h-3" /> Bio
              </button>
            </div>
          </div>
        </div>

        {/* 2. Calendar Widget */}
        <div className="rice-card p-3 shrink-0">
          <div className="text-[10px] font-bold opacity-60">
            {yearNum} • Week 50 • 2 milestones
          </div>
          <div className="flex items-center justify-between mt-0.5 mb-2">
            <h3 className="text-base font-extrabold tracking-tight">{monthName}</h3>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCalMonthOffset((o) => o - 1)}
                className="w-6 h-6 rounded-full border flex items-center justify-center hover:bg-black/5 cursor-pointer"
                style={{ borderColor: theme.swatches[0] }}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setCalMonthOffset((o) => o + 1)}
                className="w-6 h-6 rounded-full border flex items-center justify-center hover:bg-black/5 cursor-pointer"
                style={{ borderColor: theme.swatches[0] }}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center text-[10px] font-bold">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <div key={d} className="opacity-55">
                {d}
              </div>
            ))}
            {calCells.map((day, idx) => {
              const isToday = day === todayDate;
              const isEvent = day === 14 || day === 26;
              return (
                <div key={idx} className="flex items-center justify-center h-5">
                  {day && (
                    <span
                      className="w-5 h-5 flex items-center justify-center rounded-md text-[10px] transition"
                      style={
                        isToday
                          ? {
                              backgroundColor: theme.swatches[2],
                              color: '#fff',
                              border: `1.5px solid ${theme.swatches[0]}`,
                            }
                          : isEvent
                            ? {
                                backgroundColor: theme.swatches[4],
                                border: `1px dashed ${theme.swatches[2]}`,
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
              className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: theme.swatches[4],
                borderColor: theme.swatches[0],
              }}
            >
              <Check className="w-2.5 h-2.5" /> {theme.name.split(' ')[0]}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1 p-0.5 rounded-full border mb-2.5 text-[10px] font-bold"
            style={{ borderColor: theme.swatches[0] }}
          >
            {(['Wallpaper', 'Music', 'Random'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setPaletteTab(tab);
                  if (tab === 'Random') handleShuffle();
                }}
                className="py-1 rounded-full transition cursor-pointer"
                style={
                  paletteTab === tab
                    ? { backgroundColor: theme.swatches[1], color: '#fff' }
                    : undefined
                }
              >
                {tab}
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
                  className="w-full h-10 rounded-lg border-2 transition group-hover:scale-105"
                  style={{
                    backgroundColor: hex,
                    borderColor: theme.swatches[0],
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
              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg border text-[10px] font-extrabold transition hover:brightness-95 cursor-pointer"
              style={{
                backgroundColor: theme.swatches[4],
                borderColor: theme.swatches[0],
              }}
            >
              <Shuffle className="w-3 h-3" /> Shuffle
            </button>
            <button
              onClick={() => setLiked((l) => !l)}
              className="p-1.5 rounded-lg border transition cursor-pointer"
              style={{ borderColor: theme.swatches[0] }}
              title="Favorite palette"
            >
              <Heart
                className="w-3.5 h-3.5"
                fill={liked ? theme.swatches[2] : 'none'}
              />
            </button>
            <button
              onClick={handleCopyPalette}
              className="p-1.5 rounded-lg border transition cursor-pointer"
              style={{ borderColor: theme.swatches[0] }}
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
              className="p-1.5 rounded-lg border transition disabled:opacity-40 cursor-pointer"
              style={{ borderColor: theme.swatches[0] }}
              title="Undo theme"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT WIDGET STACK */}
      <div className="hidden lg:flex flex-col items-end gap-5 fixed right-4 top-12 z-10 pointer-events-auto">
        {/* Weather Widget */}
        <div className="rice-card p-3 w-[216px]">
          <div
            className="rounded-xl p-2.5 border-2 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${theme.swatches[4]}, ${theme.swatches[3]})`,
              borderColor: theme.swatches[0],
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[10px] font-extrabold tracking-widest opacity-80">
                  DRIZZLE
                </div>
                <div className="text-3xl font-black tracking-tight leading-none mt-1">
                  29<span className="text-base align-top">°C</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center border-2"
                  style={{
                    backgroundColor: theme.swatches[1],
                    color: '#fff',
                    borderColor: theme.swatches[0],
                  }}
                >
                  <CloudDrizzle className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold mt-1">↑ 33° ↓ 26°</span>
              </div>
            </div>
            <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-black/15 text-[10px] font-bold">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {PROFILE.location}
              </span>
              <RefreshCw className="w-3 h-3 opacity-70" />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1 mt-2.5 text-center text-[10px] font-bold">
            {[
              { time: '1 PM', temp: '28°' },
              { time: '4 PM', temp: '30°' },
              { time: '7 PM', temp: '29°' },
              { time: '10 PM', temp: '28°' },
            ].map((item) => (
              <div key={item.time} className="flex flex-col items-center gap-0.5 py-1 rounded-lg bg-black/5">
                <span className="opacity-65 text-[9px]">{item.time}</span>
                <CloudRain className="w-3.5 h-3.5 opacity-80" />
                <span>{item.temp}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vertical Stacked Clock (like screenshot) */}
        <div className="pr-3 select-none text-right pointer-events-none">
          <div
            className="text-6xl font-black leading-[0.88] tracking-tighter"
            style={{
              color: theme.swatches[4],
              WebkitTextStroke: `2.5px ${theme.swatches[0]}`,
              textShadow: `0 6px 20px ${theme.swatches[0]}`,
            }}
          >
            <div>{hours12}</div>
            <div className="text-xl tracking-widest my-0.5 opacity-85">••</div>
            <div className="flex items-end justify-end gap-1">
              <span>{minutes}</span>
              <span className="text-xs font-extrabold pb-1">{ampm}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
