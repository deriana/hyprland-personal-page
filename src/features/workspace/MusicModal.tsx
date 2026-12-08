import React, { useState } from 'react';
import { Disc3, Loader2, Music, Pause, Play, Search, Volume1, Volume2, VolumeX, X } from 'lucide-react';
import type { ThemePalette } from '../../data/themes';

export interface MusicTrack {
  videoId: string;
  title: string;
  author: string;
  duration?: string;
  thumbnail?: string;
}

interface MusicModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemePalette;
  currentTrack: MusicTrack | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
  volume: number;
  isMuted: boolean;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
  onSelectTrack: (track: MusicTrack) => void;
  onTogglePlay: () => void;
}

function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function parseDurationText(text?: string): number {
  if (!text) return 0;
  const parts = text.split(':').map(Number);
  if (parts.some(Number.isNaN)) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  const urlMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (urlMatch) return urlMatch[1];
  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) return trimmed;
  return null;
}

export const MusicModal: React.FC<MusicModalProps> = ({
  isOpen,
  onClose,
  theme,
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  onSeek,
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute,
  onSelectTrack,
  onTogglePlay,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<MusicTrack[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const runSearch = async (searchText: string) => {
    const trimmed = searchText.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);

    try {
      const directId = extractYouTubeId(trimmed);
      if (directId) {
        let title = `YouTube Video (${directId})`;
        let author = 'YouTube';
        try {
          const oembed = await fetch(
            `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${directId}&format=json`
          );
          if (oembed.ok) {
            const meta = await oembed.json();
            title = meta.title || title;
            author = meta.author_name || author;
          }
        } catch {
          // Fallback to default title if oEmbed fails
        }
        const track: MusicTrack = {
          videoId: directId,
          title,
          author,
          thumbnail: `https://i.ytimg.com/vi/${directId}/hqdefault.jpg`,
        };
        setResults([track]);
        onSelectTrack(track);
        setLoading(false);
        return;
      }

      const res = await fetch(`/api/yt-search?q=${encodeURIComponent(trimmed)}`);
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to fetch results from YouTube');
      }
      setResults(data.results || []);
      if (!data.results || data.results.length === 0) {
        setError('No results found. Try another keyword or paste a YouTube link.');
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? `${err.message} (or paste a YouTube link directly)`
          : 'Failed to search YouTube'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(query);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-2.5 px-2.5 sm:items-center sm:p-4 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-[28px] sm:rounded-2xl border sm:border-[2px] shadow-2xl overflow-hidden flex flex-col max-h-[84vh] hypr-window-enter"
        style={{
          backgroundColor: '#09090d',
          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 45%, rgba(255,255,255,0.14))`,
          color: '#f8fafc',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dynamic Island Header */}
        <div
          className="flex items-center justify-between px-4 py-3 border-b"
          style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}
        >
          <div className="flex items-center gap-2.5">
            <Disc3
              className={`w-4 h-4 ${isPlaying && currentTrack ? 'animate-spin' : ''}`}
              style={{ color: theme.swatches[3], animationDuration: '4s' }}
            />
            <span className="font-bold text-sm">Music Player</span>
            {currentTrack && (
              <span className="flex items-center gap-[2px] h-3" aria-hidden="true">
                {[0, 0.2, 0.4, 0.15].map((delay, idx) => (
                  <span
                    key={idx}
                    className={`w-[2px] h-3 rounded-full ${isPlaying ? 'island-wave-bar' : ''}`}
                    style={{
                      backgroundColor: theme.swatches[3],
                      animationDelay: `${delay}s`,
                      transform: isPlaying ? undefined : 'scaleY(0.35)',
                      opacity: isPlaying ? 1 : 0.45,
                    }}
                  />
                ))}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/15 transition cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Now Playing Bar + Timeline Scrubber */}
        <div
          className="px-4 py-3 border-b space-y-2.5"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            borderColor: 'rgba(255, 255, 255, 0.08)',
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              {currentTrack?.thumbnail ? (
                <img
                  src={currentTrack.thumbnail}
                  alt={currentTrack.title}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={(e) => {
                    const fallback = `https://i.ytimg.com/vi/${currentTrack.videoId}/hqdefault.jpg`;
                    if (e.currentTarget.src !== fallback) {
                      e.currentTarget.src = fallback;
                    }
                  }}
                  className="w-10 h-10 rounded-lg object-cover shrink-0 border"
                  style={{ borderColor: theme.swatches[3] }}
                />
              ) : (
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: theme.swatches[2] }}
                >
                  <Music className="w-4 h-4" style={{ color: theme.swatches[4] }} />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">
                  {currentTrack ? currentTrack.title : 'No music playing'}
                </p>
                <p className="text-[11px] opacity-75 truncate">
                  {currentTrack ? currentTrack.author : 'Search a track or paste a YouTube URL'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5">
                <button
                  onClick={onToggleMute}
                  className="p-0.5 rounded-full hover:bg-white/10 transition cursor-pointer"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-3.5 h-3.5 opacity-75" />
                  ) : volume < 50 ? (
                    <Volume1 className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => onVolumeChange(Number(e.target.value))}
                  className="w-16 h-1 rounded-full cursor-pointer accent-current"
                  style={{ color: theme.swatches[3] }}
                />
                <span className="text-[10px] font-mono-code w-7 text-right opacity-80">
                  {isMuted ? 0 : volume}%
                </span>
              </div>

              <button
                onClick={onTogglePlay}
                disabled={!currentTrack}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition hover:brightness-110 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  backgroundColor: theme.swatches[3],
                  color: theme.swatches[0],
                }}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
            </div>
          </div>

          {currentTrack && (() => {
            const totalDuration = duration > 0 ? duration : parseDurationText(currentTrack.duration) || 240;
            const clampedCurrent = Math.min(totalDuration, Math.max(0, currentTime));
            return (
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-mono-code opacity-80 w-10 shrink-0">
                  {formatSeconds(clampedCurrent)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={Math.max(1, Math.floor(totalDuration))}
                  value={Math.floor(clampedCurrent)}
                  onChange={(e) => onSeek(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full cursor-pointer accent-current"
                  style={{ color: theme.swatches[3] }}
                  title="Seek track position"
                />
                <span className="text-[10px] font-mono-code opacity-65 w-10 text-right shrink-0">
                  {formatSeconds(totalDuration)}
                </span>
              </div>
            );
          })()}
        </div>

        {/* Search Input */}
        <div className="p-4 space-y-2.5">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <div
              className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border"
              style={{
                backgroundColor: `color-mix(in srgb, ${theme.swatches[1]} 70%, transparent)`,
                borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
              }}
            >
              <Search className="w-4 h-4 opacity-70 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search songs (YouTube Music) or paste a YouTube URL..."
                className="w-full bg-transparent outline-none text-xs placeholder:opacity-55"
                autoFocus
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-xl text-xs font-bold transition hover:brightness-110 disabled:opacity-60 cursor-pointer flex items-center gap-1.5"
              style={{
                backgroundColor: theme.swatches[3],
                color: theme.swatches[0],
              }}
            >
              {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Search'}
            </button>
          </form>
        </div>

        {/* Results List */}
        <div className="px-4 pb-4 overflow-y-auto hypr-scroll space-y-2 flex-1">
          {error && (
            <div className="p-3 rounded-xl text-xs bg-red-500/15 border border-red-400/30 text-red-200">
              {error}
            </div>
          )}

          {loading ? (
            <div className="space-y-2" aria-busy="true" aria-label="Searching YouTube Music">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-full flex items-center gap-3 p-2 rounded-xl border"
                  style={{
                    borderColor: `color-mix(in srgb, ${theme.swatches[3]} 18%, transparent)`,
                  }}
                >
                  <div className="w-20 h-12 rounded-lg bg-white/10 animate-pulse shrink-0" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="h-3.5 w-3/4 rounded-full bg-white/10 animate-pulse" />
                    <div className="h-2.5 w-1/2 rounded-full bg-white/5 animate-pulse" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse shrink-0" />
                </div>
              ))}
            </div>
          ) : (
            <>
              {!results.length && !error && (
                <p className="text-xs opacity-60 text-center py-6">
                  Type a song title or paste a YouTube link to play directly.
                </p>
              )}

          {results.map((item) => {
            const isSelected = currentTrack?.videoId === item.videoId;
            return (
              <button
                key={item.videoId}
                onClick={() => onSelectTrack(item)}
                className="w-full flex items-center gap-3 p-2 rounded-xl text-left transition hover:bg-white/10 cursor-pointer border"
                style={{
                  backgroundColor: isSelected
                    ? `color-mix(in srgb, ${theme.swatches[3]} 18%, transparent)`
                    : 'transparent',
                  borderColor: isSelected
                    ? theme.swatches[3]
                    : `color-mix(in srgb, ${theme.swatches[3]} 18%, transparent)`,
                }}
              >
                <div className="relative w-20 h-12 rounded-lg overflow-hidden shrink-0 bg-black/40">
                  <img
                    src={
                      item.thumbnail ||
                      `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`
                    }
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      const fallback = `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`;
                      if (e.currentTarget.src !== fallback) {
                        e.currentTarget.src = fallback;
                      }
                    }}
                    className="w-full h-full object-cover"
                  />
                  {item.duration && (
                    <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/80 text-[10px] font-mono-code text-white">
                      {item.duration}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold line-clamp-1">{item.title}</p>
                  <p className="text-[11px] opacity-70 truncate mt-0.5">{item.author}</p>
                </div>
                <div
                  className="p-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: isSelected ? theme.swatches[3] : 'rgba(255,255,255,0.08)',
                    color: isSelected ? theme.swatches[0] : theme.swatches[4],
                  }}
                >
                  <Play className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
