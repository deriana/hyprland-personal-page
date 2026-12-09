import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ImageLightboxProps {
  src: string | null;
  alt: string;
  title?: string;
  onClose: () => void;
}

/**
 * Full-screen image lightbox for inspecting project screenshots at full scale.
 */
export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  src,
  alt,
  title,
  onClose,
}) => {
  useEffect(() => {
    if (!src) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title ? `Enlarged image: ${title}` : 'Enlarged image'}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close enlarged image"
        className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center bg-zinc-900/90 border border-white/20 text-white hover:bg-zinc-800 transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      <div
        className="flex flex-col items-center max-w-[94vw] max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={src}
          alt={alt}
          className="max-w-full max-h-[80vh] object-contain rounded-2xl border border-white/15 shadow-2xl bg-[#121215]"
        />
        {title && (
          <p className="mt-3 text-xs sm:text-sm font-mono-code text-zinc-300 text-center">
            {title}
          </p>
        )}
      </div>
    </div>
  );
};
