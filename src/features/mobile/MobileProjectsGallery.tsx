import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Grid2X2,
  Rows3,
  Sparkles,
  ZoomIn,
} from 'lucide-react';
import {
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
import { SocialIcon } from '../../shared/components/BrandIcon';
import { ImageLightbox } from '../../shared/components/ImageLightbox';
import { ProjectBanner } from '../../shared/components/ProjectBanner';
import type { ThemePalette } from '../../data/themes';

interface MobileProjectsGalleryProps {
  theme: ThemePalette;
}

const CATEGORIES = PROJECT_FILTER_CATEGORIES;

export const MobileProjectsGallery: React.FC<MobileProjectsGalleryProps> = ({ theme }) => {
  const [category, setCategory] = useState<ProjectFilterCategory>('All');
  const [visibility, setVisibility] = useState<ProjectVisibilityFilter>('All');
  const [layout, setLayout] = useState<'grid' | 'feed'>('grid');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return PROJECTS.filter(
      (p) => matchesProjectCategory(p, category) && matchesProjectVisibility(p, visibility)
    );
  }, [category, visibility]);

  const selectedIndex = selectedId
    ? filtered.findIndex((p) => p.id === selectedId)
    : -1;
  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? filtered[selectedIndex] : null;

  if (selectedProject) {
    const hasPrev = selectedIndex > 0;
    const hasNext = selectedIndex < filtered.length - 1;

    return (
      <>
      <div
        className="h-full flex flex-col hypr-window-enter"
        style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
      >
        {/* Gallery Viewer Top Bar */}
        <div
          className="px-3 py-2 flex items-center justify-between border-b shrink-0"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: 'var(--card-border)',
          }}
        >
          <button
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold active:scale-95 transition"
            style={{ backgroundColor: 'var(--card-muted)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Gallery
          </button>

          <span className="text-[11px] font-mono-code font-bold opacity-70">
            {selectedIndex + 1} / {filtered.length}
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => hasPrev && setSelectedId(filtered[selectedIndex - 1].id)}
              disabled={!hasPrev}
              className="p-1.5 rounded-full disabled:opacity-30 active:scale-95 transition"
              style={{ backgroundColor: 'var(--card-muted)' }}
              title="Previous project"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => hasNext && setSelectedId(filtered[selectedIndex + 1].id)}
              disabled={!hasNext}
              className="p-1.5 rounded-full disabled:opacity-30 active:scale-95 transition"
              style={{ backgroundColor: 'var(--card-muted)' }}
              title="Next project"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Photo + Info Sheet */}
        <div className="flex-1 overflow-y-auto hypr-scroll">
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden bg-black/30 ${
              selectedProject.banner ? 'cursor-zoom-in' : ''
            }`}
            onClick={() => {
              if (selectedProject.banner) setLightboxOpen(true);
            }}
          >
            <ProjectBanner
              banner={selectedProject.banner}
              name={selectedProject.name}
              category={selectedProject.category}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${theme.swatches[0]}ee 0%, transparent 60%)`,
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
                className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/75 border border-white/20 text-white font-mono-code text-[10px]"
              >
                <ZoomIn className="w-3 h-3" aria-hidden="true" />
                <span>Enlarge</span>
              </button>
            )}
            <div className="absolute bottom-3 left-3.5 right-3.5">
              <div className="flex items-center gap-1.5 mb-1">
                <span
                  className="text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                >
                  {selectedProject.status}
                </span>
                {selectedProject.nda && (
                  <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-full bg-amber-950/90 border border-amber-400/50 text-amber-200">
                    NDA
                  </span>
                )}
                <span className="text-[10px] font-bold text-white/85">
                  {selectedProject.category} • {selectedProject.year}
                </span>
              </div>
              <h2 className="text-lg font-black text-white leading-tight">
                {selectedProject.name}
              </h2>
            </div>
          </div>

          <div className="p-4 space-y-4">
            <p className="text-xs font-semibold opacity-85 leading-relaxed">
              {selectedProject.tagline}
            </p>

            {/* Quick Info Pills */}
            <div className="grid grid-cols-2 gap-2">
              <div
                className="px-3 py-2 rounded-2xl"
                style={{ backgroundColor: 'var(--app-surface)' }}
              >
                <div className="text-[9px] uppercase font-bold opacity-55">Metrics</div>
                <div className="text-[11px] font-extrabold truncate mt-0.5">
                  {selectedProject.metrics}
                </div>
              </div>
              <div
                className="px-3 py-2 rounded-2xl"
                style={{ backgroundColor: 'var(--app-surface)' }}
              >
                <div className="text-[9px] uppercase font-bold opacity-55">Released</div>
                <div className="text-[11px] font-extrabold mt-0.5">
                  {selectedProject.year} • {selectedProject.status}
                </div>
              </div>
            </div>

            <div
              className="p-3.5 rounded-2xl border space-y-1.5"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--card-border)',
              }}
            >
              <h3 className="text-[10px] font-extrabold uppercase tracking-wider opacity-60">
                Overview
              </h3>
              <p className="text-xs leading-relaxed opacity-90">{selectedProject.summary}</p>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-[10px] font-extrabold uppercase tracking-wider opacity-60 px-1">
                Highlights
              </h3>
              {selectedProject.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-2 px-3 py-2.5 rounded-2xl text-xs"
                  style={{ backgroundColor: 'var(--app-surface)' }}
                >
                  <Sparkles
                    className="w-3.5 h-3.5 shrink-0 mt-0.5"
                    style={{ color: theme.swatches[3] }}
                  />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <h3 className="text-[10px] font-extrabold uppercase tracking-wider opacity-60 px-1">
                Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono-code font-bold border"
                    style={{
                      backgroundColor: 'var(--app-surface)',
                      borderColor: 'var(--card-border)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1 pb-4">
              {selectedProject.reportPdfUrl && (
                <a
                  href={selectedProject.reportPdfUrl}
                  download
                  className="flex-1 min-w-[130px] py-2.5 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95 transition"
                  style={{
                    backgroundColor: theme.swatches[3],
                    color: theme.swatches[0],
                  }}
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Download PDF
                </a>
              )}
              {getProjectExternalLinks(selectedProject).map((link, idx) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[130px] py-2.5 rounded-2xl border text-xs font-extrabold flex items-center justify-center gap-1.5 active:scale-95 transition"
                  style={
                    idx === 0
                      ? {
                          backgroundColor: theme.swatches[3],
                          borderColor: theme.swatches[3],
                          color: theme.swatches[0],
                        }
                      : {
                          backgroundColor: 'var(--app-surface)',
                          borderColor: 'var(--card-border)',
                        }
                  }
                >
                  <SocialIcon platform={link.platform} className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              ))}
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
      </>
    );
  }

  return (
    <div
      className="h-full flex flex-col"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      {/* Gallery Header: Category Pills + Layout Switch */}
      <div className="px-3 pt-3 pb-2 space-y-2 shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-black leading-tight">Project Gallery</h2>
            <p className="text-[10px] opacity-60 font-bold">
              {filtered.length} {filtered.length === 1 ? 'album' : 'albums'} • Tap to inspect
            </p>
          </div>
          <div
            className="flex items-center gap-1 p-1 rounded-full border"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--card-border)',
            }}
          >
            <button
              onClick={() => setLayout('grid')}
              className="p-1.5 rounded-full transition"
              style={
                layout === 'grid'
                  ? { backgroundColor: theme.swatches[3], color: theme.swatches[0] }
                  : undefined
              }
              title="Gallery Grid"
            >
              <Grid2X2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLayout('feed')}
              className="p-1.5 rounded-full transition"
              style={
                layout === 'feed'
                  ? { backgroundColor: theme.swatches[3], color: theme.swatches[0] }
                  : undefined
              }
              title="Album Cards"
            >
              <Rows3 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className="px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 transition active:scale-95"
                style={{
                  backgroundColor: active ? theme.swatches[3] : 'var(--app-surface)',
                  color: active ? theme.swatches[0] : 'var(--card-text)',
                  border: `1px solid ${active ? theme.swatches[3] : 'var(--card-border)'}`,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          {PROJECT_VISIBILITY_FILTERS.map((vis) => {
            const active = visibility === vis;
            return (
              <button
                key={vis}
                onClick={() => setVisibility(vis)}
                className="px-2.5 py-1 rounded-full text-[10px] font-bold transition active:scale-95"
                style={{
                  backgroundColor: active
                    ? vis === 'NDA'
                      ? '#451a03'
                      : theme.swatches[2]
                    : 'var(--app-surface)',
                  color: active ? (vis === 'NDA' ? '#fde68a' : '#fff') : 'var(--card-text)',
                  border: `1px solid ${
                    active ? (vis === 'NDA' ? '#f59e0b80' : theme.swatches[2]) : 'var(--card-border)'
                  }`,
                }}
              >
                {vis}
              </button>
            );
          })}
        </div>
      </div>

      {/* Photo Grid / Album Feed */}
      <div className="flex-1 overflow-y-auto hypr-scroll px-3 pb-6">
        {layout === 'grid' ? (
          <div className="grid grid-cols-2 gap-2.5">
            {filtered.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedId(project.id)}
                className="group relative aspect-[4/4.2] rounded-2xl overflow-hidden border text-left active:scale-[0.97] transition shadow-sm"
                style={{ borderColor: 'var(--card-border)' }}
              >
                <ProjectBanner
                  banner={project.banner}
                  name={project.name}
                  category={project.category}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  compact
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to top, ${theme.swatches[0]}f0 0%, ${theme.swatches[0]}44 50%, transparent 100%)`,
                  }}
                />
                <span
                  className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-extrabold backdrop-blur-md"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${theme.swatches[0]} 75%, transparent)`,
                    color: theme.swatches[3],
                  }}
                >
                  {project.year}
                </span>
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <p className="text-xs font-black text-white leading-tight line-clamp-2">
                    {project.name}
                  </p>
                  <p className="text-[10px] text-white/75 truncate mt-0.5">
                    {project.category}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedId(project.id)}
                className="w-full rounded-2xl overflow-hidden border text-left active:scale-[0.99] transition"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: 'var(--card-border)',
                }}
              >
                <div className="relative h-36 overflow-hidden">
                  <ProjectBanner
                    banner={project.banner}
                    name={project.name}
                    category={project.category}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, ${theme.swatches[0]}e6 0%, transparent 65%)`,
                    }}
                  />
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                    {project.nda && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono-code font-bold bg-amber-950/90 border border-amber-400/50 text-amber-200">
                        NDA
                      </span>
                    )}
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold"
                      style={{ backgroundColor: theme.swatches[3], color: theme.swatches[0] }}
                    >
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <h3 className="text-sm font-black text-white truncate">{project.name}</h3>
                    <p className="text-[10px] text-white/80 truncate">{project.tagline}</p>
                  </div>
                </div>
                <div className="px-3 py-2.5 flex items-center justify-between gap-2 text-[10px] font-bold opacity-75">
                  <span>{project.stack.slice(0, 3).join(' • ')}</span>
                  <span className="font-mono-code shrink-0">{project.year}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
