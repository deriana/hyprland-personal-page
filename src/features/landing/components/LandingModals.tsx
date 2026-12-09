import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, X, ZoomIn } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  getProjectExternalLinks,
  type ProjectItem,
} from '../../../data/portfolio';
import { SocialIcon } from '../../../shared/components/BrandIcon';
import { ImageLightbox } from '../../../shared/components/ImageLightbox';
import { ProjectBanner } from '../../../shared/components/ProjectBanner';
import { ProjectCaseStudy } from '../../../shared/components/ProjectCaseStudy';
import {
  CAPABILITY_GROUPS,
  CERTIFICATIONS,
  EXPERIENCE_TIMELINE,
  type NeutralTokens,
  type PreviewMediaState,
} from '../data/landingData';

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
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setLightboxOpen(false);
  }, [project?.id]);

  if (!project) return null;

  const externalLinks = getProjectExternalLinks(project);

  const actionLinks = (
    <div className="flex flex-wrap items-center gap-2">
      {project.reportPdfUrl && (
        <a
          href={project.reportPdfUrl}
          download
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-semibold transition-colors ${neutral.primaryBtn}`}
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Download PDF</span>
        </a>
      )}
      {externalLinks.map((link, idx) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] transition-colors ${
            idx === 0
              ? `font-semibold ${neutral.primaryBtn}`
              : `font-medium border ${neutral.elevated}`
          }`}
        >
          <SocialIcon platform={link.platform} className="w-4 h-4" />
          <span>{link.label}</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
        </a>
      ))}
      {(project.nda || (!project.reportPdfUrl && externalLinks.length === 0)) && (
        <span
          className={`inline-flex items-center px-3.5 py-1.5 rounded-full font-mono-code text-[11px] border ${neutral.elevated}`}
        >
          Private / NDA
        </span>
      )}
    </div>
  );

  return (
    <>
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
        <div
          className={`relative aspect-video w-full overflow-hidden bg-[#121215] ${
            project.banner ? 'cursor-zoom-in group' : ''
          }`}
          onClick={() => {
            if (project.banner) setLightboxOpen(true);
          }}
        >
          <ProjectBanner
            banner={project.banner}
            name={project.name}
            category={project.category}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <div
            className={`absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t ${
              isLight ? 'from-white/85 to-transparent' : 'from-[#18181B]/85 to-transparent'
            }`}
          />
          {project.banner && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(true);
              }}
              aria-label="Enlarge project image"
              className={`absolute bottom-3 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono-code text-[10px] transition-opacity opacity-85 hover:opacity-100 cursor-pointer ${neutral.elevated}`}
            >
              <ZoomIn className="w-3 h-3" aria-hidden="true" />
              <span>Enlarge</span>
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close project modal"
            className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${neutral.elevated}`}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <span className={`px-3 py-1 rounded-full glass-elevated font-mono-code text-[11px] ${neutral.textHighlight}`}>
              {project.category}
            </span>
            <span className={`px-3 py-1 rounded-full glass-elevated font-mono-code text-[11px] ${neutral.textPrimary}`}>
              {project.status} • {project.year}
            </span>
            {project.nda && (
              <span className="px-3 py-1 rounded-full bg-amber-950/90 md:backdrop-blur-md border border-amber-400/50 font-mono-code text-[11px] font-semibold text-amber-200">
                NDA • Confidential
              </span>
            )}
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

          {/* Quick Repository / HuggingFace / Live Links at Top */}
          <div className={`pb-4 border-b flex flex-wrap items-center justify-between gap-3 ${neutral.borderSubtle}`}>
            {actionLinks}
            <span className={`font-mono-code text-[12px] ${neutral.textMuted}`}>
              {project.metrics}
            </span>
          </div>

          <p className={`text-[14px] leading-[22px] ${neutral.textSecondary}`}>{project.summary}</p>

          {project.caseStudy && project.caseStudy.length > 0 ? (
            <div className="flex flex-col gap-2">
              <span className={`font-mono-code text-[11px] uppercase tracking-wider ${neutral.textMuted}`}>
                Technical Case Study
              </span>
              <ProjectCaseStudy sections={project.caseStudy} isLight={isLight} />
            </div>
          ) : (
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
          )}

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
        </div>
      </div>
    </div>
    <ImageLightbox
      src={lightboxOpen && project.banner ? project.banner : null}
      alt={project.name}
      title={`${project.name} — ${project.category} (${project.year})`}
      onClose={() => setLightboxOpen(false)}
    />
    </>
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

  const workExperiences = EXPERIENCE_TIMELINE.filter((e) => e.org !== 'Lab');
  const topProjects = PROJECTS.slice(0, 4);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className={`fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 print:static print:p-0 print:bg-white ${
        isLight ? 'bg-black/35' : 'bg-black/75'
      }`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto neutral-scroll rounded-2xl shadow-2xl bg-white text-zinc-900 print:max-h-none print:shadow-none print:rounded-none"
      >
        {/* Modal Action Bar (hidden when printing) */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-6 py-3 bg-zinc-100/95 backdrop-blur border-b border-zinc-200 print:hidden">
          <span className="font-mono-code text-[11px] uppercase tracking-wider text-zinc-600">
            ATS Curriculum Vitae Preview
          </span>
          <div className="flex items-center gap-2">
            <a
              href="/CV_Deryana_Maruf.pdf"
              download="CV_Deryana_Maruf.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[12px] font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV modal"
              className={`w-8 h-8 rounded-full flex items-center justify-center border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-200 cursor-pointer ${neutral.textPrimary}`}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ATS Single-Column CV Sheet */}
        <div className="p-6 sm:p-10 space-y-6 text-[12.5px] leading-relaxed">
          {/* Centered Header */}
          <header className="text-center space-y-1.5">
            <h3 id="cv-modal-title" className="text-2xl font-bold tracking-tight text-zinc-950">
              Deryana Ma&apos;ruf
            </h3>
            <p className="text-[12px] text-zinc-600">
              {PROFILE.location} | {PROFILE.email} | {PROFILE.github} | {PROFILE.linkedin}
            </p>
            <p className="text-[12px] text-zinc-700 max-w-2xl mx-auto pt-1">
              Backend, DevOps &amp; AI Systems Engineer specializing in high-throughput Go &amp;
              Java microservices, Laravel full-stack systems, Kubernetes/Docker infrastructure, and
              local LLM pipelines. Focused on clean, observable, and production-grade engineering.
            </p>
          </header>

          {/* Experience */}
          <section className="space-y-3">
            <h4 className="text-[14px] font-bold text-zinc-900 border-b border-zinc-300 pb-1">
              Experience
            </h4>
            <div className="space-y-3.5">
              {workExperiences.map((exp) => (
                <div key={`${exp.org}-${exp.period}`} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-zinc-950">
                      {exp.role} &bull; <span className="font-normal text-zinc-700">{exp.org}</span>
                    </p>
                    <span className="text-[11px] text-zinc-600">
                      {exp.period} | {exp.badge}
                    </span>
                  </div>
                  <p className="text-zinc-700">{exp.summary}</p>
                  {exp.bullets.length > 0 && (
                    <ul className="list-disc pl-5 space-y-0.5 text-zinc-700">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Selected Engineering Projects */}
          <section className="space-y-2.5">
            <h4 className="text-[14px] font-bold text-zinc-900 border-b border-zinc-300 pb-1">
              Selected Engineering Projects
            </h4>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-700">
              {topProjects.map((proj) => (
                <li key={proj.id}>
                  <span className="font-semibold text-zinc-950">{proj.name}</span> ({proj.year})
                  &mdash; {proj.tagline}.{' '}
                  <span className="text-zinc-600">
                    Stack: {proj.stack.slice(0, 5).join(', ')}.
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Certifications & Achievements */}
          <section className="space-y-2.5">
            <h4 className="text-[14px] font-bold text-zinc-900 border-b border-zinc-300 pb-1">
              Certifications &amp; Achievements
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-zinc-700">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.credentialId}>
                  <span className="font-semibold text-zinc-950">{cert.title}</span> &mdash;{' '}
                  {cert.issuer} ({cert.period}) | Credential ID:{' '}
                  <span className="font-mono-code text-[11px]">{cert.credentialId}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3-Column Bottom Grid: Technical Skills & Languages */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-1">
            {CAPABILITY_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1.5">
                <h4 className="text-[13px] font-bold text-zinc-900 border-b border-zinc-300 pb-1">
                  {group.title}
                </h4>
                <ul className="list-disc pl-4 space-y-0.5 text-[11.5px] text-zinc-700">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="pt-1 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-zinc-600">
            <span>
              <strong className="text-zinc-900">Languages:</strong> Indonesian (Native), English
              (Professional Working)
            </span>
            <span className="font-mono-code text-[11px]">deryana.my.id</span>
          </section>
        </div>
      </div>
    </div>
  );
};
