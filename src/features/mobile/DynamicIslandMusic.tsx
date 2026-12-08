import React, { useState } from 'react';
import {
  ChevronUp,
  Loader2,
  Music,
  Pause,
  Play,
  Search,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ThemePalette } from '../../data/themes';
import type { MusicTrack } from '../workspace/MusicModal';

interface DynamicIslandMusicProps {
  theme: ThemePalette;
  currentTrack: MusicTrack | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isMuted: boolean;
  expanded: boolean;
  onExpandChange: (open: boolean) => void;
  onTogglePlay: () => void;
  onSeek: (seconds: number) => void;
  onToggleMute: () => void;
  onSelectTrack: (track: MusicTrack) => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function parseDurationText(text?: string): number {
  if (!text) return 0;
  const parts = text.split(':').map((n) => Number(n));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

export const DynamicIslandMusic: React.FC<DynamicIslandMusicProps> = ({
  theme,
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  isMuted,
  expanded,
  onExpandChange,
  onTogglePlay,
  onSeek,
  onToggleMute,
  onSelectTrack,
}) => {
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MusicTrack[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const thumbUrl = currentTrack
    ? currentTrack.thumbnail ||
      (currentTrack.videoId
        ? `https://i.ytimg.com/vi/${currentTrack.videoId}/hqdefault.jpg`
        : '')
    : '';

  const totalDuration =
    duration > 0 ? duration : parseDurationText(currentTrack?.duration) || 240;
  const clampedCurrent = Math.min(totalDuration, Math.max(0, currentTime));

  const runSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/yt-search?q=${encodeURIComponent(trimmed)}`);
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to search music');
      }
      setResults(data.results || []);
      if (!data.results || data.results.length === 0) {
        setError('No songs found');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Grid spacer inside status bar so left/right items stay aligned */}
      <div className="justify-self-center w-[136px] sm:w-[160px] h-8" aria-hidden="true" />

      {/* Backdrop when expanded */}
      <div
        onClick={() => onExpandChange(false)}
        className={`fixed inset-0 z-[90] bg-black/35 backdrop-blur-[3px] transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          expanded ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Single Unified Dynamic Island Container (morphs & spreads seamlessly) */}
      <div
        onClick={() => {
          if (!expanded) onExpandChange(true);
        }}
        className={`fixed top-3 left-1/2 -translate-x-1/2 z-[95] bg-black text-white ring-1 ring-white/15 shadow-2xl overflow-hidden transition-[width,padding,border-radius] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          expanded
            ? 'w-[calc(100vw-24px)] max-w-md rounded-[30px] p-4'
            : 'w-max max-w-[160px] rounded-[20px] px-2.5 py-1.5 cursor-pointer active:scale-95'
        }`}
        style={{ textShadow: 'none' }}
      >
        {!expanded ? (
          /* Compact Pill Content */
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              {thumbUrl ? (
                <img
                  src={thumbUrl}
                  alt=""
                  className={`w-4 h-4 rounded-full object-cover shrink-0 ${
                    isPlaying ? 'ring-1 ring-white/30' : 'opacity-80'
                  }`}
                />
              ) : (
                <Music className="w-3.5 h-3.5 shrink-0" style={{ color: theme.swatches[3] }} />
              )}
              <span className="truncate font-bold">
                {currentTrack ? currentTrack.title : 'Music'}
              </span>
            </div>
            {currentTrack && (
              <span className="flex items-center gap-[2px] h-3 shrink-0" aria-hidden="true">
                {[0, 0.2, 0.4, 0.15].map((delay, idx) => (
                  <span
                    key={idx}
                    className={`w-[2px] h-3 rounded-full ${isPlaying ? 'island-wave-bar' : ''}`}
                    style={{
                      backgroundColor: theme.swatches[3],
                      animationDelay: `${delay}s`,
                      transform: isPlaying ? undefined : 'scaleY(0.35)',
                      opacity: isPlaying ? 1 : 0.55,
                    }}
                  />
                ))}
              </span>
            )}
          </div>
        ) : (
          /* Expanded Dynamic Island Content */
          <div className="space-y-3">
            {/* Top Row: Album Art + Track Info + Waveform + Collapse */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {thumbUrl ? (
                  <img
                    src={thumbUrl}
                    alt={currentTrack?.title || 'Music'}
                    className="w-12 h-12 rounded-2xl object-cover shrink-0 ring-1 ring-white/15"
                  />
                ) : (
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
                  >
                    <Music className="w-5 h-5" style={{ color: theme.swatches[3] }} />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-black truncate">
                    {currentTrack ? currentTrack.title : 'No music playing'}
                  </p>
                  <p className="text-[11px] text-white/60 truncate">
                    {currentTrack ? currentTrack.author : 'Tap search to play a song'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {currentTrack && (
                  <span className="flex items-center gap-[2.5px] h-4" aria-hidden="true">
                    {[0, 0.2, 0.4, 0.15].map((delay, idx) => (
                      <span
                        key={idx}
                        className={`w-[2.5px] h-4 rounded-full ${isPlaying ? 'island-wave-bar' : ''}`}
                        style={{
                          backgroundColor: theme.swatches[3],
                          animationDelay: `${delay}s`,
                          transform: isPlaying ? undefined : 'scaleY(0.3)',
                          opacity: isPlaying ? 1 : 0.45,
                        }}
                      />
                    ))}
                  </span>
                )}
                <button
                  onClick={() => onExpandChange(false)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/15 transition"
                  title="Collapse Dynamic Island"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrubber Bar */}
            {currentTrack && (
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-mono-code text-white/60 w-9 shrink-0">
                  {formatSeconds(clampedCurrent)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={totalDuration}
                  value={clampedCurrent}
                  onChange={(e) => onSeek(Number(e.target.value))}
                  className="flex-1 h-1 rounded-full cursor-pointer accent-current"
                  style={{ color: theme.swatches[3] }}
                />
                <span className="text-[10px] font-mono-code text-white/60 w-9 text-right shrink-0">
                  {formatSeconds(totalDuration)}
                </span>
              </div>
            )}

            {/* Playback + Search Controls */}
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={onToggleMute}
                className="p-2 rounded-full bg-white/10 hover:bg-white/15 transition"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-white/70" />
                ) : (
                  <Volume2 className="w-4 h-4" style={{ color: theme.swatches[3] }} />
                )}
              </button>

              <button
                onClick={onTogglePlay}
                disabled={!currentTrack}
                className="flex-1 py-2 rounded-full text-xs font-extrabold flex items-center justify-center gap-1.5 transition active:scale-95 disabled:opacity-40"
                style={{
                  backgroundColor: theme.swatches[3],
                  color: theme.swatches[0],
                }}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                onClick={() => setShowSearch((s) => !s)}
                className="p-2 rounded-full transition"
                style={{
                  backgroundColor: showSearch ? theme.swatches[3] : 'rgba(255,255,255,0.1)',
                  color: showSearch ? theme.swatches[0] : '#ffffff',
                }}
                title="Search Songs"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>

            {/* Inline Song Search inside Dynamic Island */}
            {(showSearch || !currentTrack) && (
              <div className="pt-2 border-t border-white/10 space-y-2.5">
                <form onSubmit={runSearch} className="flex items-center gap-2">
                  <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10">
                    <Search className="w-3.5 h-3.5 text-white/60 shrink-0" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search songs..."
                      className="w-full bg-transparent outline-none text-xs placeholder:text-white/45"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-3.5 py-1.5 rounded-full text-[11px] font-extrabold shrink-0 disabled:opacity-50"
                    style={{
                      backgroundColor: theme.swatches[3],
                      color: theme.swatches[0],
                    }}
                  >
                    {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Go'}
                  </button>
                </form>

                {error && <p className="text-[11px] text-rose-400 px-1">{error}</p>}

                {results.length > 0 && (
                  <div className="max-h-52 overflow-y-auto no-scrollbar space-y-1.5">
                    {results.map((item) => {
                      const active = currentTrack?.videoId === item.videoId;
                      return (
                        <button
                          key={item.videoId}
                          onClick={() => {
                            onSelectTrack(item);
                            setShowSearch(false);
                          }}
                          className="w-full flex items-center gap-2.5 p-2 rounded-2xl text-left transition active:scale-[0.98]"
                          style={{
                            backgroundColor: active
                              ? 'rgba(255,255,255,0.14)'
                              : 'rgba(255,255,255,0.06)',
                          }}
                        >
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-9 h-9 rounded-xl object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold truncate">{item.title}</p>
                            <p className="text-[10px] text-white/60 truncate">
                              {item.author}
                              {item.duration ? ` • ${item.duration}` : ''}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};
