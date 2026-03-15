export interface ArticleCardData {
  id: string;
  slug: string;
  title: string;
  authors: AuthorInfo[];
  abstract: string;
  specialty: string;
  articleType: string;
  keywords: string[];
  doi?: string;
  publishedAt: string;
  views: number;
  downloads: number;
  citationCount: number;
}

export interface AuthorInfo {
  name: string;
  orcid?: string;
  institution?: string;
  isCorresponding?: boolean;
}

export interface EditorialBoardMemberData {
  id: string;
  name: string;
  credentials: string;
  role: string;
  specialty: string;
  institution: string;
  bio?: string;
  avatar?: string;
  orcid?: string;
  initials: string;
}

export interface JournalMetrics {
  articlesPublished: number;
  avgTimeToDecision: number;
  aiTriageTurnaround: number;
  reviewerSatisfaction: number;
  openAccessPercent: number;
}

export type ArticleTypeLabel =
  | "Original Research"
  | "Review Article"
  | "Case Report"
  | "Technical Note"
  | "Editorial"
  | "Commentary";

export const ARTICLE_TYPE_MAP: Record<string, ArticleTypeLabel> = {
  ORIGINAL_RESEARCH: "Original Research",
  REVIEW: "Review Article",
  CASE_REPORT: "Case Report",
  TECHNICAL_NOTE: "Technical Note",
  EDITORIAL: "Editorial",
  COMMENTARY: "Commentary",
};

export const SPECIALTIES = [
  "Surgery",
  "Internal Medicine",
  "Ophthalmology",
  "Oncology",
  "Dermatology",
  "Neurology",
  "Emergency & Critical Care",
  "Cardiology",
  "Anesthesiology",
  "Radiology",
  "Pathology",
  "Dentistry",
  "Behavior",
  "Nutrition",
  "Zoological Medicine",
  "Equine",
  "Food Animal",
  "Avian & Exotic",
] as const;
