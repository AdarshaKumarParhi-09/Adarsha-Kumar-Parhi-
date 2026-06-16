export interface ContactInfo {
  phone: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
}

export interface EducationInfo {
  degree: string;
  major: string;
  year: string;
  cgpa: number;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceInfo {
  role: string;
  company: string;
  location: string;
  period: string;
  certificateUrl: string;
  description: string[];
}

export interface ProjectInfo {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  features: string[];
}
