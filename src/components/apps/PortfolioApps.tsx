import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Box,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Mail,
  MapPin,
  Palette,
  Search,
  Send,
  Server,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import avatarImg from '../../assets/avatar.jpg';
import profileBanner from '../../assets/profile-banner.jpg';
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
} from '../../data/portfolio';
import type { ThemePalette } from '../../data/themes';
import type { AppId } from '../../types/window';

const SKILL_ICON_MAP: Record<string, React.ReactNode> = {
  'React / Next.js': <Layers className="w-3.5 h-3.5" />,
  TypeScript: <FileCode2 className="w-3.5 h-3.5" />,
  'Tailwind CSS / Motion': <Palette className="w-3.5 h-3.5" />,
  'WebGL / Canvas': <Sparkles className="w-3.5 h-3.5" />,
  'Node.js / NestJS': <Server className="w-3.5 h-3.5" />,
  'Go (Golang)': <Cpu className="w-3.5 h-3.5" />,
  Rust: <Code2 className="w-3.5 h-3.5" />,
  'PostgreSQL / Redis': <Database className="w-3.5 h-3.5" />,
  'Arch / CachyOS & Hyprland': <Terminal className="w-3.5 h-3.5" />,
  'Docker & Kubernetes': <Box className="w-3.5 h-3.5" />,
  'Keycloak / OAuth2 / OIDC': <KeyRound className="w-3.5 h-3.5" />,
  'Neovim / Fish / Git': <GitBranch className="w-3.5 h-3.5" />,
};

/* ---------------- ABOUT APP ---------------- */
export const AboutApp: React.FC<{
  theme: ThemePalette;
  onOpenApp: (appId: AppId) => void;
}> = ({ theme, onOpenApp }) => {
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
          <img
            src={profileBanner}
            alt="Profile banner"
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
                <img
                  src={avatarImg}
                  alt={PROFILE.fullName}
                  className="w-20 h-20 rounded-2xl border-[3px] object-cover shadow-xl"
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
                { label: 'GitHub', href: `https://${PROFILE.github}` },
                { label: 'Instagram', href: `https://${PROFILE.instagram}` },
                { label: 'LinkedIn', href: `https://${PROFILE.linkedin}` },
                { label: 'Hugging Face', href: `https://${PROFILE.huggingface}` },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-bold transition hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--card-muted)',
                    borderColor: 'var(--card-border)',
                  }}
                >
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
          </div>
        </div>
      </div>

      {/* Tech Stack List with Icons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border p-4"
            style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
          >
            <h3 className="text-xs font-extrabold uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" style={{ color: theme.swatches[3] }} /> {group.category}
            </h3>
            <ul className="space-y-2">
              {group.items.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl"
                  style={{ backgroundColor: 'var(--card-muted)' }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${theme.swatches[3]} 20%, transparent)`,
                        color: theme.swatches[3],
                      }}
                    >
                      {SKILL_ICON_MAP[skill.name] || <Code2 className="w-3.5 h-3.5" />}
                    </span>
                    <span className="text-xs font-bold truncate">{skill.name}</span>
                  </div>
                  <span className="text-[10px] font-mono-code opacity-65 shrink-0">
                    {skill.note}
                  </span>
                </li>
              ))}
            </ul>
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
  const [filter, setFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = ['All', 'Web & UI', 'Backend & Cloud', 'Systems & CLI'];
  const statuses = ['All', 'Featured', 'Production', 'Open Source'];

  const q = searchQuery.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const matchCategory = filter === 'All' || p.category === filter;
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q));
    return matchCategory && matchStatus && matchSearch;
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
          <div className="h-44 sm:h-56 relative overflow-hidden">
            <img
              src={selectedProject.banner}
              alt={selectedProject.name}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${theme.swatches[0]}ee 0%, transparent 65%)`,
              }}
            />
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
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-extrabold hover:brightness-95"
                style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
              >
                <GitBranch className="w-3.5 h-3.5" /> View Source
              </a>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-extrabold hover:brightness-95"
                style={{
                  backgroundColor: theme.swatches[3],
                  borderColor: 'var(--card-border)',
                  color: theme.swatches[0],
                }}
              >
                <ExternalLink className="w-3.5 h-3.5" /> Live Demo
              </a>
            </div>
          </div>
        </div>
        </div>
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

          <div className="flex flex-wrap gap-1">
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
                  <img
                    src={project.banner}
                    alt={project.name}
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
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-[11px] font-extrabold transition hover:brightness-95"
                    style={{ backgroundColor: 'var(--card-muted)' }}
                  >
                    <GitBranch className="w-3.5 h-3.5" /> Source
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-[11px] font-extrabold transition hover:brightness-95"
                    style={{
                      backgroundColor: theme.swatches[3],
                      color: theme.swatches[0],
                    }}
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                  </a>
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
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-black">Curriculum Vitae — {PROFILE.fullName}</h1>
          <p className="text-xs opacity-70">{PROFILE.role} • {PROFILE.location}</p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer hover:brightness-95"
          style={{
            backgroundColor: theme.swatches[3],
            borderColor: 'var(--card-border)',
            color: theme.swatches[0],
          }}
        >
          <Download className="w-3.5 h-3.5" /> Print / PDF
        </button>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-3">
        <h2 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
          <Briefcase className="w-3.5 h-3.5" /> Work Experience
        </h2>
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.role + exp.company}
            className="rounded-2xl border p-4"
            style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-1">
              <h3 className="text-sm font-black">{exp.role}</h3>
              <span
                className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-full border"
                style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
              >
                {exp.period}
              </span>
            </div>
            <p className="text-xs font-bold opacity-75 mb-2">
              {exp.company} • {exp.location}
            </p>
            <p className="text-xs opacity-85 mb-2">{exp.summary}</p>
            <ul className="space-y-1">
              {exp.achievements.map((a) => (
                <li key={a} className="text-xs flex items-start gap-1.5">
                  <span style={{ color: theme.swatches[3] }}>•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div
        className="rounded-2xl border p-4"
        style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
      >
        <h2 className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
          <Award className="w-3.5 h-3.5" /> Certifications &amp; Education
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div
            className="p-2.5 rounded-xl border"
            style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
          >
            <div className="font-extrabold">Certified Kubernetes Administrator (CKA)</div>
            <div className="opacity-70 text-[11px]">CNCF • 2025</div>
          </div>
          <div
            className="p-2.5 rounded-xl border"
            style={{ backgroundColor: 'var(--card-muted)', borderColor: 'var(--card-border)' }}
          >
            <div className="font-extrabold">AWS Solutions Architect – Associate</div>
            <div className="opacity-70 text-[11px]">Amazon Web Services • 2024</div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

/* ---------------- CONTACT APP ---------------- */
export const ContactApp: React.FC<{ theme: ThemePalette }> = ({ theme }) => {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => {
      setForm({ name: '', email: '', message: '' });
    }, 400);
  };

  return (
    <div
      className="h-full overflow-y-auto hypr-scroll p-5"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h1 className="text-lg font-black">Let&apos;s Collaborate</h1>
        <p className="text-xs opacity-75">
          Open to full-stack projects, systems architecture consulting, or engineering roles.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <button
          onClick={() => {
            navigator.clipboard?.writeText(PROFILE.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="flex items-center justify-between p-3 rounded-xl border hover:brightness-95 cursor-pointer"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <span className="flex items-center gap-2 font-bold truncate">
            <Mail className="w-4 h-4 shrink-0" /> {PROFILE.email}
          </span>
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 opacity-60" />}
        </button>

        <a
          href={`https://${PROFILE.github}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 p-3 rounded-xl border font-bold hover:brightness-95"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <GitBranch className="w-4 h-4 shrink-0" /> GitHub
        </a>

        <a
          href={`https://${PROFILE.linkedin}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 p-3 rounded-xl border font-bold hover:brightness-95"
          style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
        >
          <Globe className="w-4 h-4 shrink-0" /> LinkedIn
        </a>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border p-4 space-y-3"
        style={{ backgroundColor: 'var(--app-surface)', borderColor: 'var(--card-border)' }}
      >
        {sent ? (
          <div className="py-6 text-center space-y-2">
            <div
              className="w-10 h-10 rounded-full mx-auto flex items-center justify-center border"
              style={{
                backgroundColor: theme.swatches[3],
                borderColor: 'var(--card-border)',
                color: theme.swatches[0],
              }}
            >
              <Check className="w-5 h-5" />
            </div>
            <p className="font-extrabold text-sm">Message Sent (Demo Preview)!</p>
            <p className="text-xs opacity-75">
              Thanks for reaching out to {PROFILE.name}.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="px-3 py-1 rounded-xl border text-xs font-bold cursor-pointer"
              style={{ borderColor: 'var(--card-border)' }}
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-extrabold mb-1">Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full px-3 py-2 rounded-xl border text-xs outline-none bg-transparent"
                  style={{ borderColor: 'var(--card-border)' }}
                />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold mb-1">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@domain.com"
                  className="w-full px-3 py-2 rounded-xl border text-xs outline-none bg-transparent"
                  style={{ borderColor: 'var(--card-border)' }}
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-extrabold mb-1">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the project or collaboration you'd like to build..."
                className="w-full px-3 py-2 rounded-xl border text-xs outline-none resize-none bg-transparent"
                style={{ borderColor: 'var(--card-border)' }}
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-extrabold hover:brightness-95 cursor-pointer"
              style={{
                backgroundColor: theme.swatches[3],
                borderColor: 'var(--card-border)',
                color: theme.swatches[0],
              }}
            >
              <Send className="w-3.5 h-3.5" /> Send Message
            </button>
          </>
        )}
      </form>
      </div>
    </div>
  );
};
