export type SeoCluster =
  | 'Core Shivajinagar'
  | 'Micro-Locations'
  | 'Web Services'
  | 'Local SEO & Growth'
  | 'Bengaluru Industries'
  | 'Pricing & Hiring'
  | 'Core Website';

export type PageStatus = 'live' | 'draft';
export type IndexingStatus = 'indexable' | 'noindex';

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface SeoSectionBlock {
  h2: string;
  paragraphs: string[];
  subpoints?: {
    h3: string;
    detail: string;
  }[];
}

export interface InternalLinkItem {
  href: string;
  anchorText: string;
  context: string;
}

export interface SeoPageRecord {
  id: string;
  pageName: string;
  /** Route path starting with '/', e.g. '/' or '/website-developer-in-shivajinagar' */
  slug: string;
  /** Raw slug segment without leading '/', empty string for home */
  slugKey: string;
  isCoreRoute: boolean;
  cluster: SeoCluster;
  priority: number;
  primaryKeyword: string;
  relatedKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  areaFocus: string;
  priceRange: string;
  timeline: string;
  deliverables: string[];
  sections: SeoSectionBlock[];
  faqs: SeoFaq[];
  internalLinks: InternalLinkItem[];
  ctaHeadline: string;
  ctaSubtext: string;
  status: PageStatus;
  indexing: IndexingStatus;
  lastModified: string;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  businessType: string;
  area: string;
  message: string;
  sourceSlug: string;
  createdAt: string;
}
