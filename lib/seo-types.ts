export type SeoCluster =
  | 'Realtor Web Design'
  | 'Realtor SEO & Traffic'
  | 'Real Estate Leads'
  | 'Property Site Features'
  | 'Realtor Growth Blog'
  | 'Cost, Audit & Hiring'
  | 'Core Website';

export const REAL_ESTATE_CLUSTERS: Exclude<SeoCluster, 'Core Website'>[] = [
  'Realtor Web Design',
  'Realtor SEO & Traffic',
  'Real Estate Leads',
  'Property Site Features',
  'Realtor Growth Blog',
  'Cost, Audit & Hiring',
];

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

/**
 * Lightweight metadata summary used for 3,000+ page directories, dynamic /sitemap.xml,
 * and paginated /admin dashboard tables without loading full blog bodies into memory.
 */
export interface SeoPageSummary {
  id: string;
  pageName: string;
  /** Route path starting with '/', e.g. '/' or '/website-design-for-realtors' */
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
  /** Real estate audience / niche segment focus (location-free) */
  areaFocus: string;
  priceRange: string;
  timeline: string;
  status: PageStatus;
  indexing: IndexingStatus;
  lastModified: string;
  /** Optional internal seed metadata for deterministic blog content materialization */
  seedIndex?: number;
  topicAngle?: string;
  segmentLabel?: string;
  intentType?: string;
}

export interface SeoPageRecord extends SeoPageSummary {
  deliverables: string[];
  sections: SeoSectionBlock[];
  faqs: SeoFaq[];
  internalLinks: InternalLinkItem[];
  ctaHeadline: string;
  ctaSubtext: string;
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
