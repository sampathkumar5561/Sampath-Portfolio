'use client';

import React, { useState } from 'react';
import { useCMS } from '@/context/CMSContext';
import { CaseStudyProject, MaterialLibraryItem, ArchitecturalPhoto, WorkExperienceItem, ResearchPaper } from '@/types/portfolio';
import { Lock, Settings, Plus, Trash2, Edit3, Save, RefreshCw, Download, Upload, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function AdminCMSPage() {
  const {
    data,
    updateBio,
    updateProject,
    deleteProject,
    updateThesis,
    updateMaterial,
    deleteMaterial,
    updatePhoto,
    deletePhoto,
    resetToDefault,
    exportDataJSON,
    importDataJSON,
  } = useCMS();

  const [passwordInput, setPasswordInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'bio' | 'projects' | 'thesis' | 'materials' | 'photos' | 'research'>('bio');

  // Bio state editor
  const [bioForm, setBioForm] = useState(data.bio);

  // Active Project editor state
  const [editingProject, setEditingProject] = useState<CaseStudyProject | null>(null);

  // Active Material editor state
  const [editingMaterial, setEditingMaterial] = useState<MaterialLibraryItem | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'sampath2026' || passwordInput === 'admin') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password. Default key is: sampath2026');
    }
  };

  const handleSaveBio = (e: React.FormEvent) => {
    e.preventDefault();
    updateBio(bioForm);
    alert('Bio information updated successfully!');
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProject) {
      updateProject(editingProject);
      setEditingProject(null);
      alert('Project saved successfully!');
    }
  };

  const handleSaveMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMaterial) {
      updateMaterial(editingMaterial);
      setEditingMaterial(null);
      alert('Material entry saved successfully!');
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        const success = importDataJSON(text);
        if (success) {
          alert('Portfolio data imported successfully!');
        } else {
          alert('Failed to parse JSON file.');
        }
      };
      reader.readAsText(file);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-6 font-sans">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#203A31] text-white flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-light text-[#111111] dark:text-white">Admin CMS Portal</h1>
          <p className="font-mono text-xs text-[#555555] dark:text-[#AAAAAA]">
            Enter master key to manage projects, bio, material library, and research papers.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 font-mono text-xs">
          <div>
            <label className="block text-[10px] uppercase text-[#888888] mb-1">Master Password Key</label>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Default key: sampath2026"
              className="w-full p-3 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333] text-xs focus:outline-none focus:border-[#203A31]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-[#203A31] text-white font-mono text-xs uppercase font-bold hover:opacity-90 transition-opacity"
          >
            Authenticate & Open CMS
          </button>
        </form>

        <div className="text-center font-mono text-[10px] text-[#888888]">
          Default Access Key: <code className="text-[#203A31] dark:text-[#709A8A] font-bold">sampath2026</code>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-10 font-sans">
      {/* CMS Header & Utility Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#DDDDDD] dark:border-[#222222] pb-6 gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
            Administrative Content Manager
          </span>
          <h1 className="text-3xl font-light text-[#111111] dark:text-white">Portfolio Admin Dashboard</h1>
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-xs">
          <button
            onClick={exportDataJSON}
            className="px-3 py-1.5 border border-[#DDDDDD] dark:border-[#333333] hover:bg-[#ECEBE8] dark:hover:bg-[#222222] flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <label className="px-3 py-1.5 border border-[#DDDDDD] dark:border-[#333333] hover:bg-[#ECEBE8] dark:hover:bg-[#222222] cursor-pointer flex items-center gap-1.5">
            <Upload className="w-3.5 h-3.5" />
            <span>Import JSON</span>
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>

          <button
            onClick={() => {
              if (confirm('Reset all content to default portfolio data?')) resetToDefault();
            }}
            className="px-3 py-1.5 border border-red-300 text-red-700 dark:border-red-900 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Default</span>
          </button>
        </div>
      </div>

      {/* Admin Section Tabs */}
      <div className="flex flex-wrap gap-2 font-mono text-xs border-b border-[#DDDDDD] dark:border-[#222222] pb-4">
        {[
          { id: 'bio', label: 'Biography & Personal Brand' },
          { id: 'projects', label: `Projects (${data.projects.length})` },
          { id: 'thesis', label: 'Thesis Monograph' },
          { id: 'materials', label: `Material Library (${data.materials.length})` },
          { id: 'photos', label: `Photography (${data.photos.length})` },
          { id: 'research', label: `Research (${data.researchPapers.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 border text-[11px] uppercase transition-all ${
              activeTab === tab.id
                ? 'border-[#203A31] bg-[#203A31] text-white dark:border-white dark:bg-white dark:text-black font-bold'
                : 'border-[#DDDDDD] dark:border-[#333333] text-[#555555] dark:text-[#AAAAAA] hover:border-[#111111]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 01: BIO EDITOR */}
      {activeTab === 'bio' && (
        <form onSubmit={handleSaveBio} className="bg-[#ECEBE8] dark:bg-[#181818] p-8 border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-6 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] uppercase text-[#888888] mb-1">Full Name</label>
              <input
                type="text"
                value={bioForm.name}
                onChange={(e) => setBioForm({ ...bioForm, name: e.target.value })}
                className="w-full p-2.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-[#888888] mb-1">Title</label>
              <input
                type="text"
                value={bioForm.title}
                onChange={(e) => setBioForm({ ...bioForm, title: e.target.value })}
                className="w-full p-2.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-[#888888] mb-1">Email</label>
              <input
                type="text"
                value={bioForm.email}
                onChange={(e) => setBioForm({ ...bioForm, email: e.target.value })}
                className="w-full p-2.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-[#888888] mb-1">Phone</label>
              <input
                type="text"
                value={bioForm.phone}
                onChange={(e) => setBioForm({ ...bioForm, phone: e.target.value })}
                className="w-full p-2.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-[#888888] mb-1">Location</label>
              <input
                type="text"
                value={bioForm.location}
                onChange={(e) => setBioForm({ ...bioForm, location: e.target.value })}
                className="w-full p-2.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-[#888888] mb-1">Portrait URL</label>
              <input
                type="text"
                value={bioForm.portraitUrl}
                onChange={(e) => setBioForm({ ...bioForm, portraitUrl: e.target.value })}
                className="w-full p-2.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase text-[#888888] mb-1">Biography Text</label>
            <textarea
              rows={4}
              value={bioForm.biography}
              onChange={(e) => setBioForm({ ...bioForm, biography: e.target.value })}
              className="w-full p-3 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase text-[#888888] mb-1">Design Philosophy</label>
            <textarea
              rows={3}
              value={bioForm.designPhilosophy}
              onChange={(e) => setBioForm({ ...bioForm, designPhilosophy: e.target.value })}
              className="w-full p-3 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-[#203A31] text-white dark:bg-white dark:text-black font-bold uppercase flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Bio Changes</span>
          </button>
        </form>
      )}

      {/* TAB 02: PROJECTS EDITOR */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-mono text-xs font-bold uppercase text-[#888888]">
              All Case Study Projects ({data.projects.length})
            </h3>
            <button
              onClick={() =>
                setEditingProject({
                  id: `proj-${Date.now()}`,
                  title: 'New Architectural Case Study',
                  slug: `new-project-${Date.now()}`,
                  subtitle: 'Project Subtitle',
                  category: 'Academic',
                  isFeatured: false,
                  location: 'City, Country',
                  year: '2026',
                  area: '1,000 m²',
                  role: 'Student Architect',
                  software: ['Revit', 'Rhino'],
                  status: 'Academic Proposal',
                  heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
                  secondaryImages: [],
                  summary: 'Project summary text...',
                  concept: { title: 'Concept Title', description: 'Description', keyDrivers: [] },
                  siteAnalysis: { context: '', climateResponse: '', sunWindStrategy: '', topographyNotes: '' },
                  drawings: [],
                  materials: [],
                  finalOutcome: 'Project outcome details.',
                  lessonsLearned: [],
                })
              }
              className="px-4 py-2 bg-[#203A31] text-white font-mono text-xs uppercase font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Project</span>
            </button>
          </div>

          {editingProject ? (
            /* Editing Drawer */
            <form onSubmit={handleSaveProject} className="bg-[#ECEBE8] dark:bg-[#181818] p-8 border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-6 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-[#DDDDDD] dark:border-[#333333] pb-4">
                <h4 className="font-bold text-sm text-[#111111] dark:text-white">
                  Editing: {editingProject.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-3 py-1 border border-[#DDDDDD] text-[#888888]"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase text-[#888888] mb-1">Title</label>
                  <input
                    type="text"
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full p-2.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#888888] mb-1">Slug</label>
                  <input
                    type="text"
                    value={editingProject.slug}
                    onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                    className="w-full p-2.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#888888] mb-1">Category</label>
                  <select
                    value={editingProject.category}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as any })}
                    className="w-full p-2.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
                  >
                    <option value="Academic">Academic</option>
                    <option value="Thesis">Thesis</option>
                    <option value="Professional">Professional</option>
                    <option value="Executed">Executed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#888888] mb-1">Hero Image URL</label>
                  <input
                    type="text"
                    value={editingProject.heroImage}
                    onChange={(e) => setEditingProject({ ...editingProject, heroImage: e.target.value })}
                    className="w-full p-2.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#888888] mb-1">Summary</label>
                <textarea
                  rows={3}
                  value={editingProject.summary}
                  onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                  className="w-full p-3 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#203A31] text-white font-bold uppercase flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Project</span>
                </button>
              </div>
            </form>
          ) : (
            /* Project Cards List */
            <div className="space-y-4 font-mono text-xs">
              {data.projects.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img src={p.heroImage} alt={p.title} className="w-12 h-12 object-cover border border-[#DDDDDD]" />
                    <div>
                      <div className="font-bold text-sm text-[#111111] dark:text-white">{p.title}</div>
                      <div className="text-[10px] text-[#888888]">{p.category} • {p.location} ({p.year})</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingProject(p)}
                      className="px-3 py-1.5 border border-[#DDDDDD] dark:border-[#333333] hover:bg-[#203A31] hover:text-white transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete project "${p.title}"?`)) deleteProject(p.id);
                      }}
                      className="px-3 py-1.5 border border-red-300 text-red-700 hover:bg-red-600 hover:text-white transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 04: MATERIALS EDITOR */}
      {activeTab === 'materials' && (
        <div className="space-y-6 font-mono text-xs">
          <div className="flex justify-between items-center">
            <h3 className="font-bold uppercase text-[#888888]">Material Exploration Library</h3>
            <button
              onClick={() =>
                setEditingMaterial({
                  id: `mat-${Date.now()}`,
                  name: 'New Material Entry',
                  slug: `new-mat-${Date.now()}`,
                  category: 'Mineral Monolith',
                  description: 'Material description...',
                  applications: ['Wall Assemblies'],
                  advantages: ['Durable'],
                  disadvantages: ['Heavy'],
                  textureImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
                  projectsUsed: [],
                  environmentalImpact: 'Low embodied carbon',
                  sustainabilityRating: 5,
                  thermalMassRating: 'High',
                  embodiesCarbonRating: 'Low',
                  constructionNotes: 'Notes...',
                })
              }
              className="px-4 py-2 bg-[#203A31] text-white font-bold uppercase flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Material</span>
            </button>
          </div>

          {editingMaterial && (
            <form onSubmit={handleSaveMaterial} className="bg-[#ECEBE8] dark:bg-[#181818] p-6 border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-4">
              <div className="font-bold text-sm text-[#111111] dark:text-white">
                Editing Material: {editingMaterial.name}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase text-[#888888] mb-1">Name</label>
                  <input
                    type="text"
                    value={editingMaterial.name}
                    onChange={(e) => setEditingMaterial({ ...editingMaterial, name: e.target.value })}
                    className="w-full p-2 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#888888] mb-1">Category</label>
                  <input
                    type="text"
                    value={editingMaterial.category}
                    onChange={(e) => setEditingMaterial({ ...editingMaterial, category: e.target.value })}
                    className="w-full p-2 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD]"
                  />
                </div>
              </div>
              <button type="submit" className="px-5 py-2 bg-[#203A31] text-white font-bold uppercase">
                Save Material
              </button>
            </form>
          )}

          <div className="space-y-2">
            {data.materials.map((m) => (
              <div key={m.id} className="bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] p-3 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img src={m.textureImage} alt={m.name} className="w-10 h-10 object-cover" />
                  <div>
                    <div className="font-bold text-sm text-[#111111] dark:text-white">{m.name}</div>
                    <div className="text-[10px] text-[#888888]">{m.category}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setEditingMaterial(m)} className="p-2 border border-[#DDDDDD]">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => deleteMaterial(m.id)} className="p-2 border border-red-300 text-red-600">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
