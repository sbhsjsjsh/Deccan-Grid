import type { Metadata } from 'next';
import { ensureBrandMeta } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import { getAllPageSummaries } from '@/lib/seo-store';
import LocationsDirectoryClient from '@/components/LocationsDirectoryClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: ensureBrandMeta('Real Estate SEO & Web Design Guides for Realtors'),
    description: ensureBrandMeta(
      'Browse 3,000 real estate website design, realtor SEO, property lead generation, and brokerage growth guides built for independent realtors and agencies.'
    ),
    alternates: { canonical: `${siteUrl}/locations` },
  };
}

export default function LocationsPage() {
  const liveSeoPages = getAllPageSummaries()
    .filter((p) => !p.isCoreRoute && p.status === 'live')
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      primaryKeyword: p.primaryKeyword,
      cluster: p.cluster,
      areaFocus: p.areaFocus,
    }));

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium text-slate-500">
            Real Estate SEO Library · {liveSeoPages.length.toLocaleString('en-IN')} Guides
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.12] max-w-3xl">
            Real Estate Web Design &amp; Realtor SEO Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Explore search-intent guides covering realtor website design, organic property SEO, direct buyer and seller lead generation, and conversion features.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <LocationsDirectoryClient pages={liveSeoPages} />
        </div>
      </section>
    </div>
  );
}
