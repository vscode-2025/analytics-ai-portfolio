export type PageId = "overview" | "timeline" | "projects" | "capabilities" | "development";

export interface Project {
  id: string;
  title: string;
  category: string;
  filters: string[];
  summary: string;
  problem: string;
  architecture: string;
  features: string[];
  stack: string[];
  dataSource: string;
  privacy: string;
  status: string;
  publication: boolean;
  repositoryUrl: string | null;
  auditStatus: string;
  challenges: string[];
  lessons: string[];
  future: string[];
  featured: boolean;
  verification: "verified" | "evidence-pending";
}

export interface TimelinePhase {
  id: string;
  phase: string;
  title: string;
  dateRange: string | null;
  summary: string;
  problems: string[];
  methods: string[];
  deliverables: string[];
  technologies: string[];
  relatedProjects: string[];
  evidence: string[];
}

export interface CapabilityGroup {
  group: string;
  capabilities: {
    name: string;
    status: "Implemented" | "Exploring" | "Evidence pending";
    projects: string[];
    evidence: string;
  }[];
}

export interface DevelopmentEntry {
  id: string;
  release: string;
  projectId: string;
  category: string;
  status: string;
  problem: string;
  changes: string[];
  decisions: string[];
  validation: string;
  limitations: string[];
  next: string;
}
