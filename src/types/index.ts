export interface Project {
  title: string;
  slug: string;
  description: string;
  shortSummary?: string;
  longDescription: string;
  architecture: string;
  architectureFlow?: string[];
  problemStatement: string;
  scalability: string;
  futureImprovements: string;
  architecturePattern: string;
  stack: string[];
  resumeHighlights?: string[];
  challenges: string[];
  decisions: string[];
  github?: string;
  demo?: string;
  caseStudy?: string;
  featured: boolean;
  repositorySize?: string;
  apiCount?: string;
  database?: string;
  stats?: { label: string; value: string }[];
}

export interface TechCategory {
  category: string;
  description: string;
  items: TechItem[];
}

export interface TechItem {
  name: string;
  description: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  type: 'education' | 'project' | 'leadership' | 'learning';
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  description: string;
  type: 'technical' | 'leadership';
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface EngineeringInterest {
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}
