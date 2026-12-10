import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Globe, MapPin, RefreshCw, Terminal } from 'lucide-react';
import avatarImg from '../../../assets/avatar.webp';
import { PROFILE } from '../../../data/portfolio';
import { SocialIcon } from '../../../shared/components/BrandIcon';
import { SkeletonImage } from '../../../shared/components/Skeletons';
import { SpotlightCard } from '../../../shared/components/SpotlightCard';
import {
  HELLO_SNIPPETS,
  pickRandomAzuki,
  pickRandomProfilePhoto,
  type NavSectionId,
  type NeutralTokens,
  type PreviewMediaState,
} from '../data/landingData';

const TypewriterHello: React.FC = () => {
  const [helloText, setHelloText] = useState(HELLO_SNIPPETS[0]);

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

  return <span>{helloText}</span>;
};

interface HeroSectionProps {
  activeWallpaper: string;
  isLight: boolean;
  neutral: NeutralTokens;
  onNavClick: (id: NavSectionId) => void;
  onPreviewMedia: (media: PreviewMediaState) => void;
  onOpenCvModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeWallpaper,
  isLight,
  neutral,
  onNavClick,
  onPreviewMedia,
  onOpenCvModal,
}) => {
  const [profilePhotoSrc, setProfilePhotoSrc] = useState<string>(() => pickRandomProfilePhoto());
  const [azukiSrc, setAzukiSrc] = useState<string>(() => pickRandomAzuki());
  const [avatarFlipped, setAvatarFlipped] = useState(false);
  const avatarClickTimerRef = useRef<number | null>(null);

  return (
    <section id="home" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 pt-14 pb-20 lg:pt-24 lg:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="flex flex-col gap-3">
            <span
              className={`inline-flex items-center gap-1 min-h-[20px] font-mono-code text-[13px] font-medium tracking-wide ${neutral.accentText}`}
            >
              <TypewriterHello />
              <span
                className={`inline-block w-[7px] h-[14px] terminal-cursor ${
                  isLight ? 'bg-[#18181B]' : 'bg-[#E4E4E7]'
                }`}
                aria-hidden="true"
              />
            </span>
            <h1
              className={`font-display text-[36px] leading-[42px] md:text-[64px] md:leading-[72px] tracking-[-0.5px] md:tracking-[-1.5px] font-extrabold ${neutral.textHighlight}`}
            >
              {PROFILE.fullName}
            </h1>
            <p className={`text-[20px] leading-[28px] font-semibold ${neutral.textSecondary}`}>
              {PROFILE.role}
            </p>
          </div>

          <p className={`text-[16px] leading-[26px] max-w-prose ${neutral.textSecondary}`}>
            {PROFILE.bio}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto pt-1">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavClick('contact');
              }}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${neutral.primaryBtn}`}
            >
              <span>Contact Me</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>

            <a
              href="#hyprland-os"
              onClick={(e) => {
                e.preventDefault();
                onNavClick('hyprland-os');
              }}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${neutral.elevated}`}
            >
              <Terminal className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Explore My Workspace</span>
            </a>
          </div>

          {/* Small Metadata */}
          <div
            className={`flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-1.5 pt-3 font-mono-code text-[12px] ${neutral.textMuted}`}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-[14px] h-[14px]" aria-hidden="true" />
              <span>Based in Indonesia</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline">/</span>
            <span>Backend &amp; AI engineering</span>
            <span aria-hidden="true" className="hidden sm:inline">/</span>
            <span>Linux &amp; Cloud Infrastructure</span>
          </div>
        </div>

        {/* Right Column — Identity Bento Card */}
        <div className="lg:col-span-5">
          <SpotlightCard isLight={isLight} className="rounded-3xl">
            {/* Top Banner (Interactive) */}
            <button
              type="button"
              onClick={() =>
                onPreviewMedia({
                  src: activeWallpaper,
                  alt: 'Profile header banner',
                  title: 'Workspace Banner',
                  subtitle: 'tty1 // hyprland',
                })
              }
              aria-label="Preview profile banner"
              className="group relative h-36 sm:h-40 w-full overflow-hidden block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7]"
            >
              <SkeletonImage
                src={activeWallpaper}
                alt="Profile header banner"
                width={800}
                height={320}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${
                  isLight
                    ? 'from-white via-white/30 to-transparent'
                    : 'from-[#18181B] via-[#18181B]/30 to-transparent'
                }`}
              />
              <span
                className={`absolute top-3 right-3 px-2.5 py-1 rounded-full glass-elevated font-mono-code text-[11px] ${neutral.textHighlight}`}
              >
                tty1 // hyprland
              </span>
            </button>

            {/* Profile Details */}
            <div className="px-6 pb-6 -mt-12 relative z-10 flex flex-col gap-5">
              <div className="flex items-end justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    if (avatarClickTimerRef.current) {
                      window.clearTimeout(avatarClickTimerRef.current);
                    }
                    avatarClickTimerRef.current = window.setTimeout(() => {
                      avatarClickTimerRef.current = null;
                      onPreviewMedia({
                        src: avatarFlipped ? azukiSrc : profilePhotoSrc,
                        alt: avatarFlipped ? 'Azuki (Nekopara)' : PROFILE.fullName,
                        title: avatarFlipped ? 'Azuki — Nekopara Oshi' : PROFILE.fullName,
                        subtitle: avatarFlipped
                          ? 'Double-click again to flip & shuffle'
                          : PROFILE.role,
                        hint: 'Tip: Double-click the avatar to flip & reveal random Azuki',
                      });
                    }, 220);
                  }}
                  onDoubleClick={() => {
                    if (avatarClickTimerRef.current) {
                      window.clearTimeout(avatarClickTimerRef.current);
                      avatarClickTimerRef.current = null;
                    }
                    setAvatarFlipped((prev) => {
                      const next = !prev;
                      if (next) {
                        setAzukiSrc((curr) => pickRandomAzuki(curr));
                      } else {
                        setProfilePhotoSrc((curr) => pickRandomProfilePhoto(curr));
                      }
                      return next;
                    });
                  }}
                  aria-label="Preview profile photo or double-click to flip"
                  style={{ perspective: '900px' }}
                  className="group relative w-24 h-24 rounded-[20px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7]"
                >
                  <div
                    className="relative w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: avatarFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                  >
                    <img
                      src={profilePhotoSrc}
                      alt={PROFILE.fullName}
                      width={96}
                      height={96}
                      loading="eager"
                      decoding="async"
                      onError={() => {
                        if (profilePhotoSrc !== avatarImg) setProfilePhotoSrc(avatarImg);
                      }}
                      style={{ backfaceVisibility: 'hidden' }}
                      className={`absolute inset-0 w-24 h-24 rounded-[20px] object-cover ring-2 shadow-lg ${
                        isLight ? 'ring-[#18181B] bg-[#E4E4E7]' : 'ring-[#E4E4E7] bg-[#27272A]'
                      }`}
                    />
                    <img
                      src={azukiSrc}
                      alt="Azuki (Nekopara) — oshi avatar"
                      width={96}
                      height={96}
                      loading="eager"
                      decoding="async"
                      onError={(e) => {
                        if (e.currentTarget.src !== avatarImg) {
                          e.currentTarget.src = avatarImg;
                        }
                      }}
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                      className={`absolute inset-0 w-24 h-24 rounded-[20px] object-cover ring-2 shadow-lg ${
                        isLight ? 'ring-[#18181B] bg-[#E4E4E7]' : 'ring-[#E4E4E7] bg-[#27272A]'
                      }`}
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border flex items-center justify-center shadow-md transition-all duration-300 opacity-80 group-hover:opacity-100 ${
                      isLight
                        ? 'bg-white text-[#18181B] border-black/15'
                        : 'bg-[#18181B] text-[#F4F4F5] border-white/20'
                    }`}
                  >
                    <RefreshCw
                      className={`w-3 h-3 transition-transform duration-300 ${
                        avatarFlipped ? 'rotate-180' : 'group-hover:rotate-180'
                      }`}
                    />
                  </span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute bottom-full left-0 mb-2.5 px-2.5 py-1 rounded-lg text-[10px] font-medium whitespace-nowrap z-30 border shadow-xl backdrop-blur-xl flex items-center gap-1.5 ${
                      isLight
                        ? 'bg-white/95 text-[#18181B] border-black/10'
                        : 'bg-[#141417]/95 text-[#F4F4F5] border-white/15'
                    }`}
                  >
                    <span>Click to preview</span>
                    <span className="opacity-40">•</span>
                    <span className="font-mono-code text-[9.5px] opacity-80">2× click to flip</span>
                  </span>
                </button>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#34D399]/30 font-mono-code text-[11px] text-[#34D399] ${
                    isLight ? 'bg-white/90' : 'bg-[#27272A]'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
                  <span>Available</span>
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className={`text-[13px] font-medium ${neutral.textPrimary}`}>
                    Open for Backend, DevOps &amp; AI roles
                  </p>
                  <span className={`font-mono-code text-[11px] ${neutral.textMuted}`}>
                    @deryana.my.id
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p
                    className={`font-mono-code text-[11px] flex items-center gap-1.5 ${neutral.textMuted}`}
                  >
                    <Globe className="w-[14px] h-[14px] shrink-0" aria-hidden="true" />
                    <span>{PROFILE.location} &bull; UTC+7</span>
                  </p>
                  <div className="flex items-center gap-1.5">
                    {[
                      { label: 'GitHub' as const, href: `https://${PROFILE.github}` },
                      { label: 'LinkedIn' as const, href: `https://${PROFILE.linkedin}` },
                      { label: 'Hugging Face' as const, href: `https://${PROFILE.huggingface}` },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        title={s.label}
                        className={`w-7 h-7 rounded-lg border flex items-center justify-center transition hover:-translate-y-0.5 ${neutral.elevated}`}
                      >
                        <SocialIcon platform={s.label} className="w-3.5 h-3.5 fill-current" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`pt-4 border-t ${neutral.borderSubtle}`}>
                <button
                  type="button"
                  onClick={onOpenCvModal}
                  className={`w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-full text-[13px] font-semibold border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${neutral.elevated}`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </span>
                  <span className={`font-mono-code text-[10px] ${neutral.textMuted}`}>
                    PDF
                  </span>
                </button>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
