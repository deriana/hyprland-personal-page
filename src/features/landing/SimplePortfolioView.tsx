import React, { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Disc3, Pause, Play, Search, Volume2, VolumeX } from 'lucide-react';
import wallpaperImg from '../../assets/wallpaper.webp';
import type { ProjectItem } from '../../data/portfolio';
import type { ThemePalette } from '../../data/themes';
import { ModalOverlaySkeleton } from '../../shared/components/Skeletons';
import { readStorage } from '../../shared/utils/storage';
import type { MusicTrack } from '../workspace/MusicModal';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { LandingNavbar } from './components/LandingNavbar';
import { ProjectsSection } from './components/ProjectsSection';

const WorkspacePreviewSection = lazy(() =>
  import('./components/WorkspacePreviewSection').then((m) => ({
    default: m.WorkspacePreviewSection,
  }))
);
const CvModal = lazy(() =>
  import('./components/LandingModals').then((m) => ({ default: m.CvModal }))
);
const MediaPreviewModal = lazy(() =>
  import('./components/LandingModals').then((m) => ({ default: m.MediaPreviewModal }))
);
const ProjectDetailModal = lazy(() =>
  import('./components/LandingModals').then((m) => ({ default: m.ProjectDetailModal }))
);
import {
  formatClock,
  HELLO_SNIPPETS,
  type HyprTokens,
  type NavSectionId,
  type NeutralTokens,
  type PreviewMediaState,
} from './data/landingData';

interface SimplePortfolioViewProps {
  theme: ThemePalette;
  wallpaperUrl?: string | null;
  colorMode: 'light' | 'dark';
  isMobile?: boolean;
  focusHyprlandOnMount?: boolean;
  currentTrack: MusicTrack | null;
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onOpenMusicModal: () => void;
  onToggleColorMode: () => void;
  onSwitchToDesktop: () => void;
}

export const SimplePortfolioView: React.FC<SimplePortfolioViewProps> = ({
  theme,
  wallpaperUrl,
  colorMode,
  isMobile = false,
  focusHyprlandOnMount = false,
  currentTrack,
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
  onOpenMusicModal,
  onToggleColorMode,
  onSwitchToDesktop,
}) => {
  const storedWallpaper = readStorage<string | null>('hypr_wallpaper_url', null);
  const activeWallpaper = wallpaperUrl || storedWallpaper || wallpaperImg;
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const previewFrameRef = useRef<HTMLDivElement | null>(null);

  const [activeNav, setActiveNav] = useState<NavSectionId>(
    focusHyprlandOnMount ? 'hyprland-os' : 'home'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [clockText, setClockText] = useState(() => formatClock(new Date()));
  const [helloText, setHelloText] = useState(HELLO_SNIPPETS[0]);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [projectPage, setProjectPage] = useState<number>(1);
  const [previewMedia, setPreviewMedia] = useState<PreviewMediaState | null>(null);
  const [logoAchievement, setLogoAchievement] = useState(false);
  const logoClickCountRef = useRef(0);
  const logoClickTimerRef = useRef<number | null>(null);
  const [expandAnim, setExpandAnim] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
    active: boolean;
  } | null>(null);

  const isLight = colorMode === 'light';

  const neutral: NeutralTokens = {
    bg: isLight ? 'bg-[#F5F5F7] text-[#18181B]' : 'bg-[#0B0B0D] text-[#F4F4F5]',
    bgScrim: isLight ? 'bg-[#F5F5F7]/68' : 'bg-[#0B0B0D]/80',
    surfaceSecondary: isLight ? 'bg-[#E4E4E7]/80' : 'bg-[#121215]/80',
    elevated: isLight
      ? 'bg-[#E4E4E7] text-[#18181B] border-[#D4D4D8]'
      : 'bg-[#27272A] text-[#F4F4F5] border-[#3F3F46]/40',
    primaryBtn: isLight
      ? 'bg-[#18181B] text-[#FAFAFA] hover:bg-[#27272A]'
      : 'bg-[#E4E4E7] text-[#18181B] hover:bg-[#D4D4D8]',
    textHighlight: isLight ? 'text-[#09090B]' : 'text-[#FAFAFA]',
    textPrimary: isLight ? 'text-[#18181B]' : 'text-[#F4F4F5]',
    textSecondary: isLight ? 'text-[#52525B]' : 'text-[#A1A1AA]',
    textMuted: isLight ? 'text-[#71717A]' : 'text-[#94949E]',
    accentText: isLight ? 'text-[#18181B]' : 'text-[#E4E4E7]',
    borderSubtle: isLight ? 'border-[#18181B]/10' : 'border-white/10',
    navActive: isLight ? 'bg-[#18181B] text-[#FAFAFA]' : 'bg-[#27272A] text-[#FAFAFA]',
    navInactive: isLight
      ? 'text-[#52525B] hover:text-[#09090B]'
      : 'text-[#A1A1AA] hover:text-[#FAFAFA]',
  };

  const hypr: HyprTokens = {
    cardBg: isLight
      ? 'rgba(252, 252, 253, 0.88)'
      : `color-mix(in srgb, ${theme.swatches[0]} 86%, transparent)`,
    barBg: isLight
      ? 'rgba(252, 252, 253, 0.86)'
      : `color-mix(in srgb, ${theme.swatches[0]} 82%, transparent)`,
    text: isLight ? theme.swatches[0] : theme.swatches[4],
    mutedBg: isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)',
    mutedBgStrong: isLight ? 'rgba(0, 0, 0, 0.09)' : 'rgba(255, 255, 255, 0.08)',
    frameBg: isLight ? '#F6F7F9' : theme.swatches[0],
    tooltipBg: isLight ? '#FFFFFF' : theme.swatches[0],
    iconAccent: isLight
      ? `color-mix(in srgb, ${theme.swatches[2]} 65%, ${theme.swatches[0]})`
      : theme.swatches[3],
  };

  useLayoutEffect(() => {
    if (!focusHyprlandOnMount) return;
    const rootEl = scrollContainerRef.current;
    const el = document.getElementById('hyprland-os');
    if (rootEl && el) {
      const prevBehavior = rootEl.style.scrollBehavior;
      rootEl.style.scrollBehavior = 'auto';
      const targetTop =
        el.offsetTop - Math.max(0, (rootEl.clientHeight - el.offsetHeight) / 2);
      rootEl.scrollTop = Math.max(0, targetTop);
      rootEl.style.scrollBehavior = prevBehavior;
    }
  }, [focusHyprlandOnMount]);

  useEffect(() => {
    if (!selectedProject && !previewMedia && !cvModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setPreviewMedia(null);
        setCvModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, previewMedia, cvModalOpen]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let snippetIdx = 0;
    let charIdx = HELLO_SNIPPETS[0].length;
    let deleting = true;
    let timeoutId: number;

    const tick = () => {
      const current = HELLO_SNIPPETS[snippetIdx];
      if (!deleting) {
        charIdx += 1;
        setHelloText(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 1600);
          return;
        }
        timeoutId = window.setTimeout(tick, 55);
      } else {
        charIdx -= 1;
        setHelloText(current.slice(0, Math.max(0, charIdx)));
        if (charIdx <= 0) {
          deleting = false;
          snippetIdx = (snippetIdx + 1) % HELLO_SNIPPETS.length;
          timeoutId = window.setTimeout(tick, 320);
          return;
        }
        timeoutId = window.setTimeout(tick, 28);
      }
    };

    timeoutId = window.setTimeout(tick, 1800);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockText(formatClock(new Date()));
    }, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const rootEl = scrollContainerRef.current;
    if (!rootEl) return;

    const sectionIds: NavSectionId[] = [
      'home',
      'hyprland-os',
      'portfolio',
      'capabilities',
      'contact',
    ];

    const updateActiveOnScroll = () => {
      const { scrollTop, clientHeight, scrollHeight } = rootEl;
      if (scrollTop + clientHeight >= scrollHeight - 40) {
        setActiveNav('contact');
        return;
      }

      const rootTop = rootEl.getBoundingClientRect().top;
      let current: NavSectionId = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const offsetTop = el.getBoundingClientRect().top - rootTop;
        if (offsetTop <= 240) {
          current = id;
        }
      }

      setActiveNav(current);
    };

    updateActiveOnScroll();
    rootEl.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    return () => rootEl.removeEventListener('scroll', updateActiveOnScroll);
  }, []);

  const handleProjectPageChange = (nextPage: number) => {
    setProjectPage(nextPage);
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLogoTap = () => {
    logoClickCountRef.current += 1;
    if (logoClickTimerRef.current) window.clearTimeout(logoClickTimerRef.current);
    if (logoClickCountRef.current >= 5) {
      logoClickCountRef.current = 0;
      setLogoAchievement(true);
      window.setTimeout(() => setLogoAchievement(false), 3200);
    } else {
      logoClickTimerRef.current = window.setTimeout(() => {
        logoClickCountRef.current = 0;
      }, 2000);
    }
  };

  const triggerBootToOs = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = previewFrameRef.current?.getBoundingClientRect();

    if (prefersReduced || !rect || rect.width === 0) {
      onSwitchToDesktop();
      return;
    }

    setMobileMenuOpen(false);
    setExpandAnim({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
      active: false,
    });

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setExpandAnim((prev) => (prev ? { ...prev, active: true } : null));
      });
    });

    window.setTimeout(() => {
      onSwitchToDesktop();
    }, 430);
  };

  const handleNavClick = (id: NavSectionId) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      ref={scrollContainerRef}
      id="portfolio-root"
      className={`fixed inset-0 z-30 overflow-y-auto overflow-x-hidden scroll-smooth select-text neutral-scroll antialiased ${neutral.bg} ${
        isLight ? 'landing-light' : ''
      }`}
    >
      {/* Ambient Fixed Wallpaper & Neutral Scrim */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <img
          src={activeWallpaper}
          alt=""
          width={1920}
          height={1080}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover scale-105 blur-[6px] grayscale transition-opacity duration-300 ${
            isLight ? 'opacity-[0.38] contrast-110' : 'opacity-25'
          }`}
        />
        <div className={`absolute inset-0 ${neutral.bgScrim}`} />
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[#52525B]/15 blur-[140px]" />
        <div className="absolute bottom-0 right-1/5 w-[440px] h-[440px] rounded-full bg-[#E4E4E7]/5 blur-[140px]" />
      </div>

      <div className="min-h-screen flex flex-col">
        <LandingNavbar
          activeNav={activeNav}
          isLight={isLight}
          isMobile={isMobile}
          mobileMenuOpen={mobileMenuOpen}
          isPlaying={isPlaying}
          hasTrack={Boolean(currentTrack)}
          neutral={neutral}
          onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
          onCloseMobileMenu={() => setMobileMenuOpen(false)}
          onNavClick={handleNavClick}
          onLogoTap={handleLogoTap}
          onToggleColorMode={onToggleColorMode}
          onOpenMusicModal={onOpenMusicModal}
          onBootToOs={triggerBootToOs}
        />

        <main className="flex-1">
          <HeroSection
            helloText={helloText}
            activeWallpaper={activeWallpaper}
            isLight={isLight}
            neutral={neutral}
            onNavClick={handleNavClick}
            onPreviewMedia={setPreviewMedia}
            onOpenCvModal={() => setCvModalOpen(true)}
          />

          <Suspense
            fallback={
              <div className="max-w-[1200px] mx-auto px-6 py-12">
                <div className="h-[420px] rounded-3xl border border-white/10 bg-white/5 animate-pulse" />
              </div>
            }
          >
            <WorkspacePreviewSection
              theme={theme}
              activeWallpaper={activeWallpaper}
              clockText={clockText}
              isLight={isLight}
              isMobile={isMobile}
              neutral={neutral}
              hypr={hypr}
              previewRef={previewFrameRef}
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              isMuted={isMuted}
              onTogglePlay={onTogglePlay}
              onToggleMute={onToggleMute}
              onOpenMusicModal={onOpenMusicModal}
              onBootToOs={triggerBootToOs}
            />
          </Suspense>

          <ProjectsSection
            isLight={isLight}
            neutral={neutral}
            projectPage={projectPage}
            onPageChange={handleProjectPageChange}
            onSelectProject={setSelectedProject}
          />

          <CapabilitiesSection isLight={isLight} neutral={neutral} />

          <ContactFooter isLight={isLight} neutral={neutral} />
        </main>
      </div>

      {(selectedProject || previewMedia || cvModalOpen) && (
        <Suspense fallback={<ModalOverlaySkeleton />}>
          <ProjectDetailModal
            project={selectedProject}
            isLight={isLight}
            neutral={neutral}
            onClose={() => setSelectedProject(null)}
          />

          <MediaPreviewModal
            media={previewMedia}
            neutral={neutral}
            onClose={() => setPreviewMedia(null)}
          />

          <CvModal
            open={cvModalOpen}
            isLight={isLight}
            neutral={neutral}
            onClose={() => setCvModalOpen(false)}
          />
        </Suspense>
      )}

      {currentTrack && (
        <div
          className={`fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)] sm:max-w-xs rounded-full border pl-2 pr-2.5 py-1.5 shadow-2xl backdrop-blur-2xl flex items-center gap-2.5 ${
            isLight
              ? 'bg-white/90 border-black/10 text-[#18181B]'
              : 'bg-[#121216]/90 border-white/15 text-[#F4F4F5]'
          }`}
        >
          <button
            type="button"
            onClick={onOpenMusicModal}
            title="Open Music Player & Search"
            className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer group"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-white/15 bg-black/30 flex items-center justify-center">
              {currentTrack.thumbnail ? (
                <img
                  src={currentTrack.thumbnail}
                  alt={currentTrack.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const fallback = `https://i.ytimg.com/vi/${currentTrack.videoId}/hqdefault.jpg`;
                    if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
                  }}
                  className={`w-full h-full object-cover ${isPlaying ? 'animate-spin' : ''}`}
                  style={{ animationDuration: '8s' }}
                />
              ) : (
                <Disc3 className={`w-4 h-4 ${isPlaying ? 'animate-spin' : ''}`} />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11.5px] font-semibold truncate group-hover:underline">
                {currentTrack.title}
              </p>
              <p className={`text-[10px] truncate ${neutral.textMuted}`}>
                {isPlaying ? 'Playing' : 'Paused'} &middot; {currentTrack.author}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              title={isPlaying ? 'Pause' : 'Play'}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition cursor-pointer ${neutral.primaryBtn}`}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Unmute music' : 'Mute music'}
              title={isMuted ? 'Unmute' : 'Mute'}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${neutral.elevated}`}
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onOpenMusicModal}
              aria-label="Search music"
              title="Search music"
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${neutral.elevated}`}
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {logoAchievement && (
        <div
          role="status"
          className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[180] rounded-2xl px-6 py-4 border shadow-2xl backdrop-blur-2xl text-center hypr-window-enter ${
            isLight
              ? 'bg-white/95 text-[#18181B] border-black/15'
              : 'bg-[#09090B]/95 text-[#FAFAFA] border-white/20'
          }`}
        >
          <p className="font-mono-code text-[10px] uppercase tracking-widest text-emerald-500">
            Achievement Unlocked (5/5)
          </p>
          <p className="font-display text-lg font-extrabold mt-1">Curious Explorer</p>
          <p className={`font-mono-code text-[11px] mt-1 ${neutral.textMuted}`}>
            Try <span className="font-semibold">cat .secret</span> inside Workspace Terminal
          </p>
        </div>
      )}

      {expandAnim && (
        <div
          aria-hidden="true"
          className="fixed z-[100] overflow-hidden pointer-events-none"
          style={{
            top: expandAnim.active ? 0 : expandAnim.top,
            left: expandAnim.active ? 0 : expandAnim.left,
            width: expandAnim.active ? '100vw' : expandAnim.width,
            height: expandAnim.active ? '100vh' : expandAnim.height,
            borderRadius: expandAnim.active ? 0 : 24,
            backgroundColor: theme.swatches[0],
            transition:
              'top 420ms cubic-bezier(0.16, 1, 0.3, 1), left 420ms cubic-bezier(0.16, 1, 0.3, 1), width 420ms cubic-bezier(0.16, 1, 0.3, 1), height 420ms cubic-bezier(0.16, 1, 0.3, 1), border-radius 420ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <img
            src={activeWallpaper}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center blur-[6px]"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 55% 40%, transparent 20%, ${theme.swatches[0]}99 100%)`,
            }}
          />
        </div>
      )}
    </div>
  );
};
