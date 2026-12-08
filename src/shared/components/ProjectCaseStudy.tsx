import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import type { ProjectCaseStudySection } from '../../data/portfolio';

interface ProjectCaseStudyProps {
  sections: ProjectCaseStudySection[];
  isLight?: boolean;
  accentColor?: string;
}

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({
  sections,
  isLight = false,
  accentColor,
}) => {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = (idx: number, cmd: string) => {
    navigator.clipboard?.writeText(cmd);
    setCopiedIdx(idx);
    window.setTimeout(() => {
      setCopiedIdx((prev) => (prev === idx ? null : prev));
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-4">
      {sections.map((section, idx) => (
        <div
          key={section.title}
          className={`rounded-2xl border p-4 space-y-2.5 ${
            isLight
              ? 'bg-zinc-50 border-black/10'
              : 'bg-white/[0.03] border-white/10'
          }`}
        >
          <h4
            className={`text-[13.5px] font-bold flex items-center gap-2 ${
              isLight ? 'text-[#09090B]' : 'text-[#FAFAFA]'
            }`}
          >
            <span
              className="font-mono-code text-[10px] px-2 py-0.5 rounded-md border border-white/10 bg-white/5"
              style={accentColor ? { color: accentColor } : undefined}
            >
              0{idx + 1}
            </span>
            <span>{section.title}</span>
          </h4>

          {section.bullets.length > 0 && (
            <ul
              className={`space-y-1.5 text-[12.5px] leading-[19px] ${
                isLight ? 'text-[#52525B]' : 'text-[#A1A1AA]'
              }`}
            >
              {section.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span
                    className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                      isLight ? 'bg-[#18181B]' : 'bg-[#E4E4E7]'
                    }`}
                    style={accentColor ? { backgroundColor: accentColor } : undefined}
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {section.command && (
            <div className="rounded-xl border border-white/10 bg-[#09090C] text-zinc-200 overflow-hidden">
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 bg-white/[0.03]">
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] text-zinc-400">
                  <Terminal className="w-3 h-3" aria-hidden="true" />
                  <span>shell</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(idx, section.command!)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono-code text-[10px] text-zinc-300 hover:bg-white/10 transition cursor-pointer"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3 font-mono-code text-[11px] leading-[17px] overflow-x-auto text-emerald-300/95">
                <code>{section.command}</code>
              </pre>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
