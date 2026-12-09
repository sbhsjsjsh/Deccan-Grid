import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import heroStudioImg from '@/src/assets/images/hero_bengaluru_studio_1796848962242.jpg';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: `About Website Design Company Shivajinagar | ${SITE_CONFIG.businessName}`,
    description:
      'Meet DeccanGrid Studio on Lady Curzon Road, Shivajinagar, Bengaluru—senior web designers, full-stack engineers, and local SEO specialists since 2019.',
    alternates: { canonical: `${siteUrl}/about` },
  };
}

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-blue-700">
              About Us · Lady Curzon Road, Shivajinagar
            </p>
            <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1]">
              A hands-on web studio rooted in Shivajinagar since 2019
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              We started {SITE_CONFIG.businessName} because Bengaluru shop owners, doctors, and B2B founders deserved better than recycled ₹5,000 templates that never rank—and better than bloated agencies that outsource your work to juniors.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Every project is designed, engineered, and search-optimized right here on Lady Curzon Road near Shivaji Circle and Commercial Street. You speak directly with the engineer writing your code and the strategist tracking your Google rankings.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md"
              >
                <span>Visit Our Shivajinagar Office</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/website-developer-in-shivajinagar"
                className="min-h-[44px] inline-flex items-center px-3 text-sm font-medium text-slate-800 hover:text-blue-700 underline underline-offset-4"
              >
                Website Developer in Shivajinagar
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-slate-200">
              <Image
                src={heroStudioImg}
                alt="DeccanGrid Studio office in Shivajinagar Bengaluru"
                fill
                referrerPolicy="no-referrer"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
            <h2 className="font-display text-lg font-semibold text-slate-950">
              01. Clean Engineering Over Templates
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We write lightweight semantic HTML, TypeScript, and clean CMS structures that pass Google Core Web Vitals out of the box.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
            <h2 className="font-display text-lg font-semibold text-slate-950">
              02. Local Bengaluru Search Context
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              From Commercial Street bridal shopping to Bowring Hospital medical searches, we align your copy and schema with real neighborhood queries.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
            <h2 className="font-display text-lg font-semibold text-slate-950">
              03. 100% Client Ownership
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your domain registrar, Google Search Console, Analytics, and website repository stay in your name—never locked behind vendor hostages.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
