import React, { useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  Check,
  ChevronRight,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  Mail,
  MapPin,
  Search,
  Sparkles,
  Terminal,
  X,
  ZoomIn,
} from 'lucide-react';
import avatarImg from '../../assets/avatar.webp';
import profileBanner from '../../assets/profile-banner.webp';
import {
  PROFILE,
  PROJECT_FILTER_CATEGORIES,
  PROJECT_VISIBILITY_FILTERS,
  PROJECTS,
  getProjectExternalLinks,
  matchesProjectCategory,
  matchesProjectVisibility,
  type ProjectFilterCategory,
  type ProjectItem,
  type ProjectVisibilityFilter,
} from '../../data/portfolio';
import type { ThemePalette } from '../../data/themes';
import { CategoryIcon, SocialIcon, ToolIcon } from '../../shared/components/BrandIcon';
import { ImageLightbox } from '../../shared/components/ImageLightbox';
import { ProjectBanner } from '../../shared/components/ProjectBanner';
import { ProjectCaseStudy } from '../../shared/components/ProjectCaseStudy';
import { SkeletonImage } from '../../shared/components/Skeletons';
import type { AppId } from '../../types/window';
import {
  CAPABILITY_GROUPS,
  CERTIFICATIONS,
  EXPERIENCE_TIMELINE,
  pickRandomAzuki,
} from '../landing/data/landingData';

/* ---------------- ABOUT APP ---------------- */
export const AboutApp: React.FC<{
  theme: ThemePalette;
  wallpaperUrl?: string | null;
  onOpenApp: (appId: AppId) => void;
}> = ({ theme, wallpaperUrl, onOpenApp }) => {
  const [azukiAvatar] = useState<string>(() => pickRandomAzuki());
  return (
    <div
      className="h-full overflow-y-auto hypr-scroll p-5"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      <div className="max-w-6xl mx-auto space-y-4">
      {/* Hero Card with Banner & Avatar */}
      <div
        className="rounded-2xl border overflow-hidden"
        style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
      >
        <div className="h-28 sm:h-36 relative overflow-hidden">
          <SkeletonImage
            src={wallpaperUrl || profileBanner}
            alt="Profile banner"
            width={960}
            height={288}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, ${theme.swatches[0]}dd 0%, transparent 70%)`,
            }}
          />
          <div
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold backdrop-blur-md border"
            style={{
              backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 78%, transparent)`,
              borderColor: `color-mix(in srgb, ${theme.swatches[3]} 45%, transparent)`,
              color: theme.swatches[4],
            }}
          >
            <Sparkles className="w-3 h-3" style={{ color: theme.swatches[3] }} />
            <span>{PROFILE.availability}</span>
          </div>
        </div>

        <div className="px-5 pb-5 -mt-10 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="relative shrink-0">
                <SkeletonImage
                  src={azukiAvatar}
                  alt={`${PROFILE.fullName} — Azuki oshi`}
                  width={80}
                  height={80}
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    if (e.currentTarget.src !== avatarImg) e.currentTarget.src = avatarImg;
                  }}
                  wrapperClassName="w-20 h-20 rounded-2xl border-[3px] overflow-hidden shadow-xl"
                  className="w-full h-full object-cover"
                  style={{ borderColor: theme.swatches[3], backgroundColor: theme.swatches[0] }}
                />
                <span
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-[2.5px]"
                  style={{ borderColor: 'var(--app-surface)' }}
                  title="Online"
                />
              </div>
              <div className="pt-8 min-w-0">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                  {PROFILE.fullName}
                </h1>
                <p className="text-xs sm:text-sm font-bold opacity-80">{PROFILE.role}</p>
                <p className="text-[11px] opacity-65 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 shrink-0" /> {PROFILE.location} • @{PROFILE.host}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'GitHub' as const, href: `https://${PROFILE.github}` },
                { label: 'Instagram' as const, href: `https://${PROFILE.instagram}` },
                { label: 'LinkedIn' as const, href: `https://${PROFILE.linkedin}` },
                { label: 'Hugging Face' as const, href: `https://${PROFILE.huggingface}` },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold transition hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--card-muted)',
                    borderColor: 'var(--card-border)',
                  }}
                >
                  <SocialIcon platform={s.label} className="w-3 h-3 shrink-0 fill-current" />
                  <span>{s.label}</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bio + System Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        <div
          className="lg:col-span-2 rounded-2xl border p-4 flex flex-col justify-between"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <div>
            <h2 className="text-sm font-extrabold mb-1.5">About Me</h2>
            <p className="text-xs sm:text-sm leading-relaxed opacity-85">{PROFILE.bio}</p>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => onOpenApp('projects')}
              className="px-3 py-1.5 rounded-xl border text-xs font-extrabold transition hover:brightness-95 cursor-pointer"
              style={{
                backgroundColor: theme.swatches[3],
                borderColor: 'var(--card-border)',
                color: theme.swatches[0],
              }}
            >
              Featured Projects
            </button>
            <button
              onClick={() => onOpenApp('terminal')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold hover:brightness-95 cursor-pointer"
              style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
            >
              <Terminal className="w-3.5 h-3.5" /> Open Terminal
            </button>
            <button
              onClick={() => onOpenApp('resume')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold hover:brightness-95 cursor-pointer"
              style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
            >
              <FileText className="w-3.5 h-3.5" /> Resume
            </button>
            <button
              onClick={() => onOpenApp('contact')}
              className="px-3 py-1.5 rounded-xl border text-xs font-extrabold hover:brightness-95 cursor-pointer"
              style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
            >
              Contact Me
            </button>
          </div>
        </div>

        <div
          className="rounded-2xl border p-4 space-y-2"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <h2 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} /> Environment
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5 text-xs">
            {[
              { k: 'Distro', v: PROFILE.distro },
              { k: 'WM', v: PROFILE.desktop },
              { k: 'Shell', v: PROFILE.shell },
              { k: 'Kernel', v: PROFILE.kernel },
            ].map((spec) => (
              <div
                key={spec.k}
                className="flex items-center justify-between px-2.5 py-1.5 rounded-xl"
                style={{ backgroundColor: 'var(--card-muted)' }}
              >
                <span className="opacity-65 text-[11px] font-bold">{spec.k}</span>
                <span className="font-mono-code font-bold text-[11px]">{spec.v}</span>
              </div>
            ))}
            <a
              href="https://github.com/blapples/sekaipop"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-2.5 py-1.5 rounded-xl transition hover:brightness-110"
              style={{ backgroundColor: 'var(--card-muted)' }}
            >
              <span className="opacity-65 text-[11px] font-bold">Rice Ref</span>
              <span
                className="font-mono-code font-bold text-[11px] inline-flex items-center gap-1 underline underline-offset-2"
                style={{ color: theme.swatches[3] }}
              >
                blapples/sekaipop
                <ExternalLink className="w-2.5 h-2.5" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Skills & Technical Expertise (1:1 with Portfolio Capabilities) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CAPABILITY_GROUPS.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border p-5 flex flex-col gap-4"
            style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5 min-w-0">
                <span
                  className="w-8 h-8 rounded-xl flex items-center justify-center border shrink-0 mt-0.5"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${theme.swatches[3]} 18%, transparent)`,
                    borderColor: 'var(--card-border)',
                    color: theme.swatches[3],
                  }}
                >
                  <CategoryIcon categoryKey={group.categoryKey} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-extrabold leading-snug">{group.title}</h3>
                  <p className="text-[11px] opacity-70 leading-snug mt-0.5">{group.subtitle}</p>
                </div>
              </div>
              <span className="font-mono-code text-[10px] opacity-60 shrink-0 pt-1">
                {group.skills.length} tools
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[11px] font-medium transition hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--card-muted)',
                    borderColor: 'var(--card-border)',
                  }}
                >
                  <ToolIcon icon={skill.icon} />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

/* ---------------- PROJECTS APP ---------------- */
export const ProjectsApp: React.FC<{
  theme: ThemePalette;
  isMaximized?: boolean;
}> = ({ theme, isMaximized = false }) => {
  const [filter, setFilter] = useState<ProjectFilterCategory>('All');
  const [visibilityFilter, setVisibilityFilter] = useState<ProjectVisibilityFilter>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const categories = PROJECT_FILTER_CATEGORIES;
  const statuses = ['All', 'Featured', 'Production', 'Open Source', 'Milestone'];

  const q = searchQuery.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const matchCategory = matchesProjectCategory(p, filter);
    const matchVisibility = matchesProjectVisibility(p, visibilityFilter);
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q));
    return matchCategory && matchVisibility && matchStatus && matchSearch;
  });

  if (selectedProject) {
    return (
      <div
        className="h-full overflow-y-auto hypr-scroll p-5 hypr-window-enter"
        style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
      >
        <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => setSelectedProject(null)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold hover:brightness-95 transition cursor-pointer"
            style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Projects
          </button>
          <span
            className="text-[11px] font-mono-code font-bold px-2.5 py-1 rounded-full border"
            style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
          >
            {selectedProject.metrics}
          </span>
        </div>

        <div
          className="rounded-2xl border overflow-hidden"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          {/* Detail Banner Image */}
          <div
            className={`h-44 sm:h-56 relative overflow-hidden ${
              selectedProject.banner ? 'cursor-zoom-in group' : ''
            }`}
            onClick={() => {
              if (selectedProject.banner) setLightboxOpen(true);
            }}
          >
            <ProjectBanner
              banner={selectedProject.banner}
              name={selectedProject.name}
              category={selectedProject.category}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${theme.swatches[0]}ee 0%, transparent 65%)`,
              }}
            />
            {selectedProject.banner && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(true);
                }}
                aria-label="Enlarge project image"
                className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 border border-white/20 text-white font-mono-code text-[10px] hover:bg-black/90 transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3 h-3" aria-hidden="true" />
                <span>Enlarge</span>
              </button>
            )}
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span
                    className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                  >
                    {selectedProject.status}
                  </span>
                  <span className="text-[11px] font-bold text-white/85">
                    {selectedProject.category} • {selectedProject.year}
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                  {selectedProject.name}
                </h1>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <p className="text-xs sm:text-sm font-semibold opacity-80">
              {selectedProject.tagline}
            </p>

            {/* Project Info Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {[
                { label: 'Category', value: selectedProject.category },
                { label: 'Status', value: selectedProject.status },
                { label: 'Year', value: selectedProject.year },
                { label: 'Metrics', value: selectedProject.metrics },
              ].map((info) => (
                <div
                  key={info.label}
                  className="px-3 py-2 rounded-xl"
                  style={{ backgroundColor: 'var(--card-muted)' }}
                >
                  <div className="text-[9px] font-bold uppercase opacity-55">
                    {info.label}
                  </div>
                  <div className="text-[11px] font-extrabold truncate mt-0.5">
                    {info.value}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-wider mb-1.5 opacity-70">
                Overview
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                {selectedProject.summary}
              </p>
            </div>

            {selectedProject.caseStudy && selectedProject.caseStudy.length > 0 ? (
              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider mb-2 opacity-70">
                  Technical Case Study
                </h2>
                <ProjectCaseStudy
                  sections={selectedProject.caseStudy}
                  accentColor={theme.swatches[3]}
                />
              </div>
            ) : (
              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider mb-2 opacity-70">
                  Key Highlights
                </h2>
                <ul className="space-y-1.5">
                  {selectedProject.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-xs flex items-start gap-2 px-3 py-2 rounded-xl"
                      style={{ backgroundColor: 'var(--card-muted)' }}
                    >
                      <span className="font-black" style={{ color: theme.swatches[3] }}>
                        ▸
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-wider mb-2 opacity-70">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono-code font-bold border"
                    style={{
                      backgroundColor: 'var(--card-muted)',
                      borderColor: 'var(--card-border)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2.5 pt-3 border-t"
              style={{ borderColor: 'var(--card-border)' }}
            >
              {selectedProject.reportPdfUrl && (
                <a
                  href={selectedProject.reportPdfUrl}
                  download
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-extrabold hover:brightness-95"
                  style={{
                    backgroundColor: theme.swatches[3],
                    borderColor: 'var(--card-border)',
                    color: theme.swatches[0],
                  }}
                >
                  <Download className="w-3.5 h-3.5" /> Download PDF
                </a>
              )}
              {getProjectExternalLinks(selectedProject).map((link, idx) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-extrabold hover:brightness-95"
                  style={
                    idx === 0
                      ? {
                          backgroundColor: theme.swatches[3],
                          borderColor: 'var(--card-border)',
                          color: theme.swatches[0],
                        }
                      : { backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }
                  }
                >
                  <SocialIcon platform={link.platform} className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              ))}
              {(selectedProject.nda ||
                (!selectedProject.reportPdfUrl &&
                  getProjectExternalLinks(selectedProject).length === 0)) && (
                <span
                  className="inline-flex items-center px-3 py-1.5 rounded-xl border text-[11px] font-mono-code opacity-75"
                  style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
                >
                  Private / NDA
                </span>
              )}
            </div>
          </div>
        </div>
        </div>
        <ImageLightbox
          src={lightboxOpen && selectedProject.banner ? selectedProject.banner : null}
          alt={selectedProject.name}
          title={`${selectedProject.name} — ${selectedProject.category} (${selectedProject.year})`}
          onClose={() => setLightboxOpen(false)}
        />
      </div>
    );
  }

  return (
    <div
      className="h-full overflow-y-auto hypr-scroll p-5"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      <div className="max-w-6xl mx-auto space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-black">Featured Projects</h1>
          <p className="text-xs opacity-70">
            Selected works across web architecture, systems tooling, and cloud engineering.
          </p>
        </div>
        <span className="text-[11px] font-mono-code opacity-65">
          {filtered.length} / {PROJECTS.length} projects
        </span>
      </div>

      {/* Search & Filters */}
      <div className="space-y-2.5">
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl border"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <Search className="w-3.5 h-3.5 opacity-60 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by name, description, or tech stack (e.g. Rust, Go, React)..."
            className="w-full bg-transparent outline-none text-xs placeholder:opacity-55"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-0.5 rounded-full hover:bg-white/10 cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5 opacity-70" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="px-3 py-1 rounded-full border text-[11px] font-extrabold transition cursor-pointer"
                style={{
                  borderColor: 'var(--card-border)',
                  backgroundColor: filter === cat ? theme.swatches[3] : 'var(--app-surface)',
                  color: filter === cat ? theme.swatches[0] : undefined,
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div
              className="inline-flex items-center gap-1 p-0.5 rounded-full border"
              style={{ borderColor: 'var(--card-border)', backgroundColor: 'var(--app-surface)' }}
            >
              {PROJECT_VISIBILITY_FILTERS.map((vis) => (
                <button
                  key={vis}
                  onClick={() => setVisibilityFilter(vis)}
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-bold transition cursor-pointer"
                  style={{
                    backgroundColor:
                      visibilityFilter === vis
                        ? vis === 'NDA'
                          ? '#451a03'
                          : theme.swatches[3]
                        : 'transparent',
                    color:
                      visibilityFilter === vis
                        ? vis === 'NDA'
                          ? '#fde68a'
                          : theme.swatches[0]
                        : undefined,
                  }}
                >
                  {vis}
                </button>
              ))}
            </div>

            {statuses.map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className="px-2.5 py-1 rounded-full text-[10px] font-bold transition cursor-pointer"
                style={{
                  backgroundColor: statusFilter === st ? theme.swatches[2] : 'var(--card-muted)',
                  color: statusFilter === st ? '#fff' : undefined,
                }}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          className="rounded-2xl border p-8 text-center space-y-2"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <p className="text-xs font-bold opacity-80">No projects match your current filter.</p>
          <button
            onClick={() => {
              setFilter('All');
              setStatusFilter('All');
              setSearchQuery('');
            }}
            className="px-3 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer"
            style={{
              backgroundColor: theme.swatches[3],
              borderColor: 'var(--card-border)',
              color: theme.swatches[0],
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className={`grid gap-4 ${
            isMaximized
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {filtered.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
              style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
            >
              {/* Project Banner Image + Overlay */}
              <div>
                <div className="h-36 relative overflow-hidden">
                  <ProjectBanner
                    banner={project.banner}
                    name={project.name}
                    category={project.category}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, ${theme.swatches[0]}dd 0%, transparent 65%)`,
                    }}
                  />
                  <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-sm"
                      style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                    >
                      {project.status}
                    </span>
                    <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-full bg-black/55 text-white backdrop-blur-sm">
                      {project.metrics}
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-white/90">
                      {project.category} • {project.year}
                    </span>
                    <span className="text-[10px] font-bold text-white opacity-0 group-hover:opacity-100 transition">
                      Details →
                    </span>
                  </div>
                </div>

                <div className="p-4 pb-2">
                  <h2 className="text-base font-black tracking-tight group-hover:underline decoration-2 underline-offset-2">
                    {project.name}
                  </h2>
                  <p className="text-xs font-semibold opacity-75 mt-0.5 mb-2">
                    {project.tagline}
                  </p>
                  <p className="text-xs leading-relaxed opacity-85 line-clamp-2">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-2">
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono-code font-bold"
                      style={{ backgroundColor: 'var(--card-muted)' }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono-code font-bold opacity-65"
                      style={{ backgroundColor: 'var(--card-muted)' }}
                    >
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>
                <div
                  className="flex items-center gap-2 pt-2.5 border-t"
                  style={{ borderColor: 'var(--card-border)' }}
                >
                  {project.reportPdfUrl && (
                    <a
                      href={project.reportPdfUrl}
                      download
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-[11px] font-extrabold transition hover:brightness-95"
                      style={{
                        backgroundColor: theme.swatches[3],
                        color: theme.swatches[0],
                      }}
                    >
                      <Download className="w-3.5 h-3.5" /> PDF
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-[11px] font-extrabold transition hover:brightness-95"
                      style={{ backgroundColor: 'var(--card-muted)' }}
                    >
                      <GitBranch className="w-3.5 h-3.5" /> Source
                    </a>
                  )}
                  {project.liveUrl && project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-[11px] font-extrabold transition hover:brightness-95"
                      style={{
                        backgroundColor: theme.swatches[3],
                        color: theme.swatches[0],
                      }}
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                    </a>
                  )}
                  {(project.nda ||
                    (!project.reportPdfUrl &&
                      !project.repoUrl &&
                      (!project.liveUrl || project.liveUrl === '#'))) && (
                    <span
                      className="flex-1 text-center py-1.5 rounded-xl text-[10px] font-mono-code opacity-65"
                      style={{ backgroundColor: 'var(--card-muted)' }}
                    >
                      Private / NDA
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
};

/* ---------------- RESUME APP ---------------- */
export const ResumeApp: React.FC<{ theme: ThemePalette }> = ({ theme }) => {
  return (
    <div
      className="h-full overflow-y-auto hypr-scroll p-5"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      <div className="max-w-4xl mx-auto space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-black">Curriculum Vitae — Deryana Ma&apos;ruf</h1>
          <p className="text-xs opacity-70">
            {PROFILE.role} &bull; {PROFILE.location} &bull; {PROFILE.email}
          </p>
        </div>
        <a
          href="/CV_Deryana_Maruf.pdf"
          download="CV_Deryana_Maruf.pdf"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer hover:brightness-95"
          style={{
            backgroundColor: theme.swatches[3],
            borderColor: 'var(--card-border)',
            color: theme.swatches[0],
          }}
        >
          <Download className="w-3.5 h-3.5" /> Download PDF
        </a>
      </div>

      {/* Summary & Core Stack Overview */}
      <div
        className="rounded-2xl border p-4 space-y-3"
        style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
      >
        <p className="text-xs leading-relaxed opacity-85">
          Backend, DevOps &amp; AI Systems Engineer specializing in high-throughput Go &amp; Java
          microservices, Laravel full-stack systems, Kubernetes/Docker infrastructure, and local
          LLM pipelines.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
          {CAPABILITY_GROUPS.map((group) => (
            <div
              key={group.title}
              className="p-3 rounded-xl border space-y-1.5"
              style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
            >
              <div className="text-[11px] font-extrabold">{group.title}</div>
              <div className="text-[11px] opacity-80 leading-relaxed">
                {group.skills.map((s) => s.name).join(' • ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience & R&D Timeline (1:1 with Portfolio Experience) */}
      <div className="space-y-3">
        <h2 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
          <Briefcase className="w-3.5 h-3.5" /> Experience &amp; R&amp;D
        </h2>
        <div className="relative pl-5 space-y-3">
          <div
            className="absolute left-[6px] top-3 bottom-3 w-px opacity-25"
            style={{ backgroundColor: 'var(--card-text)' }}
            aria-hidden="true"
          />
          {EXPERIENCE_TIMELINE.map((item) => (
            <div key={item.role + item.period} className="relative">
              {item.active ? (
                <span className="absolute -left-[20px] top-5 z-10 flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
              ) : (
                <span
                  className="absolute -left-[20px] top-5 z-10 w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: theme.swatches[3] }}
                  aria-hidden="true"
                />
              )}
              <div
                className="rounded-2xl border p-4 space-y-2.5"
                style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="font-mono-code text-[11px] font-semibold"
                    style={{ color: theme.swatches[3] }}
                  >
                    {item.period}
                  </span>
                  <span
                    className={`text-[10px] font-mono-code font-bold px-2.5 py-0.5 rounded-full border ${
                      item.active ? 'border-emerald-500/35 text-emerald-400 bg-emerald-500/10' : ''
                    }`}
                    style={
                      item.active
                        ? undefined
                        : { backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }
                    }
                  >
                    {item.badge}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-black">{item.role}</h3>
                  {item.org && (
                    <span
                      className="font-mono-code text-[10px] px-2 py-0.5 rounded-full border opacity-80"
                      style={{
                        backgroundColor: 'var(--card-muted)',
                        borderColor: 'var(--card-border)',
                      }}
                    >
                      @ {item.org}
                    </span>
                  )}
                </div>

                <p className="text-xs opacity-85 leading-relaxed">{item.summary}</p>

                {item.bullets.length > 0 && (
                  <ul className="space-y-1">
                    {item.bullets.map((b) => (
                      <li key={b} className="text-xs flex items-start gap-1.5 opacity-85">
                        <ChevronRight
                          className="w-3.5 h-3.5 mt-0.5 shrink-0"
                          style={{ color: theme.swatches[3] }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.stack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md font-mono-code text-[10px] border opacity-80"
                        style={{
                          backgroundColor: 'var(--card-muted)',
                          borderColor: 'var(--card-border)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications & Achievements */}
      <div
        className="rounded-2xl border p-4 space-y-2.5"
        style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
      >
        <h2 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
          Certifications &amp; Achievements
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.credentialId}
              className="p-3 rounded-xl border space-y-1"
              style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
            >
              <div className="text-xs font-extrabold leading-snug">{cert.title}</div>
              <div className="text-[11px] opacity-75">
                {cert.issuer} &bull; {cert.period}
              </div>
              <div className="font-mono-code text-[10px] opacity-65">
                ID: {cert.credentialId}
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
};

/* ---------------- CONTACT APP ---------------- */
export const ContactApp: React.FC<{ theme: ThemePalette }> = ({ theme }) => {
  const [copied, setCopied] = useState(false);

  const channels = [
    { label: 'GitHub' as const, handle: '@deriana', href: `https://${PROFILE.github}` },
    { label: 'LinkedIn' as const, handle: 'Deryana Maruf', href: `https://${PROFILE.linkedin}` },
    { label: 'Instagram' as const, handle: '@hi_deri_', href: `https://${PROFILE.instagram}` },
    { label: 'Hugging Face' as const, handle: '@deryana', href: `https://${PROFILE.huggingface}` },
  ];

  return (
    <div
      className="h-full overflow-y-auto hypr-scroll p-6 flex items-center justify-center"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      <div
        className="max-w-xl w-full rounded-3xl border p-7 sm:p-9 text-center flex flex-col items-center gap-4"
        style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono-code text-[11px]"
          style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>Indonesia • WIB</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Let&apos;s Build Something Meaningful.
        </h1>

        <p className="text-xs sm:text-sm opacity-75 leading-relaxed max-w-md">
          I&apos;m interested in engineering challenges, backend systems, developer infrastructure,
          and opportunities to build useful technology.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold transition hover:brightness-110 active:scale-95"
            style={{
              backgroundColor: theme.swatches[3],
              color: theme.swatches[0],
            }}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </a>

          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(PROFILE.email);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-mono-code font-medium hover:brightness-110 cursor-pointer"
            style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
            title="Copy email address"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied ✓</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 opacity-75" />
                <span>{PROFILE.email}</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {channels.map((ch) => (
            <a
              key={ch.label}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              title={ch.handle}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-medium transition hover:-translate-y-0.5 hover:brightness-110"
              style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
            >
              <SocialIcon platform={ch.label} />
              <span>{ch.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
