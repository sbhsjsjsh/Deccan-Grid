import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { resolveSiteUrl } from '@/lib/server-url';
import heroRealtorImg from '@/src/assets/images/realtor_hero_architecture_1797023209486.jpg';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: 'About Real Estate Web Design Studio | DeccanGrid Studio',
    description:
      'Learn about DeccanGrid Studio — a dedicated web design and SEO studio helping realtors, brokers, and developers launch ₹9,999 websites | DeccanGrid Studio',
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
              About DeccanGrid Studio · Real Estate Web &amp; SEO
            </p>
            <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.12]">
              A web design studio focused on real estate growth
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              DeccanGrid Studio builds clean, search-engineered websites for independent realtors, real estate agencies, commercial property brokers, and developers.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We replace bloated agent templates and recurring portal lock-in with fast mobile pages, honest ₹9,999 flat pricing, strong organic SEO structure, and 100% ownership of your domain and code.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors"
              >
                <span>Start for ₹9,999</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/locations"
                className="min-h-[44px] inline-flex items-center text-sm font-medium text-slate-700 hover:text-blue-700"
              >
                Explore 3,000 Realtor SEO Guides
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
              <Image
                src={heroRealtorImg}
                alt="DeccanGrid Studio architectural real estate website presentation"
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
