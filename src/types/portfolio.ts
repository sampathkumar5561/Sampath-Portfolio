export type ProjectCategory = 'Academic' | 'Thesis' | 'Professional' | 'Executed';

export interface ProjectDrawing {
  title: string;
  type: 'Plan' | 'Section' | 'Elevation' | 'Axonometric' | 'Detail' | 'Site Plan';
  imageUrl: string;
  caption: string;
}

export interface ProjectMaterial {
  name: string;
  type: string;
  description: string;
  sustainabilityRating: number; // 1-5
}

export interface CaseStudyProject {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  category: ProjectCategory;
  isFeatured: boolean;
  location: string;
  year: string;
  studio?: string;
  area: string; // e.g., "4,500 m²"
  role: string;
  software: string[];
  status: string; // e.g. "Completed / Built", "Academic Monograph", "Under Construction"
  heroImage: string;
  secondaryImages: string[];
  sketchVsRender?: {
    sketchUrl: string;
    renderUrl: string;
    description: string;
  };
  summary: string;
  concept: {
    title: string;
    description: string;
    keyDrivers: string[];
  };
  siteAnalysis: {
    context: string;
    climateResponse: string;
    sunWindStrategy: string;
    topographyNotes: string;
  };
  drawings: ProjectDrawing[];
  materials: ProjectMaterial[];
  constructionDetails?: {
    title: string;
    description: string;
    detailImageUrl: string;
  }[];
  finalOutcome: string;
  lessonsLearned: string[];
}

export interface ThesisProject extends CaseStudyProject {
  researchQuestion: string;
  background: string;
  siteSelectionReason: string;
  historicalContext: string;
  passiveDesignStrategies: string[];
  masterPlanDescription: string;
  thesisDocumentPdfUrl: string;
  solarRadiationScore: string;
  carbonOffsetEstimate: string;
}

export interface MaterialLibraryItem {
  id: string;
  name: string;
  slug: string;
  category: string; // e.g., "Mineral", "Bio-Based", "Metals", "Ceramics"
  description: string;
  applications: string[];
  advantages: string[];
  disadvantages: string[];
  textureImage: string;
  projectsUsed: string[];
  environmentalImpact: string;
  sustainabilityRating: number; // 1 to 5
  thermalMassRating: 'High' | 'Medium' | 'Low';
  embodiesCarbonRating: 'Low' | 'Medium' | 'High';
  constructionNotes: string;
}

export interface ArchitecturalPhoto {
  id: string;
  title: string;
  category: 'Architecture' | 'Materials' | 'Urban' | 'Landscape' | 'Construction' | 'Black and White';
  imageUrl: string;
  location: string;
  year: string;
  camera: string;
  focalLength: string;
  aperture: string;
  iso: string;
  description: string;
}

export interface WorkExperienceItem {
  id: string;
  company: string;
  location: string;
  duration: string;
  role: string;
  responsibilities: string[];
  projectsWorkedOn: string[];
  constructionExposure: string;
  siteVisits: string[];
  softwareUsed: string[];
  skillsLearned: string[];
  images: string[];
}

export interface ExecutedProjectItem {
  id: string;
  title: string;
  client: string;
  company: string;
  projectType: string;
  location: string;
  role: string;
  responsibilities: string[];
  executionPhotos: string[];
  constructionProgress: string; // e.g. "Phase 3: Structural Framing Complete"
  challenges: string;
  solutions: string;
  contribution: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  category: string;
  abstract: string;
  year: string;
  pdfUrl: string;
  readingTime: string;
  publication: string;
  citations: number;
  tags: string[];
}

export interface ResumeEducation {
  institution: string;
  degree: string;
  duration: string;
  highlights: string[];
}

export interface ResumeAchievement {
  title: string;
  year: string;
  organization: string;
  description: string;
}

export interface BioInfo {
  name: string;
  title: string;
  taglines: string[];
  activeTaglineIndex: number;
  portraitUrl: string;
  biography: string;
  journey: string;
  designPhilosophy: string;
  areasOfInterest: string[];
  futureGoals: string[];
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  instagram: string;
  behance: string;
  github: string;
}

export interface PortfolioData {
  bio: BioInfo;
  projects: CaseStudyProject[];
  thesis: ThesisProject;
  materials: MaterialLibraryItem[];
  photos: ArchitecturalPhoto[];
  experiences: WorkExperienceItem[];
  executedProjects: ExecutedProjectItem[];
  researchPapers: ResearchPaper[];
  education: ResumeEducation[];
  achievements: ResumeAchievement[];
  skillsList: {
    category: string;
    skills: string[];
  }[];
}
