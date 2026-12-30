export type ProjectStatus =
  | "completed"
  | "deployed"
  | "internship"
  | "in-development";

export interface CaseStudySection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  year: string;
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  stack: string[];
  featuredOrder: number;
  isFeatured?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  diagramType?: "weatherstream" | "sql-terminal" | "financial-bi" | "wildlife" | "fake-news";
  overview: string;
  problem: string;
  solution: string;
  sections: CaseStudySection[];
  evidenceNote: string;
}

export interface VentureItem {
  slug: "sozo-connects" | "sozo";
  name: string;
  displayLines: string[];
  tagline: string;
  category: string;
  status: string;
  statusDetail: string;
  summary: string;
  externalUrl?: string;
  externalLabel?: string;
  relationship?: string;
  services?: string[];
  pillars?: { title: string; detail: string }[];
  problem?: string;
  vision?: string;
  limitations?: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  subtitle: string;
  location?: string;
  bullets?: string[];
  kind: "education" | "experience" | "venture";
}

export interface CredentialItem {
  title: string;
  issuer: string;
  year?: string;
  category: "certification" | "language" | "volunteering";
}

export interface EcosystemCategory {
  id: string;
  title: string;
  summary: string;
  skills: string[];
  linkedProjects: { label: string; href: string }[];
}
