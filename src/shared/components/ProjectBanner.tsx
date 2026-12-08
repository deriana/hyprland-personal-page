import React from 'react';
import { Cpu, Database, Network, Server } from 'lucide-react';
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

function renderCategoryIcon(category: string | undefined, className: string) {
  const c = (category || '').toLowerCase();
  if (c.includes('ai') || c.includes('ml') || c.includes('learning') || c.includes('desktop')) {
    return <Cpu className={className} aria-hidden="true" />;
  }
  if (c.includes('distributed') || c.includes('iot') || c.includes('network')) {
    return <Network className={className} aria-hidden="true" />;
  }
  if (
    c.includes('data') ||
    c.includes('erp') ||
    c.includes('hris') ||
    c.includes('gov') ||
    c.includes('fintech') ||
    c.includes('health') ||
    c.includes('agri') ||
    c.includes('commerce')
  ) {
    return <Database className={className} aria-hidden="true" />;
  }
  return <Server className={className} aria-hidden="true" />;
}

/**
 * Renders a project banner image with skeleton loading, or an engineering-themed grid fallback when no photo is set yet.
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
      className="relative w-full h-full flex flex-col items-center justify-center gap-2.5 px-4 text-center select-none bg-[#101014] border-b border-white/5 overflow-hidden"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      aria-label={`${name} — architecture preview soon`}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_0%,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="relative w-10 h-10 rounded-xl border border-white/10 bg-zinc-900/80 flex items-center justify-center text-zinc-300 shadow-inner">
        {renderCategoryIcon(category, compact ? 'w-4 h-4' : 'w-5 h-5')}
      </div>
      <span className="relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/10 bg-zinc-900/75 font-mono-code text-[10.5px] text-zinc-300 tracking-wide">
        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" aria-hidden="true" />
        Architecture Preview Soon
      </span>
      {!compact && category && (
        <span className="relative font-mono-code text-[10px] text-zinc-400 truncate max-w-[85%]">
          {category}
        </span>
      )}
    </div>
  );
};
