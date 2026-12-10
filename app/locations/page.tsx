import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import { getAllPages } from '@/lib/seo-store';
import LocationsDirectoryClient from '@/components/LocationsDirectoryClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: `Shivajinagar Bengaluru Web Design Areas | ${SITE_CONFIG.businessName}`,
    description:
      'Browse all 120 dedicated website design, web development, local SEO, and Bengaluru industry pages serving Shivajinagar, Commercial Street, and central Bengaluru.',
    alternates: { canonical: `${siteUrl}/locations` },
  };
}

export default function LocationsPage() {
  const liveSeoPages = getAllPages()
    .filter((p) => !p.isCoreRoute && p.status === 'live')
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      pageName: p.pageName,
      primaryKeyword: p.primaryKeyword,
      cluster: p.cluster,
      areaFocus: p.areaFocus,
      priceRange: p.priceRange,
      timeline: p.timeline,
    }));

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium text-slate-500">
            Service Directory · Shivajinagar &amp; Bengaluru
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.12] max-w-3xl">
            Areas, services &amp; industries we serve in Bengaluru
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl">
            Filter by neighborhood, service, or business category below.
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
