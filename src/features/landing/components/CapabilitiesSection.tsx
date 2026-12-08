import React from 'react';
import { SpotlightCard } from '../../../shared/components/SpotlightCard';
import { CAPABILITY_GROUPS, EXPERIENCE_TIMELINE, type NeutralTokens } from '../data/landingData';

interface CapabilitiesSectionProps {
  isLight: boolean;
  neutral: NeutralTokens;
}

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({ isLight, neutral }) => (
  <section id="capabilities" className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Left: Capabilities */}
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
            <SpotlightCard key={group.title} isLight={isLight} spotlightSize={260} className="rounded-2xl p-5 flex flex-col gap-4">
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
            </SpotlightCard>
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
          <div
            className={`absolute left-[7px] top-2 bottom-2 w-px ${
              isLight ? 'bg-black/15' : 'bg-white/10'
            }`}
            aria-hidden="true"
          />
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <div key={idx} className="relative">
              <span
                className={`absolute -left-[22px] top-6 z-10 w-3 h-3 rounded-full border-2 ${
                  isLight ? 'border-[#F5F5F7] bg-[#18181B]' : 'border-[#0B0B0D] bg-[#E4E4E7]'
                }`}
                aria-hidden="true"
              />
              <SpotlightCard isLight={isLight} spotlightSize={300} className="rounded-2xl p-5 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`font-mono-code text-[11px] font-medium ${neutral.accentText}`}>
                    {item.period}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full font-mono-code text-[10px] ${neutral.elevated}`}>
                    {item.badge}
                  </span>
                </div>
                <div>
                  <h3 className={`text-[16px] font-semibold ${neutral.textHighlight}`}>
                    {item.role}
                  </h3>
                  {item.org && (
                    <p className={`text-[13px] ${neutral.textMuted}`}>{item.org}</p>
                  )}
                </div>
                <p className={`text-[13px] leading-[21px] ${neutral.textSecondary}`}>
                  {item.summary}
                </p>
                {item.bullets.length > 0 && (
                  <ul className="flex flex-col gap-1 pt-1">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className={`text-[12px] flex items-start gap-2 ${neutral.textMuted}`}
                      >
                        <span className={neutral.accentText}>•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
