export type TemplateId = 'modern' | 'classic' | 'minimal';
export type FontFamilyId = 'sans' | 'serif' | 'mono';
export type FontSizeId = 'small' | 'medium' | 'large';
export type SectionKey =
  | 'summary'
  | 'experience'
  | 'projects'
  | 'education'
  | 'skills'
  | 'certifications';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  techStack: string[];
  startDate: string;
  endDate: string;
  url: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationDate: string;
  gpa: string;
  highlights: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface ResumeSettings {
  template: TemplateId;
  accentColor: string;
  fontFamily: FontFamilyId;
  fontSize: FontSizeId;
  sectionOrder: SectionKey[];
  hiddenSections: SectionKey[];
}

export interface Resume {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
  settings: ResumeSettings;
}

export const SECTION_METADATA: Record<
  SectionKey,
  { label: string; description: string }
> = {
  summary: {
    label: 'Professional Summary',
    description: 'Concise overview of your background and impact',
  },
  experience: {
    label: 'Work Experience',
    description: 'Roles, companies, timelines, and achievements',
  },
  projects: {
    label: 'Projects',
    description: 'Notable technical or personal builds',
  },
  education: {
    label: 'Education',
    description: 'Degrees, institutions, and coursework',
  },
  skills: {
    label: 'Technical Skills',
    description: 'Grouped languages, frameworks, and tools',
  },
  certifications: {
    label: 'Certifications & Awards',
    description: 'Credentials, licenses, and recognitions',
  },
};
