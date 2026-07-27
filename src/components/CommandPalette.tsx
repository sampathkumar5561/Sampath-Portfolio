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
          // Trigger handled outside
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
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/75 backdrop-blur-sm transition-all duration-200">
      <div className="relative w-full max-w-2xl bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700 shadow-2xl overflow-hidden font-sans">
        {/* Search Header */}
        <div className="flex items-center px-4 border-b border-concrete-300 dark:border-concrete-700">
          <Search className="w-5 h-5 text-terracotta-500 mr-3" />
          <input
            type="text"
            placeholder="Search projects, thesis, materials, photography, research (Ctrl+K)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full py-4 bg-transparent text-concrete-900 dark:text-concrete-100 text-sm focus:outline-none placeholder-concrete-400 font-mono"
          />
          <button
            onClick={onClose}
            className="p-2 text-concrete-800 hover:text-terracotta-500 dark:text-concrete-300 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6 text-xs font-sans">
          {/* Quick Navigation Pages */}
          {query.trim() === '' && (
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-terracotta-500 font-bold mb-2">
                Quick Navigation
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono">
                <button
                  onClick={() => navigateTo('/projects')}
                  className="flex items-center p-2.5 bg-concrete-200 dark:bg-concrete-800 hover:bg-terracotta-500 hover:text-white dark:hover:bg-terracotta-500 text-concrete-900 dark:text-white transition-all text-left group"
                >
                  <Folder className="w-4 h-4 mr-2 text-terracotta-500 group-hover:text-white dark:text-terracotta-400" />
                  <span>Projects & Studies</span>
                </button>
                <button
                  onClick={() => navigateTo('/thesis')}
                  className="flex items-center p-2.5 bg-concrete-200 dark:bg-concrete-800 hover:bg-terracotta-500 hover:text-white dark:hover:bg-terracotta-500 text-concrete-900 dark:text-white transition-all text-left group"
                >
                  <BookOpen className="w-4 h-4 mr-2 text-terracotta-500 group-hover:text-white dark:text-terracotta-400" />
                  <span>Thesis Monograph</span>
                </button>
                <button
                  onClick={() => navigateTo('/materials')}
                  className="flex items-center p-2.5 bg-concrete-200 dark:bg-concrete-800 hover:bg-terracotta-500 hover:text-white dark:hover:bg-terracotta-500 text-concrete-900 dark:text-white transition-all text-left group"
                >
                  <Layers className="w-4 h-4 mr-2 text-terracotta-500 group-hover:text-white dark:text-terracotta-400" />
                  <span>Material Library</span>
                </button>
                <button
                  onClick={() => navigateTo('/photography')}
                  className="flex items-center p-2.5 bg-concrete-200 dark:bg-concrete-800 hover:bg-terracotta-500 hover:text-white dark:hover:bg-terracotta-500 text-concrete-900 dark:text-white transition-all text-left group"
                >
                  <Camera className="w-4 h-4 mr-2 text-terracotta-500 group-hover:text-white dark:text-terracotta-400" />
                  <span>Photography Lightbox</span>
                </button>
                <button
                  onClick={() => navigateTo('/research')}
                  className="flex items-center p-2.5 bg-concrete-200 dark:bg-concrete-800 hover:bg-terracotta-500 hover:text-white dark:hover:bg-terracotta-500 text-concrete-900 dark:text-white transition-all text-left group"
                >
                  <FileText className="w-4 h-4 mr-2 text-terracotta-500 group-hover:text-white dark:text-terracotta-400" />
                  <span>Research & Papers</span>
                </button>
                <button
                  onClick={() => navigateTo('/resume')}
                  className="flex items-center p-2.5 bg-concrete-200 dark:bg-concrete-800 hover:bg-terracotta-500 hover:text-white dark:hover:bg-terracotta-500 text-concrete-900 dark:text-white transition-all text-left group"
                >
                  <User className="w-4 h-4 mr-2 text-terracotta-500 group-hover:text-white dark:text-terracotta-400" />
                  <span>Resume & CV</span>
                </button>
              </div>
            </div>
          )}

          {/* Projects Results */}
          {filteredProjects.length > 0 && (
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-terracotta-500 font-bold mb-2 flex justify-between items-center">
                <span>Projects ({filteredProjects.length})</span>
              </div>
              <div className="space-y-1">
                {filteredProjects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => navigateTo(`/projects/${p.slug}`)}
                    className="w-full flex items-center justify-between p-2.5 hover:bg-concrete-200 dark:hover:bg-concrete-800 text-left transition-colors group"
                  >
                    <div>
                      <div className="font-medium text-concrete-900 dark:text-white flex items-center gap-2">
                        <span>{p.title}</span>
                        <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 bg-terracotta-500/10 text-terracotta-500 dark:bg-terracotta-400/20 dark:text-terracotta-400 font-bold">
                          {p.category}
                        </span>
                      </div>
                      <div className="text-[11px] text-concrete-800 dark:text-concrete-300 line-clamp-1">{p.subtitle}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-terracotta-500 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="bg-concrete-200 dark:bg-concrete-800 px-4 py-2.5 border-t border-concrete-300 dark:border-concrete-700 flex justify-between items-center text-[10px] font-mono text-concrete-800 dark:text-concrete-300">
          <span>Press ESC to close</span>
          <span>SAMPATH KUMAR BRUTALIST ARCHITECTURAL DATABASE</span>
        </div>
      </div>
    </div>
  );
};
