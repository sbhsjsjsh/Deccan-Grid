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
      'Browse all 100 dedicated website design, web development, local SEO, and Bengaluru industry pages serving Shivajinagar, Commercial Street, and central Bengaluru.',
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
      <section className="border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium text-blue-700">
            Local SEO Directory · Shivajinagar &amp; Bengaluru
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] max-w-4xl">
            100 local SEO &amp; website design pages serving Shivajinagar and Bengaluru
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Filter by neighborhood, service capability, local SEO focus, industry vertical, or pricing guide to find the exact solution built for your Bengaluru business.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LocationsDirectoryClient pages={liveSeoPages} />
        </div>
      </section>
    </div>
  );
}
