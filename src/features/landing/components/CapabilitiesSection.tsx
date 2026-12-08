import React from 'react';
import {
  ArrowUpRight,
  Boxes,
  Braces,
  ChevronRight,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Layout,
  Radio,
  Server,
  Sparkles,
  Terminal,
  Wind,
} from 'lucide-react';
import { SpotlightCard } from '../../../shared/components/SpotlightCard';
import {
  CAPABILITY_GROUPS,
  EXPERIENCE_TIMELINE,
  type CapabilityGroup,
  type NeutralTokens,
  type ToolIconKey,
} from '../data/landingData';

interface CapabilitiesSectionProps {
  isLight: boolean;
  neutral: NeutralTokens;
}

function CategoryIcon({ categoryKey }: { categoryKey: CapabilityGroup['categoryKey'] }) {
  switch (categoryKey) {
    case 'backend':
      return <Server className="w-4 h-4" />;
    case 'frontend':
      return <Layout className="w-4 h-4" />;
    case 'systems':
      return <Terminal className="w-4 h-4" />;
    case 'ai':
      return <Sparkles className="w-4 h-4" />;
  }
}

function ToolIcon({ icon }: { icon: ToolIconKey }) {
  const cls = 'w-3.5 h-3.5 shrink-0 opacity-85';
  switch (icon) {
    case 'laravel':
    case 'java':
      return <Layers className={cls} />;
    case 'go':
    case 'node':
    case 'python':
      return <Braces className={cls} />;
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0 fill-none stroke-current" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="2" className="fill-current" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'ts':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M8 10h6M11 10v7M16.5 14c-.6-.6-1.8-.6-2.2.2-.4.8.3 1.3 1.2 1.6.9.3 1.4.8 1 1.6-.4.7-1.7.8-2.4.1" strokeLinecap="round" />
        </svg>
      );
    case 'vue':
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0 fill-none stroke-current" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 5h4.5L12 13l4.5-8H21l-9 15L3 5z" />
        </svg>
      );
    case 'tailwind':
      return <Wind className={cls} />;
    case 'linux':
      return <Terminal className={cls} />;
    case 'docker':
      return <Boxes className={cls} />;
    case 'postgres':
      return <Database className={cls} />;
    case 'git':
      return <GitBranch className={cls} />;
    case 'llm':
      return <Cpu className={cls} />;
    case 'ollama':
      return <Sparkles className={cls} />;
    case 'webrtc':
      return <Radio className={cls} />;
  }
}

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({ isLight, neutral }) => (
  <section id="capabilities" className="max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Left: Skills & Tools */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span
            className={`font-mono-code text-[11px] font-medium uppercase tracking-wider ${neutral.accentText}`}
          >
            Capabilities
          </span>
          <h2
            className={`font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[42px] tracking-[-0.4px] font-bold ${neutral.textHighlight}`}
          >
            Skills &amp; Technical Stack
          </h2>
          <p className={`text-[14px] leading-[22px] ${neutral.textSecondary}`}>
            Core languages, frameworks, and infrastructure tools I ship with daily.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {CAPABILITY_GROUPS.map((group) => (
            <SpotlightCard
              key={group.title}
              isLight={isLight}
              spotlightSize={280}
              className="rounded-2xl p-5 flex flex-col gap-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center ${neutral.elevated}`}
                  >
                    <CategoryIcon categoryKey={group.categoryKey} />
                  </span>
                  <h3 className={`text-[15px] font-bold ${neutral.textHighlight}`}>
                    {group.title}
                  </h3>
                </div>
                <span className={`font-mono-code text-[10px] ${neutral.textMuted}`}>
                  {group.skills.length} tools
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12px] font-medium border transition-all duration-150 hover:-translate-y-0.5 ${neutral.elevated}`}
                  >
                    <ToolIcon icon={skill.icon} />
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}

          {/* Daily Driver Environment Card */}
          <SpotlightCard
            isLight={isLight}
            spotlightSize={280}
            className="rounded-2xl p-5 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <span className={`font-mono-code text-[11px] uppercase tracking-wider ${neutral.textMuted}`}>
                Daily Driver Setup
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] text-emerald-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Wayland
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[12px]">
              {[
                { k: 'Distro', v: 'CachyOS' },
                { k: 'Compositor', v: 'Hyprland' },
                { k: 'Shell', v: 'Fish 3.7' },
                { k: 'Workflow', v: 'Neovim + Git' },
              ].map((env) => (
                <div
                  key={env.k}
                  className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 ${neutral.surfaceSecondary} ${neutral.borderSubtle}`}
                >
                  <span className={`font-mono-code text-[10px] ${neutral.textMuted}`}>{env.k}</span>
                  <span className={`font-semibold truncate ${neutral.textHighlight}`}>{env.v}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Right: Experience & R&D */}
      <div className="lg:col-span-7 flex flex-col gap-6">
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
          <p className={`text-[14px] leading-[22px] ${neutral.textSecondary}`}>
            Production backend engineering, microservice architecture, and continuous systems R&amp;D.
          </p>
        </div>

        <div className="relative pl-6 flex flex-col gap-5">
          <div
            className={`absolute left-[7px] top-3 bottom-3 w-px ${
              isLight ? 'bg-black/15' : 'bg-white/15'
            }`}
            aria-hidden="true"
          />
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <div key={idx} className="relative">
              {item.active ? (
                <span className="absolute -left-[22px] top-6 z-10 flex h-3 w-3" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-[#0B0B0D]" />
                </span>
              ) : (
                <span
                  className={`absolute -left-[22px] top-6 z-10 w-3 h-3 rounded-full border-2 ${
                    isLight ? 'border-[#F5F5F7] bg-[#18181B]' : 'border-[#0B0B0D] bg-[#E4E4E7]'
                  }`}
                  aria-hidden="true"
                />
              )}

              <SpotlightCard
                isLight={isLight}
                spotlightSize={320}
                className="rounded-2xl p-5 sm:p-6 flex flex-col gap-3.5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`font-mono-code text-[11px] font-semibold ${neutral.accentText}`}>
                    {item.period}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono-code text-[10px] border ${
                      item.active
                        ? 'border-emerald-500/30 text-emerald-500 bg-emerald-500/10'
                        : neutral.elevated
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className={`text-[17px] leading-[24px] font-bold ${neutral.textHighlight}`}>
                    {item.role}
                  </h3>
                  {item.org && (
                    <span
                      className={`inline-flex items-center gap-1 font-mono-code text-[11px] px-2.5 py-0.5 rounded-full border ${neutral.surfaceSecondary} ${neutral.borderSubtle} ${neutral.textSecondary}`}
                    >
                      <span>@ {item.org}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                    </span>
                  )}
                </div>

                <p className={`text-[13.5px] leading-[22px] ${neutral.textSecondary}`}>
                  {item.summary}
                </p>

                {item.bullets.length > 0 && (
                  <ul className="flex flex-col gap-1.5 pt-0.5">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className={`text-[12.5px] flex items-start gap-2 ${neutral.textMuted}`}
                      >
                        <ChevronRight className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${neutral.accentText}`} aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className={`flex flex-wrap gap-1.5 pt-2 border-t ${neutral.borderSubtle}`}>
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-0.5 rounded-full font-mono-code text-[10px] border ${neutral.elevated}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
