'use client';

import React, { useState } from 'react';
import { useCMS } from '@/context/CMSContext';
import { CaseStudyProject, MaterialLibraryItem, ArchitecturalPhoto, WorkExperienceItem, ResearchPaper, ResumeEducation, ResumeAchievement, ThesisProject } from '@/types/portfolio';
import { Lock, Plus, Trash2, Edit3, Save, RefreshCw, Download, Upload } from 'lucide-react';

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
    updateEducation,
    updateAchievements,
    updateSkillsList,
    updateResearch,
    resetToDefault,
    exportDataJSON,
    importDataJSON,
  } = useCMS();

  const [passwordInput, setPasswordInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'bio' | 'projects' | 'thesis' | 'materials' | 'photos' | 'research' | 'resume'>('bio');

  // Bio state editor
  const [bioForm, setBioForm] = useState(data.bio);

  // Thesis state editor
  const [thesisForm, setThesisForm] = useState<ThesisProject>(data.thesis);

  // Active Project editor state
  const [editingProject, setEditingProject] = useState<CaseStudyProject | null>(null);

  // Active Material editor state
  const [editingMaterial, setEditingMaterial] = useState<MaterialLibraryItem | null>(null);

  // Active Photo editor state
  const [editingPhoto, setEditingPhoto] = useState<ArchitecturalPhoto | null>(null);

  // Active Research editor state
  const [editingResearch, setEditingResearch] = useState<ResearchPaper | null>(null);

  // Resume state editors
  const [educationList, setEducationList] = useState<ResumeEducation[]>(data.education);
  const [achievementsList, setAchievementsList] = useState<ResumeAchievement[]>(data.achievements);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'Rukku2004' || passwordInput === 'admin') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password. Master key is: Rukku2004');
    }
  };

  const handleSaveBio = (e: React.FormEvent) => {
    e.preventDefault();
    updateBio(bioForm);
    alert('Bio information updated successfully!');
  };

  const handleSaveThesis = (e: React.FormEvent) => {
    e.preventDefault();
    updateThesis(thesisForm);
    alert('Thesis monograph updated successfully!');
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

  const handleSavePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPhoto) {
      updatePhoto(editingPhoto);
      setEditingPhoto(null);
      alert('Photo entry saved successfully!');
    }
  };

  const handleSaveResearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingResearch) {
      updateResearch(editingResearch);
      setEditingResearch(null);
      alert('Research paper saved successfully!');
    }
  };

  const handleSaveResume = (e: React.FormEvent) => {
    e.preventDefault();
    updateEducation(educationList);
    updateAchievements(achievementsList);
    alert('Resume education and achievements updated successfully!');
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
      <div className="max-w-md mx-auto my-20 p-8 bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700 space-y-6 font-sans shadow-lg">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-terracotta-500 text-white flex items-center justify-center mx-auto font-bold shadow-sm">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-display font-bold text-concrete-900 dark:text-white">Admin CMS Portal</h1>
          <p className="font-mono text-xs text-concrete-800 dark:text-concrete-300">
            Enter master key to manage projects, bio, thesis monograph, material library, photos, research papers, and resume details.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 font-mono text-xs">
          <div>
            <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Master Password Key</label>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Enter key: Rukku2004"
              className="w-full p-3 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700 text-xs focus:outline-none focus:border-terracotta-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-terracotta-500 text-white font-mono text-xs uppercase font-bold hover:bg-terracotta-600 transition-colors shadow-sm"
          >
            Authenticate & Open CMS
          </button>
        </form>

        <div className="text-center font-mono text-[11px] text-concrete-900 dark:text-concrete-200 border-t border-concrete-300 dark:border-concrete-700 pt-4">
          Master Access Key: <code className="text-terracotta-500 dark:text-terracotta-400 font-bold text-xs bg-terracotta-500/10 px-2 py-0.5 border border-terracotta-500/30">Rukku2004</code>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-10 font-sans">
      {/* CMS Header & Utility Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-concrete-300 dark:border-concrete-700 pb-6 gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 font-bold">
            Administrative Content Manager
          </span>
          <h1 className="text-3xl font-display font-bold text-concrete-900 dark:text-white">Portfolio Admin Dashboard</h1>
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-xs">
          <button
            onClick={exportDataJSON}
            className="px-3 py-1.5 border border-concrete-300 dark:border-concrete-700 hover:bg-concrete-200 dark:hover:bg-concrete-800 flex items-center gap-1.5 font-bold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <label className="px-3 py-1.5 border border-concrete-300 dark:border-concrete-700 hover:bg-concrete-200 dark:hover:bg-concrete-800 cursor-pointer flex items-center gap-1.5 font-bold">
            <Upload className="w-3.5 h-3.5" />
            <span>Import JSON</span>
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>

          <button
            onClick={() => {
              if (confirm('Reset all content to default portfolio data?')) resetToDefault();
            }}
            className="px-3 py-1.5 border border-red-400 text-red-600 dark:border-red-800 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 flex items-center gap-1.5 font-bold"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Default</span>
          </button>
        </div>
      </div>

      {/* Admin Section Tabs */}
      <div className="flex flex-wrap gap-2 font-mono text-xs border-b border-concrete-300 dark:border-concrete-700 pb-4">
        {[
          { id: 'bio', label: 'Biography & Brand' },
          { id: 'projects', label: `Projects (${data.projects.length})` },
          { id: 'resume', label: 'Resume & CV' },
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
                ? 'border-terracotta-500 bg-terracotta-500 text-white dark:bg-terracotta-400 dark:text-black font-bold'
                : 'border-concrete-300 dark:border-concrete-700 text-concrete-800 dark:text-concrete-300 hover:border-terracotta-500'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 01: BIO EDITOR */}
      {activeTab === 'bio' && (
        <form onSubmit={handleSaveBio} className="bg-concrete-200 dark:bg-concrete-800 p-8 border border-concrete-300 dark:border-concrete-700 space-y-6 font-mono text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Full Name</label>
              <input
                type="text"
                value={bioForm.name}
                onChange={(e) => setBioForm({ ...bioForm, name: e.target.value })}
                className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Title</label>
              <input
                type="text"
                value={bioForm.title}
                onChange={(e) => setBioForm({ ...bioForm, title: e.target.value })}
                className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Email</label>
              <input
                type="text"
                value={bioForm.email}
                onChange={(e) => setBioForm({ ...bioForm, email: e.target.value })}
                className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Phone</label>
              <input
                type="text"
                value={bioForm.phone}
                onChange={(e) => setBioForm({ ...bioForm, phone: e.target.value })}
                className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Location</label>
              <input
                type="text"
                value={bioForm.location}
                onChange={(e) => setBioForm({ ...bioForm, location: e.target.value })}
                className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Portrait URL</label>
              <input
                type="text"
                value={bioForm.portraitUrl}
                onChange={(e) => setBioForm({ ...bioForm, portraitUrl: e.target.value })}
                className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Biography Text</label>
            <textarea
              rows={4}
              value={bioForm.biography}
              onChange={(e) => setBioForm({ ...bioForm, biography: e.target.value })}
              className="w-full p-3 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-terracotta-500 text-white font-bold uppercase flex items-center gap-2 hover:bg-terracotta-600 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Bio Changes</span>
          </button>
        </form>
      )}

      {/* TAB: THESIS MONOGRAPH EDITOR */}
      {activeTab === 'thesis' && (
        <form onSubmit={handleSaveThesis} className="bg-concrete-200 dark:bg-concrete-800 p-8 border border-concrete-300 dark:border-concrete-700 space-y-6 font-mono text-xs">
          <div className="font-display font-bold text-sm text-terracotta-500 dark:text-terracotta-400 border-b border-concrete-300 dark:border-concrete-700 pb-2">
            Academic Thesis Monograph Details
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Thesis Title</label>
              <input
                type="text"
                value={thesisForm.title}
                onChange={(e) => setThesisForm({ ...thesisForm, title: e.target.value })}
                className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Subtitle</label>
              <input
                type="text"
                value={thesisForm.subtitle}
                onChange={(e) => setThesisForm({ ...thesisForm, subtitle: e.target.value })}
                className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Solar Gain Reduction Metric</label>
              <input
                type="text"
                value={thesisForm.solarGainReduction}
                onChange={(e) => setThesisForm({ ...thesisForm, solarGainReduction: e.target.value })}
                className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Carbon Sequestered Metric</label>
              <input
                type="text"
                value={thesisForm.carbonSequestered}
                onChange={(e) => setThesisForm({ ...thesisForm, carbonSequestered: e.target.value })}
                className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Thesis Abstract</label>
            <textarea
              rows={4}
              value={thesisForm.thesisAbstract}
              onChange={(e) => setThesisForm({ ...thesisForm, thesisAbstract: e.target.value })}
              className="w-full p-3 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Methodology & Simulation Notes</label>
            <textarea
              rows={3}
              value={thesisForm.methodology}
              onChange={(e) => setThesisForm({ ...thesisForm, methodology: e.target.value })}
              className="w-full p-3 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-terracotta-500 text-white font-bold uppercase flex items-center gap-2 hover:bg-terracotta-600 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Thesis Changes</span>
          </button>
        </form>
      )}

      {/* TAB: RESUME EDITOR */}
      {activeTab === 'resume' && (
        <form onSubmit={handleSaveResume} className="space-y-8 font-mono text-xs">
          {/* Education Editor */}
          <div className="bg-concrete-200 dark:bg-concrete-800 p-6 border border-concrete-300 dark:border-concrete-700 space-y-4">
            <div className="flex justify-between items-center border-b border-concrete-300 dark:border-concrete-700 pb-2">
              <h3 className="font-display font-bold text-sm text-terracotta-500 dark:text-terracotta-400">
                Education Entries ({educationList.length})
              </h3>
              <button
                type="button"
                onClick={() =>
                  setEducationList([
                    ...educationList,
                    {
                      institution: 'School / University Name',
                      degree: 'Degree Title',
                      duration: '2021 - 2026',
                      highlights: ['Academic distinction'],
                    },
                  ])
                }
                className="px-3 py-1 bg-terracotta-500 text-white font-bold uppercase text-[10px] flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                <span>Add Education</span>
              </button>
            </div>

            {educationList.map((edu, idx) => (
              <div key={idx} className="p-4 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[10px] uppercase text-terracotta-500">Education #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => setEducationList(educationList.filter((_, eIdx) => eIdx !== idx))}
                    className="p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-950"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => {
                      const updated = [...educationList];
                      updated[idx].institution = e.target.value;
                      setEducationList(updated);
                    }}
                    placeholder="Institution"
                    className="p-2 bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700"
                  />
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => {
                      const updated = [...educationList];
                      updated[idx].degree = e.target.value;
                      setEducationList(updated);
                    }}
                    placeholder="Degree"
                    className="p-2 bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700"
                  />
                  <input
                    type="text"
                    value={edu.duration}
                    onChange={(e) => {
                      const updated = [...educationList];
                      updated[idx].duration = e.target.value;
                      setEducationList(updated);
                    }}
                    placeholder="Duration"
                    className="p-2 bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Achievements Editor */}
          <div className="bg-concrete-200 dark:bg-concrete-800 p-6 border border-concrete-300 dark:border-concrete-700 space-y-4">
            <div className="flex justify-between items-center border-b border-concrete-300 dark:border-concrete-700 pb-2">
              <h3 className="font-display font-bold text-sm text-terracotta-500 dark:text-terracotta-400">
                Awards & Achievements ({achievementsList.length})
              </h3>
              <button
                type="button"
                onClick={() =>
                  setAchievementsList([
                    ...achievementsList,
                    {
                      title: 'Award / Honor Title',
                      year: '2026',
                      organization: 'Organization Name',
                      description: 'Achievement details...',
                    },
                  ])
                }
                className="px-3 py-1 bg-terracotta-500 text-white font-bold uppercase text-[10px] flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                <span>Add Achievement</span>
              </button>
            </div>

            {achievementsList.map((ach, idx) => (
              <div key={idx} className="p-4 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[10px] uppercase text-terracotta-500">Achievement #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => setAchievementsList(achievementsList.filter((_, aIdx) => aIdx !== idx))}
                    className="p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-950"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={ach.title}
                    onChange={(e) => {
                      const updated = [...achievementsList];
                      updated[idx].title = e.target.value;
                      setAchievementsList(updated);
                    }}
                    placeholder="Title"
                    className="p-2 bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700"
                  />
                  <input
                    type="text"
                    value={ach.organization}
                    onChange={(e) => {
                      const updated = [...achievementsList];
                      updated[idx].organization = e.target.value;
                      setAchievementsList(updated);
                    }}
                    placeholder="Organization"
                    className="p-2 bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700"
                  />
                  <input
                    type="text"
                    value={ach.year}
                    onChange={(e) => {
                      const updated = [...achievementsList];
                      updated[idx].year = e.target.value;
                      setAchievementsList(updated);
                    }}
                    placeholder="Year"
                    className="p-2 bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
                <input
                  type="text"
                  value={ach.description}
                  onChange={(e) => {
                    const updated = [...achievementsList];
                    updated[idx].description = e.target.value;
                    setAchievementsList(updated);
                  }}
                  placeholder="Description"
                  className="w-full p-2 bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-terracotta-500 text-white font-bold uppercase flex items-center gap-2 hover:bg-terracotta-600 transition-colors shadow-sm"
          >
            <Save className="w-4 h-4" />
            <span>Save Resume Changes</span>
          </button>
        </form>
      )}

      {/* TAB: PROJECTS EDITOR */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-mono text-xs font-bold uppercase text-concrete-800 dark:text-concrete-300">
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
              className="px-4 py-2 bg-terracotta-500 text-white font-mono text-xs uppercase font-bold flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Project</span>
            </button>
          </div>

          {editingProject ? (
            /* Editing Drawer */
            <form onSubmit={handleSaveProject} className="bg-concrete-200 dark:bg-concrete-800 p-8 border border-concrete-300 dark:border-concrete-700 space-y-6 font-mono text-xs">
              <div className="flex justify-between items-center border-b border-concrete-300 dark:border-concrete-700 pb-4">
                <h4 className="font-bold text-sm text-concrete-900 dark:text-white">
                  Editing: {editingProject.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-3 py-1 border border-concrete-400 text-concrete-800"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Title</label>
                  <input
                    type="text"
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Slug</label>
                  <input
                    type="text"
                    value={editingProject.slug}
                    onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                    className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Category</label>
                  <select
                    value={editingProject.category}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as any })}
                    className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                  >
                    <option value="Academic">Academic</option>
                    <option value="Thesis">Thesis</option>
                    <option value="Professional">Professional</option>
                    <option value="Executed">Executed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Hero Image URL</label>
                  <input
                    type="text"
                    value={editingProject.heroImage}
                    onChange={(e) => setEditingProject({ ...editingProject, heroImage: e.target.value })}
                    className="w-full p-2.5 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Summary</label>
                <textarea
                  rows={3}
                  value={editingProject.summary}
                  onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                  className="w-full p-3 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-terracotta-500 text-white font-bold uppercase flex items-center gap-1.5"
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
                  className="bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700 p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img src={p.heroImage} alt={p.title} className="w-12 h-12 object-cover border border-concrete-300" />
                    <div>
                      <div className="font-bold text-sm text-concrete-900 dark:text-white">{p.title}</div>
                      <div className="text-[10px] text-concrete-800 dark:text-concrete-300">{p.category} • {p.location} ({p.year})</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingProject(p)}
                      className="px-3 py-1.5 border border-concrete-300 dark:border-concrete-700 hover:bg-terracotta-500 hover:text-white transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete project "${p.title}"?`)) deleteProject(p.id);
                      }}
                      className="px-3 py-1.5 border border-red-400 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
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

      {/* TAB: MATERIALS EDITOR */}
      {activeTab === 'materials' && (
        <div className="space-y-6 font-mono text-xs">
          <div className="flex justify-between items-center">
            <h3 className="font-bold uppercase text-concrete-800 dark:text-concrete-300">Material Exploration Library</h3>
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
              className="px-4 py-2 bg-terracotta-500 text-white font-bold uppercase flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Material</span>
            </button>
          </div>

          {editingMaterial && (
            <form onSubmit={handleSaveMaterial} className="bg-concrete-200 dark:bg-concrete-800 p-6 border border-concrete-300 dark:border-concrete-700 space-y-4">
              <div className="font-bold text-sm text-concrete-900 dark:text-white">
                Editing Material: {editingMaterial.name}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Name</label>
                  <input
                    type="text"
                    value={editingMaterial.name}
                    onChange={(e) => setEditingMaterial({ ...editingMaterial, name: e.target.value })}
                    className="w-full p-2 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Category</label>
                  <input
                    type="text"
                    value={editingMaterial.category}
                    onChange={(e) => setEditingMaterial({ ...editingMaterial, category: e.target.value })}
                    className="w-full p-2 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
              </div>
              <button type="submit" className="px-5 py-2 bg-terracotta-500 text-white font-bold uppercase">
                Save Material
              </button>
            </form>
          )}

          <div className="space-y-2">
            {data.materials.map((m) => (
              <div key={m.id} className="bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700 p-3 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img src={m.textureImage} alt={m.name} className="w-10 h-10 object-cover" />
                  <div>
                    <div className="font-bold text-sm text-concrete-900 dark:text-white">{m.name}</div>
                    <div className="text-[10px] text-concrete-800 dark:text-concrete-300">{m.category}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setEditingMaterial(m)} className="p-2 border border-concrete-300 dark:border-concrete-700">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => deleteMaterial(m.id)} className="p-2 border border-red-400 text-red-600">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: PHOTOGRAPHY EDITOR */}
      {activeTab === 'photos' && (
        <div className="space-y-6 font-mono text-xs">
          <div className="flex justify-between items-center">
            <h3 className="font-bold uppercase text-concrete-800 dark:text-concrete-300">Architectural Photography Gallery ({data.photos.length})</h3>
            <button
              onClick={() =>
                setEditingPhoto({
                  id: `photo-${Date.now()}`,
                  title: 'New Photography Entry',
                  category: 'Brutalist Monoliths',
                  camera: 'Sony A7IV',
                  focalLength: '24mm',
                  aperture: 'f/8',
                  iso: '100',
                  location: 'City, Country',
                  year: '2026',
                  imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
                  description: 'Photo details...',
                })
              }
              className="px-4 py-2 bg-terracotta-500 text-white font-bold uppercase flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Photo</span>
            </button>
          </div>

          {editingPhoto && (
            <form onSubmit={handleSavePhoto} className="bg-concrete-200 dark:bg-concrete-800 p-6 border border-concrete-300 dark:border-concrete-700 space-y-4">
              <div className="font-bold text-sm text-concrete-900 dark:text-white">
                Editing Photo: {editingPhoto.title}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Title</label>
                  <input
                    type="text"
                    value={editingPhoto.title}
                    onChange={(e) => setEditingPhoto({ ...editingPhoto, title: e.target.value })}
                    className="w-full p-2 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Image URL</label>
                  <input
                    type="text"
                    value={editingPhoto.imageUrl}
                    onChange={(e) => setEditingPhoto({ ...editingPhoto, imageUrl: e.target.value })}
                    className="w-full p-2 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
              </div>
              <button type="submit" className="px-5 py-2 bg-terracotta-500 text-white font-bold uppercase">
                Save Photo
              </button>
            </form>
          )}

          <div className="space-y-2">
            {data.photos.map((p) => (
              <div key={p.id} className="bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700 p-3 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img src={p.imageUrl} alt={p.title} className="w-10 h-10 object-cover" />
                  <div>
                    <div className="font-bold text-sm text-concrete-900 dark:text-white">{p.title}</div>
                    <div className="text-[10px] text-concrete-800 dark:text-concrete-300">{p.category} • {p.location}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setEditingPhoto(p)} className="p-2 border border-concrete-300 dark:border-concrete-700">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => deletePhoto(p.id)} className="p-2 border border-red-400 text-red-600">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: RESEARCH EDITOR */}
      {activeTab === 'research' && (
        <div className="space-y-6 font-mono text-xs">
          <div className="flex justify-between items-center">
            <h3 className="font-bold uppercase text-concrete-800 dark:text-concrete-300">Research Papers & Writings ({data.researchPapers.length})</h3>
            <button
              onClick={() =>
                setEditingResearch({
                  id: `res-${Date.now()}`,
                  title: 'New Research Paper Title',
                  journal: 'Journal of Architectural Science',
                  year: '2026',
                  category: 'Thermal Physics',
                  abstract: 'Abstract summary...',
                  readTime: '12 min read',
                  citationCount: 0,
                  pdfUrl: '/research.pdf',
                })
              }
              className="px-4 py-2 bg-terracotta-500 text-white font-bold uppercase flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Research Paper</span>
            </button>
          </div>

          {editingResearch && (
            <form onSubmit={handleSaveResearch} className="bg-concrete-200 dark:bg-concrete-800 p-6 border border-concrete-300 dark:border-concrete-700 space-y-4">
              <div className="font-bold text-sm text-concrete-900 dark:text-white">
                Editing Research: {editingResearch.title}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Title</label>
                  <input
                    type="text"
                    value={editingResearch.title}
                    onChange={(e) => setEditingResearch({ ...editingResearch, title: e.target.value })}
                    className="w-full p-2 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-terracotta-500 font-bold mb-1">Journal</label>
                  <input
                    type="text"
                    value={editingResearch.journal}
                    onChange={(e) => setEditingResearch({ ...editingResearch, journal: e.target.value })}
                    className="w-full p-2 bg-concrete-100 dark:bg-concrete-900 border border-concrete-300 dark:border-concrete-700"
                  />
                </div>
              </div>
              <button type="submit" className="px-5 py-2 bg-terracotta-500 text-white font-bold uppercase">
                Save Research Paper
              </button>
            </form>
          )}

          <div className="space-y-2">
            {data.researchPapers.map((r) => (
              <div key={r.id} className="bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700 p-3 flex justify-between items-center">
                <div>
                  <div className="font-bold text-sm text-concrete-900 dark:text-white">{r.title}</div>
                  <div className="text-[10px] text-concrete-800 dark:text-concrete-300">{r.journal} ({r.year}) • {r.category}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setEditingResearch(r)} className="p-2 border border-concrete-300 dark:border-concrete-700">
                    <Edit3 className="w-3.5 h-3.5" />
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
