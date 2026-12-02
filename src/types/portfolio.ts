export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  thumbnail: string;
  githubUrl?: string;
  liveUrl?: string;
  status?: string;
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    iconName?: string;
    level?: string;
    color?: string;
  }[];
}

export interface ExperienceItem {
  company: string;
  period: string;
  location?: string;
  role?: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  category: string;
  badgeLabel: string;
  buttonLabel: string;
  url: string;
  verified?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  details?: string;
}
