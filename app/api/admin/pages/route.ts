import { NextRequest, NextResponse } from 'next/server';
import { requireAdminAuth } from '@/lib/admin-auth';
import {
  createCustomSeoPage,
  getAllPages,
  getEnquiries,
  getSeoSummaryStats,
  updatePageSeoFields,
} from '@/lib/seo-store';
import { resolveSiteUrl } from '@/lib/server-url';
import type { IndexingStatus, PageStatus, SeoCluster } from '@/lib/seo-types';

export const dynamic = 'force-dynamic';

const VALID_CLUSTERS: SeoCluster[] = [
  'Core Shivajinagar',
  'Micro-Locations',
  'Web Services',
  'Local SEO & Growth',
  'Bengaluru Industries',
  'Pricing & Hiring',
  'Core Website',
];

export async function GET(req: NextRequest) {
  if (!requireAdminAuth(req)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const siteUrl = await resolveSiteUrl();
  return NextResponse.json(
    {
      ok: true,
      siteUrl,
      stats: getSeoSummaryStats(),
      pages: getAllPages(),
      enquiries: getEnquiries(),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function PATCH(req: NextRequest) {
  if (!requireAdminAuth(req)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const slug = typeof body.slug === 'string' ? body.slug.trim() : '';
    if (!slug.startsWith('/')) {
      return NextResponse.json({ ok: false, error: 'Invalid page slug.' }, { status: 400 });
    }

    const updates: {
      status?: PageStatus;
      indexing?: IndexingStatus;
      metaTitle?: string;
      metaDescription?: string;
      primaryKeyword?: string;
      relatedKeywords?: string[];
    } = {};

    if (body.status === 'live' || body.status === 'draft') {
      updates.status = body.status;
    }
    if (body.indexing === 'indexable' || body.indexing === 'noindex') {
      updates.indexing = body.indexing;
    }
    if (typeof body.metaTitle === 'string' && body.metaTitle.trim().length > 0) {
      updates.metaTitle = body.metaTitle.trim().slice(0, 120);
    }
    if (
      typeof body.metaDescription === 'string' &&
      body.metaDescription.trim().length > 0
    ) {
      updates.metaDescription = body.metaDescription.trim().slice(0, 260);
    }
    if (
      typeof body.primaryKeyword === 'string' &&
      body.primaryKeyword.trim().length > 0
    ) {
      updates.primaryKeyword = body.primaryKeyword.trim().slice(0, 120);
    }
    if (Array.isArray(body.relatedKeywords)) {
      updates.relatedKeywords = body.relatedKeywords
        .filter((k): k is string => typeof k === 'string' && k.trim().length > 0)
        .map((k) => k.trim().slice(0, 80))
        .slice(0, 8);
    }

    const updated = updatePageSeoFields(slug, updates);
    if (!updated) {
      return NextResponse.json({ ok: false, error: 'Page not found.' }, { status: 404 });
    }

    return NextResponse.json({
      ok: true,
      page: updated,
      stats: getSeoSummaryStats(),
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid update payload.' }, { status: 400 });
  }
}

export async function POST(req: NextRequest) {
  if (!requireAdminAuth(req)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const pageName = typeof body.pageName === 'string' ? body.pageName.trim() : '';
    const slugKey = typeof body.slugKey === 'string' ? body.slugKey.trim() : '';
    const primaryKeyword =
      typeof body.primaryKeyword === 'string' ? body.primaryKeyword.trim() : '';
    const metaDescription =
      typeof body.metaDescription === 'string' ? body.metaDescription.trim() : '';
    const h1 = typeof body.h1 === 'string' ? body.h1.trim() : primaryKeyword;
    const heroSummary =
      typeof body.heroSummary === 'string' ? body.heroSummary.trim() : metaDescription;
    const areaFocus =
      typeof body.areaFocus === 'string' && body.areaFocus.trim()
        ? body.areaFocus.trim()
        : 'Shivajinagar, Bengaluru';
    const cluster: SeoCluster =
      typeof body.cluster === 'string' &&
      VALID_CLUSTERS.includes(body.cluster as SeoCluster)
        ? (body.cluster as SeoCluster)
        : 'Core Shivajinagar';
    const status: PageStatus = body.status === 'draft' ? 'draft' : 'live';
    const indexing: IndexingStatus =
      body.indexing === 'noindex' ? 'noindex' : 'indexable';

    const relatedKeywords = Array.isArray(body.relatedKeywords)
      ? body.relatedKeywords
          .filter((k): k is string => typeof k === 'string' && k.trim().length > 0)
          .map((k) => k.trim())
      : typeof body.relatedKeywords === 'string'
        ? body.relatedKeywords
            .split(',')
            .map((k) => k.trim())
            .filter(Boolean)
        : [];

    if (!pageName || !slugKey || !primaryKeyword || !metaDescription) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Page name, slug, primary keyword, and meta description are required.',
        },
        { status: 400 }
      );
    }

    const created = createCustomSeoPage({
      pageName,
      slugKey,
      primaryKeyword,
      relatedKeywords,
      cluster,
      areaFocus,
      metaDescription,
      h1,
      heroSummary,
      priceRange:
        typeof body.priceRange === 'string' ? body.priceRange.trim() : undefined,
      timeline:
        typeof body.timeline === 'string' ? body.timeline.trim() : undefined,
      status,
      indexing,
    });

    return NextResponse.json(
      {
        ok: true,
        page: created,
        stats: getSeoSummaryStats(),
      },
      { status: 201 }
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Could not publish SEO page.';
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
