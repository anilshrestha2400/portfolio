export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: ProjectCategory;
}

export type ProjectCategory =
  | "SaaS"
  | "E-commerce"
  | "Hospitality"
  | "Community"
  | "Logistics"
  | "Media"
  | "Business";

export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  location: string;
  description: string[];
  technologies: string[];
  /** Ids of projects (see `projects`) built in this role. */
  projectIds?: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  location: string;
  description: string;
  coursework: string[];
}

export interface Principle {
  title: string;
  description: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  headline: string;
  bio: string;
  location: string;
  availability: string;
  resume: string;
}
