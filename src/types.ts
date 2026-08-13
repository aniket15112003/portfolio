export interface Skill {
  name: string;
  category: 'backend' | 'frontend' | 'mobile' | 'ai_cv' | 'tools';
  description: string;
  level?: string;
  iconName: string;
  featured?: boolean;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  longDescription: string;
  techStack: string[];
  features: string[];
  layoutType: 'featured' | 'dashboard' | 'mobile' | 'interactive' | 'split' | 'card';
  badgeColor?: string;
  githubUrl?: string;
  liveUrl?: string;
  mockupType: 'ai_attendance' | 'laravel_enterprise' | 'restaurant_pos' | 'apna_mess' | 'three_restaurant' | 'neve_samaj' | 'admissions' | 'duradecor';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  technologies: string[];
  highlights: string[];
  isCurrent?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  achievement?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  technologies: string[];
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string;
}
