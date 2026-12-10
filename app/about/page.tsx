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
      'Learn about DeccanGrid Studio in Shivajinagar, Bengaluru — custom website design, development, and local SEO built for neighborhood businesses.',
    alternates: { canonical: `${siteUrl}/about` },
  };
}

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-slate-500">
              About Us · Shivajinagar, Bengaluru
            </p>
            <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.12]">
              A local web studio built for real business results
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {SITE_CONFIG.businessName} works directly with shop owners, clinics, restaurants, and service firms across Shivajinagar and central Bengaluru to build fast websites that rank cleanly on Google.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We focus on clean code, mobile speed, honest INR pricing, and straightforward communication—so you always own your domain, website files, and analytics.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/website-developer-in-shivajinagar"
                className="text-sm font-medium text-slate-700 hover:text-blue-700 underline underline-offset-4"
              >
                Website Developer in Shivajinagar
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-slate-200">
              <Image
                src={heroStudioImg}
                alt="DeccanGrid Studio web design team in Shivajinagar, Bengaluru"
                fill
                referrerPolicy="no-referrer"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
