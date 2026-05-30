export interface PersonalDetails {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  leetcode: string;
  summary: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  impact: string;
  live?: string;
  github?: string;
  year: number;
}

export interface SkillCategories {
  languages: string[];
  computerScience: string[];
  aiml: string[];
  frameworksTools: string[];
  cloudSystems: string[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  summary: string;
  highlights: string[];
  keyMetric: string;
  projectLink?: string;
  certLink?: string;
}

export interface ResearchPaperEntry {
  id: string;
  title: string;
  publisher: string;
  role: string;
  summary: string;
  link: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  gpa: string;
  courses: string[];
}

export interface AchievementEntry {
  id: string;
  title: string;
  organisation: string;
  description: string;
  metric?: string;
  link?: string;
}

export interface ResumeData {
  personal: PersonalDetails;
  projects: ProjectEntry[];
  skills: SkillCategories;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  research: ResearchPaperEntry[];
  achievements: AchievementEntry[];
}
