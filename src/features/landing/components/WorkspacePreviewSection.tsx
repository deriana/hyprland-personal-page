import React, { useState } from 'react';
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
  Pause,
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
  VolumeX,
} from 'lucide-react';
import avatarImg from '../../../assets/avatar.webp';
import { PROFILE } from '../../../data/portfolio';
import type { ThemePalette } from '../../../data/themes';
import { SocialIcon } from '../../../shared/components/BrandIcon';
import { readStorage, writeStorage } from '../../../shared/utils/storage';
import type { MusicTrack } from '../../workspace/MusicModal';
import { pickRandomAzuki, type HyprTokens, type NeutralTokens } from '../data/landingData';

interface WorkspacePreviewSectionProps {
  theme: ThemePalette;
  activeWallpaper: string;
  clockText: string;
  isLight: boolean;
  isMobile: boolean;
  neutral: NeutralTokens;
  hypr: HyprTokens;
  previewRef: React.RefObject<HTMLDivElement | null>;
  currentTrack: MusicTrack | null;
  isPlaying: boolean;
  isMuted: boolean;
  onBootToOs: () => void;
}

export const WorkspacePreviewSection: React.FC<WorkspacePreviewSectionProps> = React.memo(({
  theme,
  activeWallpaper,
  clockText,
  isLight,
  isMobile,
  neutral,
  hypr,
  previewRef,
  currentTrack,
  isPlaying,
  isMuted,
  onBootToOs,
}) => {
  const [azukiAvatar] = useState<string>(() => pickRandomAzuki());
  const [previewWorkspace, setPreviewWorkspace] = useState<1 | 2 | 3>(() => {
    const saved = readStorage<number>('hypr_workspace', 2);
    return saved === 1 || saved === 3 ? saved : 2;
  });
  const handleSelectPreviewWorkspace = (e: React.MouseEvent, ws: 1 | 2 | 3) => {
    e.stopPropagation();
    setPreviewWorkspace(ws);
    writeStorage('hypr_workspace', ws);
  };
  return (          <section id="hyprland-os" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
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
                  className={`inline-flex items-center gap-1.5 w-fit font-mono-code text-[11px] transition-opacity opacity-95 hover:opacity-100 ${neutral.textMuted}`}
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
                title="Open interactive Workspace fullscreen"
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
                <span>Open Workspace</span>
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
              aria-label="Open interactive Workspace fullscreen"
              className="hypr-section group relative rounded-3xl overflow-hidden border shadow-lg md:shadow-[0_24px_64px_rgba(0,0,0,0.55)] cursor-pointer select-none md:transition-transform md:duration-300 md:hover:scale-[1.006] focus-visible:outline-none focus-visible:ring-2"
              style={{
                backgroundColor: hypr.frameBg,
                borderColor: `color-mix(in srgb, ${theme.swatches[3]} 32%, transparent)`,
                contain: 'layout paint',
              }}
            >
              {/* Miniature WallpaperBackdrop */}
              <div className="absolute inset-0 pointer-events-none">
                <img
                  src={activeWallpaper}
                  alt="Hyprland desktop wallpaper preview"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center md:blur-[3px] transform-gpu"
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

              {/* Miniature Desktop Shell (Desktop / Tablet — skipped on mobile to avoid heavy DOM) */}
              {!isMobile && (
              <div className="hidden md:flex relative z-10 p-3 sm:p-4 flex-col justify-between gap-3 min-h-[540px] lg:min-h-[580px] pointer-events-none">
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
                    <div className="hidden sm:flex items-center gap-1.5 max-w-[195px] pointer-events-none">
                      {isPlaying ? (
                        <Pause className="w-2.5 h-2.5 shrink-0" style={{ color: hypr.iconAccent }} />
                      ) : (
                        <Play className="w-2.5 h-2.5 shrink-0" style={{ color: hypr.iconAccent }} />
                      )}
                      <Music2 className="w-3 h-3 shrink-0 opacity-75" />
                      <span className="truncate">
                        {currentTrack ? currentTrack.title : 'Select Music'}
                      </span>
                      {isMuted ? (
                        <VolumeX className="w-3 h-3 shrink-0 opacity-65" />
                      ) : (
                        <Volume2 className="w-3 h-3 shrink-0" style={{ color: hypr.iconAccent }} />
                      )}
                    </div>
                  </div>

                  {/* Center: Time | Workspace Pills | Date */}
                  <div
                    title="Workspaces, System Clock & Calendar"
                    className="group/tip relative md:absolute md:left-1/2 md:-translate-x-1/2 px-2.5 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md tabular-nums"
                    style={{
                      backgroundColor: hypr.barBg,
                      color: hypr.text,
                    }}
                  >
                    <span className="font-bold px-0.5">{clockText}</span>
                    <span
                      className="w-px h-2.5 opacity-20"
                      style={{ backgroundColor: 'currentColor' }}
                      aria-hidden="true"
                    />
                    <span className="inline-flex items-center gap-1 px-0.5">
                      {([1, 2, 3] as const).map((ws) => {
                        const isActive = previewWorkspace === ws;
                        return (
                          <button
                            key={ws}
                            type="button"
                            onClick={(e) => handleSelectPreviewWorkspace(e, ws)}
                            aria-label={`Preview Workspace ${ws}`}
                            className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                              isActive ? 'w-5' : 'w-2 hover:opacity-90'
                            }`}
                            style={
                              isActive
                                ? {
                                    backgroundColor: theme.swatches[3],
                                    boxShadow: `0 0 8px ${theme.swatches[3]}88`,
                                  }
                                : {
                                    backgroundColor: isLight
                                      ? 'rgba(0, 0, 0, 0.25)'
                                      : 'rgba(255, 255, 255, 0.28)',
                                  }
                            }
                          />
                        );
                      })}
                    </span>
                    <span
                      className="hidden sm:block w-px h-2.5 opacity-20"
                      style={{ backgroundColor: 'currentColor' }}
                      aria-hidden="true"
                    />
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
                      Workspaces, Clock &amp; Date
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
                      { icon: Power, tip: 'Exit Workspace', cls: '', accent: true },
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

                {previewWorkspace === 1 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 flex-1 min-h-[380px] font-mono-code text-[8px] leading-tight">
                    {/* Left: Tall journalctl -f stream */}
                    <div
                      className="rounded-xl border p-2.5 backdrop-blur-md flex flex-col"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 65%, transparent)`,
                        borderColor: theme.swatches[3],
                        color: hypr.text,
                      }}
                    >
                      <div className="flex justify-between text-[8px] border-b border-white/10 pb-1 shrink-0">
                        <span><b className="px-1 py-0.5 rounded bg-sky-500/20 text-sky-300 mr-1">journalctl -f</b> cluster &amp; api stream</span>
                        <span className="text-emerald-300">● live</span>
                      </div>
                      <div className="space-y-1 py-1.5 text-[7px] flex-1 overflow-hidden">
                        <div><span className="opacity-55">23:10:28</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[postgres-0]</span> database system ready (max_conn=200)</div>
                        <div><span className="opacity-55">23:10:35</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[ollama]</span> GPU compute ready: CUDA 12.6 Q4_K_M</div>
                        <div><span className="opacity-55">23:10:41</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[systemd]</span> Started k3s-agent.service Worker</div>
                        <div><span className="opacity-55">23:10:43</span> <span className="text-emerald-300">[OK]</span> <span className="text-sky-300">[wireguard]</span> wg0 handshake peer 10.100.10.1</div>
                        <div><span className="opacity-55">23:10:46</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[haproxy-dmz]</span> 10.100.10.12 -&gt; :30080 GET /healthz 200</div>
                        <div><span className="opacity-55">23:10:49</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[traefik-lb]</span> TLSv1.3 resumed api.internal.prod</div>
                        <div><span className="opacity-55">23:10:52</span> <span className="text-emerald-300">[OK]</span> <span className="text-sky-300">[sealed-sec]</span> Unsealed backend-api-secret</div>
                        <div><span className="opacity-55">23:10:55</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[postgres-0]</span> checkpoint complete: 128 buffers</div>
                        <div><span className="opacity-55">23:10:58</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[gov-datahub]</span> gRPC SyncBatch 42 rows via mTLS</div>
                        <div><span className="opacity-55">23:11:01</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[redis-lock]</span> Idempotency key settled: tx_99481a</div>
                        <div><span className="opacity-55">23:11:05</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[ollama]</span> POST /api/chat ruriru-lora 43.2 tok/s</div>
                        <div><span className="opacity-55">23:11:08</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[whisper-sse]</span> SSE chunk #194 transcribed (ja)</div>
                        <div><span className="opacity-55">23:11:10</span> <span className="text-amber-300">[WARN]</span> <span className="text-sky-300">[haproxy-dmz]</span> Slow response /v1/reports (312ms)</div>
                        <div><span className="opacity-55">23:11:14</span> <span className="text-emerald-300">[OK]</span> <span className="text-sky-300">[k3s-worker]</span> Node 10.100.10.8 Ready</div>
                        <div><span className="opacity-55">23:11:19</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[prometheus]</span> Scrape k3s-production (18 metrics)</div>
                        <div><span className="opacity-55">23:11:22</span> <span className="text-emerald-300">[OK]</span> <span className="text-sky-300">[backup-cron]</span> pg_dump uploaded to minio</div>
                        <div><span className="opacity-55">23:11:28</span> <span className="opacity-70">[INFO]</span> <span className="text-sky-300">[ollama]</span> KV cache hit 91.4% • 2.1/4.0 GiB</div>
                        <div><span className="opacity-55">23:11:31</span> <span className="text-emerald-300">[OK]</span> <span className="text-sky-300">[argo-cd]</span> backend-prod Synced &amp; Healthy</div>
                      </div>
                      <div className="flex justify-between text-[6.5px] opacity-65 pt-1 border-t border-white/10 mt-auto shrink-0">
                        <span>Selected: backend-api-7f9b8c</span>
                        <span>unit: k3s.service • follow: on</span>
                      </div>
                    </div>

                    {/* Right: Mini k9s + nano YAML */}
                    <div className="grid grid-rows-2 gap-2.5">
                      <div
                        className="rounded-xl border p-2 backdrop-blur-md flex flex-col"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 58%, transparent)`,
                          borderColor: `color-mix(in srgb, ${theme.swatches[2]} 45%, transparent)`,
                          color: hypr.text,
                        }}
                      >
                        <div className="flex items-center justify-between text-[7.5px] opacity-85 border-b border-white/10 pb-1 shrink-0">
                          <span><b className="px-1 py-0.5 rounded bg-emerald-500/20 text-emerald-300 mr-1">k9s</b> ctx: k3s-production</span>
                          <span>Nodes: 3 Ready</span>
                        </div>
                        <div className="grid grid-cols-[54px_1fr_28px_40px_28px] gap-1 px-1 py-0.5 text-[6.5px] opacity-55 border-b border-white/10 shrink-0">
                          <span>NS</span><span>NAME</span><span>RDY</span><span>STATUS</span><span className="text-right">CPU</span>
                        </div>
                        <div className="space-y-[2px] py-1 flex-1 overflow-hidden">
                          {[
                            ['production', 'backend-api-7f9b8', '1/1', 'Running', '42m'],
                            ['production', 'gov-datahub-sync', '1/1', 'Running', '64m'],
                            ['ai-runtime', 'ollama-qwen25-3b-0', '1/1', 'Running', '410m'],
                            ['ai-runtime', 'whisper-sse-6c8f', '1/1', 'Running', '145m'],
                            ['ingress', 'traefik-lb-84f9d', '1/1', 'Running', '27m'],
                            ['data', 'postgres-primary-0', '1/1', 'Running', '112m'],
                            ['data', 'redis-cluster-0', '1/1', 'Running', '19m'],
                          ].map(([ns, pod, rdy, st, cpu], idx) => (
                            <div
                              key={pod}
                              className={`grid grid-cols-[54px_1fr_28px_40px_28px] gap-1 px-1 py-0.5 rounded text-[7px] ${
                                idx === 0 ? 'bg-sky-700/80 text-white font-bold' : 'opacity-85'
                              }`}
                            >
                              <span className="truncate opacity-75">{ns}</span>
                              <span className="truncate">{pod}</span>
                              <span>{rdy}</span>
                              <span className="text-emerald-300">{st}</span>
                              <span className="text-right">{cpu}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div
                        className="rounded-xl border p-2 backdrop-blur-md flex flex-col"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 58%, transparent)`,
                          borderColor: `color-mix(in srgb, ${theme.swatches[2]} 45%, transparent)`,
                          color: hypr.text,
                        }}
                      >
                        <div className="flex justify-between text-[7.5px] border-b border-white/10 pb-1 shrink-0">
                          <span className="opacity-75">GNU nano 8.2</span>
                          <span className="font-bold">05-backend-deployment.yaml</span>
                          <span className="text-amber-300">Modified</span>
                        </div>
                        <div className="space-y-0.5 py-1 text-[7px] leading-tight flex-1 overflow-hidden">
                          <div><span className="opacity-40 mr-1.5">1</span><span className="text-sky-300">apiVersion</span>: <span className="text-emerald-300">apps/v1</span></div>
                          <div><span className="opacity-40 mr-1.5">2</span><span className="text-sky-300">kind</span>: <span className="text-emerald-300">Deployment</span></div>
                          <div><span className="opacity-40 mr-1.5">3</span><span className="text-sky-300">metadata</span>: <span className="opacity-75">name: <span className="text-emerald-300">backend-api</span></span></div>
                          <div><span className="opacity-40 mr-1.5">4</span><span className="text-sky-300">spec</span>: <span className="opacity-75">replicas: <span className="text-amber-300">2</span></span></div>
                          <div><span className="opacity-40 mr-1.5">5</span>  <span className="text-sky-300">containers</span>:</div>
                          <div><span className="opacity-40 mr-1.5">6</span>  - <span className="text-sky-300">name</span>: <span className="text-emerald-300">backend-api</span></div>
                          <div><span className="opacity-40 mr-1.5">7</span>    <span className="text-sky-300">image</span>: <span className="text-emerald-300">ghcr.io/deriana/backend-api:v2.4.1</span></div>
                          <div><span className="opacity-40 mr-1.5">8</span>    <span className="text-sky-300">ports</span>: [&#123; <span className="text-sky-300">containerPort</span>: <span className="text-amber-300">8080</span> &#125;]</div>
                          <div><span className="opacity-40 mr-1.5">9</span>    <span className="text-sky-300">secretRef</span>: <span className="opacity-80">&#123; name: backend-api-secret &#125;</span></div>
                          <div><span className="opacity-40 mr-1.5">10</span>   <span className="text-sky-300">resources</span>: <span className="opacity-80">&#123; cpu: 250m, mem: 512Mi &#125;</span></div>
                          <div><span className="opacity-40 mr-1.5">11</span>   <span className="text-sky-300">livenessProbe</span>: <span className="opacity-80">&#123; path: /healthz &#125;</span></div>
                        </div>
                        <div className="flex justify-between text-[6.5px] opacity-65 pt-0.5 border-t border-white/10 mt-auto shrink-0">
                          <span>^G Help  ^O Write Out  ^W Search</span>
                          <span>YAML</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : previewWorkspace === 3 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 flex-1 min-h-[380px] font-mono-code text-[8px] leading-tight">
                    {/* Left: Full Mini btop */}
                    <div
                      className="rounded-xl border p-2 backdrop-blur-md flex flex-col gap-1.5"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 65%, transparent)`,
                        borderColor: theme.swatches[3],
                        color: hypr.text,
                      }}
                    >
                      <div className="flex items-center justify-between text-[7.5px] opacity-80">
                        <span><b className="text-rose-400">¹</b>cpu <b className="text-rose-400">²</b>menu preset *</span>
                        <span>23:03:27  BAT <span className="text-emerald-400">●</span> 100%  0.00W  2000ms</span>
                      </div>

                      {/* CPU + GPU Box */}
                      <div className="rounded-lg border border-white/15 p-1.5 grid grid-cols-[1.05fr_0.95fr] gap-2">
                        <div className="flex flex-col justify-between gap-1">
                          <div className="flex justify-between text-[7.5px]">
                            <span style={{ color: theme.swatches[3] }}>i5-10210U</span>
                            <span className="opacity-70">17%</span>
                          </div>
                          <div className="h-5 flex items-end gap-[1.5px]">
                            {[34, 48, 38, 62, 54, 46, 70, 58, 42, 50, 66, 44, 52, 38, 48, 42].map((v, i) => (
                              <span
                                key={i}
                                className="flex-1 rounded-t-[1px]"
                                style={{ height: `${v}%`, backgroundColor: theme.swatches[3], opacity: 0.8 }}
                              />
                            ))}
                          </div>
                          <div className="text-[7px] opacity-80">
                            GPU <span className="text-amber-300">■■■■■■■■</span>···· 54% <span className="text-sky-300">1.64W</span>
                          </div>
                        </div>
                        <div className="flex flex-col justify-between text-[7px]">
                          <div className="flex justify-between opacity-80">
                            <span>CPU</span>
                            <span>2.4 GHz · 59°C</span>
                          </div>
                          <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
                            <span>C0 16% 56°C</span><span>C1 14% 57°C</span>
                            <span>C2 18% 58°C</span><span>C3 20% 59°C</span>
                            <span>C4 22% 56°C</span><span>C5 17% 57°C</span>
                            <span>C6 17% 58°C</span><span>C7 15% 59°C</span>
                          </div>
                          <div className="text-right opacity-70">Load avg: 2.81 2.63 1.60</div>
                        </div>
                      </div>

                      {/* Bottom Split: Mem/Disks/Net + Proc */}
                      <div className="grid grid-cols-[0.88fr_1.12fr] gap-1.5 flex-1 min-h-0">
                        <div className="flex flex-col gap-1.5 min-h-0">
                          <div className="rounded-lg border border-white/15 p-1.5 grid grid-cols-2 gap-1.5">
                            <div className="space-y-1">
                              <div className="flex justify-between text-[7.5px]"><span><b className="text-rose-400">³</b>mem</span><span>15.2G</span></div>
                              <div><div className="flex justify-between text-[7px]"><span>Used</span><span>7.89G</span></div><div className="h-1 rounded bg-amber-400/80 w-3/4" /></div>
                              <div><div className="flex justify-between text-[7px]"><span>Avail</span><span>7.37G</span></div><div className="h-1 rounded bg-yellow-400/75 w-1/2" /></div>
                              <div><div className="flex justify-between text-[7px]"><span>Cache</span><span>8.46G</span></div><div className="h-1 rounded bg-sky-400/80 w-4/5" /></div>
                              <div><div className="flex justify-between text-[7px]"><span>Free</span><span>432M</span></div><div className="h-1 rounded bg-emerald-400/80 w-1/5" /></div>
                            </div>
                            <div className="space-y-1">
                              <div className="flex justify-between text-[7.5px]"><span>disks</span><span>IO</span></div>
                              <div><div className="flex justify-between text-[7px]"><span>root</span><span>234G</span></div><div className="h-1 rounded bg-rose-400/80 w-4/5" /></div>
                              <div><div className="flex justify-between text-[7px]"><span>swap</span><span>15G</span></div><div className="h-1 rounded bg-rose-400/60 w-1/6" /></div>
                              <div><div className="flex justify-between text-[7px]"><span>home</span><span>234G</span></div><div className="h-1 rounded bg-rose-400/80 w-3/4" /></div>
                              <div><div className="flex justify-between text-[7px]"><span>srv</span><span>234G</span></div><div className="h-1 rounded bg-rose-400/70 w-1/3" /></div>
                            </div>
                          </div>

                          <div className="rounded-lg border border-white/15 p-1.5 flex-1 flex flex-col justify-between">
                            <div className="flex justify-between text-[7.5px]">
                              <span><b className="text-rose-400">⁴</b>net</span>
                              <span className="opacity-70">&lt;- b wlan0 -&gt;</span>
                            </div>
                            <div className="space-y-1">
                              <div className="flex justify-between text-[7px]"><span className="opacity-75">▼ download</span><span className="text-emerald-300 font-bold">5.34 KiB/s</span></div>
                              <div className="h-2.5 flex items-end gap-[1.5px]">
                                {[35, 55, 40, 70, 45, 80, 50, 65, 38, 72, 48, 60].map((v, i) => (
                                  <span key={i} className="flex-1 bg-emerald-400/75 rounded-t-[1px]" style={{ height: `${v}%` }} />
                                ))}
                              </div>
                              <div className="flex justify-between text-[7px]"><span className="opacity-75">▲ upload</span><span className="text-sky-300 font-bold">6.93 KiB/s</span></div>
                              <div className="h-2.5 flex items-end gap-[1.5px]">
                                {[28, 45, 62, 35, 52, 40, 68, 44, 58, 36, 50, 42].map((v, i) => (
                                  <span key={i} className="flex-1 bg-sky-400/75 rounded-t-[1px]" style={{ height: `${v}%` }} />
                                ))}
                              </div>
                            </div>
                            <div className="flex justify-between text-[6.5px] opacity-65 pt-0.5 border-t border-white/10">
                              <span>1.84 GiB / 612 MiB</span>
                              <span>192.168.1.42</span>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-lg border border-white/15 p-1.5 flex flex-col justify-between overflow-hidden">
                          <div className="flex justify-between text-[7.5px] mb-0.5">
                            <span><b className="text-rose-400">⁵</b>proc <span className="opacity-70">filter</span></span>
                            <span className="opacity-70">reverse · tree</span>
                          </div>
                          <div className="grid grid-cols-[26px_46px_1fr_28px_24px] gap-1 text-[7px] opacity-75 border-b border-white/10 pb-0.5">
                            <span>Pid</span><span>Prog</span><span>Cmd</span><span className="text-right">Mem</span><span className="text-right">Cpu</span>
                          </div>
                          <div className="space-y-[2px] flex-1 overflow-hidden py-0.5">
                            {[
                              ['16266', 'spotify', '/opt/spotify', '582M', '8.3'],
                              ['7744', 'firefox', '/usr/lib/ff', '908M', '6.1'],
                              ['16118', 'spotify', '/opt/spotify', '870M', '4.7'],
                              ['19386', 'cava', 'cava', '17M', '2.5'],
                              ['1694', 'Hyprland', '--wayland', '186M', '2.8'],
                              ['949', 'k3s-serv', '/usr/bin/k3s', '706M', '1.6'],
                              ['8259', 'qs', 'qs -c sekaipo', '186M', '1.4'],
                              ['10029', 'Isolated', '/usr/lib/ff', '788M', '1.2'],
                              ['18667', 'kitty', 'kitty --fish', '42M', '2.2'],
                              ['19359', 'cmatrix', 'cmatrix -b', '3.4M', '1.1'],
                              ['7303', 'btop', 'btop --utf', '19M', '1.9'],
                              ['4120', 'ollama', 'ollama serve', '2.4G', '3.4'],
                              ['2218', 'dockerd', 'dockerd', '148M', '1.3'],
                              ['14902', 'gopls', 'gopls -stdio', '412M', '1.5'],
                            ].map(([pid, prog, cmd, mem, cpu]) => (
                              <div
                                key={pid}
                                className={`grid grid-cols-[26px_46px_1fr_28px_24px] gap-1 px-0.5 rounded text-[7px] ${
                                  pid === '10029' ? 'bg-rose-700/85 text-white font-bold' : 'opacity-85'
                                }`}
                              >
                                <span className="opacity-70">{pid}</span>
                                <span className="truncate font-semibold">{prog}</span>
                                <span className="truncate opacity-70">{cmd}</span>
                                <span className="text-right">{mem}</span>
                                <span className="text-right">{cpu}</span>
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-between text-[6.5px] opacity-65 pt-0.5 border-t border-white/10">
                            <span>↑ select · ↵ info · k kill</span>
                            <span>22/378</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: Dense Static cmatrix + cava */}
                    <div className="grid grid-rows-2 gap-2.5">
                      <div
                        className="rounded-xl border p-2.5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 58%, transparent)`,
                          borderColor: `color-mix(in srgb, ${theme.swatches[2]} 45%, transparent)`,
                          color: theme.swatches[3],
                        }}
                      >
                        <div className="grid grid-cols-14 gap-x-1 gap-y-0.5 text-[9px] leading-[1.15] text-center select-none my-auto">
                          {[
                            ['テ','ヤ','オ','シ','ク','マ','ワ','カ','サ','タ','ナ','ハ','ラ','ン'],
                            ['ス','ン','ン','レ','ソ','リ','サ','キ','シ','チ','ニ','ヒ','リ','ア'],
                            ['ト','ク','ヴ','ン','ネ','ル','ト','ク','ス','ツ','ヌ','フ','ル','イ'],
                            ['ル','ス','ラ','ハ','ヤ','レ','ホ','ケ','セ','テ','ネ','ヘ','レ','ウ'],
                            ['フ','0','キ','ミ','8','0','4','コ','ソ','ト','ノ','ホ','ロ','エ'],
                            ['ト','7','1','9','2','6','3','5','1','8','4','2','9','0'],
                          ].map((row, rIdx) =>
                            row.map((ch, cIdx) => (
                              <span
                                key={`${rIdx}-${cIdx}`}
                                style={{
                                  color: rIdx === 5 && cIdx % 3 === 0 ? '#ffffff' : theme.swatches[3],
                                  opacity: 0.25 + ((rIdx + (cIdx % 4)) * 0.12),
                                }}
                              >
                                {ch}
                              </span>
                            ))
                          )}
                        </div>
                        <span className="absolute top-1.5 right-2.5 text-[8px] opacity-45">cmatrix</span>
                      </div>
                      <div
                        className="rounded-xl border p-2.5 backdrop-blur-md relative flex flex-col justify-end"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 58%, transparent)`,
                          borderColor: `color-mix(in srgb, ${theme.swatches[2]} 45%, transparent)`,
                          color: hypr.text,
                        }}
                      >
                        <span className="absolute top-1.5 right-2.5 text-[8px] opacity-45">cava · idle</span>
                        <div className="h-24 flex items-end gap-1">
                          {[16, 28, 44, 36, 62, 78, 52, 42, 74, 60, 48, 68, 40, 56, 30, 46, 72, 58, 38, 64, 50, 34, 24, 18].map((v, i) => (
                            <span
                              key={i}
                              className="flex-1 rounded-t-[2px]"
                              style={{ height: `${v}%`, backgroundColor: theme.swatches[3], opacity: 0.85 }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                <>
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
                          src={activeWallpaper}
                          alt=""
                          width={360}
                          height={120}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
                          aria-hidden="true"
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
                              src={azukiAvatar}
                              alt={`${PROFILE.name} — Azuki oshi`}
                              width={36}
                              height={36}
                              loading="lazy"
                              decoding="async"
                              onError={(e) => {
                                if (e.currentTarget.src !== avatarImg) e.currentTarget.src = avatarImg;
                              }}
                              className="w-9 h-9 rounded-xl object-cover ring-2"
                              style={{ ['--tw-ring-color' as string]: theme.swatches[3] }}
                            />
                            <span
                              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2"
                              style={{ borderColor: theme.swatches[0] }}
                            />
                          </div>
                          <div className="min-w-0 pt-4">
                            <p className="text-[11px] font-extrabold truncate leading-tight">
                              {PROFILE.name}
                            </p>
                            <p className="text-[8px] opacity-70 truncate">
                              @{PROFILE.host} &bull; {PROFILE.location}
                            </p>
                            <p className="text-[7.5px] opacity-65 font-mono-code truncate">
                              Companion: Azuki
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
                          icon: <SocialIcon platform="GitHub" className="w-2.5 h-2.5 fill-current" />,
                        },
                        {
                          name: 'Instagram',
                          handle: '@hi_deri_',
                          icon: <SocialIcon platform="Instagram" className="w-2.5 h-2.5 fill-current" />,
                        },
                        {
                          name: 'LinkedIn',
                          handle: '/in/deryana-ma-ruf...',
                          icon: <SocialIcon platform="LinkedIn" className="w-2.5 h-2.5 fill-current" />,
                        },
                        {
                          name: 'Hugging Face',
                          handle: '@deryana',
                          icon: <SocialIcon platform="Hugging Face" className="w-2.5 h-2.5 fill-current" />,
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
                    <span className="sm:hidden text-[10px] opacity-85">Tap to Enter Workspace</span>
                  </div>
                </div>
                </>
                )}
              </div>
              )}

              {/* Miniature Mobile Shell (1:1 match with MobileShell on Mobile) */}
              {isMobile && (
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
                    className="px-2.5 py-1 rounded-full flex items-center gap-1.5 border max-w-[140px]"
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
                    className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold"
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
                  className="rounded-2xl overflow-hidden border"
                  style={{
                    backgroundColor: hypr.cardBg,
                    borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    color: hypr.text,
                  }}
                >
                  <div className="h-24 relative overflow-hidden">
                    <img
                      src={activeWallpaper}
                      alt="Profile banner"
                      loading="lazy"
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
                  <div className="px-3 pb-2.5 -mt-6 relative flex items-end justify-between gap-2">
                    <div className="flex items-end gap-2 min-w-0">
                      <div className="relative shrink-0">
                        <img
                          src={azukiAvatar}
                          alt={`${PROFILE.fullName} — Azuki oshi`}
                          width={44}
                          height={44}
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            if (e.currentTarget.src !== avatarImg) e.currentTarget.src = avatarImg;
                          }}
                          className="w-11 h-11 rounded-xl border-2 object-cover shadow-md"
                          style={{ borderColor: theme.swatches[3] }}
                        />
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-black" />
                      </div>
                      <div className="min-w-0 pt-7 pb-0.5">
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
                      About →
                    </span>
                  </div>
                </div>

                {/* Mobile 2-Col Widgets: Music + Weather */}
                <div className="grid grid-cols-2 gap-2">
                  <div
                    className="rounded-2xl p-2.5 flex flex-col justify-between gap-2 border relative overflow-hidden"
                    style={{
                      backgroundColor: hypr.cardBg,
                      borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                      color: hypr.text,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider opacity-70">
                        <Music className="w-2.5 h-2.5" style={{ color: hypr.iconAccent }} />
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
                      <p className="text-[9px] opacity-70 truncate">{theme.trackArtist}</p>
                    </div>
                  </div>

                  <div
                    className="rounded-2xl p-2.5 flex flex-col justify-between gap-1.5 border"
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
                  className="rounded-2xl p-2 grid grid-cols-4 gap-1.5 border"
                  style={{
                    backgroundColor: hypr.cardBg,
                    borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    color: hypr.text,
                  }}
                >
                  {(['GitHub', 'Instagram', 'LinkedIn', 'Hugging Face'] as const).map((platform) => (
                    <span
                      key={platform}
                      className="py-1.5 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: hypr.mutedBg }}
                    >
                      <SocialIcon platform={platform} className="w-3.5 h-3.5 fill-current" />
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
                        className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md"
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
                  className="rounded-2xl p-2 flex items-center justify-between gap-1.5 border"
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
                    className="mx-auto max-w-[240px] rounded-2xl px-2 py-1.5 grid grid-cols-4 gap-1 border shadow-xl"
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
              )}
            </div>
          </section>
  );
});

