import React from 'react';
import { Code2, Download, ExternalLink, X } from 'lucide-react';
import { EXPERIENCES, PROFILE, SKILL_GROUPS, type ProjectItem } from '../../../data/portfolio';
import { ProjectBanner } from '../../../shared/components/ProjectBanner';
import type { NeutralTokens, PreviewMediaState } from '../data/landingData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  isLight: boolean;
  neutral: NeutralTokens;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  isLight,
  neutral,
  onClose,
}) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-surface rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto neutral-scroll shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video w-full overflow-hidden bg-[#121215]">
          <ProjectBanner
            banner={project.banner}
            name={project.name}
            category={project.category}
            className="w-full h-full object-cover"
          />
          <div
            className={`absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t ${
              isLight ? 'from-white/85 to-transparent' : 'from-[#18181B]/85 to-transparent'
            }`}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${neutral.elevated}`}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full glass-elevated font-mono-code text-[11px] ${neutral.textHighlight}`}>
              {project.category}
            </span>
            <span className={`px-3 py-1 rounded-full glass-elevated font-mono-code text-[11px] ${neutral.textPrimary}`}>
              {project.status} • {project.year}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div>
            {project.client && (
              <span className={`font-mono-code text-[11px] uppercase tracking-wider ${neutral.textMuted}`}>
                {project.client}
              </span>
            )}
            <h3
              id="project-modal-title"
              className={`text-[24px] leading-[32px] font-bold mt-1 ${neutral.textHighlight}`}
            >
              {project.name}
            </h3>
            <p className={`text-[13px] font-mono-code mt-1 ${neutral.textMuted}`}>
              {project.tagline}
            </p>
          </div>

          <p className={`text-[14px] leading-[22px] ${neutral.textSecondary}`}>{project.summary}</p>

          <div className="flex flex-col gap-2">
            <span className={`font-mono-code text-[11px] uppercase tracking-wider ${neutral.textMuted}`}>
              Key Features &amp; Architecture
            </span>
            <ul className={`flex flex-col gap-2 text-[13px] leading-[20px] ${neutral.textSecondary}`}>
              {project.highlights.map((hl) => (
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
            {project.stack.map((tech) => (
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
              {project.metrics}
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-medium border transition-colors ${neutral.elevated}`}
              >
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              {project.liveUrl && project.liveUrl !== '#' && (
                <a
                  href={project.liveUrl}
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
  );
};

interface MediaPreviewModalProps {
  media: PreviewMediaState | null;
  neutral: NeutralTokens;
  onClose: () => void;
}

export const MediaPreviewModal: React.FC<MediaPreviewModalProps> = ({
  media,
  neutral,
  onClose,
}) => {
  if (!media) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-surface rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-[#121215]">
          <img
            src={media.src}
            alt={media.alt}
            width={960}
            height={540}
            decoding="async"
            className="w-full max-h-[65vh] object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${neutral.elevated}`}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <div className="px-6 py-4 flex items-center justify-between gap-3">
          <div>
            <h3 id="media-modal-title" className={`text-[16px] font-semibold ${neutral.textHighlight}`}>
              {media.title}
            </h3>
            {media.subtitle && (
              <p className={`text-[12px] font-mono-code mt-0.5 ${neutral.textMuted}`}>
                {media.subtitle}
              </p>
            )}
            {media.hint && (
              <p className={`text-[11px] font-mono-code mt-1 opacity-75 ${neutral.textMuted}`}>
                {media.hint}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-1.5 rounded-full text-[12px] font-medium border cursor-pointer ${neutral.elevated}`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

interface CvModalProps {
  open: boolean;
  isLight: boolean;
  neutral: NeutralTokens;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ open, isLight, neutral, onClose }) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className={`fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 ${
        isLight ? 'bg-black/35' : 'bg-black/75'
      }`}
      onClick={onClose}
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
              onClick={onClose}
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
  );
};
