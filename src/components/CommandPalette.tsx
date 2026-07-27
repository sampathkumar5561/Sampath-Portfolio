'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCMS } from '@/context/CMSContext';
import { Search, X, Folder, BookOpen, Layers, Camera, FileText, User, Settings, ArrowRight } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const { data } = useCMS();
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open trigger handled outside
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (path: string) => {
    router.push(path);
    onClose();
  };

  const filteredProjects = data.projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredMaterials = data.materials.filter(
    (m) =>
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredPhotos = data.photos.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredResearch = data.researchPapers.filter(
    (r) =>
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm transition-all duration-200">
      <div className="relative w-full max-w-2xl bg-[#F7F6F2] dark:bg-[#1A1A1A] border border-[#DDDDDD] dark:border-[#333333] shadow-2xl overflow-hidden font-sans">
        {/* Search Header */}
        <div className="flex items-center px-4 border-b border-[#DDDDDD] dark:border-[#333333]">
          <Search className="w-5 h-5 text-[#555555] dark:text-[#AAAAAA] mr-3" />
          <input
            type="text"
            placeholder="Search projects, thesis, materials, photography, research (Ctrl+K)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full py-4 bg-transparent text-[#111111] dark:text-[#F2F2F2] text-sm focus:outline-none placeholder-[#888888] font-mono"
          />
          <button
            onClick={onClose}
            className="p-2 text-[#555555] hover:text-[#111111] dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6 text-xs font-sans">
          {/* Quick Navigation Pages */}
          {query.trim() === '' && (
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#888888] mb-2">
                Quick Navigation
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => navigateTo('/projects')}
                  className="flex items-center p-2.5 bg-[#ECEBE8] dark:bg-[#252525] hover:bg-[#203A31] hover:text-white dark:hover:bg-[#203A31] text-[#111111] dark:text-white transition-all text-left group"
                >
                  <Folder className="w-4 h-4 mr-2 text-[#203A31] group-hover:text-white dark:text-[#709A8A]" />
                  <span>Projects & Case Studies</span>
                </button>
                <button
                  onClick={() => navigateTo('/thesis')}
                  className="flex items-center p-2.5 bg-[#ECEBE8] dark:bg-[#252525] hover:bg-[#203A31] hover:text-white dark:hover:bg-[#203A31] text-[#111111] dark:text-white transition-all text-left group"
                >
                  <BookOpen className="w-4 h-4 mr-2 text-[#203A31] group-hover:text-white dark:text-[#709A8A]" />
                  <span>Thesis Monograph</span>
                </button>
                <button
                  onClick={() => navigateTo('/materials')}
                  className="flex items-center p-2.5 bg-[#ECEBE8] dark:bg-[#252525] hover:bg-[#203A31] hover:text-white dark:hover:bg-[#203A31] text-[#111111] dark:text-white transition-all text-left group"
                >
                  <Layers className="w-4 h-4 mr-2 text-[#203A31] group-hover:text-white dark:text-[#709A8A]" />
                  <span>Material Library</span>
                </button>
                <button
                  onClick={() => navigateTo('/photography')}
                  className="flex items-center p-2.5 bg-[#ECEBE8] dark:bg-[#252525] hover:bg-[#203A31] hover:text-white dark:hover:bg-[#203A31] text-[#111111] dark:text-white transition-all text-left group"
                >
                  <Camera className="w-4 h-4 mr-2 text-[#203A31] group-hover:text-white dark:text-[#709A8A]" />
                  <span>Architectural Photography</span>
                </button>
                <button
                  onClick={() => navigateTo('/research')}
                  className="flex items-center p-2.5 bg-[#ECEBE8] dark:bg-[#252525] hover:bg-[#203A31] hover:text-white dark:hover:bg-[#203A31] text-[#111111] dark:text-white transition-all text-left group"
                >
                  <FileText className="w-4 h-4 mr-2 text-[#203A31] group-hover:text-white dark:text-[#709A8A]" />
                  <span>Research & Papers</span>
                </button>
                <button
                  onClick={() => navigateTo('/resume')}
                  className="flex items-center p-2.5 bg-[#ECEBE8] dark:bg-[#252525] hover:bg-[#203A31] hover:text-white dark:hover:bg-[#203A31] text-[#111111] dark:text-white transition-all text-left group"
                >
                  <User className="w-4 h-4 mr-2 text-[#203A31] group-hover:text-white dark:text-[#709A8A]" />
                  <span>Resume & CV</span>
                </button>
              </div>
            </div>
          )}

          {/* Projects Results */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#888888] mb-2 flex justify-between items-center">
                <span>Projects ({filteredProjects.length})</span>
              </div>
              <div className="space-y-1">
                {filteredProjects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => navigateTo(`/projects/${p.slug}`)}
                    className="w-full flex items-center justify-between p-2.5 hover:bg-[#ECEBE8] dark:hover:bg-[#252525] text-left transition-colors group"
                  >
                    <div>
                      <div className="font-medium text-[#111111] dark:text-[#F2F2F2] flex items-center gap-2">
                        <span>{p.title}</span>
                        <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 bg-[#203A31]/10 dark:bg-[#203A31]/40 text-[#203A31] dark:text-[#80B09E]">
                          {p.category}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#666666] dark:text-[#AAAAAA] line-clamp-1">{p.subtitle}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#888888] group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Materials Results */}
          {filteredMaterials.length > 0 && (
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#888888] mb-2">
                Materials ({filteredMaterials.length})
              </div>
              <div className="space-y-1">
                {filteredMaterials.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => navigateTo(`/materials#${m.slug}`)}
                    className="w-full flex items-center justify-between p-2.5 hover:bg-[#ECEBE8] dark:hover:bg-[#252525] text-left transition-colors group"
                  >
                    <div>
                      <div className="font-medium text-[#111111] dark:text-[#F2F2F2]">{m.name}</div>
                      <div className="text-[11px] text-[#666666] dark:text-[#AAAAAA] font-mono">{m.category}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#888888] group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Research Results */}
          {filteredResearch.length > 0 && (
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#888888] mb-2">
                Research ({filteredResearch.length})
              </div>
              <div className="space-y-1">
                {filteredResearch.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => navigateTo('/research')}
                    className="w-full flex items-center justify-between p-2.5 hover:bg-[#ECEBE8] dark:hover:bg-[#252525] text-left transition-colors group"
                  >
                    <div>
                      <div className="font-medium text-[#111111] dark:text-[#F2F2F2]">{r.title}</div>
                      <div className="text-[11px] text-[#666666] dark:text-[#AAAAAA] font-mono">{r.category} • {r.year}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#888888] group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Admin CMS Direct Shortcut */}
          <div className="pt-2 border-t border-[#DDDDDD] dark:border-[#333333]">
            <button
              onClick={() => navigateTo('/admin')}
              className="w-full flex items-center justify-between p-2 text-xs font-mono text-[#203A31] dark:text-[#709A8A] hover:underline"
            >
              <span className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Go to Admin CMS Dashboard (/admin)
              </span>
              <span className="text-[10px] uppercase border border-[#203A31]/30 px-1.5 py-0.5">Password Protected</span>
            </button>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-[#ECEBE8] dark:bg-[#111111] px-4 py-2 border-t border-[#DDDDDD] dark:border-[#333333] flex justify-between items-center text-[10px] font-mono text-[#666666]">
          <span>Use ESC to close</span>
          <span>SAMPATH KUMAR ARCHITECTURAL DATABASE</span>
        </div>
      </div>
    </div>
  );
};
