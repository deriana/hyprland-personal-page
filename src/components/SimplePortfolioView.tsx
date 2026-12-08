import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Camera,
  CloudRain,
  CloudSun,
  Code2,
  Contrast,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Globe,
  Heart,
  Image as ImageIcon,
  Images,
  Info,
  LayoutGrid,
  LayoutList,
  Mail,
  MapPin,
  Menu,
  Moon,
  Music,
  Music2,
  Palette,
  Play,
  Power,
  RefreshCw,
  RotateCcw,
  Search,
  Server,
  Shuffle,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  User,
  Volume2,
  X,
} from 'lucide-react';
import avatarImg from '../assets/avatar.jpg';
import profileBannerImg from '../assets/profile-banner.jpg';
import wallpaperImg from '../assets/wallpaper.jpg';
import { EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS, type ProjectItem } from '../data/portfolio';
import type { ThemePalette } from '../data/themes';

interface SimplePortfolioViewProps {
  theme: ThemePalette;
  wallpaperUrl?: string | null;
  colorMode: 'light' | 'dark';
  isMobile?: boolean;
  focusHyprlandOnMount?: boolean;
  onToggleColorMode: () => void;
  onSwitchToDesktop: () => void;
}

type NavSectionId = 'home' | 'hyprland-os' | 'services' | 'portfolio' | 'contact';

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'hyprland-os', label: 'Workspace' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

const SPECIALIZATIONS = [
  {
    index: '01',
    title: 'Web & UI Engineering',
    desc: 'Building maintainable, performant, and intuitive digital experiences.',
    icon: <Globe className="w-5 h-5" />,
    stack: ['React', 'TypeScript', 'Laravel', 'REST APIs', 'Tailwind CSS'],
    illustration: 'browser' as const,
  },
  {
    index: '02',
    title: 'Backend & Cloud Systems',
    desc: 'Designing reliable APIs, data systems, and scalable application infrastructure.',
    icon: <Server className="w-5 h-5" />,
    stack: ['PHP / Laravel', 'Go', 'Python', 'MySQL / PostgreSQL', 'Docker'],
    illustration: 'nodes' as const,
  },
  {
    index: '03',
    title: 'Linux & Systems Tooling',
    desc: 'Exploring Linux environments, automation, developer workflows, and system-level tooling.',
    icon: <Terminal className="w-5 h-5" />,
    stack: ['CachyOS', 'Arch Linux', 'Hyprland', 'Fish Shell', 'Git'],
    illustration: 'terminal' as const,
  },
];

const CAPABILITY_GROUPS = [
  {
    title: 'Backend Development',
    skills: [
      { name: 'PHP / Laravel', level: 'Mastery' },
      { name: 'Golang & gRPC', level: 'Primary' },
      { name: 'Java / Spring Boot', level: 'Proficient' },
      { name: 'Node.js & REST API', level: 'Primary' },
    ],
  },
  {
    title: 'Frontend & Mobile',
    skills: [
      { name: 'React / Next.js', level: 'Primary' },
      { name: 'TypeScript', level: 'Proficient' },
      { name: 'Vue.js', level: 'Familiar' },
      { name: 'Tailwind CSS', level: 'Primary' },
    ],
  },
  {
    title: 'Systems & Infrastructure',
    skills: [
      { name: 'Linux (CachyOS)', level: 'Primary' },
      { name: 'Docker & Kubernetes', level: 'Proficient' },
      { name: 'PostgreSQL / Redis', level: 'Primary' },
      { name: 'Git & CI/CD', level: 'Primary' },
    ],
  },
  {
    title: 'AI & Experimentation',
    skills: [
      { name: 'Python / FastAPI', level: 'Proficient' },
      { name: 'LLM Fine-Tuning', level: 'Familiar' },
      { name: 'Ollama & Qwen 2.5B', level: 'Exploring' },
      { name: 'WebRTC & Kokoro TTS', level: 'Exploring' },
    ],
  },
];

const EXPERIENCE_TIMELINE = [
  {
    period: '2026 — 2027',
    badge: 'Upcoming',
    role: 'Backend & Microservices Engineer',
    org: 'Asqi',
    summary:
      'Arsitektur layanan microservices berkecepatan tinggi dengan Go dan Java, gRPC Protocol Buffers, Redis cluster, serta deployment Docker & Kubernetes.',
    bullets: [
      'High-Throughput gRPC & REST inter-service communication',
      'Distributed caching & concurrency control dengan Redis cluster',
    ],
  },
  {
    period: '2026 (3 Months)',
    badge: 'Internship',
    role: 'Backend Developer Intern',
    org: 'Asqi',
    summary:
      'Berkontribusi dalam pengembangan endpoint microservice backend menggunakan Go dan Java, kontrak schema gRPC Protobuf, optimasi query, dan Docker.',
    bullets: [
      'Perancangan kontrak schema gRPC Protobuf & Redis cache layer',
      'Standardisasi environment pengembangan lokal dengan Docker',
    ],
  },
  {
    period: '2025 (6 Months)',
    badge: 'Apprenticeship',
    role: 'Backend Developer (Laravel Full)',
    org: 'Mobilus Interactive',
    summary:
      'Mengembangkan arsitektur backend dan aplikasi web fullstack berbasis Laravel, skema relasional 3NF, REST API terproteksi, dan background queue worker.',
    bullets: [
      'Full Laravel architecture & Eloquent ORM optimization',
      'Kolaborasi tim menggunakan alur Git branching di Linux',
    ],
  },
  {
    period: 'Ongoing',
    badge: 'Independent R&D',
    role: 'Personal Projects & Systems Experiments',
    org: '',
    summary:
      'Continuous independent exploration across CachyOS/Hyprland rice configurations, Dockerized backend services, and local LLM orchestration with Ollama.',
    bullets: [],
  },
];

const STATUS_BADGE_COLORS: Record<string, string> = {
  Production: '',
  'Open Source': '',
  Featured: '',
};

const PROFILE_PHOTO_URL = '/profile-opt.webp';
const PROJECTS_PER_PAGE = 4;

const HELLO_SNIPPETS = [
  'console.log("Hello, World!");',
  'fmt.Println("Hello, World!")',
  'System.out.println("Hello, World!");',
  'print("Hello, World!")',
  'echo "Hello, World!";',
  'println!("Hello, World!");',
];

function formatClock(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export const SimplePortfolioView: React.FC<SimplePortfolioViewProps> = ({
  theme,
  wallpaperUrl,
  colorMode,
  isMobile = false,
  focusHyprlandOnMount = false,
  onToggleColorMode,
  onSwitchToDesktop,
}) => {
  const storedWallpaper = (() => {
    try {
      const raw = localStorage.getItem('hypr_wallpaper_url');
      return raw ? (JSON.parse(raw) as string | null) : null;
    } catch {
      return null;
    }
  })();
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
  const [profilePhotoSrc, setProfilePhotoSrc] = useState<string>(PROFILE_PHOTO_URL);
  const [avatarFlipped, setAvatarFlipped] = useState(false);
  const avatarClickTimerRef = useRef<number | null>(null);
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
  const [previewMedia, setPreviewMedia] = useState<{
    src: string;
    alt: string;
    title: string;
    subtitle?: string;
    hint?: string;
  } | null>(null);

  const isLight = colorMode === 'light';

  // Neutral palette tokens (strictly neutral for landing page)
  const neutral = {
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

  // Hyprland OS section tokens (follows both active theme & light/dark mode)
  const hypr = {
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

  // Snap directly to #hyprland-os before first paint when shutting down from Hyprland OS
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

  // Close modals on Escape key
  useEffect(() => {
    if (!selectedProject && !previewMedia) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setPreviewMedia(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, previewMedia]);

  // Typewriter animation for "Hello, World!" across languages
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

  // Update Waybar clock
  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockText(formatClock(new Date()));
    }, 15_000);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll-spy for active nav pill synced with scroll container position
  useEffect(() => {
    const rootEl = scrollContainerRef.current;
    if (!rootEl) return;

    const sectionIds: NavSectionId[] = ['home', 'hyprland-os', 'services', 'portfolio', 'contact'];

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

  const totalProjectPages = Math.ceil(PROJECTS.length / PROJECTS_PER_PAGE);
  const paginatedProjects = PROJECTS.slice(
    (projectPage - 1) * PROJECTS_PER_PAGE,
    projectPage * PROJECTS_PER_PAGE
  );

  const handleProjectPageChange = (nextPage: number) => {
    setProjectPage(nextPage);
    const portfolioEl = document.getElementById('portfolio');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      ref={scrollContainerRef}
      id="portfolio-root"
      className={`fixed inset-0 z-30 overflow-y-auto scroll-smooth select-text neutral-scroll antialiased ${neutral.bg} ${
        isLight ? 'landing-light' : ''
      }`}
    >
      {/* Ambient Fixed Wallpaper & Neutral Scrim */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <img
          src={activeWallpaper}
          alt=""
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
        {/* 1. Floating Pill Navbar */}
        <header className="sticky top-4 z-40 px-4 sm:px-6">
          <nav
            aria-label="Primary navigation"
            className="max-w-[1200px] mx-auto glass-pill rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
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
              }}
              className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] rounded-full px-1"
            >
              <svg
                viewBox="0 0 64 64"
                className={`w-6 h-6 shrink-0 ${neutral.textHighlight}`}
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 12H34C45.0457 12 54 20.9543 54 32C54 43.0457 45.0457 52 34 52H16V43.5H22.5V45.5H34C41.4558 45.5 47.5 39.4558 47.5 32C47.5 24.5442 41.4558 18.5 34 18.5H22.5V20.5H16V12Z"
                  fill="currentColor"
                />
                <polygon points="16,23 22.5,23 30.5,32 22.5,41 16,41 24,32" fill="currentColor" />
                <rect x="30.5" y="36" width="13" height="5" fill="currentColor" />
              </svg>
              <span className={`text-[15px] font-medium tracking-tight ${neutral.textHighlight}`}>
                deryana.dev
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
                      handleNavClick(item.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors duration-200 ${
                      isActive ? neutral.navActive : neutral.navInactive
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Navbar Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleColorMode}
                aria-label="Toggle ambient contrast mode"
                title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${neutral.elevated}`}
              >
                <Contrast className="w-[17px] h-[17px]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={triggerBootToOs}
                className={`hidden sm:inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full text-[12px] font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${neutral.primaryBtn}`}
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
                onClick={() => setMobileMenuOpen((prev) => !prev)}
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
                onClick={() => setMobileMenuOpen(false)}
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
                        handleNavClick(item.id);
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
                  onClick={triggerBootToOs}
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

        <main className="flex-1">
          {/* 2. HERO SECTION — PERSONAL IDENTITY */}
          <section id="home" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 pt-14 pb-20 lg:pt-24 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 flex flex-col items-start gap-6">
                <div className="flex flex-col gap-3">
                  <span
                    className={`inline-flex items-center gap-1 min-h-[20px] font-mono-code text-[13px] font-medium tracking-wide ${neutral.accentText}`}
                  >
                    <span>{helloText}</span>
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
                      handleNavClick('contact');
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
                      handleNavClick('hyprland-os');
                    }}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7] ${neutral.elevated}`}
                  >
                    <Terminal className="w-[18px] h-[18px]" aria-hidden="true" />
                    <span>Explore My Workspace</span>
                  </a>
                </div>

                {/* Small Metadata */}
                <div
                  className={`flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono-code text-[11px] ${neutral.textMuted}`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-[14px] h-[14px]" aria-hidden="true" />
                    <span>Based in Indonesia</span>
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>Backend-focused engineering</span>
                  <span aria-hidden="true">/</span>
                  <span>Linux enthusiast</span>
                </div>
              </div>

              {/* Right Column — Identity Bento Card */}
              <div className="lg:col-span-5">
                <article className="glass-surface rounded-3xl overflow-hidden">
                  {/* Top Banner (Interactive) */}
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewMedia({
                        src: activeWallpaper,
                        alt: 'Profile header banner',
                        title: 'Workspace Banner',
                        subtitle: 'tty1 // hyprland',
                      })
                    }
                    aria-label="Preview profile banner"
                    className="group relative h-36 sm:h-40 w-full overflow-hidden block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7]"
                  >
                    <img
                      src={activeWallpaper}
                      alt="Profile header banner"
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
                            setPreviewMedia({
                              src: avatarFlipped ? avatarImg : profilePhotoSrc,
                              alt: PROFILE.fullName,
                              title: PROFILE.fullName,
                              subtitle: PROFILE.role,
                              hint: 'Tip: Double-click the avatar to flip',
                            });
                          }, 220);
                        }}
                        onDoubleClick={() => {
                          if (avatarClickTimerRef.current) {
                            window.clearTimeout(avatarClickTimerRef.current);
                            avatarClickTimerRef.current = null;
                          }
                          setAvatarFlipped((prev) => !prev);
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
                            onError={() => {
                              if (profilePhotoSrc !== avatarImg) setProfilePhotoSrc(avatarImg);
                            }}
                            style={{ backfaceVisibility: 'hidden' }}
                            className={`absolute inset-0 w-24 h-24 rounded-[20px] object-cover ring-2 shadow-lg ${
                              isLight ? 'ring-[#18181B] bg-[#E4E4E7]' : 'ring-[#E4E4E7] bg-[#27272A]'
                            }`}
                          />
                          <img
                            src={avatarImg}
                            alt={`${PROFILE.name} anime avatar`}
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

                    <div className="flex flex-col gap-1">
                      <h2 className={`text-[20px] leading-[28px] font-semibold ${neutral.textHighlight}`}>
                        {PROFILE.fullName}
                      </h2>
                      <p className={`text-[14px] leading-[22px] ${neutral.textSecondary}`}>
                        {PROFILE.role}
                      </p>
                      <p
                        className={`font-mono-code text-[11px] flex items-center gap-1.5 mt-1 ${neutral.textMuted}`}
                      >
                        <Globe className="w-[14px] h-[14px]" aria-hidden="true" />
                        <span>
                          {PROFILE.location} ({PROFILE.timezone})
                        </span>
                      </p>
                    </div>

                    <div className={`pt-4 border-t ${neutral.borderSubtle}`}>
                      <button
                        type="button"
                        onClick={() => setCvModalOpen(true)}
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
                </article>
              </div>
            </div>
          </section>

          {/* 3. INTERACTIVE HYPRLAND DESKTOP EXPERIENCE (ONLY SECTION THAT CHANGES COLOR WITH THEME) */}
          <section id="hyprland-os" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="flex flex-col gap-3 max-w-2xl">
                <div className="flex items-center gap-3 flex-wrap">
                  <span
                    className="font-mono-code text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: hypr.iconAccent }}
                  >
                    Interactive Environment
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono-code text-[11px] border"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${hypr.iconAccent} 14%, transparent)`,
                      borderColor: `color-mix(in srgb, ${hypr.iconAccent} 35%, transparent)`,
                      color: hypr.iconAccent,
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: hypr.iconAccent }}
                    />
                    <span>Theme: {theme.name}</span>
                  </span>
                </div>

                <h2
                  className={`font-display text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.4px] md:tracking-[-0.8px] font-bold ${neutral.textHighlight}`}
                >
                  More Than a Desktop. It&apos;s My Workspace.
                </h2>
                <p className={`text-[16px] leading-[26px] ${neutral.textSecondary}`}>
                  Explore the environment where I build, experiment, and engineer software.
                </p>
              </div>

              <button
                type="button"
                onClick={triggerBootToOs}
                title="Boot into interactive Hyprland OS fullscreen"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold transition-all duration-200 hover:brightness-110 active:scale-95 cursor-pointer shrink-0"
                style={{
                  backgroundColor: theme.swatches[3],
                  color: theme.swatches[0],
                  boxShadow: `0 0 24px color-mix(in srgb, ${theme.swatches[3]} 32%, transparent)`,
                }}
              >
                {isMobile ? (
                  <Smartphone className="w-[18px] h-[18px]" aria-hidden="true" />
                ) : (
                  <Terminal className="w-[18px] h-[18px]" aria-hidden="true" />
                )}
                <span>Boot Hyprland OS</span>
              </button>
            </div>

            {/* 1:1 Miniature Hyprland Desktop Frame (Themed by active Hyprland palette) */}
            <div
              ref={previewFrameRef}
              role="button"
              tabIndex={0}
              onClick={triggerBootToOs}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerBootToOs();
                }
              }}
              aria-label="Open interactive Hyprland OS fullscreen"
              className="group relative rounded-3xl overflow-hidden border shadow-[0_24px_64px_rgba(0,0,0,0.55)] cursor-pointer select-none transition-transform duration-300 hover:scale-[1.006] focus-visible:outline-none focus-visible:ring-2"
              style={{
                backgroundColor: hypr.frameBg,
                borderColor: `color-mix(in srgb, ${theme.swatches[3]} 32%, transparent)`,
              }}
            >
              {/* Miniature WallpaperBackdrop */}
              <div className="absolute inset-0 pointer-events-none">
                <img
                  src={activeWallpaper}
                  alt="Hyprland desktop wallpaper preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center blur-[3px]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at 55% 40%, transparent 20%, ${theme.swatches[0]}aa 100%)`,
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: theme.swatches[0], opacity: 0.28 }}
                />
              </div>

              {/* Miniature Desktop Shell (Desktop / Tablet) */}
              <div className="hidden md:flex relative z-10 p-3 sm:p-4 flex-col justify-between gap-3 min-h-[540px] lg:min-h-[580px]">
                {/* Mini TopBar */}
                <div className="relative flex items-center justify-between gap-2 text-[10px] font-semibold">
                  {/* Left: Unified Apps + Music Pill (matches TopBar.tsx) */}
                  <div
                    className="p-0.5 pr-2.5 rounded-full flex items-center gap-1.5 backdrop-blur-md"
                    style={{
                      backgroundColor: hypr.barBg,
                      color: hypr.text,
                    }}
                  >
                    <div
                      title="Open App Launcher (Ctrl+K)"
                      className="group/tip relative"
                    >
                      <span
                        className="px-2.5 py-0.5 rounded-full flex items-center gap-1.5"
                        style={{
                          backgroundColor: isLight
                            ? `color-mix(in srgb, ${theme.swatches[3]} 22%, white)`
                            : `color-mix(in srgb, ${theme.swatches[3]} 18%, rgba(255,255,255,0.06))`,
                          color: hypr.text,
                          boxShadow: `0 0 12px color-mix(in srgb, ${theme.swatches[3]} 28%, transparent)`,
                        }}
                      >
                        <LayoutGrid className="w-3 h-3" style={{ color: hypr.iconAccent }} />
                        <span>Apps</span>
                      </span>
                      <span
                        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-0 top-full mt-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                        style={{
                          backgroundColor: hypr.tooltipBg,
                          color: hypr.text,
                          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                        }}
                      >
                        App Launcher
                      </span>
                    </div>
                    <div
                      title="Now Playing: 優しい彗星 — YOASOBI"
                      className="group/tip relative hidden sm:flex items-center gap-1.5 max-w-[165px]"
                    >
                      <Play className="w-2.5 h-2.5 shrink-0" style={{ color: hypr.iconAccent }} />
                      <Music2 className="w-3 h-3 shrink-0 opacity-75" />
                      <span className="truncate">優しい彗星</span>
                      <Volume2 className="w-3 h-3 shrink-0" style={{ color: hypr.iconAccent }} />
                      <span
                        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 top-full mt-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                        style={{
                          backgroundColor: hypr.tooltipBg,
                          color: hypr.text,
                          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                        }}
                      >
                        Music Player · YOASOBI
                      </span>
                    </div>
                  </div>

                  {/* Center: Clock */}
                  <div
                    title="System Clock & Calendar"
                    className="group/tip relative md:absolute md:left-1/2 md:-translate-x-1/2 px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md tabular-nums"
                    style={{
                      backgroundColor: hypr.barBg,
                      color: hypr.text,
                    }}
                  >
                    <span className="font-bold">{clockText}</span>
                    <Calendar className="w-3 h-3 opacity-70 hidden sm:inline" />
                    <span className="opacity-75 hidden sm:inline">Tue, Dec 8</span>
                    <span
                      className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 top-full mt-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                      style={{
                        backgroundColor: hypr.tooltipBg,
                        color: hypr.text,
                        borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                      }}
                    >
                      System Clock &amp; Date
                    </span>
                  </div>

                  {/* Right: Quick Icons */}
                  <div
                    className="px-2 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md"
                    style={{
                      backgroundColor: hypr.barBg,
                      color: hypr.text,
                    }}
                  >
                    {[
                      { icon: Terminal, tip: 'Kitty Terminal', cls: '', accent: true },
                      { icon: FolderOpen, tip: 'Thunar File Manager', cls: 'hidden sm:inline-flex', accent: true },
                      { icon: Search, tip: 'Quick Search', cls: 'hidden sm:inline-flex', accent: false },
                      { icon: Sparkles, tip: 'Toggle Widgets', cls: 'hidden sm:inline-flex', accent: true },
                      { icon: ImageIcon, tip: 'Change Wallpaper', cls: 'hidden sm:inline-flex', accent: true },
                      { icon: Power, tip: 'Exit Hyprland OS', cls: '', accent: true },
                      { icon: Sun, tip: 'Toggle Light / Dark', cls: 'hidden sm:inline-flex', accent: true },
                    ].map((item) => (
                      <span
                        key={item.tip}
                        title={item.tip}
                        className={`group/tip relative inline-flex items-center justify-center p-0.5 ${item.cls}`}
                      >
                        <item.icon
                          className="w-3 h-3"
                          style={item.accent ? { color: hypr.iconAccent } : undefined}
                        />
                        <span
                          className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute right-0 top-full mt-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                          style={{
                            backgroundColor: hypr.tooltipBg,
                            color: hypr.text,
                            borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                          }}
                        >
                          {item.tip}
                        </span>
                      </span>
                    ))}
                    <span
                      title="System Info & Guide"
                      className="group/tip relative inline-flex items-center justify-center w-4 h-4 rounded-full"
                      style={{
                        backgroundColor: theme.swatches[3],
                        color: theme.swatches[0],
                      }}
                    >
                      <Info className="w-2.5 h-2.5" />
                      <span
                        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute right-0 top-full mt-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                        style={{
                          backgroundColor: hypr.tooltipBg,
                          color: hypr.text,
                          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                        }}
                      >
                        System Info &amp; Guide
                      </span>
                    </span>
                  </div>
                </div>

                {/* Mini 3-Column Desktop Widgets + Center Clock */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 flex-1">
                  {/* Left Column Widgets */}
                  <div className="flex flex-col gap-2 md:w-[200px] lg:w-[215px] shrink-0 w-full">
                    {/* Mini Profile Widget */}
                    <div
                      className="rounded-[10px] overflow-hidden backdrop-blur-xl shadow-lg"
                      style={{
                        backgroundColor: hypr.cardBg,
                        color: hypr.text,
                      }}
                    >
                      <div className="relative h-10 overflow-hidden">
                        <img
                          src={profileBannerImg}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                        <span
                          className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full text-[7px] font-extrabold tracking-wider"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 82%, transparent)`,
                            color: theme.swatches[4],
                          }}
                        >
                          GOOD NIGHT
                        </span>
                      </div>
                      <div className="p-2 -mt-4 relative">
                        <div className="flex items-end gap-2">
                          <div className="relative shrink-0">
                            <img
                              src={avatarImg}
                              alt={PROFILE.name}
                              className="w-9 h-9 rounded-xl object-cover ring-2"
                              style={{ ['--tw-ring-color' as string]: theme.swatches[3] }}
                            />
                            <span
                              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2"
                              style={{ borderColor: theme.swatches[0] }}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-extrabold truncate leading-tight">
                              {PROFILE.name}
                            </p>
                            <p className="text-[8px] opacity-70 truncate">
                              @cachyos-1337 • Bandung
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-1 mt-2 text-center">
                          {[
                            { k: 'UPTIME', v: PROFILE.uptime },
                            { k: 'SHELL', v: 'fish' },
                            { k: 'WM', v: 'Hyprland' },
                          ].map((st) => (
                            <div
                              key={st.k}
                              className="rounded-full py-1 px-1"
                              style={{ backgroundColor: hypr.mutedBg }}
                            >
                              <div className="text-[6.5px] opacity-60">{st.k}</div>
                              <div className="text-[8.5px] font-bold truncate">{st.v}</div>
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-4 gap-1 mt-1.5">
                          {[
                            { Icon: Terminal, label: 'Open Terminal' },
                            { Icon: FolderOpen, label: 'Open Files' },
                            { Icon: Briefcase, label: 'Open Projects' },
                            { Icon: User, label: 'About Profile' },
                          ].map((act, i) => (
                            <div
                              key={act.label}
                              title={act.label}
                              className="group/tip relative h-5 rounded-xl flex items-center justify-center"
                              style={
                                i === 3
                                  ? { backgroundColor: theme.swatches[3], color: theme.swatches[0] }
                                  : { backgroundColor: 'rgba(255,255,255,0.07)' }
                              }
                            >
                              <act.Icon className="w-2.5 h-2.5" />
                              <span
                                className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-2 py-0.5 rounded-md text-[8px] whitespace-nowrap z-30 border shadow-md"
                                style={{
                                  backgroundColor: hypr.tooltipBg,
                                  color: hypr.text,
                                  borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                                }}
                              >
                                {act.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Mini Calendar Widget */}
                    <div
                      className="hidden lg:block rounded-[10px] p-2.5 backdrop-blur-xl shadow-lg"
                      style={{
                        backgroundColor: hypr.cardBg,
                        color: hypr.text,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div>
                          <div className="text-[7px] opacity-55 leading-none">2026</div>
                          <div className="text-[11px] font-extrabold leading-tight">December</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <span
                            className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] opacity-75"
                            style={{ backgroundColor: hypr.mutedBgStrong }}
                          >
                            ‹
                          </span>
                          <span
                            className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] opacity-75"
                            style={{ backgroundColor: hypr.mutedBgStrong }}
                          >
                            ›
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-y-0.5 text-center text-[8px] font-mono-code">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                          <span key={i} className="opacity-50 pb-0.5">
                            {d}
                          </span>
                        ))}
                        <span />
                        <span />
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                          <span
                            key={day}
                            className="mx-auto w-3.5 h-3.5 flex items-center justify-center rounded-full"
                            style={
                              day === 8
                                ? {
                                    backgroundColor: theme.swatches[3],
                                    color: theme.swatches[0],
                                    fontWeight: 800,
                                  }
                                : undefined
                            }
                          >
                            {day}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Mini Palette Widget */}
                    <div
                      className="rounded-[10px] p-2.5 backdrop-blur-xl shadow-lg"
                      style={{
                        backgroundColor: hypr.cardBg,
                        color: hypr.text,
                      }}
                    >
                      <div className="flex items-center justify-between text-[9px] font-bold mb-1.5">
                        <span className="inline-flex items-center gap-1">
                          <Palette className="w-2.5 h-2.5" style={{ color: theme.swatches[3] }} />
                          <span>Palette</span>
                        </span>
                        <span className="text-[7.5px] opacity-75 truncate max-w-[90px]">
                          ✓ {theme.name}
                        </span>
                      </div>

                      {/* Segmented Tabs: Sync Wallpaper | Random */}
                      <div
                        className="grid grid-cols-2 rounded-full p-0.5 mb-2 text-[7.5px] font-bold text-center"
                        style={{ backgroundColor: hypr.mutedBg }}
                      >
                        <span
                          className="py-0.5 rounded-full"
                          style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                        >
                          Sync Wallpaper
                        </span>
                        <span className="py-0.5 opacity-65">Random</span>
                      </div>

                      {/* 5 Swatches + Hex labels */}
                      <div className="grid grid-cols-5 gap-1">
                        {theme.swatches.map((hex) => (
                          <div
                            key={hex}
                            title={`Theme Swatch: ${hex}`}
                            className="group/tip relative flex flex-col items-center gap-0.5"
                          >
                            <div
                              className="w-full h-5 rounded-md border border-white/15"
                              style={{ backgroundColor: hex }}
                            />
                            <span className="text-[6px] font-mono-code opacity-65">
                              {hex.replace('#', '')}
                            </span>
                            <span
                              className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-1.5 py-0.5 rounded text-[8px] font-mono-code whitespace-nowrap z-30 border shadow-md"
                              style={{
                                backgroundColor: hypr.tooltipBg,
                                color: hypr.text,
                                borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                              }}
                            >
                              {hex}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Bottom Row: Shuffle + Heart, Copy, Undo */}
                      <div className="flex items-center gap-1 mt-2">
                        <div
                          className="flex-1 py-1 rounded-full flex items-center justify-center gap-1 text-[8px] font-bold"
                          style={{ backgroundColor: hypr.mutedBgStrong }}
                        >
                          <Shuffle className="w-2.5 h-2.5" />
                          <span>Shuffle</span>
                        </div>
                        {[
                          { Icon: Heart, tip: 'Save Favorite' },
                          { Icon: Copy, tip: 'Copy Hex Palette' },
                          { Icon: RotateCcw, tip: 'Undo Theme' },
                        ].map((b) => (
                          <span
                            key={b.tip}
                            title={b.tip}
                            className="group/tip relative w-5 h-5 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: hypr.mutedBgStrong }}
                          >
                            <b.Icon className="w-2.5 h-2.5 opacity-80" />
                            <span
                              className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-1.5 py-0.5 rounded text-[8px] whitespace-nowrap z-30 border shadow-md"
                              style={{
                                backgroundColor: hypr.tooltipBg,
                                color: hypr.text,
                                borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                              }}
                            >
                              {b.tip}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center Hero Clock (Dead Center) */}
                  <div className="md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 flex flex-col items-center justify-center py-6 md:py-0 text-center pointer-events-none">
                    <div
                      className="text-[52px] sm:text-[68px] font-black tracking-tight leading-none drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] tabular-nums"
                      style={{ color: theme.swatches[4] }}
                    >
                      {clockText}
                    </div>
                    <div
                      className="mt-2 px-3.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md"
                      style={{
                        backgroundColor: hypr.tooltipBg,
                        color: hypr.text,
                      }}
                    >
                      Tuesday, Dec 8 • GOOD NIGHT
                    </div>
                  </div>

                  {/* Right Column Widgets */}
                  <div className="flex flex-col gap-2 md:w-[200px] lg:w-[215px] shrink-0 w-full">
                    {/* Mini Weather Widget (Colored top + 4 rounded hourly cards inside dark frame) */}
                    <div
                      className="rounded-[10px] p-2 backdrop-blur-xl shadow-lg flex flex-col gap-1.5"
                      style={{
                        backgroundColor: hypr.cardBg,
                        color: hypr.text,
                      }}
                    >
                      <div
                        className="p-2.5 rounded-lg"
                        style={{
                          background: `linear-gradient(135deg, ${theme.swatches[4]} 0%, ${theme.swatches[3]} 100%)`,
                          color: theme.swatches[0],
                        }}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="text-[7.5px] font-extrabold uppercase tracking-wider opacity-75">
                              Cloudy
                            </div>
                            <div className="text-[20px] font-black leading-tight">23°C</div>
                          </div>
                          <div className="flex flex-col items-end gap-0.5">
                            <span
                              className="w-6 h-6 rounded-full flex items-center justify-center"
                              style={{
                                backgroundColor: hypr.tooltipBg,
                                color: hypr.text,
                              }}
                            >
                              <CloudSun className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-[7px] font-bold opacity-75">↑ 30° ↓ 20°</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-[8px] font-bold mt-1.5 pt-1 border-t border-black/10 opacity-80">
                          <span className="inline-flex items-center gap-0.5">
                            <MapPin className="w-2.5 h-2.5" /> Bandung
                          </span>
                          <RefreshCw className="w-2.5 h-2.5" />
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-1 text-center text-[7.5px]">
                        {[
                          { t: '2 AM', temp: '21°', Icon: CloudSun },
                          { t: '5 AM', temp: '21°', Icon: CloudSun },
                          { t: '8 AM', temp: '25°', Icon: CloudSun },
                          { t: '11 AM', temp: '27°', Icon: CloudRain },
                        ].map((h) => (
                          <div
                            key={h.t}
                            className="flex flex-col items-center gap-0.5 py-1.5 px-1 rounded-lg"
                            style={{ backgroundColor: hypr.mutedBg }}
                          >
                            <span className="opacity-65 text-[7px]">{h.t}</span>
                            <h.Icon className="w-2.5 h-2.5 opacity-85" />
                            <span className="font-bold">{h.temp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Mini Socials & Contact Widget */}
                    <div
                      className="rounded-[10px] p-2.5 backdrop-blur-xl shadow-lg flex flex-col gap-1.5"
                      style={{
                        backgroundColor: hypr.cardBg,
                        color: hypr.text,
                      }}
                    >
                      <div className="flex items-center justify-between text-[9.5px] font-extrabold px-0.5">
                        <span>Socials &amp; Contact</span>
                        <span
                          className="px-1.5 py-0.5 rounded-full text-[7px] font-bold"
                          style={{ backgroundColor: hypr.mutedBgStrong }}
                        >
                          Message
                        </span>
                      </div>
                      {[
                        {
                          name: 'GitHub',
                          handle: '@deriana',
                          icon: (
                            <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current" aria-hidden="true">
                              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                            </svg>
                          ),
                        },
                        {
                          name: 'Instagram',
                          handle: '@deryana.dev',
                          icon: (
                            <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                            </svg>
                          ),
                        },
                        {
                          name: 'LinkedIn',
                          handle: '/in/deryana-ma-ruf...',
                          icon: (
                            <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current" aria-hidden="true">
                              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                            </svg>
                          ),
                        },
                        {
                          name: 'Hugging Face',
                          handle: '@deriana',
                          icon: <span className="text-[10px] leading-none">🤗</span>,
                        },
                      ].map((s) => (
                        <div
                          key={s.name}
                          className="px-2 py-1 rounded-xl flex items-center justify-between gap-2 text-[8.5px]"
                          style={{ backgroundColor: hypr.mutedBg }}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className="w-4 h-4 rounded-md flex items-center justify-center shrink-0"
                              style={{
                                backgroundColor: theme.swatches[4],
                                color: theme.swatches[0],
                              }}
                            >
                              {s.icon}
                            </span>
                            <div className="min-w-0 leading-tight">
                              <div className="font-bold truncate">{s.name}</div>
                              <div className="text-[7px] opacity-65 truncate">{s.handle}</div>
                            </div>
                          </div>
                          <ArrowUpRight className="w-2.5 h-2.5 opacity-55 shrink-0" />
                        </div>
                      ))}
                      <div
                        className="mt-0.5 py-1.5 px-2 rounded-lg inline-flex items-center justify-center gap-1 text-[8.5px] font-extrabold truncate"
                        style={{
                          backgroundColor: theme.swatches[3],
                          color: theme.swatches[0],
                        }}
                      >
                        <Mail className="w-2.5 h-2.5 shrink-0" />
                        <span className="truncate">{PROFILE.email}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mini Bottom Floating Dock */}
                <div className="flex justify-center pt-1">
                  <div
                    className="rounded-full px-3 py-1.5 flex items-center gap-2.5 backdrop-blur-xl border text-[10px] font-bold"
                    style={{
                      backgroundColor: hypr.barBg,
                      borderColor: `color-mix(in srgb, ${theme.swatches[3]} 25%, transparent)`,
                      color: hypr.text,
                    }}
                  >
                    <span
                      title="Open App Launcher"
                      className="group/tip relative w-5 h-5 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                    >
                      <LayoutGrid className="w-3 h-3" />
                      <span
                        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                        style={{
                          backgroundColor: hypr.tooltipBg,
                          color: hypr.text,
                          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                        }}
                      >
                        App Launcher
                      </span>
                    </span>
                    {[
                      { icon: Terminal, label: 'Terminal', tip: 'Launch Kitty Terminal' },
                      { icon: FolderOpen, label: 'Files', tip: 'Open Thunar Files' },
                      { icon: User, label: 'About', tip: 'About Deryana' },
                      { icon: Briefcase, label: 'Projects', tip: 'Projects Showcase' },
                      { icon: FileText, label: 'Resume', tip: 'Curriculum Vitae' },
                      { icon: Mail, label: 'Contact', tip: 'Get in Touch' },
                    ].map((d) => (
                      <span
                        key={d.label}
                        title={d.tip}
                        className="group/tip relative inline-flex items-center gap-1 opacity-85 hidden sm:inline-flex"
                      >
                        <d.icon className="w-3 h-3" />
                        <span>{d.label}</span>
                        <span
                          className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                          style={{
                            backgroundColor: hypr.tooltipBg,
                            color: hypr.text,
                            borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                          }}
                        >
                          {d.tip}
                        </span>
                      </span>
                    ))}
                    <span
                      className={`hidden sm:inline-block w-px h-3.5 ${
                        isLight ? 'bg-black/15' : 'bg-white/15'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      title="Shutdown / Back to Landing Page"
                      className={`group/tip relative hidden sm:inline-flex items-center gap-1 ${
                        isLight ? 'text-rose-600' : 'text-rose-300'
                      }`}
                    >
                      <Power className="w-3 h-3" />
                      <span>Exit</span>
                      <span
                        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 px-2 py-0.5 rounded-md text-[9px] whitespace-nowrap z-30 border shadow-md"
                        style={{
                          backgroundColor: hypr.tooltipBg,
                          color: hypr.text,
                          borderColor: `color-mix(in srgb, ${theme.swatches[3]} 35%, transparent)`,
                        }}
                      >
                        Return to Landing Page
                      </span>
                    </span>
                    <span className="sm:hidden text-[10px] opacity-85">Tap to Enter Hyprland OS</span>
                  </div>
                </div>
              </div>

              {/* Miniature Mobile Shell (1:1 match with MobileShell on Mobile) */}
              <div className="md:hidden relative z-10 px-3 pt-2.5 pb-3 flex flex-col gap-2.5">
                {/* Mobile Status Bar + Dynamic Island */}
                <div
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 text-[11px] font-bold text-white"
                  style={{ textShadow: '0 1px 6px rgba(0,0,0,0.75)' }}
                >
                  <span className="font-mono-code font-extrabold justify-self-start tabular-nums">
                    {clockText}
                  </span>
                  <div
                    className="px-2.5 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md border max-w-[140px]"
                    style={{
                      backgroundColor: 'rgba(12, 12, 16, 0.78)',
                      borderColor: 'rgba(255, 255, 255, 0.12)',
                    }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: theme.swatches[3] }}
                    />
                    <span className="text-[10px] font-semibold truncate text-white">
                      {theme.trackTitle}
                    </span>
                    <span className="flex items-end gap-[1.5px] h-2 shrink-0">
                      <span className="w-[1.5px] h-1.5 rounded-full opacity-75" style={{ backgroundColor: theme.swatches[3] }} />
                      <span className="w-[1.5px] h-2 rounded-full" style={{ backgroundColor: theme.swatches[3] }} />
                      <span className="w-[1.5px] h-1 rounded-full opacity-75" style={{ backgroundColor: theme.swatches[3] }} />
                    </span>
                  </div>
                  <div className="justify-self-end flex items-center gap-1">
                    {isLight ? (
                      <Moon className="w-3.5 h-3.5 opacity-90" />
                    ) : (
                      <Sun className="w-3.5 h-3.5 opacity-90" />
                    )}
                    <Search className="w-3.5 h-3.5 opacity-90" />
                    <Power className="w-3.5 h-3.5 text-rose-400" />
                  </div>
                </div>

                {/* Mobile Hero Clock */}
                <div className="text-center py-1 select-none">
                  <div
                    className="text-3xl font-black tracking-tight tabular-nums leading-none"
                    style={{
                      color: theme.swatches[4],
                      textShadow: `0 4px 20px ${theme.swatches[0]}`,
                    }}
                  >
                    {clockText}
                  </div>
                  <div
                    className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold backdrop-blur-md"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 65%, transparent)`,
                      color: theme.swatches[4],
                    }}
                  >
                    Tue, Dec 8
                  </div>
                </div>

                {/* Mobile Profile Card */}
                <div
                  className="rounded-2xl overflow-hidden border backdrop-blur-xl"
                  style={{
                    backgroundColor: hypr.cardBg,
                    borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    color: hypr.text,
                  }}
                >
                  <div className="h-24 relative overflow-hidden">
                    <img
                      src={profileBannerImg}
                      alt="Profile banner"
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to top, ${theme.swatches[0]}cc 0%, transparent 65%)`,
                      }}
                    />
                  </div>
                  <div className="px-3 pb-2.5 -mt-6 relative flex items-end justify-between gap-2">
                    <div className="flex items-end gap-2 min-w-0">
                      <div className="relative shrink-0">
                        <img
                          src={avatarImg}
                          alt={PROFILE.fullName}
                          className="w-11 h-11 rounded-xl border-2 object-cover shadow-md"
                          style={{ borderColor: theme.swatches[3] }}
                        />
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-black" />
                      </div>
                      <div className="min-w-0 pb-0.5">
                        <p className="text-[11px] font-extrabold truncate leading-tight">
                          {PROFILE.fullName}
                        </p>
                        <p className="text-[9px] opacity-75 truncate">
                          Backend Developer &amp; DevOps Engineer
                        </p>
                      </div>
                    </div>
                    <span
                      className="text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0"
                      style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                    >
                      About →
                    </span>
                  </div>
                </div>

                {/* Mobile 2-Col Widgets: Music + Weather */}
                <div className="grid grid-cols-2 gap-2">
                  <div
                    className="rounded-2xl p-2.5 flex flex-col justify-between gap-2 border relative overflow-hidden text-white"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 82%, transparent)`,
                      borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-white/85">
                        <Music className="w-2.5 h-2.5" style={{ color: theme.swatches[3] }} />
                        Music
                      </span>
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                      >
                        <Play className="w-2.5 h-2.5" />
                      </span>
                    </div>
                    <div>
                      <p className="text-[10px] font-extrabold truncate">{theme.trackTitle}</p>
                      <p className="text-[9px] text-white/75 truncate">{theme.trackArtist}</p>
                    </div>
                  </div>

                  <div
                    className="rounded-2xl p-2.5 flex flex-col justify-between gap-1.5 border backdrop-blur-xl"
                    style={{
                      backgroundColor: hypr.cardBg,
                      borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                      color: hypr.text,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider opacity-65">
                        Cloudy
                      </span>
                      <CloudSun className="w-3.5 h-3.5 opacity-80" />
                    </div>
                    <div>
                      <p className="text-base font-black leading-none">23°C</p>
                      <p className="text-[9px] opacity-70 flex items-center gap-1 mt-1">
                        <MapPin className="w-2.5 h-2.5" /> Bandung
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mobile Social Links Row */}
                <div
                  className="rounded-2xl p-2 grid grid-cols-4 gap-1.5 border backdrop-blur-xl"
                  style={{
                    backgroundColor: hypr.cardBg,
                    borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    color: hypr.text,
                  }}
                >
                  {[
                    <svg key="gh" viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>,
                    <svg key="ig" viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>,
                    <svg key="li" viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>,
                    <span key="hf" className="text-[10px] font-black tracking-tight leading-none" aria-hidden="true">
                      HF
                    </span>,
                  ].map((icon, idx) => (
                    <span
                      key={idx}
                      className="py-1.5 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: hypr.mutedBg }}
                    >
                      {icon}
                    </span>
                  ))}
                </div>

                {/* Mobile App Icon Grid */}
                <div className="grid grid-cols-4 gap-2 pt-0.5">
                  {[
                    { label: 'Resume', icon: FileText, accent: false },
                    { label: 'Contact', icon: Mail, accent: false },
                    { label: 'Wallpaper', icon: ImageIcon, accent: false },
                    { label: 'Music', icon: Music, accent: true },
                  ].map((app) => (
                    <div key={app.label} className="flex flex-col items-center gap-1">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md backdrop-blur-md"
                        style={{
                          backgroundColor: app.accent ? theme.swatches[3] : hypr.cardBg,
                          color: app.accent ? theme.swatches[0] : hypr.text,
                        }}
                      >
                        <app.icon className="w-4 h-4" />
                      </div>
                      <span
                        className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 55%, transparent)`,
                          color: theme.swatches[4],
                        }}
                      >
                        {app.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Mobile Compact Palette Row */}
                <div
                  className="rounded-2xl p-2 flex items-center justify-between gap-1.5 border backdrop-blur-xl"
                  style={{
                    backgroundColor: hypr.cardBg,
                    borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    color: hypr.text,
                  }}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Palette className="w-3.5 h-3.5 shrink-0" style={{ color: hypr.iconAccent }} />
                    <div className="flex gap-1">
                      {theme.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span
                      className="px-1.5 py-0.5 rounded-full text-[8px] font-extrabold inline-flex items-center gap-0.5"
                      style={{ backgroundColor: hypr.mutedBg }}
                    >
                      <LayoutList className="w-2.5 h-2.5" style={{ color: hypr.iconAccent }} />
                      Simple
                    </span>
                    <span
                      className="px-1.5 py-0.5 rounded-full text-[8px] font-extrabold"
                      style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                    >
                      Sync
                    </span>
                    <span
                      className="p-1 rounded-full"
                      style={{ backgroundColor: hypr.mutedBg }}
                    >
                      <Shuffle className="w-2.5 h-2.5" />
                    </span>
                    <span
                      className="p-1 rounded-full text-rose-400"
                      style={{ backgroundColor: hypr.mutedBg }}
                    >
                      <RotateCcw className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>

                {/* Mobile Smartphone Floating Bottom Dock */}
                <div className="pt-1">
                  <div
                    className="mx-auto max-w-[240px] rounded-2xl px-2 py-1.5 grid grid-cols-4 gap-1 backdrop-blur-xl border shadow-xl"
                    style={{
                      backgroundColor: hypr.barBg,
                      borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)',
                    }}
                  >
                    {[
                      { label: 'About', icon: User, accent: true },
                      { label: 'Projects', icon: Images, accent: false },
                      { label: 'Files', icon: FolderOpen, accent: false },
                      { label: 'Terminal', icon: Terminal, accent: false },
                    ].map((app) => (
                      <div key={app.label} className="flex flex-col items-center gap-0.5">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center shadow-sm"
                          style={{
                            backgroundColor: app.accent ? theme.swatches[3] : hypr.cardBg,
                            color: app.accent ? theme.swatches[0] : hypr.text,
                          }}
                        >
                          <app.icon className="w-3.5 h-3.5" />
                        </div>
                        <span
                          className="text-[8px] font-bold leading-none"
                          style={{ color: hypr.text }}
                        >
                          {app.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. SPECIALIZATIONS — BENTO GRID */}
          <section id="services" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
            <div className="flex flex-col gap-3 mb-12 max-w-2xl">
              <span
                className={`font-mono-code text-[11px] font-medium uppercase tracking-wider ${neutral.accentText}`}
              >
                Specializations
              </span>
              <h2
                className={`font-display text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.4px] md:tracking-[-0.8px] font-bold ${neutral.textHighlight}`}
              >
                What I Work With
              </h2>
              <p className={`text-[16px] leading-[26px] ${neutral.textSecondary}`}>
                Engineering across application layers, infrastructure, and developer tooling.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {SPECIALIZATIONS.map((spec) => (
                <article
                  key={spec.index}
                  className="glass-surface rounded-3xl p-6 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-all duration-200"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-[20px] border flex items-center justify-center ${neutral.elevated}`}
                      >
                        {spec.icon}
                      </div>
                      <span className={`font-mono-code text-[11px] ${neutral.textMuted}`}>
                        {spec.index}
                      </span>
                    </div>
                    <h3 className={`text-[20px] leading-[28px] font-semibold ${neutral.textHighlight}`}>
                      {spec.title}
                    </h3>
                    <p className={`text-[14px] leading-[22px] ${neutral.textSecondary}`}>
                      {spec.desc}
                    </p>
                  </div>

                  {/* Mini Visual + Stack */}
                  <div className="flex flex-col gap-4">
                    {spec.illustration === 'browser' && (
                      <div
                        className={`rounded-[16px] border p-3 flex flex-col gap-2 ${neutral.surfaceSecondary} ${neutral.borderSubtle}`}
                        aria-hidden="true"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#A1A1AA]/60" />
                          <span className="w-2 h-2 rounded-full bg-[#71717A]/40" />
                          <span className="w-16 h-1.5 rounded-full bg-[#3F3F46]/40 ml-2" />
                        </div>
                        <div className="grid grid-cols-3 gap-2 pt-1">
                          <div className="h-8 rounded bg-[#3F3F46]/30" />
                          <div className="col-span-2 h-8 rounded bg-[#A1A1AA]/15 border border-[#A1A1AA]/25" />
                        </div>
                      </div>
                    )}

                    {spec.illustration === 'nodes' && (
                      <div
                        className={`rounded-[16px] border p-3 flex items-center justify-between gap-2 ${neutral.surfaceSecondary} ${neutral.borderSubtle}`}
                        aria-hidden="true"
                      >
                        <div className={`px-2 py-1 rounded font-mono-code text-[11px] ${neutral.elevated}`}>
                          API
                        </div>
                        <div className="flex-1 h-px bg-[#71717A]/40" />
                        <div className={`px-2 py-1 rounded font-mono-code text-[11px] ${neutral.elevated}`}>
                          Redis
                        </div>
                        <div className="flex-1 h-px bg-[#71717A]/40" />
                        <div className={`px-2 py-1 rounded font-mono-code text-[11px] ${neutral.elevated}`}>
                          DB
                        </div>
                      </div>
                    )}

                    {spec.illustration === 'terminal' && (
                      <div
                        className={`rounded-[16px] border p-3 font-mono-code text-[11px] flex flex-col gap-1 ${neutral.surfaceSecondary} ${neutral.borderSubtle} ${neutral.textMuted}`}
                        aria-hidden="true"
                      >
                        <div>
                          <span className={neutral.textHighlight}>❯</span> systemctl status docker
                        </div>
                        <div className={neutral.textSecondary}>● active (running)</div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {spec.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`px-2.5 py-1 rounded-full font-mono-code text-[11px] ${neutral.elevated}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 5. SELECTED WORK — PORTFOLIO */}
          <section id="portfolio" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div className="flex flex-col gap-3 max-w-2xl">
                <span
                  className={`font-mono-code text-[11px] font-medium uppercase tracking-wider ${neutral.accentText}`}
                >
                  Selected Work
                </span>
                <h2
                  className={`font-display text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.4px] md:tracking-[-0.8px] font-bold ${neutral.textHighlight}`}
                >
                  Selected Engineering Projects
                </h2>
                <p className={`text-[16px] leading-[26px] ${neutral.textSecondary}`}>
                  Experiments, products, and systems built through practical engineering.
                </p>
              </div>
              <span className={`font-mono-code text-[12px] shrink-0 ${neutral.textMuted}`}>
                Showing {(projectPage - 1) * PROJECTS_PER_PAGE + 1}–
                {Math.min(projectPage * PROJECTS_PER_PAGE, PROJECTS.length)} of {PROJECTS.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {paginatedProjects.map((project) => (
                <article
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className="glass-surface rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7]"
                >
                  <div>
                    <div className="aspect-video w-full overflow-hidden bg-[#121215] relative">
                      <img
                        src={project.banner}
                        alt={project.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3">
                        <span
                          className={`px-2.5 py-1 rounded-full glass-elevated font-mono-code text-[11px] ${neutral.textHighlight}`}
                        >
                          {project.category}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span
                          className={`px-2.5 py-1 rounded-full glass-elevated font-mono-code text-[11px] tabular-nums ${neutral.textSecondary}`}
                        >
                          {project.year}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 flex flex-col gap-3">
                      <div>
                        <h3 className={`text-[19px] leading-[26px] font-semibold ${neutral.textHighlight}`}>
                          {project.name}
                        </h3>
                        <p className={`text-[13px] leading-[20px] mt-1 line-clamp-2 ${neutral.textSecondary}`}>
                          {project.tagline}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className={`px-2.5 py-0.5 rounded-full font-mono-code text-[11px] ${neutral.elevated}`}
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 3 && (
                          <span className={`px-2.5 py-0.5 rounded-full font-mono-code text-[11px] ${neutral.textMuted}`}>
                            +{project.stack.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <footer className="px-5 sm:px-6 pb-5 pt-1 flex items-center justify-between gap-3">
                    <span className={`font-mono-code text-[11px] truncate ${neutral.textMuted}`}>
                      {project.metrics}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[12px] font-semibold shrink-0 ${neutral.textHighlight}`}
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </footer>
                </article>
              ))}
            </div>

            {/* Portfolio Pagination */}
            {totalProjectPages > 1 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={projectPage === 1}
                  onClick={() => handleProjectPageChange(projectPage - 1)}
                  className={`px-4 py-2 rounded-full text-[12px] font-medium border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${neutral.elevated}`}
                >
                  Prev
                </button>
                {Array.from({ length: totalProjectPages }, (_, idx) => idx + 1).map((pageNum) => {
                  const isCurrent = pageNum === projectPage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => handleProjectPageChange(pageNum)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`w-9 h-9 rounded-full font-mono-code text-[12px] font-semibold border transition-colors cursor-pointer ${
                        isCurrent ? neutral.primaryBtn : neutral.elevated
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  type="button"
                  disabled={projectPage === totalProjectPages}
                  onClick={() => handleProjectPageChange(projectPage + 1)}
                  className={`px-4 py-2 rounded-full text-[12px] font-medium border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${neutral.elevated}`}
                >
                  Next
                </button>
              </div>
            )}
          </section>

          {/* 6. CAPABILITIES & BACKGROUND */}
          <section className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Skills & Technical Expertise */}
              <div className="lg:col-span-6 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span
                    className={`font-mono-code text-[11px] font-medium uppercase tracking-wider ${neutral.accentText}`}
                  >
                    Capabilities
                  </span>
                  <h2
                    className={`font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[42px] tracking-[-0.4px] font-bold ${neutral.textHighlight}`}
                  >
                    Skills &amp; Technical Expertise
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CAPABILITY_GROUPS.map((group) => (
                    <div key={group.title} className="glass-surface rounded-2xl p-5 flex flex-col gap-4">
                      <h3 className={`text-[15px] font-bold ${neutral.textHighlight}`}>
                        {group.title}
                      </h3>
                      <ul className="flex flex-col gap-2.5">
                        {group.skills.map((skill) => (
                            <li
                              key={skill.name}
                              className="flex items-center justify-between gap-2 text-[13px]"
                            >
                              <span className={neutral.textSecondary}>{skill.name}</span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full font-mono-code text-[10px] font-medium shrink-0 border ${neutral.elevated}`}
                              >
                                {skill.level}
                              </span>
                            </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Experience & R&D */}
              <div className="lg:col-span-6 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span
                    className={`font-mono-code text-[11px] font-medium uppercase tracking-wider ${neutral.accentText}`}
                  >
                    Background
                  </span>
                  <h2
                    className={`font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[42px] tracking-[-0.4px] font-bold ${neutral.textHighlight}`}
                  >
                    Experience &amp; R&amp;D
                  </h2>
                </div>

                <div className="relative pl-6 flex flex-col gap-5">
                  {/* Vertical Timeline Line */}
                  <div
                    className={`absolute left-[5px] top-3 bottom-3 w-px ${
                      isLight ? 'bg-[#18181B]/15' : 'bg-white/15'
                    }`}
                    aria-hidden="true"
                  />

                  {EXPERIENCE_TIMELINE.map((item) => (
                    <article
                      key={item.role}
                      className="relative glass-surface rounded-2xl p-5 sm:p-6 flex flex-col gap-3"
                    >
                      {/* Timeline Dot */}
                      <span
                        className={`absolute -left-[23px] top-6 w-2.5 h-2.5 rounded-full ring-4 ${
                          isLight
                            ? 'bg-[#18181B] ring-[#F5F5F7]'
                            : 'bg-[#E4E4E7] ring-[#0B0B0D]'
                        }`}
                        aria-hidden="true"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`font-mono-code text-[11px] ${neutral.textMuted}`}>
                          {item.period}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-mono-code text-[10px] border ${neutral.elevated}`}
                        >
                          {item.badge}
                        </span>
                      </div>

                      <div>
                        <h3 className={`text-[17px] font-bold ${neutral.textHighlight}`}>
                          {item.role}
                        </h3>
                        {item.org && (
                          <p className={`text-[13px] font-medium mt-0.5 ${neutral.textSecondary}`}>
                            {item.org}
                          </p>
                        )}
                      </div>

                      <p className={`text-[13px] leading-[21px] ${neutral.textSecondary}`}>
                        {item.summary}
                      </p>

                      {item.bullets.length > 0 && (
                        <ul className={`flex flex-col gap-1.5 text-[13px] ${neutral.textSecondary}`}>
                          {item.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <span
                                className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                                  isLight ? 'bg-[#18181B]' : 'bg-[#E4E4E7]'
                                }`}
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 7. CONTACT & FOOTER */}
          <footer id="contact" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 pb-20 pt-8">
            <div className="max-w-[780px] mx-auto glass-surface rounded-3xl p-8 sm:p-12 text-center flex flex-col items-center gap-5">
              <span
                className={`font-mono-code text-[11px] font-medium uppercase tracking-wider ${neutral.accentText}`}
              >
                Contact
              </span>
              <h2
                className={`font-display text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] tracking-[-0.6px] font-bold ${neutral.textHighlight}`}
              >
                Let&apos;s Build Something Meaningful.
              </h2>
              <p className={`text-[14px] leading-[22px] max-w-lg ${neutral.textSecondary}`}>
                I&apos;m interested in engineering challenges, backend systems, developer
                infrastructure, and opportunities to build useful technology.
              </p>

              <a
                href={`mailto:${PROFILE.email}`}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[13px] font-semibold transition-colors duration-200 ${neutral.primaryBtn}`}
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Get in Touch</span>
              </a>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                {[
                  {
                    label: 'Email',
                    href: `mailto:${PROFILE.email}`,
                    icon: <Mail className="w-3.5 h-3.5" aria-hidden="true" />,
                  },
                  {
                    label: 'GitHub',
                    href: `https://${PROFILE.github}`,
                    icon: <Code2 className="w-3.5 h-3.5" aria-hidden="true" />,
                  },
                  {
                    label: 'LinkedIn',
                    href: `https://${PROFILE.linkedin}`,
                    icon: <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />,
                  },
                  {
                    label: 'Instagram',
                    href: `https://${PROFILE.instagram}`,
                    icon: <Camera className="w-3.5 h-3.5" aria-hidden="true" />,
                  },
                  {
                    label: 'Hugging Face',
                    href: `https://${PROFILE.huggingface}`,
                    icon: <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />,
                  },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label === 'Email' ? undefined : '_blank'}
                    rel={link.label === 'Email' ? undefined : 'noopener noreferrer'}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-medium border transition-colors duration-200 ${neutral.elevated}`}
                  >
                    {link.icon}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
              <p className={`font-mono-code text-[10px] opacity-40 pt-4 ${neutral.textMuted}`}>
                {'//'} psst: ls -la in terminal · 5× logo · 2× avatar · 3× clock · ↑↑↓↓←→←→BA
              </p>
            </div>
          </footer>
        </main>
      </div>

      {/* Simple Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-surface rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto neutral-scroll shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Banner */}
            <div className="relative aspect-video w-full overflow-hidden bg-[#121215]">
              <img
                src={selectedProject.banner}
                alt={selectedProject.name}
                className="w-full h-full object-cover"
              />
              <div
                className={`absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t ${
                  isLight
                    ? 'from-white/85 to-transparent'
                    : 'from-[#18181B]/85 to-transparent'
                }`}
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${neutral.elevated}`}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full glass-elevated font-mono-code text-[11px] ${neutral.textHighlight}`}>
                  {selectedProject.category}
                </span>
                <span
                  className={`px-3 py-1 rounded-full glass-elevated font-mono-code text-[11px] ${
                    STATUS_BADGE_COLORS[selectedProject.status] ?? neutral.textPrimary
                  }`}
                >
                  {selectedProject.status} • {selectedProject.year}
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 flex flex-col gap-5">
              <div>
                {selectedProject.client && (
                  <span className={`font-mono-code text-[11px] uppercase tracking-wider ${neutral.textMuted}`}>
                    {selectedProject.client}
                  </span>
                )}
                <h3
                  id="project-modal-title"
                  className={`text-[24px] leading-[32px] font-bold mt-1 ${neutral.textHighlight}`}
                >
                  {selectedProject.name}
                </h3>
                <p className={`text-[13px] font-mono-code mt-1 ${neutral.textMuted}`}>
                  {selectedProject.tagline}
                </p>
              </div>

              <p className={`text-[14px] leading-[22px] ${neutral.textSecondary}`}>
                {selectedProject.summary}
              </p>

              <div className="flex flex-col gap-2">
                <span className={`font-mono-code text-[11px] uppercase tracking-wider ${neutral.textMuted}`}>
                  Key Features &amp; Architecture
                </span>
                <ul className={`flex flex-col gap-2 text-[13px] leading-[20px] ${neutral.textSecondary}`}>
                  {selectedProject.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                          isLight ? 'bg-[#18181B]' : 'bg-[#E4E4E7]'
                        }`}
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1 rounded-full font-mono-code text-[11px] border ${neutral.elevated}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${neutral.borderSubtle}`}>
                <span className={`font-mono-code text-[12px] ${neutral.textMuted}`}>
                  {selectedProject.metrics}
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-medium border transition-colors ${neutral.elevated}`}
                  >
                    <Code2 className="w-4 h-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  {selectedProject.liveUrl && selectedProject.liveUrl !== '#' && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-semibold transition-colors ${neutral.primaryBtn}`}
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile Photo / Banner Preview Modal */}
      {previewMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="media-modal-title"
          onClick={() => setPreviewMedia(null)}
        >
          <div
            className="glass-surface rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#121215]">
              <img
                src={previewMedia.src}
                alt={previewMedia.alt}
                className="w-full max-h-[65vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setPreviewMedia(null)}
                aria-label="Close image preview"
                className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${neutral.elevated}`}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="px-6 py-4 flex items-center justify-between gap-3">
              <div>
                <h3 id="media-modal-title" className={`text-[16px] font-semibold ${neutral.textHighlight}`}>
                  {previewMedia.title}
                </h3>
                {previewMedia.subtitle && (
                  <p className={`text-[12px] font-mono-code mt-0.5 ${neutral.textMuted}`}>
                    {previewMedia.subtitle}
                  </p>
                )}
                {previewMedia.hint && (
                  <p className={`text-[11px] font-mono-code mt-1 opacity-75 ${neutral.textMuted}`}>
                    {previewMedia.hint}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setPreviewMedia(null)}
                className={`px-4 py-1.5 rounded-full text-[12px] font-medium border cursor-pointer ${neutral.elevated}`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Curriculum Vitae / Resume Modal */}
      {cvModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className={`fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 ${
            isLight ? 'bg-black/35' : 'bg-black/75'
          }`}
          onClick={() => setCvModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-surface rounded-3xl w-full max-w-2xl max-h-[88vh] overflow-y-auto neutral-scroll p-6 sm:p-8 flex flex-col gap-6 shadow-2xl"
          >
            <div className={`flex flex-wrap items-start justify-between gap-4 pb-5 border-b ${neutral.borderSubtle}`}>
              <div>
                <span className={`font-mono-code text-[11px] uppercase tracking-wider ${neutral.textMuted}`}>
                  Curriculum Vitae
                </span>
                <h3 id="cv-modal-title" className={`font-display text-2xl font-bold mt-1 ${neutral.textHighlight}`}>
                  {PROFILE.fullName}
                </h3>
                <p className={`text-[13px] mt-0.5 ${neutral.textSecondary}`}>
                  {PROFILE.role} • {PROFILE.location}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${neutral.primaryBtn}`}
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCvModalOpen(false)}
                  aria-label="Close CV modal"
                  className={`w-9 h-9 rounded-full flex items-center justify-center border cursor-pointer ${neutral.elevated}`}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className={`font-mono-code text-[11px] uppercase tracking-wider ${neutral.textMuted}`}>
                Experience
              </span>
              <div className="flex flex-col gap-3">
                {EXPERIENCES.map((exp) => (
                  <div key={`${exp.company}-${exp.period}`} className={`rounded-2xl p-4 border ${neutral.borderSubtle}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className={`text-[15px] font-semibold ${neutral.textHighlight}`}>{exp.role}</h4>
                      <span className={`font-mono-code text-[11px] ${neutral.textMuted}`}>{exp.period}</span>
                    </div>
                    <p className={`text-[12px] font-mono-code mt-0.5 ${neutral.textSecondary}`}>
                      {exp.company} • {exp.location}
                    </p>
                    <p className={`text-[13px] leading-[20px] mt-2 ${neutral.textSecondary}`}>
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className={`font-mono-code text-[11px] uppercase tracking-wider ${neutral.textMuted}`}>
                Technical Skills
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category} className={`rounded-2xl p-4 border ${neutral.borderSubtle}`}>
                    <h4 className={`text-[13px] font-semibold mb-2 ${neutral.textHighlight}`}>
                      {group.category}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item.name}
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono-code border ${neutral.elevated}`}
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5x Logo Tap Center Achievement Banner */}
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

      {/* Fullscreen Expand Transition Overlay into Hyprland OS */}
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
