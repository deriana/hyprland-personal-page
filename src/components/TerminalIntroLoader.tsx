import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface TerminalProps {
  text?: string;
  className?: string;
}

/** Minimalist terminal prompt + block-cursor typing component (custom, zero-dependency). */
export const Terminal: React.FC<TerminalProps> = ({
  text = PROFILE.fullName,
  className = 'text-xl',
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= text.length) return;
    const timer = window.setTimeout(() => {
      setCount((c) => c + 1);
    }, 52);
    return () => window.clearTimeout(timer);
  }, [count, text.length]);

  return (
    <div
      className={`inline-flex items-center font-mono-code text-[#FAFAFA] select-none ${className}`}
      aria-label={text}
    >
      <span className="text-[#A1A1AA] mr-2.5 font-semibold">&gt;</span>
      <span className="font-display font-extrabold tracking-tight text-[#FAFAFA]">
        {text.slice(0, count)}
      </span>
      <span
        className="inline-block w-[0.58em] h-[1.15em] bg-[#FAFAFA] ml-1.5 terminal-cursor"
        aria-hidden="true"
      />
    </div>
  );
};

interface TerminalIntroLoaderProps {
  onDone: () => void;
}

/** Fullscreen initial entry loader that types the owner's name and fades out. */
export const TerminalIntroLoader: React.FC<TerminalIntroLoaderProps> = ({ onDone }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const typingDuration = PROFILE.fullName.length * 52;
    const fadeTimer = window.setTimeout(() => setFading(true), typingDuration + 480);
    const doneTimer = window.setTimeout(() => onDone(), typingDuration + 860);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] bg-[#09090B] flex items-center justify-center px-6 transition-opacity duration-350 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <Terminal text={PROFILE.fullName} className="text-2xl sm:text-4xl" />
    </div>
  );
};
