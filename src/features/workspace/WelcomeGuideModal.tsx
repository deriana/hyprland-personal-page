import React from 'react';
import {
  Briefcase,
  Image as ImageIcon,
  LayoutGrid,
  Monitor,
  Music,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import avatarImg from '../../assets/avatar.webp';
import { PROFILE } from '../../data/portfolio';
import type { ThemePalette } from '../../data/themes';
import type { AppId } from '../../types/window';

interface WelcomeGuideModalProps {
  isOpen: boolean;
  theme: ThemePalette;
  onDismiss: () => void;
  onOpenApp: (appId: AppId) => void;
  onSwitchSimpleMode: () => void;
}

export const WelcomeGuideModal: React.FC<WelcomeGuideModalProps> = ({
  isOpen,
  theme,
  onDismiss,
  onOpenApp,
  onSwitchSimpleMode,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onDismiss}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rice-card p-5 space-y-4 hypr-window-enter shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={avatarImg}
              alt={PROFILE.fullName}
              className="w-12 h-12 rounded-2xl object-cover shrink-0 shadow-md"
              style={{ border: `2px solid ${theme.swatches[3]}` }}
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 shrink-0" style={{ color: theme.swatches[3] }} />
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-65">
                  Interactive Workspace
                </span>
              </div>
              <h2 className="text-lg font-extrabold tracking-tight leading-tight truncate mt-0.5">
                {PROFILE.fullName}
              </h2>
              <p className="text-xs font-medium opacity-70 truncate mt-0.5">{PROFILE.role}</p>
            </div>
          </div>
          <button
            onClick={onDismiss}
            className="p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer shrink-0"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[13px] leading-relaxed opacity-85">
          This portfolio runs as an interactive Hyprland desktop. Choose how you&apos;d like to
          explore:
        </p>

        {/* 3-Point Quick Tour */}
        <div className="space-y-2 text-xs">
          <div
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl"
            style={{ backgroundColor: 'var(--card-muted)' }}
          >
            <LayoutGrid className="w-4 h-4 shrink-0" style={{ color: theme.swatches[3] }} />
            <span className="leading-snug opacity-90">
              <strong className="font-bold">Dock &amp; App Grid</strong> — Open About, Projects,
              Files, and Resume.
            </span>
          </div>
          <div
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl"
            style={{ backgroundColor: 'var(--card-muted)' }}
          >
            <Music className="w-4 h-4 shrink-0" style={{ color: theme.swatches[3] }} />
            <span className="leading-snug opacity-90">
              <strong className="font-bold">Music Player</strong> — Search and stream songs from
              the top bar.
            </span>
          </div>
          <div
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl"
            style={{ backgroundColor: 'var(--card-muted)' }}
          >
            <ImageIcon className="w-4 h-4 shrink-0" style={{ color: theme.swatches[3] }} />
            <span className="leading-snug opacity-90">
              <strong className="font-bold">Wallpaper &amp; Palette</strong> — Customize the
              backdrop and color theme.
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            onClick={() => {
              onDismiss();
              onOpenApp('about');
            }}
            className="py-2.5 px-3 rounded-xl text-xs font-bold tracking-tight flex items-center justify-center gap-1.5 transition hover:brightness-110 active:scale-95 cursor-pointer"
            style={{
              backgroundColor: theme.swatches[3],
              color: theme.swatches[0],
            }}
          >
            <User className="w-3.5 h-3.5" />
            <span>About &amp; Profile</span>
          </button>
          <button
            onClick={() => {
              onDismiss();
              onOpenApp('projects');
            }}
            className="py-2.5 px-3 rounded-xl text-xs font-bold tracking-tight flex items-center justify-center gap-1.5 transition hover:brightness-110 active:scale-95 cursor-pointer"
            style={{ backgroundColor: 'var(--card-muted)' }}
          >
            <Briefcase className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
            <span>View Projects</span>
          </button>
        </div>

        <p className="text-[11px] text-center opacity-70">
          Hyprland rice reference:{' '}
          <a
            href="https://github.com/blapples/sekaipop"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-code font-semibold underline underline-offset-2 hover:opacity-100"
            style={{ color: theme.swatches[3] }}
          >
            blapples/sekaipop
          </a>
        </p>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
          <button
            onClick={() => {
              onDismiss();
              onSwitchSimpleMode();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition hover:brightness-110 cursor-pointer"
            style={{ backgroundColor: 'var(--card-muted)' }}
          >
            <Monitor className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} />
            <span>Switch to Simple Mode</span>
          </button>
          <button
            onClick={onDismiss}
            className="px-3 py-1.5 rounded-xl text-[11px] font-semibold opacity-70 hover:opacity-100 transition cursor-pointer"
          >
            Explore Desktop →
          </button>
        </div>
      </div>
    </div>
  );
};
