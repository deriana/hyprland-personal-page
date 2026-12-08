import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Loader2,
  RotateCcw,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import type { ThemePalette } from '../../data/themes';
import { SkeletonImage } from '../../shared/components/Skeletons';

interface BoruPost {
  id: string;
  previewUrl: string;
  fileUrl: string;
  tags: string;
  width: number;
  height: number;
}

interface WallpaperModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemePalette;
  onSelectWallpaper: (imageUrl: string, label?: string) => Promise<void> | void;
  onResetWallpaper: () => void;
  hasCustomWallpaper: boolean;
}

export const WallpaperModal: React.FC<WallpaperModalProps> = ({
  isOpen,
  onClose,
  theme,
  onSelectWallpaper,
  onResetWallpaper,
  hasCustomWallpaper,
}) => {
  const [query, setQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('random');
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [results, setResults] = useState<BoruPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const searchWallpapers = async (searchText: string, targetPage = 0) => {
    const trimmed = searchText.trim();
    const qParam = trimmed || 'random';

    if (/^https?:\/\/.+\.(jpe?g|png|webp)(\?.*)?$/i.test(trimmed)) {
      setApplyingId('direct-url');
      try {
        await onSelectWallpaper(
          `/api/image-proxy?url=${encodeURIComponent(trimmed)}`,
          'Custom URL'
        );
        onClose();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load image URL');
      } finally {
        setApplyingId(null);
      }
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/booru-search?q=${encodeURIComponent(qParam)}&page=${targetPage}`
      );
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Failed to search wallpapers');
      }
      const nextResults: BoruPost[] = data.results || [];
      setResults(nextResults);
      setActiveQuery(qParam);
      setPage(targetPage);
      setHasMore(nextResults.length >= 12);
      if (nextResults.length === 0) {
        setError('No results found. Try another tag or click Shuffle for random.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reach Safebooru');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen || results.length > 0 || loading) return;
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/booru-search?q=random&page=0');
        const data = await res.json();
        if (!cancelled && res.ok && !data.error) {
          const initial: BoruPost[] = data.results || [];
          setResults(initial);
          setActiveQuery('random');
          setPage(0);
          setHasMore(initial.length >= 12);
        }
      } catch {
        // user can retry manually from search bar
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchWallpapers(query, 0);
  };

  const handlePick = async (post: BoruPost) => {
    setApplyingId(post.id);
    setError(null);
    try {
      const proxiedUrl = `/api/image-proxy?url=${encodeURIComponent(post.fileUrl)}`;
      const shortTag = post.tags.split(' ').slice(0, 2).join(' ') || 'Booru Rice';
      await onSelectWallpaper(proxiedUrl, shortTag);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to apply wallpaper');
    } finally {
      setApplyingId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border-[2px] shadow-2xl overflow-hidden flex flex-col max-h-[84vh]"
        style={{
          backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 92%, transparent)`,
          borderColor: theme.swatches[3],
          color: theme.swatches[4],
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 py-3 border-b"
          style={{ borderColor: `color-mix(in srgb, ${theme.swatches[3]} 25%, transparent)` }}
        >
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4" style={{ color: theme.swatches[3] }} />
            <span className="font-bold text-sm">Wallpaper Picker (Safebooru)</span>
          </div>
          <div className="flex items-center gap-1.5">
            {hasCustomWallpaper && (
              <button
                onClick={() => {
                  onResetWallpaper();
                  onClose();
                }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold hover:bg-white/10 transition cursor-pointer"
                title="Reset to default wallpaper"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Default</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="p-4 pb-2">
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
                placeholder="Search Safebooru tags (e.g. forest, night_sky) or paste an image URL..."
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
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setQuery('');
                searchWallpapers('random', Math.floor(Math.random() * 25));
              }}
              title="Shuffle Random Safebooru"
              className="px-3 py-2 rounded-xl text-xs font-bold border transition hover:bg-white/10 disabled:opacity-60 cursor-pointer flex items-center gap-1.5"
              style={{
                borderColor: `color-mix(in srgb, ${theme.swatches[3]} 40%, transparent)`,
              }}
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Shuffle</span>
            </button>
          </form>
        </div>

        {/* Results Grid */}
        <div className="p-4 pt-2 overflow-y-auto hypr-scroll flex-1">
          {error && (
            <div className="mb-3 p-3 rounded-xl text-xs bg-red-500/15 border border-red-400/30 text-red-200">
              {error}
            </div>
          )}

          {loading ? (
            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
              aria-busy="true"
              aria-label="Loading Safebooru wallpapers"
            >
              {Array.from({ length: 9 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-video rounded-xl border bg-white/10 animate-pulse"
                  style={{
                    borderColor: `color-mix(in srgb, ${theme.swatches[3]} 20%, transparent)`,
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {results.map((post) => {
                const isApplying = applyingId === post.id;
                return (
                  <button
                    key={post.id}
                    onClick={() => handlePick(post)}
                    disabled={Boolean(applyingId)}
                    className="group relative aspect-video rounded-xl overflow-hidden border bg-black/40 cursor-pointer transition hover:scale-[1.02]"
                    style={{
                      borderColor: `color-mix(in srgb, ${theme.swatches[3]} 30%, transparent)`,
                    }}
                  >
                    <SkeletonImage
                      src={`/api/image-proxy?url=${encodeURIComponent(post.previewUrl)}`}
                      alt={post.tags}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition flex items-end p-2">
                      <span className="opacity-0 group-hover:opacity-100 transition text-[10px] font-semibold text-white truncate w-full text-left">
                        {post.width && post.height ? `${post.width}×${post.height}` : 'Set Wallpaper'}
                      </span>
                    </div>
                    {isApplying && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <Loader2 className="w-5 h-5 animate-spin text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Pagination Bar */}
        <div
          className="flex items-center justify-between px-4 py-2.5 border-t text-xs"
          style={{ borderColor: `color-mix(in srgb, ${theme.swatches[3]} 25%, transparent)` }}
        >
          <button
            type="button"
            disabled={loading || page <= 0}
            onClick={() => searchWallpapers(activeQuery, Math.max(0, page - 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border font-semibold transition hover:bg-white/10 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            style={{
              borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
            }}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev Page</span>
          </button>

          <span className="font-mono-code text-[11px] opacity-75">
            Page {page + 1}
          </span>

          <button
            type="button"
            disabled={loading || !hasMore}
            onClick={() => searchWallpapers(activeQuery, page + 1)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border font-semibold transition hover:bg-white/10 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            style={{
              borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
            }}
          >
            <span>Next Page</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
