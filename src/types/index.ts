export interface Project {
  id: string;
  rank: 1 | 2 | 3 | 4 | 5;
  title: string;
  tagline: string;
  description: string;
  fullDescription: string;
  vision?: string;
  coverImage?: string;
  architectureImage?: string;
  tags: string[];
  category: "AI & ML" | "Healthcare & Systems" | "HealthTech" | "Operations & SaaS" | "Sales & Automation";
  githubUrl: string;
  demoUrl: string;
  caseStudyUrl: string;
  highlights: string[];
  features?: string[];
  architecture?: string[];
  architectureLayers?: {
    layer: string;
    description: string;
    items: string[];
  }[];
  ecosystems?: {
    name: string;
    description: string;
    capabilities: string[];
  }[];
  challenges?: {
    challenge: string;
    solution: string;
  }[];
  statusBreakdown?: {
    implemented: string[];
    planned: string[];
  };
  pilotLocation?: string;
  coreProblem?: string;
  status?: string;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  description?: string;
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string[];
  tags: string[];
  isCurrent?: boolean;
  link?: string;
  statusBadge?: string;
}

export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  university: string;
  expectedGraduation: string;
  location: string;
  coursework: string[];
  cgpaPlaceholder: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: "Hackathon" | "Certification" | "Academic" | "Competition" | "Open Source";
  description: string;
  status: "Verified" | "In Progress" | "Completed";
  link?: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  website?: string;
  resume: string;
}

export interface PersonalInfo {
  name: string;
  headline: string;
  intro: string;
  role: string;
  supportingText: string;
  location: string;
  socials: SocialLinks;
  philosophy: string;
  aboutText: string[];
  interests: string[];
  stats: {
    label: string;
    value: string;
    description: string;
  }[];
}
