import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  FileCode2,
  FileText,
  Folder,
  Home,
  LayoutGrid,
  List,
  Search,
  X,
} from 'lucide-react';
import { VIRTUAL_FS, type VfsNode } from '../../data/portfolio';
import type { ThemePalette } from '../../data/themes';
import type { AppId } from '../../types/window';

interface MobileFilesAppProps {
  theme: ThemePalette;
  onOpenApp: (appId: AppId) => void;
}

function getNodeAt(path: string[]): VfsNode {
  let curr: VfsNode = VIRTUAL_FS;
  for (const segment of path) {
    const next = curr.children?.find((c) => c.name === segment && c.type === 'dir');
    if (!next) break;
    curr = next;
  }
  return curr;
}

const QUICK_PLACES: { label: string; target: string[] }[] = [
  { label: 'Home', target: [] },
  { label: 'Projects', target: ['Projects'] },
  { label: 'Skills', target: ['Skills'] },
  { label: 'Experience', target: ['Experience'] },
  { label: 'Certificates', target: ['Certificates'] },
  { label: '.config/hypr', target: ['.config', 'hypr'] },
];

export const MobileFilesApp: React.FC<MobileFilesAppProps> = ({ theme, onOpenApp }) => {
  const [path, setPath] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [previewFile, setPreviewFile] = useState<VfsNode | null>(null);
  const [copied, setCopied] = useState(false);

  const currentDir = getNodeAt(path);
  const items = useMemo(() => {
    const children = currentDir.children || [];
    const q = search.trim().toLowerCase();
    if (!q) return children;
    return children.filter((item) => item.name.toLowerCase().includes(q));
  }, [currentDir, search]);

  const handleTapItem = (item: VfsNode) => {
    if (item.type === 'dir') {
      setPath((p) => [...p, item.name]);
      setSearch('');
    } else {
      setPreviewFile(item);
      setCopied(false);
    }
  };

  const handleCopyContent = () => {
    if (!previewFile?.content) return;
    navigator.clipboard?.writeText(previewFile.content).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className="h-full flex flex-col relative"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      {/* Search + View Toggle */}
      <div className="px-3 pt-3 pb-2 space-y-2.5 shrink-0">
        <div className="flex items-center gap-2">
          <div
            className="flex-1 flex items-center gap-2 px-3 py-2 rounded-2xl border"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--card-border)',
            }}
          >
            <Search className="w-4 h-4 opacity-55 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search in ${path[path.length - 1] || 'Home'}...`}
              className="w-full bg-transparent outline-none text-xs placeholder:opacity-55"
            />
            {search && (
              <button onClick={() => setSearch('')} className="opacity-60">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            onClick={() => setViewMode((m) => (m === 'list' ? 'grid' : 'list'))}
            className="p-2.5 rounded-2xl border shrink-0 active:scale-95 transition"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--card-border)',
            }}
            title="Toggle view"
          >
            {viewMode === 'list' ? (
              <LayoutGrid className="w-4 h-4" />
            ) : (
              <List className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Quick Places Horizontal Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {QUICK_PLACES.map((place) => {
            const active = path.join('/') === place.target.join('/');
            return (
              <button
                key={place.label}
                onClick={() => {
                  setPath(place.target);
                  setSearch('');
                }}
                className="px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 transition active:scale-95"
                style={{
                  backgroundColor: active ? theme.swatches[3] : 'var(--app-surface)',
                  color: active ? theme.swatches[0] : 'var(--card-text)',
                  border: `1px solid ${active ? theme.swatches[3] : 'var(--card-border)'}`,
                }}
              >
                {place.label}
              </button>
            );
          })}
        </div>

        {/* Breadcrumb Bar */}
        {path.length > 0 && (
          <div className="flex items-center gap-1.5 text-[11px] font-bold">
            <button
              onClick={() => setPath((p) => p.slice(0, -1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full active:scale-95 transition"
              style={{ backgroundColor: 'var(--card-muted)' }}
            >
              <ArrowLeft className="w-3 h-3" /> Back
            </button>
            <div className="flex items-center gap-1 overflow-x-auto opacity-75 font-mono-code">
              <button onClick={() => setPath([])} className="hover:underline">
                <Home className="w-3 h-3 inline" />
              </button>
              {path.map((seg, i) => (
                <React.Fragment key={seg + i}>
                  <ChevronRight className="w-3 h-3 opacity-50 shrink-0" />
                  <button
                    onClick={() => setPath(path.slice(0, i + 1))}
                    className="whitespace-nowrap hover:underline"
                  >
                    {seg}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* File List / Grid */}
      <div className="flex-1 overflow-y-auto hypr-scroll px-3 pb-6">
        {items.length === 0 ? (
          <div className="h-44 flex flex-col items-center justify-center text-center opacity-60 gap-1.5">
            <Folder className="w-8 h-8 opacity-50" />
            <p className="text-xs font-bold">Empty folder</p>
          </div>
        ) : viewMode === 'list' ? (
          <div
            className="rounded-2xl border overflow-hidden divide-y"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--card-border)',
            }}
          >
            {items.map((item) => {
              const isCode = item.name.endsWith('.conf') || item.name.endsWith('.json');
              return (
                <button
                  key={item.name}
                  onClick={() => handleTapItem(item)}
                  className="w-full flex items-center justify-between gap-3 px-3.5 py-3 text-left active:bg-white/5 transition"
                  style={{ borderColor: 'var(--card-border)' }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor:
                          item.type === 'dir'
                            ? `color-mix(in srgb, ${theme.swatches[3]} 20%, transparent)`
                            : 'var(--card-muted)',
                        color: item.type === 'dir' ? theme.swatches[3] : 'var(--card-text)',
                      }}
                    >
                      {item.type === 'dir' ? (
                        <Folder className="w-5 h-5" fill={theme.swatches[3]} />
                      ) : isCode ? (
                        <FileCode2 className="w-5 h-5" />
                      ) : (
                        <FileText className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold truncate">{item.name}</p>
                      <p className="text-[10px] opacity-60 font-mono-code mt-0.5">
                        {item.type === 'dir'
                          ? `${item.children?.length || 0} items`
                          : `${item.size || '1 KB'} • ${item.modified || 'Today'}`}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-40 shrink-0" />
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2.5">
            {items.map((item) => {
              const isCode = item.name.endsWith('.conf') || item.name.endsWith('.json');
              return (
                <button
                  key={item.name}
                  onClick={() => handleTapItem(item)}
                  className="flex flex-col items-center text-center p-3 rounded-2xl border active:scale-95 transition"
                  style={{
                    backgroundColor: 'var(--app-surface)',
                    borderColor: 'var(--card-border)',
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-2"
                    style={{
                      backgroundColor:
                        item.type === 'dir'
                          ? `color-mix(in srgb, ${theme.swatches[3]} 18%, transparent)`
                          : 'var(--card-muted)',
                      color: item.type === 'dir' ? theme.swatches[3] : 'var(--card-text)',
                    }}
                  >
                    {item.type === 'dir' ? (
                      <Folder className="w-6 h-6" fill={theme.swatches[3]} />
                    ) : isCode ? (
                      <FileCode2 className="w-6 h-6" />
                    ) : (
                      <FileText className="w-6 h-6" />
                    )}
                  </div>
                  <span className="text-[11px] font-bold line-clamp-2 break-all leading-tight">
                    {item.name}
                  </span>
                  <span className="text-[9px] opacity-55 mt-0.5">
                    {item.type === 'dir' ? `${item.children?.length || 0} items` : item.size}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Mobile File Preview Sheet */}
      {previewFile && (
        <div
          className="absolute inset-0 z-20 flex flex-col justify-end bg-black/55 backdrop-blur-xs"
          onClick={() => setPreviewFile(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="rounded-t-3xl border-t p-4 max-h-[82%] flex flex-col gap-3 hypr-window-enter"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--card-border)',
            }}
          >
            <div className="w-10 h-1 rounded-full mx-auto opacity-30 bg-current shrink-0" />
            <div className="flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <h3 className="text-sm font-black truncate">{previewFile.name}</h3>
                <p className="text-[10px] opacity-60 font-mono-code">
                  {previewFile.size || '1 KB'} • {previewFile.modified || 'Modified'}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={handleCopyContent}
                  className="p-2 rounded-full"
                  style={{ backgroundColor: 'var(--card-muted)' }}
                  title="Copy content"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => setPreviewFile(null)}
                  className="p-2 rounded-full"
                  style={{ backgroundColor: 'var(--card-muted)' }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <pre
              className="flex-1 min-h-0 overflow-y-auto hypr-scroll p-3 rounded-2xl font-mono-code text-[11px] whitespace-pre-wrap leading-relaxed select-text"
              style={{ backgroundColor: 'var(--app-bg)' }}
            >
              {previewFile.content}
            </pre>

            {previewFile.openApp && (
              <button
                onClick={() => {
                  const target = previewFile.openApp!;
                  setPreviewFile(null);
                  onOpenApp(target);
                }}
                className="w-full py-2.5 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1.5 shrink-0 active:scale-[0.99] transition"
                style={{
                  backgroundColor: theme.swatches[3],
                  color: theme.swatches[0],
                }}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open in App
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
