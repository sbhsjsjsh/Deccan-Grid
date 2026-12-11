import fs from 'fs';
import path from 'path';
import {
  ALL_INITIAL_SUMMARIES,
  materializeSeoPage,
} from './seo-pages-data';
import { ensureBrandMeta, SITE_CONFIG } from './site-config';
import type {
  EnquiryRecord,
  IndexingStatus,
  PageStatus,
  SeoCluster,
  SeoPageRecord,
  SeoPageSummary,
} from './seo-types';

interface PageOverride {
  status?: PageStatus;
  indexing?: IndexingStatus;
  metaTitle?: string;
  metaDescription?: string;
  primaryKeyword?: string;
  relatedKeywords?: string[];
  lastModified?: string;
}

interface StoredAdminHash {
  salt: string;
  hash: string;
}

interface PersistedSeoState {
  overrides: Record<string, PageOverride>;
  customPages: SeoPageRecord[];
  enquiries: EnquiryRecord[];
  adminHash?: StoredAdminHash;
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STATE_FILE = path.resolve(DATA_DIR, 'seo-runtime-state.json');

// O(1) lookup index for all 3,006 initial pages
const BASE_SUMMARY_BY_SLUGKEY = new Map<string, SeoPageSummary>(
  ALL_INITIAL_SUMMARIES.map((p) => [p.slugKey.toLowerCase(), p])
);

const BASE_SUMMARY_BY_SLUG = new Map<string, SeoPageSummary>(
  ALL_INITIAL_SUMMARIES.map((p) => [p.slug.toLowerCase(), p])
);

let memoryState: PersistedSeoState | null = null;

function isSafeStatePath(filePath: string): boolean {
  const resolved = path.resolve(filePath);
  return resolved.startsWith(`${DATA_DIR}${path.sep}`);
}

function loadState(): PersistedSeoState {
  if (memoryState) return memoryState;
  const fallback: PersistedSeoState = {
    overrides: {},
    customPages: [],
    enquiries: [],
  };
  try {
    if (isSafeStatePath(STATE_FILE) && fs.existsSync(STATE_FILE)) {
      const raw = fs.readFileSync(STATE_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<PersistedSeoState>;
      memoryState = {
        overrides:
          parsed.overrides && typeof parsed.overrides === 'object'
            ? parsed.overrides
            : {},
        customPages: Array.isArray(parsed.customPages) ? parsed.customPages : [],
        enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
        adminHash:
          parsed.adminHash &&
          typeof parsed.adminHash.salt === 'string' &&
          typeof parsed.adminHash.hash === 'string'
            ? { salt: parsed.adminHash.salt, hash: parsed.adminHash.hash }
            : undefined,
      };
      return memoryState;
    }
  } catch {
    // Fall back to clean memory state on read-only environments
  }
  memoryState = fallback;
  return memoryState;
}

function persistState(state: PersistedSeoState): void {
  memoryState = state;
  try {
    if (!isSafeStatePath(STATE_FILE)) return;
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
  } catch {
    // Non-fatal in read-only runtimes; in-memory state stays synchronized
  }
}

function applyOverride(
  page: SeoPageSummary,
  override?: PageOverride
): SeoPageSummary {
  if (!override) return page;
  return {
    ...page,
    status: override.status ?? page.status,
    indexing: override.indexing ?? page.indexing,
    metaTitle: override.metaTitle ?? page.metaTitle,
    metaDescription: override.metaDescription ?? page.metaDescription,
    primaryKeyword: override.primaryKeyword ?? page.primaryKeyword,
    relatedKeywords: override.relatedKeywords ?? page.relatedKeywords,
    lastModified: override.lastModified ?? page.lastModified,
  };
}

function toSummary(page: SeoPageRecord): SeoPageSummary {
  return {
    id: page.id,
    pageName: page.pageName,
    slug: page.slug,
    slugKey: page.slugKey,
    isCoreRoute: page.isCoreRoute,
    cluster: page.cluster,
    priority: page.priority,
    primaryKeyword: page.primaryKeyword,
    relatedKeywords: page.relatedKeywords,
    metaTitle: page.metaTitle,
    metaDescription: page.metaDescription,
    h1: page.h1,
    heroSummary: page.heroSummary,
    areaFocus: page.areaFocus,
    priceRange: page.priceRange,
    timeline: page.timeline,
    status: page.status,
    indexing: page.indexing,
    lastModified: page.lastModified,
  };
}

export function getAllPageSummaries(): SeoPageSummary[] {
  const state = loadState();
  const baseWithOverrides = ALL_INITIAL_SUMMARIES.map((p) =>
    applyOverride(p, state.overrides[p.slug])
  );
  const customWithOverrides = state.customPages.map((p) =>
    applyOverride(toSummary(p), state.overrides[p.slug])
  );
  return [...baseWithOverrides, ...customWithOverrides];
}

export function getPageBySlugKey(slugKey: string): SeoPageRecord | undefined {
  const normalized = slugKey.replace(/^\/+|\/+$/g, '').toLowerCase();
  const state = loadState();

  const customMatch = state.customPages.find(
    (p) => p.slugKey.toLowerCase() === normalized
  );
  if (customMatch) {
    const ov = state.overrides[customMatch.slug];
    return ov ? { ...customMatch, ...ov } : customMatch;
  }

  const baseMatch = BASE_SUMMARY_BY_SLUGKEY.get(normalized);
  if (!baseMatch) return undefined;
  const merged = applyOverride(baseMatch, state.overrides[baseMatch.slug]);
  return materializeSeoPage(merged);
}

export function getPageBySlug(slug: string): SeoPageRecord | undefined {
  const clean = slug === '/' ? '' : slug.replace(/^\/+|\/+$/g, '');
  return getPageBySlugKey(clean);
}

export function getLiveIndexableSummaries(): SeoPageSummary[] {
  return getAllPageSummaries().filter(
    (p) =>
      p.status === 'live' &&
      p.indexing === 'indexable' &&
      !p.slug.startsWith('/admin') &&
      !p.slug.startsWith('/api')
  );
}

export interface AdminPagesQuery {
  q?: string;
  cluster?: string;
  statusFilter?: string;
  page?: number;
  pageSize?: number;
}

export function queryAdminPages(params: AdminPagesQuery): {
  items: SeoPageSummary[];
  totalFiltered: number;
  page: number;
  pageSize: number;
  totalPagesCount: number;
} {
  const q = (params.q || '').trim().toLowerCase();
  const cluster = params.cluster && params.cluster !== 'All' ? params.cluster : null;
  const sf = params.statusFilter && params.statusFilter !== 'all' ? params.statusFilter : null;
  const pageSize = Math.min(Math.max(params.pageSize || 50, 10), 200);

  const all = getAllPageSummaries();
  const filtered = all.filter((p) => {
    if (cluster && p.cluster !== cluster) return false;
    if (sf === 'live' && p.status !== 'live') return false;
    if (sf === 'draft' && p.status !== 'draft') return false;
    if (sf === 'indexable' && p.indexing !== 'indexable') return false;
    if (sf === 'noindex' && p.indexing !== 'noindex') return false;
    if (!q) return true;
    return (
      p.pageName.toLowerCase().includes(q) ||
      p.slug.toLowerCase().includes(q) ||
      p.primaryKeyword.toLowerCase().includes(q) ||
      p.metaTitle.toLowerCase().includes(q) ||
      p.areaFocus.toLowerCase().includes(q) ||
      p.relatedKeywords.some((k) => k.toLowerCase().includes(q))
    );
  });

  const totalFiltered = filtered.length;
  const totalPagesCount = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const page = Math.min(Math.max(params.page || 1, 1), totalPagesCount);
  const start = (page - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    totalFiltered,
    page,
    pageSize,
    totalPagesCount,
  };
}

export function getSeoSummaryStats() {
  const all = getAllPageSummaries();
  let livePages = 0;
  let draftPages = 0;
  let indexablePages = 0;
  let noindexPages = 0;
  let sitemapEligiblePages = 0;

  for (const p of all) {
    if (p.status === 'live') livePages++;
    else draftPages++;
    if (p.indexing === 'indexable') indexablePages++;
    else noindexPages++;
    if (p.status === 'live' && p.indexing === 'indexable') {
      sitemapEligiblePages++;
    }
  }

  return {
    totalPages: all.length,
    livePages,
    draftPages,
    indexablePages,
    noindexPages,
    sitemapEligiblePages,
    totalEnquiries: loadState().enquiries.length,
  };
}

export function updatePageSeoFields(
  slug: string,
  updates: Partial<PageOverride>
): SeoPageSummary | null {
  const state = loadState();
  const normalizedSlug = slug.toLowerCase();
  const baseMatch = BASE_SUMMARY_BY_SLUG.get(normalizedSlug);
  const customMatch = state.customPages.find(
    (p) => p.slug.toLowerCase() === normalizedSlug
  );
  if (!baseMatch && !customMatch) return null;

  const targetSlug = baseMatch ? baseMatch.slug : customMatch!.slug;
  const today = new Date().toISOString().slice(0, 10);
  const nextOverride: PageOverride = {
    ...(state.overrides[targetSlug] ?? {}),
    ...updates,
    lastModified: today,
  };

  if (nextOverride.metaTitle) {
    nextOverride.metaTitle = ensureBrandMeta(nextOverride.metaTitle);
  }
  if (nextOverride.metaDescription) {
    nextOverride.metaDescription = ensureBrandMeta(nextOverride.metaDescription);
  }

  const nextState: PersistedSeoState = {
    ...state,
    overrides: {
      ...state.overrides,
      [targetSlug]: nextOverride,
    },
  };
  persistState(nextState);

  const summary = baseMatch ? baseMatch : toSummary(customMatch!);
  return applyOverride(summary, nextOverride);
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

  const state = loadState();
  if (
    BASE_SUMMARY_BY_SLUGKEY.has(cleanKey) ||
    state.customPages.some((p) => p.slugKey.toLowerCase() === cleanKey)
  ) {
    throw new Error('A page with this slug already exists');
  }

  const today = new Date().toISOString().slice(0, 10);
  const rawKeyword = input.primaryKeyword.trim();
  const metaTitle = ensureBrandMeta(rawKeyword);
  const metaDescription = ensureBrandMeta(input.metaDescription.trim());

  const newPage: SeoPageRecord = {
    id: `custom-${Date.now()}`,
    pageName: input.pageName.trim(),
    slug: `/${cleanKey}`,
    slugKey: cleanKey,
    isCoreRoute: false,
    cluster: input.cluster,
    priority: 0.82,
    primaryKeyword: rawKeyword,
    relatedKeywords: input.relatedKeywords.slice(0, 6),
    metaTitle,
    metaDescription,
    h1: input.h1.trim(),
    heroSummary: input.heroSummary.trim(),
    areaFocus: input.areaFocus.trim() || 'Realtors & Real Estate Agencies',
    priceRange: input.priceRange?.trim() || '₹9,999',
    timeline: input.timeline?.trim() || '5 – 7 business days',
    deliverables: [
      'Custom responsive real estate website tailored for mobile buyers',
      'Real estate JSON-LD schema & technical SEO configuration',
      'Direct buyer and seller enquiry capture setup',
      'Google Search Console and XML sitemap synchronization',
    ],
    sections: [
      {
        h2: `Why Realtors Choose ${SITE_CONFIG.businessName} for ${rawKeyword}`,
        paragraphs: [
          input.heroSummary.trim(),
          'We design fast, high-trust real estate websites structured to rank organically on Google and convert active buyers, sellers, and investors without portal lock-in.',
        ],
      },
    ],
    faqs: [
      {
        question: `How soon can you launch a ${rawKeyword.toLowerCase()} website?`,
        answer: `Most real estate websites launch within ${input.timeline?.trim() || '5 – 7 business days'} after confirming scope and details.`,
      },
      {
        question: 'Does the ₹9,999 plan include SEO and full website ownership?',
        answer:
          'Yes. Every build includes clean on-page metadata, fast mobile speeds, schema markup, XML sitemap setup, and 100% ownership of your domain and code.',
      },
    ],
    internalLinks: [
      {
        href: '/website-design-for-realtors',
        anchorText: 'Website Design for Realtors',
        context: 'Core design pillar',
      },
      {
        href: '/seo-strategy-for-real-estate-agents',
        anchorText: 'SEO Strategy for Real Estate Agents',
        context: 'Realtor SEO',
      },
      {
        href: '/locations',
        anchorText: 'All 3,000 Realtor SEO Guides',
        context: 'Blog directory',
      },
    ],
    ctaHeadline: `Launch your ₹9,999 website for ${rawKeyword}`,
    ctaSubtext:
      'Share your real estate niche and receive a clear 5–7 day launch timeline.',
    status: input.status,
    indexing: input.indexing,
    lastModified: today,
  };

  persistState({
    ...state,
    customPages: [newPage, ...state.customPages],
  });

  return newPage;
}

export function addEnquiry(
  input: Omit<EnquiryRecord, 'id' | 'createdAt'>
): EnquiryRecord {
  const state = loadState();
  const record: EnquiryRecord = {
    ...input,
    id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };
  persistState({
    ...state,
    enquiries: [record, ...state.enquiries].slice(0, 500),
  });
  return record;
}

export function getEnquiries(): EnquiryRecord[] {
  return loadState().enquiries;
}

export function getStoredAdminHash(): StoredAdminHash | null {
  return loadState().adminHash ?? null;
}

export function saveStoredAdminHash(salt: string, hash: string): boolean {
  const state = loadState();
  if (state.adminHash) return false;
  persistState({
    ...state,
    adminHash: { salt, hash },
  });
  return true;
}
