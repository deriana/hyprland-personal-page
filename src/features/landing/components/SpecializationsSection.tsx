import React from 'react';
import { ArrowRight, Cpu, Globe, Server, Terminal } from 'lucide-react';
import { SpotlightCard } from '../../../shared/components/SpotlightCard';
import { SPECIALIZATIONS, type NeutralTokens, type SpecializationItem } from '../data/landingData';

interface SpecializationsSectionProps {
  isLight: boolean;
  neutral: NeutralTokens;
}

function SpecIcon({ iconKey }: { iconKey: SpecializationItem['iconKey'] }) {
  if (iconKey === 'globe') return <Globe className="w-5 h-5" />;
  if (iconKey === 'server') return <Server className="w-5 h-5" />;
  if (iconKey === 'cpu') return <Cpu className="w-5 h-5" />;
  return <Terminal className="w-5 h-5" />;
}

export const SpecializationsSection: React.FC<SpecializationsSectionProps> = ({
  isLight,
  neutral,
}) => (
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
        Engineering across backend systems, AI pipelines, application layers, and Linux tooling.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
      {SPECIALIZATIONS.map((spec) => (
        <SpotlightCard
          key={spec.index}
          isLight={isLight}
          className="rounded-3xl p-6 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-all duration-200"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div
                className={`w-11 h-11 rounded-[20px] border flex items-center justify-center ${neutral.elevated}`}
              >
                <SpecIcon iconKey={spec.iconKey} />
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

            {spec.illustration === 'ai' && (
              <div
                className={`rounded-[16px] border p-3 flex flex-col gap-2.5 ${neutral.surfaceSecondary} ${neutral.borderSubtle}`}
                aria-hidden="true"
              >
                <div className="flex items-center justify-between font-mono-code text-[10px]">
                  <span className={neutral.textMuted}>architecture // local-ai</span>
                  <span className={`inline-flex items-center gap-1 ${neutral.textSecondary}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
                    self-hosted
                  </span>
                </div>
                <div className="flex items-center justify-between gap-1.5">
                  <div
                    className={`px-2.5 py-1.5 rounded-lg border flex flex-col items-start min-w-0 ${neutral.elevated}`}
                  >
                    <span className={`font-mono-code text-[11px] font-semibold leading-tight ${neutral.textHighlight}`}>
                      Dataset
                    </span>
                    <span className={`font-mono-code text-[9px] leading-tight ${neutral.textMuted}`}>
                      Audio / Text
                    </span>
                  </div>

                  <div className="flex items-center flex-1 min-w-[16px]">
                    <div className="h-px flex-1 border-t border-dashed border-[#71717A]/60" />
                    <ArrowRight className={`w-3 h-3 shrink-0 -ml-0.5 ${neutral.textMuted}`} />
                  </div>

                  <div
                    className={`px-2.5 py-1.5 rounded-lg border flex flex-col items-start min-w-0 ${neutral.elevated}`}
                  >
                    <span className={`font-mono-code text-[11px] font-semibold leading-tight ${neutral.textHighlight}`}>
                      Fine-Tune
                    </span>
                    <span className={`font-mono-code text-[9px] leading-tight ${neutral.textMuted}`}>
                      LoRA / SFT
                    </span>
                  </div>

                  <div className="flex items-center flex-1 min-w-[16px]">
                    <div className="h-px flex-1 border-t border-dashed border-[#71717A]/60" />
                    <ArrowRight className={`w-3 h-3 shrink-0 -ml-0.5 ${neutral.textMuted}`} />
                  </div>

                  <div className="flex flex-col gap-1 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded font-mono-code text-[10px] font-semibold text-center border ${neutral.elevated}`}
                    >
                      TTS
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-mono-code text-[10px] font-semibold text-center border ${neutral.elevated}`}
                    >
                      LLM
                    </span>
                  </div>
                </div>
              </div>
            )}

            {spec.illustration === 'terminal' && (
              <div
                className={`rounded-[16px] border p-3 flex flex-col gap-2.5 ${neutral.surfaceSecondary} ${neutral.borderSubtle}`}
                aria-hidden="true"
              >
                <div className="flex items-center justify-between font-mono-code text-[10px]">
                  <span className={neutral.textMuted}>topology // k8s-dmz-net</span>
                  <span className={`inline-flex items-center gap-1 ${neutral.textSecondary}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
                    isolated
                  </span>
                </div>
                <div className="flex items-center justify-between gap-1.5">
                  <div
                    className={`px-2.5 py-1.5 rounded-lg border flex flex-col items-start min-w-0 ${neutral.elevated}`}
                  >
                    <span className={`font-mono-code text-[11px] font-semibold leading-tight ${neutral.textHighlight}`}>
                      HAProxy
                    </span>
                    <span className={`font-mono-code text-[9px] leading-tight ${neutral.textMuted}`}>
                      DMZ L4/L7
                    </span>
                  </div>

                  <div className="flex items-center flex-1 min-w-[16px]">
                    <div className="h-px flex-1 border-t border-dashed border-[#71717A]/60" />
                    <ArrowRight className={`w-3 h-3 shrink-0 -ml-0.5 ${neutral.textMuted}`} />
                  </div>

                  <div className="flex flex-col gap-1 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded font-mono-code text-[10px] font-semibold text-center border ${neutral.elevated}`}
                    >
                      K8s Control
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-mono-code text-[10px] font-semibold text-center border ${neutral.elevated}`}
                    >
                      Worker Pods
                    </span>
                  </div>

                  <div className="flex items-center flex-1 min-w-[16px]">
                    <div className="h-px flex-1 border-t border-dashed border-[#71717A]/60" />
                    <ArrowRight className={`w-3 h-3 shrink-0 -ml-0.5 ${neutral.textMuted}`} />
                  </div>

                  <div
                    className={`px-2.5 py-1.5 rounded-lg border flex flex-col items-start min-w-0 ${neutral.elevated}`}
                  >
                    <span className={`font-mono-code text-[11px] font-semibold leading-tight ${neutral.textHighlight}`}>
                      GitOps
                    </span>
                    <span className={`font-mono-code text-[9px] leading-tight ${neutral.textMuted}`}>
                      SealedSecret
                    </span>
                  </div>
                </div>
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
        </SpotlightCard>
      ))}
    </div>
  </section>
);
