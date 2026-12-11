import fs from 'fs';
import path from 'path';
import { ALL_INITIAL_PAGES } from './seo-pages-data';
import { SITE_CONFIG } from './site-config';
import type {
  EnquiryRecord,
  IndexingStatus,
  PageStatus,
  SeoCluster,
  SeoPageRecord,
} from './seo-types';

interface PersistedState {
  overrides: Record<
    string,
    Partial<
      Pick<
        SeoPageRecord,
        | 'status'
        | 'indexing'
        | 'metaTitle'
        | 'metaDescription'
        | 'primaryKeyword'
        | 'relatedKeywords'
        | 'lastModified'
      >
    >
  >;
  customPages: SeoPageRecord[];
  enquiries: EnquiryRecord[];
  adminCredentialHash?: {
    salt: string;
    hash: string;
    claimedAt: string;
  };
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STATE_FILE = path.resolve(DATA_DIR, 'seo-runtime-state.json');

// Confine persistence path strictly inside DATA_DIR
function assertSafePath(target: string): void {
  const resolved = path.resolve(target);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
}

declare global {
  var __deccanGridState: PersistedState | undefined;
}

function loadState(): PersistedState {
  if (globalThis.__deccanGridState) {
    return globalThis.__deccanGridState;
  }

  let initial: PersistedState = {
    overrides: {},
    customPages: [],
    enquiries: [],
  };

  try {
    assertSafePath(STATE_FILE);
    if (fs.existsSync(STATE_FILE)) {
      const raw = fs.readFileSync(STATE_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      initial = {
        overrides: parsed.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : {},
        customPages: Array.isArray(parsed.customPages) ? parsed.customPages : [],
        enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
        adminCredentialHash: parsed.adminCredentialHash,
      };
    }
  } catch {
    // Fallback cleanly to in-memory state if filesystem is read-only
  }

  globalThis.__deccanGridState = initial;
  return initial;
}

function saveState(state: PersistedState): void {
  globalThis.__deccanGridState = state;
  try {
    assertSafePath(STATE_FILE);
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
  } catch {
    // In-memory state stays updated even in read-only environments
  }
}

export function getAllPages(): SeoPageRecord[] {
  const state = loadState();
  const mergedInitial = ALL_INITIAL_PAGES.map((page) => {
    const patch = state.overrides[page.slug];
    if (!patch) return page;
    return {
      ...page,
      ...patch,
    };
  });

  const mergedCustom = state.customPages.map((page) => {
    const patch = state.overrides[page.slug];
    if (!patch) return page;
    return {
      ...page,
      ...patch,
    };
  });

  return [...mergedInitial, ...mergedCustom];
}

export function getPageBySlugKey(slugKey: string): SeoPageRecord | undefined {
  const normalized = slugKey.replace(/^\/+|\/+$/g, '').toLowerCase();
  return getAllPages().find((p) => p.slugKey.toLowerCase() === normalized);
}

export function getLiveIndexablePages(): SeoPageRecord[] {
  return getAllPages().filter(
    (p) => p.status === 'live' && p.indexing === 'indexable'
  );
}

export function getSeoSummaryStats() {
  const pages = getAllPages();
  const enquiries = getEnquiries();
  return {
    totalPages: pages.length,
    livePages: pages.filter((p) => p.status === 'live').length,
    draftPages: pages.filter((p) => p.status === 'draft').length,
    indexablePages: pages.filter((p) => p.indexing === 'indexable').length,
    noindexPages: pages.filter((p) => p.indexing === 'noindex').length,
    sitemapEligiblePages: pages.filter(
      (p) => p.status === 'live' && p.indexing === 'indexable'
    ).length,
    totalEnquiries: enquiries.length,
  };
}

export function updatePageSeoFields(
  slug: string,
  updates: {
    status?: PageStatus;
    indexing?: IndexingStatus;
    metaTitle?: string;
    metaDescription?: string;
    primaryKeyword?: string;
    relatedKeywords?: string[];
  }
): SeoPageRecord | null {
  const all = getAllPages();
  const target = all.find((p) => p.slug === slug);
  if (!target) return null;

  const state = loadState();
  const today = new Date().toISOString().slice(0, 10);
  state.overrides[slug] = {
    ...(state.overrides[slug] || {}),
    ...updates,
    lastModified: today,
  };
  saveState(state);

  return getAllPages().find((p) => p.slug === slug) || null;
}

export interface CreateSeoPageInput {
  pageName: string;
  slugKey: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  cluster: SeoCluster;
  areaFocus: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  priceRange?: string;
  timeline?: string;
  status: PageStatus;
  indexing: IndexingStatus;
}

export function createCustomSeoPage(input: CreateSeoPageInput): SeoPageRecord {
  const cleanKey = input.slugKey
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (!cleanKey || cleanKey === 'admin' || cleanKey === 'api') {
    throw new Error('Invalid or reserved slug');
  }

  const all = getAllPages();
  if (all.some((p) => p.slugKey.toLowerCase() === cleanKey)) {
    throw new Error('A page with this slug already exists');
  }

  const today = new Date().toISOString().slice(0, 10);
  const businessName = SITE_CONFIG.businessName;
  const brandMetaSuffix = '| DeccanGrid';
  const rawKeyword = input.primaryKeyword.trim();
  const metaTitle = rawKeyword.toLowerCase().includes('| deccangrid')
    ? rawKeyword
    : `${rawKeyword} ${brandMetaSuffix}`;
  const rawDescription = input.metaDescription.trim();
  const metaDescription = rawDescription.toLowerCase().includes('| deccangrid')
    ? rawDescription
    : `${rawDescription} ${brandMetaSuffix}`;

  const newPage: SeoPageRecord = {
    id: `custom-${Date.now()}`,
    pageName: input.pageName.trim(),
    slug: `/${cleanKey}`,
    slugKey: cleanKey,
    isCoreRoute: false,
    cluster: input.cluster,
    priority: 0.8,
    primaryKeyword: rawKeyword,
    relatedKeywords: input.relatedKeywords.slice(0, 6),
    metaTitle,
    metaDescription,
    h1: input.h1.trim(),
    heroSummary: input.heroSummary.trim(),
    areaFocus: input.areaFocus.trim() || 'Shivajinagar, Bengaluru',
    priceRange: input.priceRange?.trim() || '₹9,999',
    timeline: input.timeline?.trim() || '7 – 14 business days',
    deliverables: [
      'Custom responsive website design tailored for mobile buyers',
      'LocalBusiness JSON-LD schema & technical SEO configuration',
      'Direct WhatsApp & enquiry lead capture setup',
      'Google Search Console and XML sitemap synchronization',
    ],
    sections: [
      {
        h2: `Why Choose ${businessName} for ${input.primaryKeyword.trim()}`,
        paragraphs: [
          input.heroSummary.trim(),
          `Serving Shivajinagar, Commercial Street, and central Bengaluru, we build fast, conversion-oriented websites structured to capture high-intent local traffic.`,
        ],
      },
    ],
    faqs: [
      {
        question: `How soon can you launch a ${input.primaryKeyword.trim().toLowerCase()} project?`,
        answer: `Most projects launch within ${input.timeline?.trim() || '7 – 14 business days'} after finalizing scope and content.`,
      },
      {
        question: 'Does this page include local SEO for Shivajinagar & Bengaluru?',
        answer:
          'Yes. Every build includes clean on-page metadata, fast mobile speeds, local schema markup, and Google Business Profile alignment.',
      },
    ],
    internalLinks: [
      {
        href: '/website-developer-in-shivajinagar',
        anchorText: 'Website Developer in Shivajinagar',
        context: 'Core Shivajinagar pillar',
      },
      {
        href: '/website-design-company-shivajinagar',
        anchorText: 'Website Design Company Shivajinagar',
        context: 'Design pillar',
      },
      {
        href: '/web-development-services-shivajinagar',
        anchorText: 'Web Development Services Shivajinagar',
        context: 'Development overview',
      },
      {
        href: '/locations',
        anchorText: 'Browse All Shivajinagar & Bengaluru Service Areas',
        context: 'Directory hub',
      },
    ],
    ctaHeadline: `Ready to start your ${input.primaryKeyword.trim()} project?`,
    ctaSubtext:
      'Request a clear INR quote and complimentary local SEO review from our Shivajinagar studio.',
    status: input.status,
    indexing: input.indexing,
    lastModified: today,
  };

  const state = loadState();
  state.customPages.push(newPage);
  saveState(state);
  return newPage;
}

export function getEnquiries(): EnquiryRecord[] {
  return [...loadState().enquiries].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export function addEnquiry(
  input: Omit<EnquiryRecord, 'id' | 'createdAt'>
): EnquiryRecord {
  const record: EnquiryRecord = {
    ...input,
    id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };
  const state = loadState();
  state.enquiries.unshift(record);
  if (state.enquiries.length > 200) {
    state.enquiries = state.enquiries.slice(0, 200);
  }
  saveState(state);
  return record;
}

export function getStoredAdminHash() {
  return loadState().adminCredentialHash || null;
}

export function saveStoredAdminHash(salt: string, hash: string): boolean {
  const state = loadState();
  if (state.adminCredentialHash) {
    return false; // Already claimed — atomic lock
  }
  state.adminCredentialHash = {
    salt,
    hash,
    claimedAt: new Date().toISOString(),
  };
  saveState(state);
  return true;
}
