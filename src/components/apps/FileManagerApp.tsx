import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  Home,
  LayoutGrid,
  List,
} from 'lucide-react';
import { VIRTUAL_FS, type VfsNode } from '../../data/portfolio';
import type { ThemePalette } from '../../data/themes';
import type { AppId } from '../../types/window';

interface FileManagerAppProps {
  theme: ThemePalette;
  onOpenApp: (appId: AppId) => void;
  initialPath?: string[];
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

export const FileManagerApp: React.FC<FileManagerAppProps> = ({
  theme,
  onOpenApp,
  initialPath = [],
}) => {
  const [path, setPath] = useState<string[]>(initialPath);
  const [selectedFile, setSelectedFile] = useState<VfsNode | null>(
    VIRTUAL_FS.children?.[0] || null
  );
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const currentDir = getNodeAt(path);
  const items = currentDir.children || [];

  const handleOpenItem = (item: VfsNode) => {
    if (item.type === 'dir') {
      setPath((p) => [...p, item.name]);
      setSelectedFile(null);
    } else {
      setSelectedFile(item);
    }
  };

  const bookmarks: { label: string; target: string[] }[] = [
    { label: 'Home (~)', target: [] },
    { label: 'Projects', target: ['Projects'] },
    { label: 'Skills', target: ['Skills'] },
    { label: 'Experience', target: ['Experience'] },
    { label: 'Certificates', target: ['Certificates'] },
    { label: '.config/hypr', target: ['.config', 'hypr'] },
  ];

  return (
    <div
      className="h-full flex flex-col text-xs"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--card-text)' }}
    >
      {/* Top Toolbar */}
      <div
        className="flex items-center justify-between gap-2 px-3 py-2 border-b shrink-0"
        style={{
          backgroundColor: 'var(--app-surface)',
          borderColor: 'var(--card-border)',
        }}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            onClick={() => setPath((p) => p.slice(0, -1))}
            disabled={path.length === 0}
            className="p-1.5 rounded-lg border hover:brightness-95 disabled:opacity-35 cursor-pointer"
            style={{ borderColor: 'var(--card-border)', backgroundColor: 'var(--card-muted)' }}
            title="Up one level"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>

          {/* Breadcrumb */}
          <div
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg border font-mono-code text-[11px] overflow-x-auto"
            style={{
              backgroundColor: 'var(--card-muted)',
              borderColor: 'var(--card-border)',
            }}
          >
            <button
              onClick={() => setPath([])}
              className="flex items-center gap-1 font-bold hover:underline cursor-pointer"
            >
              <Home className="w-3 h-3" /> ~
            </button>
            {path.map((seg, i) => (
              <React.Fragment key={seg + i}>
                <ChevronRight className="w-3 h-3 opacity-50 shrink-0" />
                <button
                  onClick={() => setPath(path.slice(0, i + 1))}
                  className="font-bold hover:underline cursor-pointer"
                >
                  {seg}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setViewMode('grid')}
            className="p-1.5 rounded-lg border cursor-pointer"
            style={{
              borderColor: 'var(--card-border)',
              backgroundColor: viewMode === 'grid' ? theme.swatches[3] : 'var(--card-muted)',
              color: viewMode === 'grid' ? theme.swatches[0] : undefined,
            }}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className="p-1.5 rounded-lg border cursor-pointer"
            style={{
              borderColor: 'var(--card-border)',
              backgroundColor: viewMode === 'list' ? theme.swatches[3] : 'var(--card-muted)',
              color: viewMode === 'list' ? theme.swatches[0] : undefined,
            }}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Split: Sidebar + Files + Preview */}
      <div className="flex-1 flex min-h-0">
        {/* Sidebar */}
        <aside
          className="hidden sm:flex flex-col w-40 p-2.5 gap-1 border-r shrink-0"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: 'var(--card-border)',
          }}
        >
          <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-55 px-2 mb-1">
            Places
          </div>
          {bookmarks.map((b) => {
            const active = path.join('/') === b.target.join('/');
            return (
              <button
                key={b.label}
                onClick={() => {
                  setPath(b.target);
                  setSelectedFile(null);
                }}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left font-bold transition cursor-pointer"
                style={
                  active
                    ? {
                        backgroundColor: theme.swatches[3],
                        color: theme.swatches[0],
                      }
                    : undefined
                }
              >
                <FolderOpen className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{b.label}</span>
              </button>
            );
          })}
        </aside>

        {/* File Grid / List */}
        <div className="flex-1 p-3 overflow-y-auto hypr-scroll">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
              {items.map((item) => {
                const isSelected = selectedFile?.name === item.name;
                return (
                  <button
                    key={item.name}
                    onClick={() => handleOpenItem(item)}
                    onDoubleClick={() => {
                      if (item.openApp) onOpenApp(item.openApp);
                    }}
                    className="flex flex-col items-center text-center p-2.5 rounded-xl border transition hover:-translate-y-0.5 cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? theme.swatches[3] : 'var(--app-surface)',
                      borderColor: 'var(--card-border)',
                      color: isSelected ? theme.swatches[0] : undefined,
                    }}
                  >
                    {item.type === 'dir' ? (
                      <Folder
                        className="w-8 h-8 mb-1.5"
                        fill={theme.swatches[3]}
                        stroke={theme.swatches[0]}
                      />
                    ) : item.name.endsWith('.conf') || item.name.endsWith('.json') ? (
                      <FileCode2 className="w-8 h-8 mb-1.5" />
                    ) : (
                      <FileText className="w-8 h-8 mb-1.5" />
                    )}
                    <span className="font-bold text-[11px] break-all line-clamp-2">
                      {item.name}
                    </span>
                    <span className="text-[9px] opacity-60 mt-0.5">
                      {item.type === 'dir'
                        ? `${item.children?.length || 0} items`
                        : item.size}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-1.5">
              {items.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleOpenItem(item)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl border hover:brightness-95 cursor-pointer"
                  style={{
                    borderColor: 'var(--card-border)',
                    backgroundColor: 'var(--app-surface)',
                  }}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {item.type === 'dir' ? (
                      <Folder className="w-4 h-4" fill={theme.swatches[3]} />
                    ) : (
                      <FileText className="w-4 h-4" />
                    )}
                    <span>{item.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] opacity-65 font-mono-code">
                    <span>{item.size || `${item.children?.length || 0} items`}</span>
                    <span>{item.modified}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* File Preview Pane */}
        {selectedFile && (
          <div
            className="hidden md:flex flex-col w-64 border-l p-3 shrink-0"
            style={{
              borderColor: 'var(--card-border)',
              backgroundColor: 'var(--app-surface)',
            }}
          >
            <div
              className="flex items-center justify-between pb-2 border-b"
              style={{ borderColor: 'var(--card-border)' }}
            >
              <span className="font-extrabold truncate">{selectedFile.name}</span>
              <span className="text-[10px] font-mono-code opacity-60">
                {selectedFile.size}
              </span>
            </div>
            <pre className="flex-1 overflow-y-auto hypr-scroll font-mono-code text-[11px] whitespace-pre-wrap py-2 leading-relaxed select-text">
              {selectedFile.content}
            </pre>
            {selectedFile.openApp && (
              <button
                onClick={() => onOpenApp(selectedFile.openApp!)}
                className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border font-extrabold transition hover:brightness-95 cursor-pointer"
                style={{
                  backgroundColor: theme.swatches[3],
                  borderColor: 'var(--card-border)',
                  color: theme.swatches[0],
                }}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open in App
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
