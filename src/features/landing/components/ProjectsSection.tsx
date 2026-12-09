import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  PROJECT_FILTER_CATEGORIES,
  PROJECT_VISIBILITY_FILTERS,
  PROJECTS,
  matchesProjectCategory,
  matchesProjectVisibility,
  type ProjectFilterCategory,
  type ProjectItem,
  type ProjectVisibilityFilter,
} from '../../../data/portfolio';
import { ProjectBanner } from '../../../shared/components/ProjectBanner';
import { SpotlightCard } from '../../../shared/components/SpotlightCard';
import { PROJECTS_PER_PAGE, type NeutralTokens } from '../data/landingData';

interface ProjectsSectionProps {
  isLight: boolean;
  neutral: NeutralTokens;
  projectPage: number;
  onPageChange: (page: number) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  isLight,
  neutral,
  projectPage,
  onPageChange,
  onSelectProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterCategory>('All');
  const [visibilityFilter, setVisibilityFilter] = useState<ProjectVisibilityFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<ProjectFilterCategory, number>;
    for (const cat of PROJECT_FILTER_CATEGORIES) {
      counts[cat] = PROJECTS.filter(
        (p) => matchesProjectCategory(p, cat) && matchesProjectVisibility(p, visibilityFilter)
      ).length;
    }
    return counts;
  }, [visibilityFilter]);

  const visibilityCounts = useMemo(() => {
    const counts = {} as Record<ProjectVisibilityFilter, number>;
    for (const vis of PROJECT_VISIBILITY_FILTERS) {
      counts[vis] = PROJECTS.filter((p) => matchesProjectVisibility(p, vis)).length;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (!matchesProjectCategory(project, selectedCategory)) return false;
      if (!matchesProjectVisibility(project, visibilityFilter)) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.stack.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, visibilityFilter, searchQuery]);

  const totalProjectPages = Math.max(1, Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE));
  const safePage = Math.min(projectPage, totalProjectPages);
  const paginatedProjects = filteredProjects.slice(
    (safePage - 1) * PROJECTS_PER_PAGE,
    safePage * PROJECTS_PER_PAGE
  );

  const handleCategoryChange = (cat: ProjectFilterCategory) => {
    setSelectedCategory(cat);
    onPageChange(1);
  };

  const handleVisibilityChange = (vis: ProjectVisibilityFilter) => {
    setVisibilityFilter(vis);
    onPageChange(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onPageChange(1);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setVisibilityFilter('All');
    setSearchQuery('');
    onPageChange(1);
  };

  return (
    <section id="portfolio" className="scroll-mt-24 max-w-[1200px] mx-auto px-6 py-16 lg:py-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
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
        <span className={`font-mono-code text-[12px] shrink-0 tabular-nums ${neutral.textMuted}`}>
          {filteredProjects.length === 0
            ? '0 matching projects'
            : `Showing ${(safePage - 1) * PROJECTS_PER_PAGE + 1}–${Math.min(
                safePage * PROJECTS_PER_PAGE,
                filteredProjects.length
              )} of ${filteredProjects.length}`}
        </span>
      </div>

      {/* Category Filter Pills, Visibility & Search */}
      <div className="glass-surface rounded-2xl p-3 sm:p-4 mb-8 flex flex-col gap-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_FILTER_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-all duration-150 cursor-pointer ${
                    isActive
                      ? neutral.primaryBtn
                      : `${neutral.elevated} hover:border-white/25`
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`font-mono-code text-[10px] tabular-nums px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-black/15 text-current' : 'bg-white/5 opacity-75'
                    }`}
                  >
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search
              className={`w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${neutral.textMuted}`}
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Filter by tech, name..."
              aria-label="Search projects"
              className={`w-full pl-9 pr-8 py-2 rounded-full text-[12px] border outline-none transition-colors ${neutral.elevated} focus:border-white/30`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search"
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-white/10 cursor-pointer ${neutral.textMuted}`}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div
          className={`flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t ${
            isLight ? 'border-black/10' : 'border-white/10'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className={`font-mono-code text-[11px] uppercase tracking-wider ${neutral.textMuted}`}>
              Scope
            </span>
            <div
              className={`inline-flex items-center gap-1 p-1 rounded-full border ${
                isLight ? 'border-black/10 bg-black/[0.03]' : 'border-white/10 bg-black/20'
              }`}
              role="group"
              aria-label="Filter projects by visibility"
            >
              {PROJECT_VISIBILITY_FILTERS.map((vis) => {
                const isActive = visibilityFilter === vis;
                return (
                  <button
                    key={vis}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleVisibilityChange(vis)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                      isActive
                        ? vis === 'NDA'
                          ? 'bg-amber-950/90 text-amber-200 border border-amber-400/50'
                          : neutral.primaryBtn
                        : `${neutral.textSecondary} hover:opacity-100`
                    }`}
                  >
                    <span>{vis}</span>
                    <span className="font-mono-code text-[10px] opacity-75 tabular-nums">
                      {visibilityCounts[vis]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {(selectedCategory !== 'All' || visibilityFilter !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={handleResetFilters}
              className={`inline-flex items-center gap-1 text-[11px] font-mono-code px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${neutral.elevated}`}
            >
              <X className="w-3 h-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {paginatedProjects.length === 0 ? (
        <div className="glass-surface rounded-3xl p-12 text-center flex flex-col items-center gap-3">
          <p className={`text-[15px] font-medium ${neutral.textHighlight}`}>
            No projects match your current filter.
          </p>
          <p className={`text-[13px] ${neutral.textSecondary}`}>
            Try clearing the search query or switching back to All categories.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className={`mt-2 px-4 py-2 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer ${neutral.primaryBtn}`}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {paginatedProjects.map((project) => (
          <SpotlightCard
            key={project.id}
            isLight={isLight}
            role="button"
            tabIndex={0}
            onClick={() => onSelectProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            className="min-w-0 rounded-3xl flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4E4E7]"
          >
            <div>
              <div className="aspect-video w-full overflow-hidden bg-[#121215] relative ring-1 ring-white/10">
                <ProjectBanner
                  banner={project.banner}
                  name={project.name}
                  category={project.category}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-black/80 md:bg-black/70 md:backdrop-blur-md border border-white/15 font-mono-code text-[11px] text-white">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  {project.nda && (
                    <span className="px-2.5 py-1 rounded-full bg-amber-950/90 md:backdrop-blur-md border border-amber-400/50 font-mono-code text-[10px] font-semibold text-amber-200 uppercase tracking-wider">
                      NDA
                    </span>
                  )}
                  <span className="px-2.5 py-1 rounded-full bg-black/80 md:bg-black/70 md:backdrop-blur-md border border-white/15 font-mono-code text-[11px] tabular-nums text-zinc-200">
                    {project.year}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex flex-col gap-3 min-w-0">
                <div className="min-w-0">
                  <h3 className={`text-[19px] leading-[26px] font-semibold break-words ${neutral.textHighlight}`}>
                    {project.name}
                  </h3>
                  <p className={`text-[13px] leading-[20px] mt-1 line-clamp-2 break-words ${neutral.textSecondary}`}>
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
          </SpotlightCard>
        ))}
        </div>
      )}

      {totalProjectPages > 1 && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => onPageChange(safePage - 1)}
            className={`px-4 py-2 rounded-full text-[12px] font-medium border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${neutral.elevated}`}
          >
            Prev
          </button>
          {Array.from({ length: totalProjectPages }, (_, idx) => idx + 1).map((pageNum) => {
            const isCurrent = pageNum === safePage;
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
            disabled={safePage === totalProjectPages}
            onClick={() => onPageChange(safePage + 1)}
            className={`px-4 py-2 rounded-full text-[12px] font-medium border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${neutral.elevated}`}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};
