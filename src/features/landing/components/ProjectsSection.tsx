import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../../data/portfolio';
import { ProjectBanner } from '../../../shared/components/ProjectBanner';
import { PROJECTS_PER_PAGE, type NeutralTokens } from '../data/landingData';

interface ProjectsSectionProps {
  neutral: NeutralTokens;
  projectPage: number;
  onPageChange: (page: number) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  neutral,
  projectPage,
  onPageChange,
  onSelectProject,
}) => {
  const totalProjectPages = Math.ceil(PROJECTS.length / PROJECTS_PER_PAGE);
  const paginatedProjects = PROJECTS.slice(
    (projectPage - 1) * PROJECTS_PER_PAGE,
    projectPage * PROJECTS_PER_PAGE
  );

  return (
    <section id="portfolio" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span
            className={`font-mono-code text-[11px] font-medium uppercase tracking-wider ${neutral.accentText}`}
          >
            Selected Work
          </span>
          <h2
            className={`font-display text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.4px] md:tracking-[-0.8px] font-bold ${neutral.textHighlight}`}
          >
            Selected Engineering Projects
          </h2>
          <p className={`text-[16px] leading-[26px] ${neutral.textSecondary}`}>
            Experiments, products, and systems built through practical engineering.
          </p>
        </div>
        <span className={`font-mono-code text-[12px] shrink-0 ${neutral.textMuted}`}>
          Showing {(projectPage - 1) * PROJECTS_PER_PAGE + 1}–
          {Math.min(projectPage * PROJECTS_PER_PAGE, PROJECTS.length)} of {PROJECTS.length}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {paginatedProjects.map((project) => (
          <article
            key={project.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            className="glass-surface rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7]"
          >
            <div>
              <div className="aspect-video w-full overflow-hidden bg-[#121215] relative">
                <ProjectBanner
                  banner={project.banner}
                  name={project.name}
                  category={project.category}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span
                    className={`px-2.5 py-1 rounded-full glass-elevated font-mono-code text-[11px] ${neutral.textHighlight}`}
                  >
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-2.5 py-1 rounded-full glass-elevated font-mono-code text-[11px] tabular-nums ${neutral.textSecondary}`}
                  >
                    {project.year}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex flex-col gap-3">
                <div>
                  <h3 className={`text-[19px] leading-[26px] font-semibold ${neutral.textHighlight}`}>
                    {project.name}
                  </h3>
                  <p className={`text-[13px] leading-[20px] mt-1 line-clamp-2 ${neutral.textSecondary}`}>
                    {project.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-0.5 rounded-full font-mono-code text-[11px] ${neutral.elevated}`}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 3 && (
                    <span className={`px-2.5 py-0.5 rounded-full font-mono-code text-[11px] ${neutral.textMuted}`}>
                      +{project.stack.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <footer className="px-5 sm:px-6 pb-5 pt-1 flex items-center justify-between gap-3">
              <span className={`font-mono-code text-[11px] truncate ${neutral.textMuted}`}>
                {project.metrics}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-[12px] font-semibold shrink-0 ${neutral.textHighlight}`}
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </footer>
          </article>
        ))}
      </div>

      {totalProjectPages > 1 && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={projectPage === 1}
            onClick={() => onPageChange(projectPage - 1)}
            className={`px-4 py-2 rounded-full text-[12px] font-medium border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${neutral.elevated}`}
          >
            Prev
          </button>
          {Array.from({ length: totalProjectPages }, (_, idx) => idx + 1).map((pageNum) => {
            const isCurrent = pageNum === projectPage;
            return (
              <button
                key={pageNum}
                type="button"
                onClick={() => onPageChange(pageNum)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`w-9 h-9 rounded-full font-mono-code text-[12px] font-semibold border transition-colors cursor-pointer ${
                  isCurrent ? neutral.primaryBtn : neutral.elevated
                }`}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            type="button"
            disabled={projectPage === totalProjectPages}
            onClick={() => onPageChange(projectPage + 1)}
            className={`px-4 py-2 rounded-full text-[12px] font-medium border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${neutral.elevated}`}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};
