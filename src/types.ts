export type PageRoute =
  | 'home'
  | 'about'
  | 'vision-mission'
  | 'solutions'
  | 'ai-development'
  | 'ml-analytics'
  | 'ai-automation'
  | 'projects'
  | 'insights'
  | 'contact';

export type ProjectCategory = 'All Cases' | 'RAG & LLM' | 'Predictive ML' | 'Automation';
export type InsightTopic = 'All Topics' | 'RAG Architecture' | 'MLOps' | 'Governance';

export interface ModalContent {
  badge?: string;
  title: string;
  subtitle?: string;
  image?: string;
  sections: {
    heading: string;
    body: string;
  }[];
  metrics?: { label: string; value: string }[];
  actionLabel?: string;
  actionRoute?: PageRoute;
}

export interface CaseStudy {
  id: string;
  category: Exclude<ProjectCategory, 'All Cases'>;
  tagLabel: string;
  title: string;
  summary: string;
  image: string;
  featured?: boolean;
  metrics?: { value: string; label: string }[];
  modal: ModalContent;
}

export interface InsightArticle {
  id: string;
  topic: Exclude<InsightTopic, 'All Topics'>;
  date: string;
  metaTag: string;
  title: string;
  summary: string;
  image?: string;
  featured?: boolean;
  modal: ModalContent;
}
