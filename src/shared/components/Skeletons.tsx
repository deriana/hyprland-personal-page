import React, { useEffect, useRef, useState } from 'react';
import type { AppId } from '../../types/window';

interface SkeletonImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  skeletonClassName?: string;
}

/**
 * Image wrapper that shows an animated skeleton placeholder until the image finishes decoding.
 */
export const SkeletonImage: React.FC<SkeletonImageProps> = ({
  wrapperClassName = 'relative w-full h-full overflow-hidden',
  skeletonClassName = 'bg-white/10',
  className = 'w-full h-full object-cover',
  onLoad,
  onError,
  alt,
  ...imgProps
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [imgProps.src]);

  return (
    <div className={wrapperClassName}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse ${skeletonClassName}`}
        />
      )}
      <img
        ref={imgRef}
        alt={alt}
        {...imgProps}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoaded(true);
          onError?.(e);
        }}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

export const SimplePortfolioSkeleton: React.FC<{ colorMode: 'light' | 'dark' }> = ({
  colorMode,
}) => {
  const isLight = colorMode === 'light';
  const bg = isLight ? 'bg-[#F5F5F7]' : 'bg-[#0B0B0D]';
  const card = isLight
    ? 'bg-white/80 border-black/10'
    : 'bg-[#121215]/90 border-white/10';
  const bar = isLight ? 'bg-black/10' : 'bg-white/10';
  const barSoft = isLight ? 'bg-black/5' : 'bg-white/5';

  return (
    <div
      className={`fixed inset-0 z-30 overflow-hidden ${bg}`}
      aria-busy="true"
      aria-label="Loading portfolio"
    >
      {/* Navbar Skeleton */}
      <div className="h-16 border-b border-white/10 px-6 flex items-center justify-between max-w-[1200px] mx-auto">
        <div className={`h-7 w-32 rounded-full animate-pulse ${bar}`} />
        <div className="hidden md:flex items-center gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`h-4 w-16 rounded-full animate-pulse ${barSoft}`} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <div className={`h-8 w-8 rounded-full animate-pulse ${bar}`} />
          <div className={`h-8 w-28 rounded-full animate-pulse ${bar}`} />
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-12 space-y-16">
        {/* Hero Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className={`h-6 w-48 rounded-full animate-pulse ${barSoft}`} />
            <div className="space-y-3">
              <div className={`h-11 w-4/5 rounded-2xl animate-pulse ${bar}`} />
              <div className={`h-11 w-3/5 rounded-2xl animate-pulse ${bar}`} />
            </div>
            <div className="space-y-2 pt-1">
              <div className={`h-4 w-full max-w-xl rounded-full animate-pulse ${barSoft}`} />
              <div className={`h-4 w-5/6 max-w-lg rounded-full animate-pulse ${barSoft}`} />
            </div>
            <div className="flex gap-3 pt-2">
              <div className={`h-11 w-36 rounded-full animate-pulse ${bar}`} />
              <div className={`h-11 w-36 rounded-full animate-pulse ${barSoft}`} />
            </div>
          </div>

          <div className={`lg:col-span-5 rounded-3xl border p-6 space-y-4 ${card}`}>
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl animate-pulse ${bar}`} />
              <div className="space-y-2 flex-1">
                <div className={`h-5 w-40 rounded-full animate-pulse ${bar}`} />
                <div className={`h-3.5 w-32 rounded-full animate-pulse ${barSoft}`} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className={`h-14 rounded-2xl animate-pulse ${barSoft}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Specializations Bento Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={`rounded-2xl border p-6 space-y-3 ${card}`}>
              <div className={`w-10 h-10 rounded-xl animate-pulse ${bar}`} />
              <div className={`h-5 w-44 rounded-full animate-pulse ${bar}`} />
              <div className={`h-3.5 w-full rounded-full animate-pulse ${barSoft}`} />
              <div className={`h-3.5 w-4/5 rounded-full animate-pulse ${barSoft}`} />
            </div>
          ))}
        </div>

        {/* Capabilities & Experience Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={`rounded-2xl border p-5 space-y-3 ${card}`}>
                <div className={`h-5 w-48 rounded-full animate-pulse ${bar}`} />
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: 5 }).map((__, j) => (
                    <div key={j} className={`h-8 w-24 rounded-xl animate-pulse ${barSoft}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-7 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={`rounded-2xl border p-5 space-y-3 ${card}`}>
                <div className="flex justify-between">
                  <div className={`h-4 w-28 rounded-full animate-pulse ${bar}`} />
                  <div className={`h-5 w-20 rounded-full animate-pulse ${barSoft}`} />
                </div>
                <div className={`h-5 w-56 rounded-full animate-pulse ${bar}`} />
                <div className={`h-3.5 w-full rounded-full animate-pulse ${barSoft}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const MobileShellSkeleton: React.FC = () => (
  <div
    className="fixed inset-0 z-30 flex flex-col justify-between p-4 bg-[#0B0B0D]/80 backdrop-blur-md"
    aria-busy="true"
    aria-label="Loading mobile shell"
  >
    {/* Top Status Bar */}
    <div className="flex items-center justify-between px-2 pt-1">
      <div className="h-4 w-16 rounded-full bg-white/15 animate-pulse" />
      <div className="h-6 w-28 rounded-full bg-white/15 animate-pulse" />
      <div className="h-4 w-14 rounded-full bg-white/15 animate-pulse" />
    </div>

    {/* Clock & Bento Widgets */}
    <div className="space-y-4 my-auto max-w-sm w-full mx-auto">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-2 text-center">
        <div className="h-12 w-36 mx-auto rounded-2xl bg-white/15 animate-pulse" />
        <div className="h-3.5 w-44 mx-auto rounded-full bg-white/10 animate-pulse" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-24 rounded-2xl border border-white/10 bg-white/5 animate-pulse"
          />
        ))}
      </div>
      <div className="h-14 rounded-2xl border border-white/10 bg-white/5 animate-pulse" />
    </div>

    {/* Bottom Home Indicator */}
    <div className="h-1.5 w-28 mx-auto rounded-full bg-white/20 animate-pulse" />
  </div>
);

export const HyprWindowSkeleton: React.FC<{ appId: AppId }> = ({ appId }) => {
  const pulse = (cls: string) => (
    <div
      className={`animate-pulse ${cls}`}
      style={{ backgroundColor: 'var(--card-muted)' }}
    />
  );

  if (appId === 'contact') {
    return (
      <div
        className="h-full p-6 flex items-center justify-center"
        style={{ backgroundColor: 'var(--app-bg)' }}
        aria-busy="true"
      >
        <div
          className="max-w-xl w-full rounded-3xl border p-8 flex flex-col items-center gap-4"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          {pulse('h-6 w-36 rounded-full')}
          {pulse('h-8 w-72 rounded-2xl')}
          {pulse('h-4 w-80 rounded-full')}
          <div className="flex gap-2.5 pt-2">
            {pulse('h-10 w-32 rounded-full')}
            {pulse('h-10 w-48 rounded-full')}
          </div>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-8 w-24 rounded-full animate-pulse"
                style={{ backgroundColor: 'var(--card-muted)' }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (appId === 'projects') {
    return (
      <div
        className="h-full p-5 space-y-4"
        style={{ backgroundColor: 'var(--app-bg)' }}
        aria-busy="true"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-8 w-20 rounded-full animate-pulse"
                style={{ backgroundColor: 'var(--card-muted)' }}
              />
            ))}
          </div>
          {pulse('h-8 w-44 rounded-xl')}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border overflow-hidden"
              style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
            >
              {pulse('h-32 w-full')}
              <div className="p-4 space-y-2.5">
                {pulse('h-4 w-44 rounded-full')}
                {pulse('h-3 w-full rounded-full')}
                {pulse('h-3 w-3/4 rounded-full')}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (appId === 'resume') {
    return (
      <div
        className="h-full p-5 space-y-4"
        style={{ backgroundColor: 'var(--app-bg)' }}
        aria-busy="true"
      >
        <div className="flex items-center justify-between">
          <div className="space-y-1.5">
            {pulse('h-5 w-64 rounded-full')}
            {pulse('h-3.5 w-44 rounded-full')}
          </div>
          {pulse('h-8 w-28 rounded-xl')}
        </div>
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border p-4 space-y-2.5"
            style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
          >
            <div className="flex justify-between">
              {pulse('h-3.5 w-24 rounded-full')}
              {pulse('h-5 w-20 rounded-full')}
            </div>
            {pulse('h-4 w-52 rounded-full')}
            {pulse('h-3 w-full rounded-full')}
            {pulse('h-3 w-5/6 rounded-full')}
          </div>
        ))}
      </div>
    );
  }

  if (appId === 'files') {
    return (
      <div
        className="h-full p-4 grid grid-cols-12 gap-3"
        style={{ backgroundColor: 'var(--app-bg)' }}
        aria-busy="true"
      >
        <div
          className="col-span-4 rounded-2xl border p-3 space-y-2"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-7 w-full rounded-lg animate-pulse"
              style={{ backgroundColor: 'var(--card-muted)' }}
            />
          ))}
        </div>
        <div
          className="col-span-8 rounded-2xl border p-4 grid grid-cols-3 gap-3 content-start"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-xl animate-pulse"
              style={{ backgroundColor: 'var(--card-muted)' }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Default ('about' / 'terminal')
  return (
    <div
      className="h-full p-5 space-y-4"
      style={{ backgroundColor: 'var(--app-bg)' }}
      aria-busy="true"
    >
      <div
        className="rounded-2xl border overflow-hidden"
        style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
      >
        {pulse('h-28 w-full')}
        <div className="p-4 flex items-center gap-4">
          {pulse('w-16 h-16 rounded-2xl shrink-0')}
          <div className="space-y-2 flex-1">
            {pulse('h-5 w-44 rounded-full')}
            {pulse('h-3.5 w-32 rounded-full')}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border p-4 space-y-3"
            style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
          >
            {pulse('h-4 w-40 rounded-full')}
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: 5 }).map((__, j) => (
                <div
                  key={j}
                  className="h-7 w-20 rounded-xl animate-pulse"
                  style={{ backgroundColor: 'var(--card-muted)' }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ModalOverlaySkeleton: React.FC = () => (
  <div
    className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
    aria-busy="true"
    aria-label="Loading dialog"
  >
    <div
      className="w-full max-w-md rounded-3xl border p-6 space-y-4"
      style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
    >
      <div className="flex items-center justify-between">
        <div
          className="h-5 w-40 rounded-full animate-pulse"
          style={{ backgroundColor: 'var(--card-muted)' }}
        />
        <div
          className="h-7 w-7 rounded-full animate-pulse"
          style={{ backgroundColor: 'var(--card-muted)' }}
        />
      </div>
      <div
        className="h-28 w-full rounded-2xl animate-pulse"
        style={{ backgroundColor: 'var(--card-muted)' }}
      />
      <div className="flex gap-2 justify-end">
        <div
          className="h-9 w-24 rounded-xl animate-pulse"
          style={{ backgroundColor: 'var(--card-muted)' }}
        />
        <div
          className="h-9 w-28 rounded-xl animate-pulse"
          style={{ backgroundColor: 'var(--card-muted)' }}
        />
      </div>
    </div>
  </div>
);
