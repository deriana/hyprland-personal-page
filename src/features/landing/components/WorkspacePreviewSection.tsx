import React from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  CloudSun,
  Copy,
  FileText,
  FolderOpen,
  Heart,
  Image as ImageIcon,
  Images,
  Info,
  LayoutGrid,
  LayoutList,
  Mail,
  MapPin,
  Moon,
  Music,
  Music2,
  Palette,
  Play,
  Power,
  RefreshCw,
  RotateCcw,
  Search,
  Shuffle,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  User,
  Volume2,
} from 'lucide-react';
import avatarImg from '../../../assets/avatar.webp';
import profileBannerImg from '../../../assets/profile-banner.webp';
import { PROFILE } from '../../../data/portfolio';
import type { ThemePalette } from '../../../data/themes';
import type { HyprTokens, NeutralTokens } from '../data/landingData';

interface WorkspacePreviewSectionProps {
  theme: ThemePalette;
  activeWallpaper: string;
  clockText: string;
  isLight: boolean;
  isMobile: boolean;
  neutral: NeutralTokens;
  hypr: HyprTokens;
  previewRef: React.RefObject<HTMLDivElement | null>;
  onBootToOs: () => void;
}

export const WorkspacePreviewSection: React.FC<WorkspacePreviewSectionProps> = ({
  theme,
  activeWallpaper,
  clockText,
  isLight,
  isMobile,
  neutral,
  hypr,
  previewRef,
  onBootToOs,
}) => (          <section id="hyprland-os" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="flex flex-col gap-3 max-w-2xl">
                <div className="flex items-center gap-3 flex-wrap">
                  <span
                    className="font-mono-code text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: hypr.iconAccent }}
                  >
                    Interactive Environment
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono-code text-[11px] border"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${hypr.iconAccent} 14%, transparent)`,
                      borderColor: `color-mix(in srgb, ${hypr.iconAccent} 35%, transparent)`,
                      color: hypr.iconAccent,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: hypr.iconAccent }}
                    />
                    <span>Theme: {theme.name}</span>
                  </span>
                </div>

                <h2
                  className={`font-display text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.4px] md:tracking-[-0.8px] font-bold ${neutral.textHighlight}`}
                >
                  More Than a Desktop. It&apos;s My Workspace.
                </h2>
                <p className={`text-[16px] leading-[26px] ${neutral.textSecondary}`}>
                  Explore the environment where I build, experiment, and engineer software.
                </p>
                <a
                  href="https://github.com/blapples/sekaipop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 w-fit font-mono-code text-[11px] transition-opacity opacity-75 hover:opacity-100 ${neutral.textMuted}`}
                >
                  <span>Hyprland rice inspired by</span>
                  <span className={`font-semibold underline underline-offset-2 ${neutral.textPrimary}`}>
                    blapples/sekaipop
                  </span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>

              <button
                type="button"
                onClick={onBootToOs}
                title="Boot into interactive Hyprland OS fullscreen"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold transition-all duration-200 hover:brightness-110 active:scale-95 cursor-pointer shrink-0"
                style={{
                  backgroundColor: theme.swatches[3],
                  color: theme.swatches[0],
                  boxShadow: `0 0 24px color-mix(in srgb, ${theme.swatches[3]} 32%, transparent)`,
                }}
              >
                {isMobile ? (
                  <Smartphone className="w-[18px] h-[18px]" aria-hidden="true" />
                ) : (
                  <Terminal className="w-[18px] h-[18px]" aria-hidden="true" />
                )}
                <span>Boot Hyprland OS</span>
              </button>
            </div>

            {/* 1:1 Miniature Hyprland Desktop Frame (Themed by active Hyprland palette) */}
            <div
              ref={previewRef}
              role="button"
              tabIndex={0}
              onClick={onBootToOs}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onBootToOs();
                }
              }}
              aria-label="Open interactive Hyprland OS fullscreen"
              className="group relative rounded-3xl overflow-hidden border shadow-[0_24px_64px_rgba(0,0,0,0.55)] cursor-pointer select-none transition-transform duration-300 hover:scale-[1.006] focus-visible:outline-none focus-visible:ring-2"
              style={{
                backgroundColor: hypr.frameBg,
                borderColor: `color-mix(in srgb, ${theme.swatches[3]} 32%, transparent)`,
              }}
            >
              {/* Miniature WallpaperBackdrop */}
              <div className="absolute inset-0 pointer-events-none">
                <img
                  src={activeWallpaper}
                  alt="Hyprland desktop wallpaper preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center blur-[3px]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at 55% 40%, transparent 20%, ${theme.swatches[0]}aa 100%)`,
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: theme.swatches[0], opacity: 0.28 }}
                />
              </div>

              {/* Miniature Desktop Shell (Desktop / Tablet) */}
              <div className="hidden md:flex relative z-10 p-3 sm:p-4 flex-col justify-between gap-3 min-h-[540px] lg:min-h-[580px]">
                {/* Mini TopBar */}
                <div className="relative flex items-center justify-between gap-2 text-[10px] font-semibold">
                  {/* Left: Unified Apps + Music Pill (matches TopBar.tsx) */}
                  <div
                    className="p-0.5 pr-2.5 rounded-full flex items-center gap-1.5 backdrop-blur-md"
                    style={{
                      backgroundColor: hypr.barBg,
                      color: hypr.text,
                    }}
                  >
                    <div
                      title="Open App Launcher (Ctrl+K)"
                      className="group/tip relative"
                    >
                      <span
                        className="px-2.5 py-0.5 rounded-full flex items-center gap-1.5"
                        style={{
                          backgroundColor: isLight
                            ? `color-mix(in srgb, ${theme.swatches[3]} 22%, white)`
                            : `color-mix(in srgb, ${theme.swatches[3]} 18%, rgba(255,255,255,0.06))`,
                          color: hypr.text,
                          boxShadow: `0 0 12px color-mix(in srgb, ${theme.swatches[3]} 28%, transparent)`,
                        }}
                      >
                        <LayoutGrid className="w-3 h-3" style={{ color: hypr.iconAccent }} />
                        <span>Apps</span>
                      </span>
                      <span
                        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-0 top-full mt-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                        style={{
                          backgroundColor: hypr.tooltipBg,
                          color: hypr.text,
                          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                        }}
                      >
                        App Launcher
                      </span>
                    </div>
                    <div
                      title="Now Playing: 優しい彗星 — YOASOBI"
                      className="group/tip relative hidden sm:flex items-center gap-1.5 max-w-[165px]"
                    >
                      <Play className="w-2.5 h-2.5 shrink-0" style={{ color: hypr.iconAccent }} />
                      <Music2 className="w-3 h-3 shrink-0 opacity-75" />
                      <span className="truncate">優しい彗星</span>
                      <Volume2 className="w-3 h-3 shrink-0" style={{ color: hypr.iconAccent }} />
                      <span
                        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 top-full mt-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                        style={{
                          backgroundColor: hypr.tooltipBg,
                          color: hypr.text,
                          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                        }}
                      >
                        Music Player · YOASOBI
                      </span>
                    </div>
                  </div>

                  {/* Center: Clock */}
                  <div
                    title="System Clock & Calendar"
                    className="group/tip relative md:absolute md:left-1/2 md:-translate-x-1/2 px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md tabular-nums"
                    style={{
                      backgroundColor: hypr.barBg,
                      color: hypr.text,
                    }}
                  >
                    <span className="font-bold">{clockText}</span>
                    <Calendar className="w-3 h-3 opacity-70 hidden sm:inline" />
                    <span className="opacity-75 hidden sm:inline">Tue, Dec 8</span>
                    <span
                      className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 top-full mt-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                      style={{
                        backgroundColor: hypr.tooltipBg,
                        color: hypr.text,
                        borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                      }}
                    >
                      System Clock &amp; Date
                    </span>
                  </div>

                  {/* Right: Quick Icons */}
                  <div
                    className="px-2 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md"
                    style={{
                      backgroundColor: hypr.barBg,
                      color: hypr.text,
                    }}
                  >
                    {[
                      { icon: Terminal, tip: 'Kitty Terminal', cls: '', accent: true },
                      { icon: FolderOpen, tip: 'Thunar File Manager', cls: 'hidden sm:inline-flex', accent: true },
                      { icon: Search, tip: 'Quick Search', cls: 'hidden sm:inline-flex', accent: false },
                      { icon: Sparkles, tip: 'Toggle Widgets', cls: 'hidden sm:inline-flex', accent: true },
                      { icon: ImageIcon, tip: 'Change Wallpaper', cls: 'hidden sm:inline-flex', accent: true },
                      { icon: Power, tip: 'Exit Hyprland OS', cls: '', accent: true },
                      { icon: Sun, tip: 'Toggle Light / Dark', cls: 'hidden sm:inline-flex', accent: true },
                    ].map((item) => (
                      <span
                        key={item.tip}
                        title={item.tip}
                        className={`group/tip relative inline-flex items-center justify-center p-0.5 ${item.cls}`}
                      >
                        <item.icon
                          className="w-3 h-3"
                          style={item.accent ? { color: hypr.iconAccent } : undefined}
                        />
                        <span
                          className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute right-0 top-full mt-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                          style={{
                            backgroundColor: hypr.tooltipBg,
                            color: hypr.text,
                            borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                          }}
                        >
                          {item.tip}
                        </span>
                      </span>
                    ))}
                    <span
                      title="System Info & Guide"
                      className="group/tip relative inline-flex items-center justify-center w-4 h-4 rounded-full"
                      style={{
                        backgroundColor: theme.swatches[3],
                        color: theme.swatches[0],
                      }}
                    >
                      <Info className="w-2.5 h-2.5" />
                      <span
                        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute right-0 top-full mt-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                        style={{
                          backgroundColor: hypr.tooltipBg,
                          color: hypr.text,
                          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                        }}
                      >
                        System Info &amp; Guide
                      </span>
                    </span>
                  </div>
                </div>

                {/* Mini 3-Column Desktop Widgets + Center Clock */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 flex-1">
                  {/* Left Column Widgets */}
                  <div className="flex flex-col gap-2 md:w-[200px] lg:w-[215px] shrink-0 w-full">
                    {/* Mini Profile Widget */}
                    <div
                      className="rounded-[10px] overflow-hidden backdrop-blur-xl shadow-lg"
                      style={{
                        backgroundColor: hypr.cardBg,
                        color: hypr.text,
                      }}
                    >
                      <div className="relative h-10 overflow-hidden">
                        <img
                          src={profileBannerImg}
                          alt=""
                          width={360}
                          height={120}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                        <span
                          className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full text-[7px] font-extrabold tracking-wider"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 82%, transparent)`,
                            color: theme.swatches[4],
                          }}
                        >
                          GOOD NIGHT
                        </span>
                      </div>
                      <div className="p-2 -mt-4 relative">
                        <div className="flex items-end gap-2">
                          <div className="relative shrink-0">
                            <img
                              src={avatarImg}
                              alt={PROFILE.name}
                              width={36}
                              height={36}
                              loading="lazy"
                              decoding="async"
                              className="w-9 h-9 rounded-xl object-cover ring-2"
                              style={{ ['--tw-ring-color' as string]: theme.swatches[3] }}
                            />
                            <span
                              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2"
                              style={{ borderColor: theme.swatches[0] }}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-extrabold truncate leading-tight">
                              {PROFILE.name}
                            </p>
                            <p className="text-[8px] opacity-70 truncate">
                              @cachyos-1337 • Indonesia
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-1 mt-2 text-center">
                          {[
                            { k: 'UPTIME', v: PROFILE.uptime },
                            { k: 'SHELL', v: 'fish' },
                            { k: 'WM', v: 'Hyprland' },
                          ].map((st) => (
                            <div
                              key={st.k}
                              className="rounded-full py-1 px-1"
                              style={{ backgroundColor: hypr.mutedBg }}
                            >
                              <div className="text-[6.5px] opacity-60">{st.k}</div>
                              <div className="text-[8.5px] font-bold truncate">{st.v}</div>
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-4 gap-1 mt-1.5">
                          {[
                            { Icon: Terminal, label: 'Open Terminal' },
                            { Icon: FolderOpen, label: 'Open Files' },
                            { Icon: Briefcase, label: 'Open Projects' },
                            { Icon: User, label: 'About Profile' },
                          ].map((act, i) => (
                            <div
                              key={act.label}
                              title={act.label}
                              className="group/tip relative h-5 rounded-xl flex items-center justify-center"
                              style={
                                i === 3
                                  ? { backgroundColor: theme.swatches[3], color: theme.swatches[0] }
                                  : { backgroundColor: 'rgba(255,255,255,0.07)' }
                              }
                            >
                              <act.Icon className="w-2.5 h-2.5" />
                              <span
                                className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-2 py-0.5 rounded-md text-[8px] whitespace-nowrap z-30 border shadow-md"
                                style={{
                                  backgroundColor: hypr.tooltipBg,
                                  color: hypr.text,
                                  borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                                }}
                              >
                                {act.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Mini Calendar Widget */}
                    <div
                      className="hidden lg:block rounded-[10px] p-2.5 backdrop-blur-xl shadow-lg"
                      style={{
                        backgroundColor: hypr.cardBg,
                        color: hypr.text,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div>
                          <div className="text-[7px] opacity-55 leading-none">2026</div>
                          <div className="text-[11px] font-extrabold leading-tight">December</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <span
                            className="w-4 h-4 rounded-full flex items-center justify-center opacity-75"
                            style={{ backgroundColor: hypr.mutedBgStrong }}
                          >
                            <ChevronLeft className="w-2.5 h-2.5" aria-hidden="true" />
                          </span>
                          <span
                            className="w-4 h-4 rounded-full flex items-center justify-center opacity-75"
                            style={{ backgroundColor: hypr.mutedBgStrong }}
                          >
                            <ChevronRight className="w-2.5 h-2.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-y-0.5 text-center text-[8px] font-mono-code">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                          <span key={i} className="opacity-50 pb-0.5">
                            {d}
                          </span>
                        ))}
                        <span />
                        <span />
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                          <span
                            key={day}
                            className="mx-auto w-3.5 h-3.5 flex items-center justify-center rounded-full"
                            style={
                              day === 8
                                ? {
                                    backgroundColor: theme.swatches[3],
                                    color: theme.swatches[0],
                                    fontWeight: 800,
                                  }
                                : undefined
                            }
                          >
                            {day}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Mini Palette Widget */}
                    <div
                      className="rounded-[10px] p-2.5 backdrop-blur-xl shadow-lg"
                      style={{
                        backgroundColor: hypr.cardBg,
                        color: hypr.text,
                      }}
                    >
                      <div className="flex items-center justify-between text-[9px] font-bold mb-1.5">
                        <span className="inline-flex items-center gap-1">
                          <Palette className="w-2.5 h-2.5" style={{ color: theme.swatches[3] }} />
                          <span>Palette</span>
                        </span>
                        <span className="text-[7.5px] opacity-75 truncate max-w-[90px]">
                          âœ“ {theme.name}
                        </span>
                      </div>

                      {/* Segmented Tabs: Sync Wallpaper | Random */}
                      <div
                        className="grid grid-cols-2 rounded-full p-0.5 mb-2 text-[7.5px] font-bold text-center"
                        style={{ backgroundColor: hypr.mutedBg }}
                      >
                        <span
                          className="py-0.5 rounded-full"
                          style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                        >
                          Sync Wallpaper
                        </span>
                        <span className="py-0.5 opacity-65">Random</span>
                      </div>

                      {/* 5 Swatches + Hex labels */}
                      <div className="grid grid-cols-5 gap-1">
                        {theme.swatches.map((hex) => (
                          <div
                            key={hex}
                            title={`Theme Swatch: ${hex}`}
                            className="group/tip relative flex flex-col items-center gap-0.5"
                          >
                            <div
                              className="w-full h-5 rounded-md border border-white/15"
                              style={{ backgroundColor: hex }}
                            />
                            <span className="text-[6px] font-mono-code opacity-65">
                              {hex.replace('#', '')}
                            </span>
                            <span
                              className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-1.5 py-0.5 rounded text-[8px] font-mono-code whitespace-nowrap z-30 border shadow-md"
                              style={{
                                backgroundColor: hypr.tooltipBg,
                                color: hypr.text,
                                borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                              }}
                            >
                              {hex}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Bottom Row: Shuffle + Heart, Copy, Undo */}
                      <div className="flex items-center gap-1 mt-2">
                        <div
                          className="flex-1 py-1 rounded-full flex items-center justify-center gap-1 text-[8px] font-bold"
                          style={{ backgroundColor: hypr.mutedBgStrong }}
                        >
                          <Shuffle className="w-2.5 h-2.5" />
                          <span>Shuffle</span>
                        </div>
                        {[
                          { Icon: Heart, tip: 'Save Favorite' },
                          { Icon: Copy, tip: 'Copy Hex Palette' },
                          { Icon: RotateCcw, tip: 'Undo Theme' },
                        ].map((b) => (
                          <span
                            key={b.tip}
                            title={b.tip}
                            className="group/tip relative w-5 h-5 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: hypr.mutedBgStrong }}
                          >
                            <b.Icon className="w-2.5 h-2.5 opacity-80" />
                            <span
                              className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-1.5 py-0.5 rounded text-[8px] whitespace-nowrap z-30 border shadow-md"
                              style={{
                                backgroundColor: hypr.tooltipBg,
                                color: hypr.text,
                                borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                              }}
                            >
                              {b.tip}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center Hero Clock (Dead Center) */}
                  <div className="md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 flex flex-col items-center justify-center py-6 md:py-0 text-center pointer-events-none">
                    <div
                      className="text-[52px] sm:text-[68px] font-black tracking-tight leading-none tabular-nums"
                      style={{
                        color: theme.swatches[4],
                        textShadow: '0 4px 24px rgba(0, 0, 0, 0.65)',
                      }}
                    >
                      {clockText}
                    </div>
                    <div
                      className="mt-2 px-3.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md"
                      style={{
                        backgroundColor: hypr.tooltipBg,
                        color: hypr.text,
                      }}
                    >
                      Tuesday, Dec 8 &bull; GOOD NIGHT
                    </div>
                  </div>

                  {/* Right Column Widgets */}
                  <div className="flex flex-col gap-2 md:w-[200px] lg:w-[215px] shrink-0 w-full">
                    {/* Mini Weather Widget (Colored top + 4 rounded hourly cards inside dark frame) */}
                    <div
                      className="rounded-[10px] p-2 backdrop-blur-xl shadow-lg flex flex-col gap-1.5"
                      style={{
                        backgroundColor: hypr.cardBg,
                        color: hypr.text,
                      }}
                    >
                      <div
                        className="p-2.5 rounded-lg"
                        style={{
                          background: `linear-gradient(135deg, ${theme.swatches[4]} 0%, ${theme.swatches[3]} 100%)`,
                          color: theme.swatches[0],
                        }}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="text-[7.5px] font-extrabold uppercase tracking-wider opacity-75">
                              Cloudy
                            </div>
                            <div className="text-[20px] font-black leading-tight">23&deg;C</div>
                          </div>
                          <div className="flex flex-col items-end gap-0.5">
                            <span
                              className="w-6 h-6 rounded-full flex items-center justify-center"
                              style={{
                                backgroundColor: hypr.tooltipBg,
                                color: hypr.text,
                              }}
                            >
                              <CloudSun className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-[7px] font-bold opacity-75">&uarr; 30&deg; &darr; 20&deg;</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-[8px] font-bold mt-1.5 pt-1 border-t border-black/10 opacity-80">
                          <span className="inline-flex items-center gap-0.5">
                            <MapPin className="w-2.5 h-2.5" /> Indonesia
                          </span>
                          <RefreshCw className="w-2.5 h-2.5" />
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-1 text-center text-[7.5px]">
                        {[
                          { t: '2 AM', temp: '21\u00B0', Icon: CloudSun },
                          { t: '5 AM', temp: '21\u00B0', Icon: CloudSun },
                          { t: '8 AM', temp: '25\u00B0', Icon: CloudSun },
                          { t: '11 AM', temp: '27\u00B0', Icon: CloudRain },
                        ].map((h) => (
                          <div
                            key={h.t}
                            className="flex flex-col items-center gap-0.5 py-1.5 px-1 rounded-lg"
                            style={{ backgroundColor: hypr.mutedBg }}
                          >
                            <span className="opacity-65 text-[7px]">{h.t}</span>
                            <h.Icon className="w-2.5 h-2.5 opacity-85" />
                            <span className="font-bold">{h.temp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Mini Socials & Contact Widget */}
                    <div
                      className="rounded-[10px] p-2.5 backdrop-blur-xl shadow-lg flex flex-col gap-1.5"
                      style={{
                        backgroundColor: hypr.cardBg,
                        color: hypr.text,
                      }}
                    >
                      <div className="flex items-center justify-between text-[9.5px] font-extrabold px-0.5">
                        <span>Socials &amp; Contact</span>
                        <span
                          className="px-1.5 py-0.5 rounded-full text-[7px] font-bold"
                          style={{ backgroundColor: hypr.mutedBgStrong }}
                        >
                          Message
                        </span>
                      </div>
                      {[
                        {
                          name: 'GitHub',
                          handle: '@deriana',
                          icon: (
                            <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current" aria-hidden="true">
                              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                            </svg>
                          ),
                        },
                        {
                          name: 'Instagram',
                          handle: '@hi_deri_',
                          icon: (
                            <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                            </svg>
                          ),
                        },
                        {
                          name: 'LinkedIn',
                          handle: '/in/deryana-ma-ruf...',
                          icon: (
                            <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current" aria-hidden="true">
                              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                            </svg>
                          ),
                        },
                        {
                          name: 'Hugging Face',
                          handle: '@deryana',
                          icon: (
                            <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-none stroke-current" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="12" cy="11" r="8.5" />
                              <path d="M9 9.5v.5M15 9.5v.5" strokeWidth="2.2" />
                              <path d="M9.2 13.3c.7 1 1.7 1.5 2.8 1.5s2.1-.5 2.8-1.5" />
                            </svg>
                          ),
                        },
                      ].map((s) => (
                        <div
                          key={s.name}
                          className="px-2 py-1 rounded-xl flex items-center justify-between gap-2 text-[8.5px]"
                          style={{ backgroundColor: hypr.mutedBg }}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className="w-4 h-4 rounded-md flex items-center justify-center shrink-0"
                              style={{
                                backgroundColor: theme.swatches[4],
                                color: theme.swatches[0],
                              }}
                            >
                              {s.icon}
                            </span>
                            <div className="min-w-0 leading-tight">
                              <div className="font-bold truncate">{s.name}</div>
                              <div className="text-[7px] opacity-65 truncate">{s.handle}</div>
                            </div>
                          </div>
                          <ArrowUpRight className="w-2.5 h-2.5 opacity-55 shrink-0" />
                        </div>
                      ))}
                      <div
                        className="mt-0.5 py-1.5 px-2 rounded-lg inline-flex items-center justify-center gap-1 text-[8.5px] font-extrabold truncate"
                        style={{
                          backgroundColor: theme.swatches[3],
                          color: theme.swatches[0],
                        }}
                      >
                        <Mail className="w-2.5 h-2.5 shrink-0" />
                        <span className="truncate">{PROFILE.email}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mini Bottom Floating Dock */}
                <div className="flex justify-center pt-1">
                  <div
                    className="rounded-full px-3 py-1.5 flex items-center gap-2.5 backdrop-blur-xl border text-[10px] font-bold"
                    style={{
                      backgroundColor: hypr.barBg,
                      borderColor: `color-mix(in srgb, ${theme.swatches[3]} 25%, transparent)`,
                      color: hypr.text,
                    }}
                  >
                    <span
                      title="Open App Launcher"
                      className="group/tip relative w-5 h-5 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                    >
                      <LayoutGrid className="w-3 h-3" />
                      <span
                        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                        style={{
                          backgroundColor: hypr.tooltipBg,
                          color: hypr.text,
                          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                        }}
                      >
                        App Launcher
                      </span>
                    </span>
                    {[
                      { icon: Terminal, label: 'Terminal', tip: 'Launch Kitty Terminal' },
                      { icon: FolderOpen, label: 'Files', tip: 'Open Thunar Files' },
                      { icon: User, label: 'About', tip: 'About Deryana' },
                      { icon: Briefcase, label: 'Projects', tip: 'Projects Showcase' },
                      { icon: FileText, label: 'Resume', tip: 'Curriculum Vitae' },
                      { icon: Mail, label: 'Contact', tip: 'Get in Touch' },
                    ].map((d) => (
                      <span
                        key={d.label}
                        title={d.tip}
                        className="group/tip relative inline-flex items-center gap-1 opacity-85 hidden sm:inline-flex"
                      >
                        <d.icon className="w-3 h-3" />
                        <span>{d.label}</span>
                        <span
                          className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                          style={{
                            backgroundColor: hypr.tooltipBg,
                            color: hypr.text,
                            borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                          }}
                        >
                          {d.tip}
                        </span>
                      </span>
                    ))}
                    <span
                      className={`hidden sm:inline-block w-px h-3.5 ${
                        isLight ? 'bg-black/15' : 'bg-white/15'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      title="Shutdown / Back to Landing Page"
                      className={`group/tip relative hidden sm:inline-flex items-center gap-1 ${
                        isLight ? 'text-rose-600' : 'text-rose-300'
                      }`}
                    >
                      <Power className="w-3 h-3" />
                      <span>Exit</span>
                      <span
                        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                        style={{
                          backgroundColor: hypr.tooltipBg,
                          color: hypr.text,
                          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                        }}
                      >
                        Return to Landing Page
                      </span>
                    </span>
                    <span className="sm:hidden text-[10px] opacity-85">Tap to Enter Hyprland OS</span>
                  </div>
                </div>
              </div>

              {/* Miniature Mobile Shell (1:1 match with MobileShell on Mobile) */}
              <div className="md:hidden relative z-10 px-3 pt-2.5 pb-3 flex flex-col gap-2.5">
                {/* Mobile Status Bar + Dynamic Island */}
                <div
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 text-[11px] font-bold text-white"
                  style={{ textShadow: '0 1px 6px rgba(0,0,0,0.75)' }}
                >
                  <span className="font-mono-code font-extrabold justify-self-start tabular-nums">
                    {clockText}
                  </span>
                  <div
                    className="px-2.5 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md border max-w-[140px]"
                    style={{
                      backgroundColor: 'rgba(12, 12, 16, 0.78)',
                      borderColor: 'rgba(255, 255, 255, 0.12)',
                    }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: theme.swatches[3] }}
                    />
                    <span className="text-[10px] font-semibold truncate text-white">
                      {theme.trackTitle}
                    </span>
                    <span className="flex items-end gap-[1.5px] h-2 shrink-0">
                      <span className="w-[1.5px] h-1.5 rounded-full opacity-75" style={{ backgroundColor: theme.swatches[3] }} />
                      <span className="w-[1.5px] h-2 rounded-full" style={{ backgroundColor: theme.swatches[3] }} />
                      <span className="w-[1.5px] h-1 rounded-full opacity-75" style={{ backgroundColor: theme.swatches[3] }} />
                    </span>
                  </div>
                  <div className="justify-self-end flex items-center gap-1">
                    {isLight ? (
                      <Moon className="w-3.5 h-3.5 opacity-90" />
                    ) : (
                      <Sun className="w-3.5 h-3.5 opacity-90" />
                    )}
                    <Search className="w-3.5 h-3.5 opacity-90" />
                    <Power className="w-3.5 h-3.5 text-rose-400" />
                  </div>
                </div>

                {/* Mobile Hero Clock */}
                <div className="text-center py-1 select-none">
                  <div
                    className="text-3xl font-black tracking-tight tabular-nums leading-none"
                    style={{
                      color: theme.swatches[4],
                      textShadow: `0 4px 20px ${theme.swatches[0]}`,
                    }}
                  >
                    {clockText}
                  </div>
                  <div
                    className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold backdrop-blur-md"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 65%, transparent)`,
                      color: theme.swatches[4],
                    }}
                  >
                    Tue, Dec 8
                  </div>
                </div>

                {/* Mobile Profile Card */}
                <div
                  className="rounded-2xl overflow-hidden border backdrop-blur-xl"
                  style={{
                    backgroundColor: hypr.cardBg,
                    borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    color: hypr.text,
                  }}
                >
                  <div className="h-24 relative overflow-hidden">
                    <img
                      src={profileBannerImg}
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
                  <div className="px-3 pb-2.5 -mt-6 relative flex items-end justify-between gap-2">
                    <div className="flex items-end gap-2 min-w-0">
                      <div className="relative shrink-0">
                        <img
                          src={avatarImg}
                          alt={PROFILE.fullName}
                          className="w-11 h-11 rounded-xl border-2 object-cover shadow-md"
                          style={{ borderColor: theme.swatches[3] }}
                        />
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-black" />
                      </div>
                      <div className="min-w-0 pb-0.5">
                        <p className="text-[11px] font-extrabold truncate leading-tight">
                          {PROFILE.fullName}
                        </p>
                        <p className="text-[9px] opacity-75 truncate">
                          Backend Developer &amp; DevOps Engineer
                        </p>
                      </div>
                    </div>
                    <span
                      className="text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0"
                      style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                    >
                      About â†’
                    </span>
                  </div>
                </div>

                {/* Mobile 2-Col Widgets: Music + Weather */}
                <div className="grid grid-cols-2 gap-2">
                  <div
                    className="rounded-2xl p-2.5 flex flex-col justify-between gap-2 border relative overflow-hidden text-white"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 82%, transparent)`,
                      borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-white/85">
                        <Music className="w-2.5 h-2.5" style={{ color: theme.swatches[3] }} />
                        Music
                      </span>
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                      >
                        <Play className="w-2.5 h-2.5" />
                      </span>
                    </div>
                    <div>
                      <p className="text-[10px] font-extrabold truncate">{theme.trackTitle}</p>
                      <p className="text-[9px] text-white/75 truncate">{theme.trackArtist}</p>
                    </div>
                  </div>

                  <div
                    className="rounded-2xl p-2.5 flex flex-col justify-between gap-1.5 border backdrop-blur-xl"
                    style={{
                      backgroundColor: hypr.cardBg,
                      borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                      color: hypr.text,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider opacity-65">
                        Cloudy
                      </span>
                      <CloudSun className="w-3.5 h-3.5 opacity-80" />
                    </div>
                    <div>
                      <p className="text-base font-black leading-none">23&deg;C</p>
                      <p className="text-[9px] opacity-70 flex items-center gap-1 mt-1">
                        <MapPin className="w-2.5 h-2.5" /> Indonesia
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mobile Social Links Row */}
                <div
                  className="rounded-2xl p-2 grid grid-cols-4 gap-1.5 border backdrop-blur-xl"
                  style={{
                    backgroundColor: hypr.cardBg,
                    borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    color: hypr.text,
                  }}
                >
                  {[
                    <svg key="gh" viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>,
                    <svg key="ig" viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>,
                    <svg key="li" viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>,
                    <span key="hf" className="text-[10px] font-black tracking-tight leading-none" aria-hidden="true">
                      HF
                    </span>,
                  ].map((icon, idx) => (
                    <span
                      key={idx}
                      className="py-1.5 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: hypr.mutedBg }}
                    >
                      {icon}
                    </span>
                  ))}
                </div>

                {/* Mobile App Icon Grid */}
                <div className="grid grid-cols-4 gap-2 pt-0.5">
                  {[
                    { label: 'Resume', icon: FileText, accent: false },
                    { label: 'Contact', icon: Mail, accent: false },
                    { label: 'Wallpaper', icon: ImageIcon, accent: false },
                    { label: 'Music', icon: Music, accent: true },
                  ].map((app) => (
                    <div key={app.label} className="flex flex-col items-center gap-1">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md backdrop-blur-md"
                        style={{
                          backgroundColor: app.accent ? theme.swatches[3] : hypr.cardBg,
                          color: app.accent ? theme.swatches[0] : hypr.text,
                        }}
                      >
                        <app.icon className="w-4 h-4" />
                      </div>
                      <span
                        className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 55%, transparent)`,
                          color: theme.swatches[4],
                        }}
                      >
                        {app.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Mobile Compact Palette Row */}
                <div
                  className="rounded-2xl p-2 flex items-center justify-between gap-1.5 border backdrop-blur-xl"
                  style={{
                    backgroundColor: hypr.cardBg,
                    borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    color: hypr.text,
                  }}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Palette className="w-3.5 h-3.5 shrink-0" style={{ color: hypr.iconAccent }} />
                    <div className="flex gap-1">
                      {theme.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span
                      className="px-1.5 py-0.5 rounded-full text-[8px] font-extrabold inline-flex items-center gap-0.5"
                      style={{ backgroundColor: hypr.mutedBg }}
                    >
                      <LayoutList className="w-2.5 h-2.5" style={{ color: hypr.iconAccent }} />
                      Simple
                    </span>
                    <span
                      className="px-1.5 py-0.5 rounded-full text-[8px] font-extrabold"
                      style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                    >
                      Sync
                    </span>
                    <span
                      className="p-1 rounded-full"
                      style={{ backgroundColor: hypr.mutedBg }}
                    >
                      <Shuffle className="w-2.5 h-2.5" />
                    </span>
                    <span
                      className="p-1 rounded-full text-rose-400"
                      style={{ backgroundColor: hypr.mutedBg }}
                    >
                      <RotateCcw className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>

                {/* Mobile Smartphone Floating Bottom Dock */}
                <div className="pt-1">
                  <div
                    className="mx-auto max-w-[240px] rounded-2xl px-2 py-1.5 grid grid-cols-4 gap-1 backdrop-blur-xl border shadow-xl"
                    style={{
                      backgroundColor: hypr.barBg,
                      borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    }}
                  >
                    {[
                      { label: 'About', icon: User, accent: true },
                      { label: 'Projects', icon: Images, accent: false },
                      { label: 'Files', icon: FolderOpen, accent: false },
                      { label: 'Terminal', icon: Terminal, accent: false },
                    ].map((app) => (
                      <div key={app.label} className="flex flex-col items-center gap-0.5">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center shadow-sm"
                          style={{
                            backgroundColor: app.accent ? theme.swatches[3] : hypr.cardBg,
                            color: app.accent ? theme.swatches[0] : hypr.text,
                          }}
                        >
                          <app.icon className="w-3.5 h-3.5" />
                        </div>
                        <span
                          className="text-[8px] font-bold leading-none"
                          style={{ color: hypr.text }}
                        >
                          {app.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
);

