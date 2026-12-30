export type ServiceGroup = "AI & Agents" | "Data & Cloud" | "Consultancy Nagpur";

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  group: ServiceGroup;
  category: string;
  timeline: string;
  delivery: string;
  summary: string;
  description: string;
  deliverables: string[];
  outcomes: string[];
  stack: string[];
  codeSnippet: string;
  codeLang: string;
  codeFile: string;
  faqs: Array<{ q: string; a: string }>;
}

export type ProjectCategory =
  | "AI Agents"
  | "RAG Systems"
  | "Computer Vision"
  | "Predictive Analytics"
  | "Legal AI"
  | "Healthcare AI"
  | "Finance AI";

export interface ProjectCaseStudy {
  id: string;
  title: string;
  badge: string;
  category: ProjectCategory;
  clientType: string;
  summary: string;
  challenge: string;
  solution: string;
  pipelineSteps: string[];
  technologies: string[];
  impactHeadline: string;
  impactDetail: string;
  codeFilename: string;
  codeSnippet: string;
}

export interface TechNode {
  id: string;
  name: string;
  category: "Foundation" | "Orchestration" | "Modeling" | "Cloud & API";
  tag: string;
  oneLiner: string;
  description: string;
  useCase: string;
}

export interface TechStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  toolIds: string[];
}

export interface CustomerStory {
  id: string;
  name: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
  quote: string;
  segment: "enterprise" | "career";
}

export interface InsightArticle {
  slug: string;
  tag: string;
  title: string;
  readTime: string;
  date: string;
  excerpt: string;
  featured?: boolean;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface FaqItem {
  id: string;
  group: "Nagpur Consultancy & IT Jobs" | "AI Services & Delivery" | "Process & Ownership";
  question: string;
  answer: string;
}
