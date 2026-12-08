import React from 'react';
import { ImageOff } from 'lucide-react';
import { SkeletonImage } from './Skeletons';

interface ProjectBannerProps {
  banner?: string;
  name: string;
  category?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  width?: number;
  height?: number;
  compact?: boolean;
}

/**
 * Renders a project banner image with skeleton loading, or a clean monospace placeholder when no photo is set yet.
 */
export const ProjectBanner: React.FC<ProjectBannerProps> = ({
  banner,
  name,
  category,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  width = 640,
  height = 360,
  compact = false,
}) => {
  if (banner && banner.trim().length > 0) {
    return (
      <SkeletonImage
        src={banner}
        alt={name}
        width={width}
        height={height}
        decoding="async"
        className={className}
        loading={loading}
      />
    );
  }

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-1.5 px-4 text-center select-none bg-gradient-to-br from-[#18181b] via-[#121215] to-[#0d0d10] border-b border-white/5"
      aria-label={`${name} — preview not available`}
    >
      <div className="w-9 h-9 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-zinc-400">
        <ImageOff className={compact ? 'w-4 h-4' : 'w-4.5 h-4.5'} aria-hidden="true" />
      </div>
      <span className="font-mono-code text-[11px] text-zinc-400 tracking-wide">
        Preview not available
      </span>
      {!compact && category && (
        <span className="font-mono-code text-[10px] text-zinc-500 truncate max-w-[85%]">
          {category}
        </span>
      )}
    </div>
  );
};
