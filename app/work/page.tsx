import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { resolveSiteUrl } from '@/lib/server-url';
import heroRealtorImg from '@/src/assets/images/realtor_hero_architecture_1797023209486.jpg';
import listingDeskImg from '@/src/assets/images/realtor_property_listing_desk_1797023209467.jpg';
import credibilityImg from '@/src/assets/images/benefit_brand_credibility_desk_1796879775922.jpg';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: 'Real Estate Website Solutions & Layouts | DeccanGrid Studio',
    description:
      'Explore clean website solutions crafted for residential realtors, luxury estate specialists, commercial brokers, and property developers | DeccanGrid Studio',
    alternates: { canonical: `${siteUrl}/work` },
  };
}

const SOLUTIONS = [
  {
    image: heroRealtorImg,
    alt: 'Minimalist luxury real estate property showcase website inside a modern home',
    area: 'Luxury & Residential Realtors',
    name: 'Agent & Estate Showcase Websites',
    summary:
      'Editorial property galleries, crisp floor plan sections, and direct viewing enquiry flows built for independent realtors and luxury specialists.',
    href: '/website-design-for-luxury-real-estate-agents',
  },
  {
    image: listingDeskImg,
    alt: 'Real estate advisor desk with architectural floor plans and digital listing tablet',
    area: 'Listing Agents & Brokerages',
    name: 'Seller Mandate & Valuation Hubs',
    summary:
      'Clear selling process pages, home valuation enquiry forms, and clean brokerage branding that win exclusive mandates from property owners.',
    href: '/seller-lead-generation-for-listing-agents',
  },
  {
    image: credibilityImg,
    alt: 'Commercial real estate and developer portal displayed cleanly on desktop and smartphone',
    area: 'Commercial Brokers & Developers',
    name: 'Project Launches & Commercial Portals',
    summary:
      'Structured project showcases, investment overview sections, and direct site-visit registration pages built for fast mobile conversion.',
    href: '/property-showcase-website-for-real-estate-developers',
  },
];

export default function WorkPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium text-slate-500">
            Real Estate Solutions · Residential, Luxury &amp; Commercial
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.12] max-w-2xl">
            Clean websites tailored for every real estate specialty
          </h1>
          <p className="text-base text-slate-600 max-w-xl leading-relaxed">
            Built for smartphone speed, architectural restraint, and exclusive buyer and seller enquiries—all under our flat ₹9,999 website plan.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SOLUTIONS.map((item) => (
            <div
              key={item.name}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-slate-200 last:border-b-0 last:pb-0"
            >
              <div className="lg:col-span-5 relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs text-slate-500">{item.area}</p>
                <h2 className="font-display text-2xl font-bold text-slate-950">
                  {item.name}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.summary}
                </p>
                <div className="pt-2">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800"
                  >
                    <span>Read the full guide</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
