import React, { useState } from 'react';
import {
  Briefcase,
  FileText,
  FolderOpen,
  Mail,
  Palette,
  Search,
  Terminal,
  User,
} from 'lucide-react';
import { THEME_PALETTES, type ThemePalette } from '../../data/themes';
import type { AppId } from '../../types/window';

interface AppLauncherProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (appId: AppId) => void;
  onSelectTheme: (theme: ThemePalette) => void;
  theme: ThemePalette;
}

const APPS: { id: AppId; name: string; desc: string; icon: React.ReactNode }[] = [
  {
    id: 'terminal',
    name: 'Kitty Terminal (fish)',
    desc: 'Shell interaktif, fastfetch, & CLI portfolio',
    icon: <Terminal className="w-4 h-4" />,
  },
  {
    id: 'files',
    name: 'File Manager (Thunar)',
    desc: 'Jelajahi ~/Projects, ~/Skills, Resume.pdf & dotfiles',
    icon: <FolderOpen className="w-4 h-4" />,
  },
  {
    id: 'about',
    name: 'About Me & Skills',
    desc: 'Profil personal branding, bio, & tech stack',
    icon: <User className="w-4 h-4" />,
  },
  {
    id: 'projects',
    name: 'Projects Showcase',
    desc: 'Featured projects, architecture, & live demos',
    icon: <Briefcase className="w-4 h-4" />,
  },
  {
    id: 'resume',
    name: 'Resume / CV',
    desc: 'Work experience & certifications',
    icon: <FileText className="w-4 h-4" />,
  },
  {
    id: 'contact',
    name: 'Contact & Hire',
    desc: 'Send a message & social media links',
    icon: <Mail className="w-4 h-4" />,
  },
];

export const AppLauncher: React.FC<AppLauncherProps> = ({
  isOpen,
  onClose,
  onOpenApp,
  onSelectTheme,
  theme,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.toLowerCase();
  const matchedApps = APPS.filter(
    (a) => a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q)
  );
  const matchedThemes = THEME_PALETTES.filter((t) =>
    t.name.toLowerCase().includes(q)
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-black/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rice-card overflow-hidden hypr-window-enter"
      >
        <div
          className="flex items-center gap-2.5 px-4 py-3 border-b"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: 'var(--card-border)',
          }}
        >
          <Search className="w-4 h-4 opacity-60" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'Enter' && matchedApps.length > 0) {
                onOpenApp(matchedApps[0].id);
                onClose();
              }
            }}
            placeholder="Rofi Launcher — search apps or themes..."
            className="flex-1 bg-transparent outline-none text-sm font-semibold placeholder:opacity-55"
          />
          <kbd
            className="text-[10px] font-mono-code px-1.5 py-0.5 rounded"
            style={{ backgroundColor: 'var(--card-muted)' }}
          >
            ESC
          </kbd>
        </div>

        <div
          className="max-h-80 overflow-y-auto hypr-scroll p-2.5 space-y-3"
          style={{ backgroundColor: 'var(--app-bg)' }}
        >
          {matchedApps.length > 0 && (
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-55 px-2 mb-1">
                Applications
              </div>
              <div className="space-y-1">
                {matchedApps.map((app) => (
                  <button
                    key={app.id}
                    onClick={() => {
                      onOpenApp(app.id);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl border border-transparent hover:border-current/20 transition text-left cursor-pointer"
                    style={{ backgroundColor: 'transparent' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--app-surface)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: theme.swatches[3],
                        borderColor: 'var(--card-border)',
                        color: theme.swatches[0],
                      }}
                    >
                      {app.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold">{app.name}</div>
                      <div className="text-[11px] opacity-70 truncate">{app.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedThemes.length > 0 && (
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-55 px-2 mb-1">
                Hyprland Palettes
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchedThemes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      onSelectTheme(t);
                      onClose();
                    }}
                    className="flex items-center justify-between px-3 py-2 rounded-xl border border-transparent hover:border-current/20 transition cursor-pointer"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--app-surface)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <span className="flex items-center gap-2 text-xs font-bold">
                      <Palette className="w-3.5 h-3.5" /> {t.name}
                    </span>
                    <div className="flex gap-1">
                      {t.swatches.slice(1, 4).map((hex) => (
                        <span
                          key={hex}
                          className="w-3 h-3 rounded-full border border-black/40"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
