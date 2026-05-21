// types/index.ts
export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  category: string;
  icon: string;
  items: Skill[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  year: string;
  github: string;
  demo: string;
  category: string;
  icon: string;
}

export interface Achievement {
  id: number;
  title: string;
  award: string;
  detail: string;
  icon: string;
  year: string;
  color: string;
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  gpa: string | null;
  location: string;
}

export interface Certification {
  title: string;
  issuer: string;
  validity: string;
  icon: string;
  color: string;
}

export interface Language {
  name: string;
  level: string;
  proficiency: number;
  flag: string;
}

export interface NavLink {
  label: string;
  href: string;
}
