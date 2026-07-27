'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { PortfolioData, CaseStudyProject, MaterialLibraryItem, ArchitecturalPhoto, WorkExperienceItem, ResearchPaper, BioInfo, ThesisProject, ResumeEducation, ResumeAchievement } from '@/types/portfolio';
import { initialPortfolioData } from '@/data/initialData';

const LOCAL_STORAGE_KEY = 'sampath_architectural_portfolio_cms_v1';

interface CMSContextType {
  data: PortfolioData;
  isLoaded: boolean;
  draftMode: boolean;
  toggleDraftMode: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  updateBio: (newBio: BioInfo) => void;
  updateProject: (project: CaseStudyProject) => void;
  deleteProject: (projectId: string) => void;
  updateThesis: (thesis: ThesisProject) => void;
  updateMaterial: (material: MaterialLibraryItem) => void;
  deleteMaterial: (materialId: string) => void;
  updatePhoto: (photo: ArchitecturalPhoto) => void;
  deletePhoto: (photoId: string) => void;
  updateExperience: (exp: WorkExperienceItem) => void;
  updateResearch: (paper: ResearchPaper) => void;
  updateEducation: (education: ResumeEducation[]) => void;
  updateAchievements: (achievements: ResumeAchievement[]) => void;
  updateSkillsList: (skillsList: { category: string; skills: string[] }[]) => void;
  resetToDefault: () => void;
  exportDataJSON: () => void;
  importDataJSON: (jsonString: string) => boolean;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData>(initialPortfolioData);
  const [isLoaded, setIsLoaded] = useState(false);
  const [draftMode, setDraftMode] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setData(parsed);
      }
      const savedDraft = localStorage.getItem('sampath_draft_mode');
      if (savedDraft) {
        setDraftMode(savedDraft === 'true');
      }
      const savedTheme = localStorage.getItem('sampath_dark_mode');
      if (savedTheme === 'false') {
        setDarkMode(false);
      } else {
        setDarkMode(true);
      }
    } catch (e) {
      console.error('Failed to load portfolio data from localStorage', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Synchronize document root dark class whenever darkMode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const saveData = (newData: PortfolioData) => {
    setData(newData);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newData));
    } catch (e) {
      console.error('Failed to save portfolio data to localStorage', e);
    }
  };

  const toggleDraftMode = () => {
    const next = !draftMode;
    setDraftMode(next);
    localStorage.setItem('sampath_draft_mode', String(next));
  };

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem('sampath_dark_mode', String(next));
  };

  const updateBio = (newBio: BioInfo) => {
    saveData({ ...data, bio: newBio });
  };

  const updateProject = (project: CaseStudyProject) => {
    const index = data.projects.findIndex((p) => p.id === project.id);
    let newProjects = [...data.projects];
    if (index >= 0) {
      newProjects[index] = project;
    } else {
      newProjects.unshift(project);
    }
    saveData({ ...data, projects: newProjects });
  };

  const deleteProject = (projectId: string) => {
    const newProjects = data.projects.filter((p) => p.id !== projectId);
    saveData({ ...data, projects: newProjects });
  };

  const updateThesis = (thesis: ThesisProject) => {
    saveData({ ...data, thesis });
  };

  const updateMaterial = (material: MaterialLibraryItem) => {
    const index = data.materials.findIndex((m) => m.id === material.id);
    let newMaterials = [...data.materials];
    if (index >= 0) {
      newMaterials[index] = material;
    } else {
      newMaterials.unshift(material);
    }
    saveData({ ...data, materials: newMaterials });
  };

  const deleteMaterial = (materialId: string) => {
    const newMaterials = data.materials.filter((m) => m.id !== materialId);
    saveData({ ...data, materials: newMaterials });
  };

  const updatePhoto = (photo: ArchitecturalPhoto) => {
    const index = data.photos.findIndex((p) => p.id === photo.id);
    let newPhotos = [...data.photos];
    if (index >= 0) {
      newPhotos[index] = photo;
    } else {
      newPhotos.unshift(photo);
    }
    saveData({ ...data, photos: newPhotos });
  };

  const deletePhoto = (photoId: string) => {
    const newPhotos = data.photos.filter((p) => p.id !== photoId);
    saveData({ ...data, photos: newPhotos });
  };

  const updateExperience = (exp: WorkExperienceItem) => {
    const index = data.experiences.findIndex((e) => e.id === exp.id);
    let newExp = [...data.experiences];
    if (index >= 0) {
      newExp[index] = exp;
    } else {
      newExp.unshift(exp);
    }
    saveData({ ...data, experiences: newExp });
  };

  const updateResearch = (paper: ResearchPaper) => {
    const index = data.researchPapers.findIndex((r) => r.id === paper.id);
    let newPapers = [...data.researchPapers];
    if (index >= 0) {
      newPapers[index] = paper;
    } else {
      newPapers.unshift(paper);
    }
    saveData({ ...data, researchPapers: newPapers });
  };

  const updateEducation = (education: ResumeEducation[]) => {
    saveData({ ...data, education });
  };

  const updateAchievements = (achievements: ResumeAchievement[]) => {
    saveData({ ...data, achievements });
  };

  const updateSkillsList = (skillsList: { category: string; skills: string[] }[]) => {
    saveData({ ...data, skillsList });
  };

  const resetToDefault = () => {
    saveData(initialPortfolioData);
  };

  const exportDataJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `sampath_portfolio_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importDataJSON = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && parsed.bio && parsed.projects) {
        saveData(parsed);
        return true;
      }
    } catch (e) {
      console.error('Invalid JSON file', e);
    }
    return false;
  };

  return (
    <CMSContext.Provider
      value={{
        data,
        isLoaded,
        draftMode,
        toggleDraftMode,
        darkMode,
        toggleDarkMode,
        updateBio,
        updateProject,
        deleteProject,
        updateThesis,
        updateMaterial,
        deleteMaterial,
        updatePhoto,
        deletePhoto,
        updateExperience,
        updateResearch,
        updateEducation,
        updateAchievements,
        updateSkillsList,
        resetToDefault,
        exportDataJSON,
        importDataJSON,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
};
