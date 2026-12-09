import React, { useEffect, useRef, useState } from 'react';
import type { ThemePalette } from '../../data/themes';

interface TerminalRiceWorkspaceProps {
  theme: ThemePalette;
  isPlaying: boolean;
}

type PaneId = 'btop' | 'cmatrix' | 'cava';

interface ProcRow {
  pid: number;
  program: string;
  command: string;
  user: string;
  mem: string;
  cpu: number;
}

const INITIAL_PROCS: ProcRow[] = [
  { pid: 16266, program: 'spotify', command: '/opt/spotify/spotify', user: 'dery+', mem: '582M', cpu: 8.3 },
  { pid: 7744, program: 'firefox', command: '/usr/lib/firefox', user: 'dery+', mem: '908M', cpu: 6.1 },
  { pid: 16118, program: 'spotify', command: '/opt/spotify/spotify', user: 'dery+', mem: '870M', cpu: 4.7 },
  { pid: 19386, program: 'cava', command: 'cava', user: 'dery+', mem: '17M', cpu: 2.5 },
  { pid: 1694, program: 'Hyprland', command: 'Hyprland --wayland', user: 'dery+', mem: '186M', cpu: 2.8 },
  { pid: 949, program: 'k3s-serv', command: '/usr/local/bin/k3s', user: 'root', mem: '706M', cpu: 1.6 },
  { pid: 8259, program: 'qs', command: 'qs -c sekaipo', user: 'dery+', mem: '186M', cpu: 1.4 },
  { pid: 10029, program: 'Isolated', command: '/usr/lib/firefox', user: 'dery+', mem: '788M', cpu: 1.2 },
  { pid: 18667, program: 'kitty', command: 'kitty --fish', user: 'dery+', mem: '42M', cpu: 2.2 },
  { pid: 19359, program: 'cmatrix', command: 'cmatrix -b -u 4', user: 'dery+', mem: '3.4M', cpu: 1.1 },
  { pid: 7303, program: 'btop', command: 'btop --utf-force', user: 'dery+', mem: '19M', cpu: 1.9 },
  { pid: 17746, program: 'pipewire', command: '/usr/bin/pipewire', user: 'dery+', mem: '16M', cpu: 0.8 },
  { pid: 11729, program: 'fish', command: '/usr/bin/fish', user: 'dery+', mem: '12M', cpu: 0.4 },
  { pid: 6769, program: 'claude', command: 'claude --tui', user: 'dery+', mem: '202M', cpu: 0.7 },
  { pid: 4120, program: 'ollama', command: 'ollama serve', user: 'dery+', mem: '2.4G', cpu: 3.4 },
  { pid: 2218, program: 'dockerd', command: '/usr/bin/dockerd -H fd://', user: 'root', mem: '148M', cpu: 1.3 },
  { pid: 14902, program: 'gopls', command: 'gopls -mode=stdio', user: 'dery+', mem: '412M', cpu: 1.5 },
  { pid: 15110, program: 'node', command: 'vite --port 5173', user: 'dery+', mem: '164M', cpu: 1.1 },
  { pid: 1284, program: 'postgres', command: '/usr/lib/postgresql/bin/postgres', user: 'postgres', mem: '96M', cpu: 0.6 },
  { pid: 1812, program: 'waybar', command: 'waybar -c ~/.config/waybar', user: 'dery+', mem: '38M', cpu: 0.5 },
  { pid: 1844, program: 'swaync', command: 'swaync --style', user: 'dery+', mem: '24M', cpu: 0.3 },
  { pid: 1905, program: 'swww-d', command: 'swww-daemon --format xrgb', user: 'dery+', mem: '64M', cpu: 0.2 },
];

const MATRIX_CHARS =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*+=<>?/';

function makeBrailleBar(pct: number, length = 14): string {
  const filled = Math.round((Math.max(0, Math.min(100, pct)) / 100) * length);
  return '⣿'.repeat(filled) + '⣀'.repeat(Math.max(0, length - filled));
}

export const TerminalRiceWorkspace: React.FC<TerminalRiceWorkspaceProps> = ({
  theme,
  isPlaying,
}) => {
  const [focusedPane, setFocusedPane] = useState<PaneId>('btop');
  const [selectedPid, setSelectedPid] = useState<number>(10029);
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString('en-GB', { hour12: false })
  );

  // Live btop metrics state
  const [cpuTotal, setCpuTotal] = useState(17);
  const [cores, setCores] = useState([16, 14, 18, 15, 22, 17, 17, 15]);
  const [cpuHistory, setCpuHistory] = useState<number[]>([
    18, 22, 19, 25, 21, 16, 14, 19, 24, 28, 20, 17, 15, 18, 21, 19, 16, 17, 22, 17,
  ]);
  const [gpuPct, setGpuPct] = useState(54);
  const [netDown, setNetDown] = useState(5.34);
  const [netUp, setNetUp] = useState(6.93);
  const [procs, setProcs] = useState<ProcRow[]>(INITIAL_PROCS);

  const matrixCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cavaCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const themeRef = useRef(theme);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // Live btop ticker (every 1.5s)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(new Date().toLocaleTimeString('en-GB', { hour12: false }));

      setCores((prev) => {
        const next = prev.map((c) => {
          const delta = Math.round((Math.random() - 0.48) * 8);
          return Math.max(6, Math.min(82, c + delta));
        });
        const avg = Math.round(next.reduce((a, b) => a + b, 0) / next.length);
        setCpuTotal(avg);
        setCpuHistory((h) => [...h.slice(1), avg]);
        return next;
      });

      setGpuPct((g) => Math.max(24, Math.min(78, g + Math.round((Math.random() - 0.5) * 6))));
      setNetDown((d) =>
        Number(Math.max(1.2, Math.min(48.5, d + (Math.random() - 0.46) * 4.2)).toFixed(2))
      );
      setNetUp((u) =>
        Number(Math.max(0.8, Math.min(24.0, u + (Math.random() - 0.48) * 2.5)).toFixed(2))
      );

      setProcs((prev) =>
        prev.map((p) => ({
          ...p,
          cpu: Number(Math.max(0.1, Math.min(24, p.cpu + (Math.random() - 0.5) * 0.8)).toFixed(1)),
        }))
      );
    }, 1500);

    return () => window.clearInterval(timer);
  }, []);

  // cmatrix canvas animation (transparent background so wallpaper shines through)
  useEffect(() => {
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fontSize = 14;
    const colSpacing = 18;
    let cols = 0;
    let drops: { y: number; speed: number; length: number; chars: string[] }[] = [];

    const initDrops = (w: number, h: number) => {
      cols = Math.max(8, Math.floor(w / colSpacing));
      const maxRows = Math.ceil(h / fontSize);
      drops = Array.from({ length: cols }, () => {
        const len = 8 + Math.floor(Math.random() * 14);
        return {
          y: Math.random() * maxRows,
          speed: 0.16 + Math.random() * 0.24,
          length: len,
          chars: Array.from(
            { length: len },
            () => MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)]
          ),
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initDrops(rect.width, rect.height);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let frameCount = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);
        ctx.font = `600 ${fontSize}px "JetBrainsMono Nerd Font", ui-monospace, monospace`;
        ctx.textBaseline = 'top';

        const maxRows = Math.ceil(h / fontSize);
        const pal = themeRef.current;
        frameCount++;

        for (let i = 0; i < drops.length; i++) {
          const drop = drops[i];
          const x = i * colSpacing + 6;
          const headRow = Math.floor(drop.y);

          for (let j = 0; j < drop.length; j++) {
            const row = headRow - j;
            if (row < 0 || row > maxRows) continue;

            if (frameCount % 9 === 0 && Math.random() < 0.12) {
              drop.chars[j] = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
            }

            const alpha = j === 0 ? 0.95 : Math.max(0.08, 0.78 * (1 - j / drop.length));
            if (j === 0) {
              ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            } else if (j < 3) {
              ctx.fillStyle = pal.swatches[4];
              ctx.globalAlpha = alpha;
            } else {
              ctx.fillStyle = pal.swatches[3];
              ctx.globalAlpha = alpha;
            }

            ctx.fillText(drop.chars[j], x, row * fontSize);
            ctx.globalAlpha = 1;
          }

          drop.y += drop.speed;
          if (drop.y - drop.length > maxRows) {
            drop.y = -Math.random() * 8;
            drop.speed = 0.16 + Math.random() * 0.24;
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // cava canvas animation (crisp terminal bars with transparent background)
  useEffect(() => {
    const canvas = cavaCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const BAR_COUNT = 34;
    const heights = new Float32Array(BAR_COUNT).fill(10);
    const velocities = new Float32Array(BAR_COUNT).fill(0);
    const startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const draw = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w > 0 && h > 0) {
        ctx.clearRect(0, 0, w, h);
        const t = (now - startTime) / 1000;
        const playing = isPlayingRef.current;
        const pal = themeRef.current;

        const padX = 14;
        const usableW = Math.max(40, w - padX * 2);
        const gap = Math.max(4, usableW * 0.012);
        const barW = Math.max(4, (usableW - gap * (BAR_COUNT - 1)) / BAR_COUNT);
        const maxBarH = Math.max(20, h - 22);

        const beat = playing
          ? 0.65 + 0.35 * Math.pow(Math.abs(Math.sin(t * 2.4)), 1.6)
          : 0;

        const grad = ctx.createLinearGradient(0, h, 0, 12);
        grad.addColorStop(0, `${pal.swatches[2]}88`);
        grad.addColorStop(0.55, `${pal.swatches[4]}ee`);
        grad.addColorStop(1, '#ffffff');
        ctx.fillStyle = grad;
        ctx.shadowColor = `${pal.swatches[3]}66`;
        ctx.shadowBlur = playing ? 10 : 0;

        for (let i = 0; i < BAR_COUNT; i++) {
          const norm = i / (BAR_COUNT - 1);
          const arch = 0.35 + 0.65 * Math.sin(norm * Math.PI);

          let target = 4;
          if (playing) {
            const wave1 = Math.sin(t * 3.8 + i * 0.34);
            const wave2 = Math.cos(t * 2.1 - i * 0.21);
            const wave3 = Math.sin(t * 5.7 + i * 0.52) * 0.45;
            const energy = (wave1 * 0.45 + wave2 * 0.35 + wave3 * 0.2 + 1) * 0.5;
            target = 8 + energy * arch * beat * (maxBarH - 8);
          } else {
            // Gentle idle breathing ripple matching bottom CavaVisualizer
            const idle = (Math.sin(t * 1.4 + i * 0.25) + 1) * 0.5;
            target = 4 + idle * 5 * arch;
          }

          const stiffness = playing ? 0.18 : 0.08;
          const damping = 0.72;
          const force = (target - heights[i]) * stiffness;
          velocities[i] = (velocities[i] + force) * damping;
          heights[i] = Math.max(3, Math.min(maxBarH, heights[i] + velocities[i]));

          const barH = heights[i];
          const x = padX + i * (barW + gap);
          const y = h - 8 - barH;

          ctx.beginPath();
          ctx.roundRect(x, y, barW, barH, [3, 3, 1, 1]);
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const getPaneStyle = (id: PaneId): React.CSSProperties => {
    const isFocused = focusedPane === id;
    return {
      backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 52%, transparent)`,
      borderColor: isFocused
        ? theme.swatches[3]
        : `color-mix(in srgb, ${theme.swatches[2]} 42%, transparent)`,
      boxShadow: isFocused
        ? `0 14px 38px rgba(0,0,0,0.42), 0 0 18px ${theme.swatches[3]}2e`
        : '0 8px 24px rgba(0,0,0,0.28)',
      color: theme.swatches[4],
    };
  };

  return (
    <div className="fixed inset-x-3 top-12 bottom-16 z-20 grid grid-cols-1 lg:grid-cols-2 gap-2.5 pointer-events-auto">
      {/* LEFT PANE: btop System Monitor */}
      <section
        onMouseDown={() => setFocusedPane('btop')}
        onMouseEnter={() => setFocusedPane('btop')}
        aria-label="btop system monitor terminal"
        style={getPaneStyle('btop')}
        className="h-full rounded-xl border-[2px] backdrop-blur-[5px] p-2.5 flex flex-col gap-1.5 font-mono-code text-[10px] sm:text-[11px] leading-tight overflow-hidden select-none transition-all duration-200"
      >
        {/* btop top header */}
        <div className="flex items-center justify-between px-1 pb-0.5 text-[10px] opacity-90 shrink-0">
          <div className="flex items-center gap-3">
            <span>
              <span className="text-rose-400 font-bold">¹</span>cpu
            </span>
            <span>
              <span className="text-rose-400 font-bold">²</span>menu
            </span>
            <span className="opacity-75">preset *</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-bold tracking-wider">{clock}</span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <span>BAT</span>
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block" />
              <span>100%</span>
              <span className="w-16 h-2 rounded-sm bg-gradient-to-r from-rose-400 via-amber-300 to-emerald-400 inline-block" />
              <span className="opacity-75">0.00W</span>
            </span>
            <span className="opacity-75">2000ms</span>
          </div>
        </div>

        {/* CPU Box */}
        <div
          className="rounded-lg border px-2.5 py-2 shrink-0"
          style={{ borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)` }}
        >
          <div className="flex items-center justify-between text-[10px] mb-1">
            <span className="font-bold" style={{ color: theme.swatches[3] }}>
              i5-10210U
            </span>
            <span className="opacity-80">2.4 GHz</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1.1fr_1.4fr] gap-2.5 items-center">
            {/* CPU Sparkline */}
            <div className="h-10 xl:h-14 flex items-end gap-0.5 px-1 py-1 rounded bg-black/20">
              {cpuHistory.map((val, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t-sm transition-all duration-500"
                  style={{
                    height: `${Math.max(12, Math.min(100, val * 2.2))}%`,
                    backgroundColor:
                      val > 50 ? '#f87171' : val > 28 ? '#fbbf24' : theme.swatches[3],
                    opacity: 0.45 + (idx / cpuHistory.length) * 0.55,
                  }}
                />
              ))}
            </div>

            {/* CPU Total & Per-Core Bars */}
            <div className="space-y-0.5 text-[10px]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold w-7">CPU</span>
                <span className="truncate tracking-tighter" style={{ color: theme.swatches[3] }}>
                  {makeBrailleBar(cpuTotal, 18)}
                </span>
                <span className="w-8 text-right font-bold">{cpuTotal}%</span>
                <span className="text-sky-300 w-16 text-right">59°C 7.31W</span>
              </div>

              <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 pt-0.5">
                {cores.map((c, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-1">
                    <span className="opacity-75 w-5">C{idx}</span>
                    <span
                      className="truncate text-[9px] tracking-tighter"
                      style={{ color: idx % 2 === 0 ? '#60a5fa' : theme.swatches[3] }}
                    >
                      {makeBrailleBar(c, 7)}
                    </span>
                    <span className="w-7 text-right">{c}%</span>
                    <span className="text-sky-300/85 w-7 text-right">{56 + (idx % 4)}°C</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] mt-1.5 pt-1 border-t border-white/10">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <span className="font-bold">GPU</span>
              <span className="truncate tracking-tighter text-amber-300">
                {makeBrailleBar(gpuPct, 22)}
              </span>
              <span className="font-bold">{gpuPct}%</span>
              <span className="text-sky-300">1.64W</span>
            </div>
            <span className="opacity-75 hidden sm:inline shrink-0 ml-2">
              Load avg: 2.81 2.63 1.60
            </span>
          </div>
        </div>

        {/* Bottom Split: Mem/Disks/Net + Proc */}
        <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-[0.95fr_1.35fr] gap-2">
          {/* Left sub-column: Mem, Disks, Net */}
          <div className="flex flex-col gap-2 min-h-0">
            {/* Mem + Disks */}
            <div
              className="rounded-lg border p-2 flex-1 min-h-0 overflow-hidden grid grid-cols-2 gap-2"
              style={{ borderColor: `color-mix(in srgb, ${theme.swatches[2]} 45%, transparent)` }}
            >
              {/* Mem */}
              <div className="space-y-1">
                <div className="flex items-center justify-between font-bold text-[10px]">
                  <span>
                    <span className="text-rose-400">³</span>mem
                  </span>
                  <span className="opacity-75">15.2 GiB</span>
                </div>
                {[
                  { label: 'Used', val: '7.89G', pct: 52, color: '#fb923c' },
                  { label: 'Avail', val: '7.37G', pct: 48, color: '#fbbf24' },
                  { label: 'Cache', val: '8.46G', pct: 55, color: '#60a5fa' },
                  { label: 'Free', val: '432M', pct: 3, color: '#34d399' },
                ].map((m) => (
                  <div key={m.label} className="space-y-0.5 text-[9.5px]">
                    <div className="flex justify-between">
                      <span className="opacity-80">{m.label}:</span>
                      <span>{m.val}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${m.pct}%`, backgroundColor: m.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Disks */}
              <div className="space-y-1">
                <div className="flex items-center justify-between font-bold text-[10px]">
                  <span>disks</span>
                  <span className="opacity-75">IO</span>
                </div>
                {[
                  { name: 'root', size: '234G', pct: 78 },
                  { name: 'swap', size: '15G', pct: 12 },
                  { name: 'home', size: '234G', pct: 64 },
                  { name: 'tmp', size: '7.6G', pct: 8 },
                  { name: 'srv', size: '234G', pct: 22 },
                ].map((d) => (
                  <div key={d.name} className="space-y-0.5 text-[9.5px]">
                    <div className="flex justify-between">
                      <span className="opacity-80">{d.name}</span>
                      <span>{d.size}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-rose-400"
                        style={{ width: `${d.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Net */}
            <div
              className="rounded-lg border p-2 flex-1 flex flex-col justify-between min-h-0"
              style={{ borderColor: `color-mix(in srgb, ${theme.swatches[2]} 45%, transparent)` }}
            >
              <div className="flex items-center justify-between text-[10px]">
                <span>
                  <span className="text-rose-400 font-bold">⁴</span>net
                </span>
                <span className="opacity-75">&lt;- b wlan0 -&gt;</span>
              </div>

              <div className="space-y-1.5 my-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="opacity-75">▼ download</span>
                  <span className="font-bold text-emerald-300">{netDown.toFixed(2)} KiB/s</span>
                </div>
                <div className="h-5 flex items-end gap-[2px]">
                  {cpuHistory.slice(-18).map((v, i) => (
                    <span
                      key={`rx-${i}`}
                      className="flex-1 rounded-t-[1px] bg-emerald-400/75 transition-all duration-300"
                      style={{ height: `${Math.max(15, Math.min(100, v + ((i * 11) % 30)))}%` }}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-[10px] pt-0.5">
                  <span className="opacity-75">▲ upload</span>
                  <span className="font-bold text-sky-300">{netUp.toFixed(2)} KiB/s</span>
                </div>
                <div className="h-5 flex items-end gap-[2px]">
                  {cpuHistory.slice(-18).map((v, i) => (
                    <span
                      key={`tx-${i}`}
                      className="flex-1 rounded-t-[1px] bg-sky-400/75 transition-all duration-300"
                      style={{ height: `${Math.max(12, Math.min(100, (v * 0.7) + ((i * 7) % 25)))}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-[9.5px] opacity-70 pt-1 border-t border-white/10">
                <span>Total: 1.84 GiB / 612 MiB</span>
                <span>192.168.1.42</span>
              </div>
            </div>
          </div>

          {/* Right sub-column: Proc Table */}
          <div
            className="rounded-lg border p-2 flex flex-col min-h-0 overflow-hidden"
            style={{ borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)` }}
          >
            <div className="flex items-center justify-between text-[10px] mb-1 shrink-0">
              <span>
                <span className="text-rose-400 font-bold">⁵</span>proc{' '}
                <span className="opacity-75 ml-1">filter</span>
              </span>
              <span className="opacity-75">reverse · tree · cpu lazy</span>
            </div>

            <div className="grid grid-cols-[44px_68px_1fr_44px_38px] gap-1 text-[9.5px] font-bold opacity-80 border-b border-white/15 pb-0.5 mb-0.5 shrink-0">
              <span>Pid:</span>
              <span>Program:</span>
              <span>Command:</span>
              <span className="text-right">MemB</span>
              <span className="text-right">Cpu%↑</span>
            </div>

            <div className="flex-1 overflow-y-auto hypr-scroll space-y-0.5 pr-0.5">
              {procs.map((p) => {
                const isSelected = p.pid === selectedPid;
                return (
                  <button
                    key={p.pid}
                    type="button"
                    onClick={() => setSelectedPid(p.pid)}
                    className={`w-full text-left grid grid-cols-[44px_68px_1fr_44px_38px] gap-1 px-1 py-0.5 rounded text-[9.5px] transition cursor-pointer ${
                      isSelected
                        ? 'bg-rose-700/85 text-white font-bold'
                        : 'hover:bg-white/10 opacity-90'
                    }`}
                  >
                    <span className="opacity-75">{p.pid}</span>
                    <span className="truncate font-semibold">{p.program}</span>
                    <span className="truncate opacity-75">{p.command}</span>
                    <span className="text-right">{p.mem}</span>
                    <span className="text-right">{p.cpu.toFixed(1)}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[9.5px] opacity-75 pt-1 border-t border-white/10 shrink-0">
              <span>↑ select · ↵ info · k kill · s signals</span>
              <span>{procs.length}/378</span>
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT COLUMN: Top cmatrix + Bottom cava */}
      <div className="h-full grid grid-rows-2 gap-2.5 min-h-0">
        {/* TOP-RIGHT PANE: cmatrix */}
        <section
          onMouseDown={() => setFocusedPane('cmatrix')}
          onMouseEnter={() => setFocusedPane('cmatrix')}
          aria-label="cmatrix terminal"
          style={getPaneStyle('cmatrix')}
          className="relative h-full rounded-xl border-[2px] backdrop-blur-[5px] overflow-hidden transition-all duration-200"
        >
          <canvas ref={matrixCanvasRef} className="w-full h-full block" />
          <span className="pointer-events-none absolute top-2 right-2.5 text-[10px] font-mono-code opacity-45">
            cmatrix
          </span>
        </section>

        {/* BOTTOM-RIGHT PANE: cava */}
        <section
          onMouseDown={() => setFocusedPane('cava')}
          onMouseEnter={() => setFocusedPane('cava')}
          aria-label="cava audio visualizer terminal"
          style={getPaneStyle('cava')}
          className="relative h-full rounded-xl border-[2px] backdrop-blur-[5px] overflow-hidden transition-all duration-200"
        >
          <canvas ref={cavaCanvasRef} className="w-full h-full block" />
          <span className="pointer-events-none absolute top-2 right-2.5 text-[10px] font-mono-code opacity-45">
            cava {isPlaying ? '· live' : '· idle'}
          </span>
        </section>
      </div>
    </div>
  );
};
