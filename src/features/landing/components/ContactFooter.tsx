import React from 'react';
import { Briefcase, Camera, Code2, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../../../data/portfolio';
import type { NeutralTokens } from '../data/landingData';

interface ContactFooterProps {
  neutral: NeutralTokens;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ neutral }) => (
  <footer id="contact" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 pt-16 pb-20 lg:pt-24 lg:pb-24">
    <div className="glass-surface rounded-3xl p-8 sm:p-14 flex flex-col items-center text-center gap-5">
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
);
