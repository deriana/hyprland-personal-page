import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../../../data/portfolio';
import type { NeutralTokens } from '../data/landingData';

interface ContactFooterProps {
  isLight: boolean;
  neutral: NeutralTokens;
}

const SOCIAL_LINKS = [
  {
    label: 'Email',
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4.25-8 5-8-5V6l8 5 8-5v2.25z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    handle: '@deriana',
    href: `https://${PROFILE.github}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    handle: 'Deryana Maruf',
    href: `https://${PROFILE.linkedin}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    handle: '@deryana.dev',
    href: `https://${PROFILE.instagram}`,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-3.5 h-3.5 fill-none stroke-current"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'Hugging Face',
    handle: '@deryana',
    href: `https://${PROFILE.huggingface}`,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 fill-none stroke-current"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="11" r="8.5" />
        <path d="M9 9.5v.5M15 9.5v.5" strokeWidth="2.1" />
        <path d="M9.2 13.3c.7 1 1.7 1.5 2.8 1.5s2.1-.5 2.8-1.5" />
        <path d="M5.5 15.5c-.8-.6-1.5-.3-1.5.7 0 1.2 1.2 2.3 2.7 2.8.8.3 1.3-.3 1.1-1.1-.2-.8-.9-1.7-2.3-2.4z" />
        <path d="M18.5 15.5c.8-.6 1.5-.3 1.5.7 0 1.2-1.2 2.3-2.7 2.8-.8.3-1.3-.3-1.1-1.1.2-.8.9-1.7 2.3-2.4z" />
      </svg>
    ),
  },
];

function getBandungTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'WIB';
  }
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ isLight, neutral }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);
  const [bandungTime, setBandungTime] = useState(() => getBandungTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBandungTime(getBandungTime());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Fallback ignored in restricted contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setBtnOffset({ x: dx, y: dy });
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-24 max-w-[1200px] mx-auto px-6 pt-16 pb-20 lg:pt-24 lg:pb-24"
    >
      <div
        ref={cardRef}
        onMouseMove={handleCardMouseMove}
        onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
        className="relative overflow-hidden glass-surface rounded-3xl p-8 sm:p-14 flex flex-col items-center text-center gap-5"
      >
        {/* Subtle cursor-following radial spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: isLight
              ? `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, rgba(0, 0, 0, 0.05), transparent 70%)`
              : `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255, 255, 255, 0.08), transparent 70%)`,
          }}
        />

        <div className="relative z-10 flex flex-col items-center gap-5 w-full">
          {/* Live Bandung Time & Availability Pill */}
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono-code text-[11px] ${neutral.elevated}`}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Bandung, ID • {bandungTime} WIB</span>
          </div>

          <h2
            className={`font-display text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] tracking-[-0.6px] font-bold ${neutral.textHighlight}`}
          >
            Let&apos;s Build Something Meaningful.
          </h2>
          <p className={`text-[14px] leading-[22px] max-w-lg ${neutral.textSecondary}`}>
            I&apos;m interested in engineering challenges, backend systems, developer
            infrastructure, and opportunities to build useful technology.
          </p>

          {/* Primary Actions: Magnetic Get in Touch + One-Click Copy Email */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <a
              href={`mailto:${PROFILE.email}`}
              onMouseMove={handleMagneticMove}
              onMouseLeave={() => setBtnOffset({ x: 0, y: 0 })}
              style={{
                transform: `translate3d(${btnOffset.x}px, ${btnOffset.y}px, 0)`,
              }}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[13px] font-semibold transition-all duration-150 ${neutral.primaryBtn}`}
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Get in Touch</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-[12px] font-mono-code font-medium border transition-all duration-150 active:scale-95 cursor-pointer ${neutral.elevated}`}
              title="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                  <span className="text-emerald-500">Copied ✓</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          {/* Social Pills with Hover Handle Tooltips */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label === 'Email' ? undefined : '_blank'}
                rel={link.label === 'Email' ? undefined : 'noopener noreferrer'}
                className={`group relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-medium border transition-all duration-200 hover:-translate-y-0.5 ${neutral.elevated}`}
              >
                {link.icon}
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded-lg font-mono-code text-[10px] whitespace-nowrap z-20 border shadow-lg backdrop-blur-xl ${
                    isLight
                      ? 'bg-white/95 text-[#18181B] border-black/10'
                      : 'bg-[#141417]/95 text-[#F4F4F5] border-white/15'
                  }`}
                >
                  {link.handle}
                </span>
              </a>
            ))}
          </div>

          <p className={`font-mono-code text-[10px] opacity-40 pt-4 ${neutral.textMuted}`}>
            {'//'} psst: ls -la in terminal · 5× logo · 2× avatar · 3× clock · ↑↑↓↓←→←→BA
          </p>
        </div>
      </div>
    </footer>
  );
};
