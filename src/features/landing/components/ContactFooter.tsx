import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { siGithub, siGmail, siHuggingface, siInstagram } from 'simple-icons';
import { PROFILE } from '../../../data/portfolio';
import { BrandIcon } from '../../../shared/components/BrandIcon';
import { SpotlightCard } from '../../../shared/components/SpotlightCard';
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
    icon: <BrandIcon icon={siGmail} />,
  },
  {
    label: 'GitHub',
    handle: '@deriana',
    href: `https://${PROFILE.github}`,
    icon: <BrandIcon icon={siGithub} />,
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
    handle: '@hi_deri_',
    href: `https://${PROFILE.instagram}`,
    icon: <BrandIcon icon={siInstagram} />,
  },
  {
    label: 'Hugging Face',
    handle: '@deryana',
    href: `https://${PROFILE.huggingface}`,
    icon: <BrandIcon icon={siHuggingface} />,
  },
];

function getIndonesiaTime(): string {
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
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);
  const [indonesiaTime, setIndonesiaTime] = useState(() => getIndonesiaTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndonesiaTime(getIndonesiaTime());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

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
      <SpotlightCard
        isLight={isLight}
        className="rounded-3xl p-8 sm:p-14 flex flex-col items-center text-center gap-5"
      >
        <div className="relative z-10 flex flex-col items-center gap-5 w-full">
          {/* Live Indonesia Time & Availability Pill */}
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono-code text-[11px] ${neutral.elevated}`}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Indonesia • {indonesiaTime} WIB</span>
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
      </SpotlightCard>
    </footer>
  );
};
