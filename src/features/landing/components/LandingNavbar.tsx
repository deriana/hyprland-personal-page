import React from 'react';
import { Contrast, Disc3, Menu, Smartphone, Terminal, X } from 'lucide-react';
import { BrandLogo } from '../../../shared/components/BrandLogo';
import { NAV_ITEMS, type NavSectionId, type NeutralTokens } from '../data/landingData';

interface LandingNavbarProps {
  activeNav: NavSectionId;
  isLight: boolean;
  isMobile: boolean;
  mobileMenuOpen: boolean;
  isPlaying: boolean;
  hasTrack: boolean;
  neutral: NeutralTokens;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onNavClick: (id: NavSectionId) => void;
  onLogoTap: () => void;
  onToggleColorMode: (e?: React.MouseEvent<HTMLElement>) => void;
  onOpenMusicModal: () => void;
  onBootToOs: () => void;
}

export const LandingNavbar: React.FC<LandingNavbarProps> = ({
  activeNav,
  isLight,
  isMobile,
  mobileMenuOpen,
  isPlaying,
  hasTrack,
  neutral,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onNavClick,
  onLogoTap,
  onToggleColorMode,
  onOpenMusicModal,
  onBootToOs,
}) => (
  <header className="sticky top-4 z-40 px-4 sm:px-6">
    <nav
      aria-label="Primary navigation"
      className="max-w-[1200px] mx-auto glass-pill rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4"
    >
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          onNavClick('home');
          onLogoTap();
        }}
        className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] rounded-full px-1"
      >
        <BrandLogo className={`w-6 h-6 shrink-0 ${neutral.textHighlight}`} />
        <span className={`text-[15px] font-medium tracking-tight ${neutral.textHighlight}`}>
          deryana.my.id
        </span>
      </a>

      {/* Desktop Links */}
      <div className="hidden lg:flex items-center gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavClick(item.id);
              }}
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${
                isActive ? neutral.navActive : neutral.navInactive
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenMusicModal}
          aria-label="Open music player and search"
          title={isPlaying ? 'Music playing — click to control or search' : 'Music Player'}
          className={`relative inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${neutral.elevated}`}
        >
          <Disc3
            className={`w-4 h-4 ${isPlaying ? 'animate-spin' : ''}`}
            style={{ animationDuration: '4s' }}
            aria-hidden="true"
          />
          {hasTrack && (
            <span
              aria-hidden="true"
              className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 ${
                isLight ? 'border-[#F5F5F7]' : 'border-[#0B0B0D]'
              } ${isPlaying ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-400'}`}
            />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleColorMode}
          aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
          title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${neutral.elevated}`}
        >
          <Contrast className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onBootToOs}
          className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${neutral.primaryBtn}`}
        >
          {isMobile ? (
            <Smartphone className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Terminal className="w-4 h-4" aria-hidden="true" />
          )}
          <span>Open Workspace</span>
        </button>

        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${neutral.elevated}`}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </nav>

    {/* Floating Mobile Drawer */}
    {mobileMenuOpen && (
      <>
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px]"
          onClick={onCloseMobileMenu}
          aria-hidden="true"
        />
        <div
          className={`lg:hidden absolute left-4 right-4 sm:left-6 sm:right-6 top-full mt-2 z-50 max-w-[1200px] mx-auto rounded-3xl p-4 flex flex-col gap-2 border shadow-2xl backdrop-blur-2xl ${
            isLight
              ? 'bg-white/95 border-black/10'
              : 'bg-[#141417]/95 border-white/15'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick(item.id);
                }}
                className={`px-4 py-2.5 rounded-xl text-[14px] font-semibold transition-colors ${
                  isActive ? neutral.navActive : neutral.navInactive
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={onBootToOs}
            className={`mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-[14px] font-semibold cursor-pointer ${neutral.primaryBtn}`}
          >
            {isMobile ? (
              <Smartphone className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Terminal className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
            <span>Open Workspace</span>
          </button>
        </div>
      </>
    )}
  </header>
);
