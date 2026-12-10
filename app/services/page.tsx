import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import EnquiryForm from '@/components/EnquiryForm';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: `Web Development Services Shivajinagar | ${SITE_CONFIG.businessName}`,
    description:
      'One simple ₹9,999 website design and local SEO plan in Shivajinagar, Bengaluru — mobile-friendly pages, Google SEO, and direct enquiry capture.',
    alternates: { canonical: `${siteUrl}/services` },
  };
}

const PLAN_FEATURES = [
  'Up to 5 clean, custom mobile-friendly business pages',
  'Shivajinagar & Bengaluru local SEO + LocalBusiness schema',
  'Fast loading speeds optimized for smartphones on 4G/5G',
  'Working customer enquiry form & service area details',
  'SSL security, robots.txt, dynamic XML sitemap & Search Console',
  '100% ownership of your domain, files, and website code',
];

const RELATED_PILLARS = [
  { href: '/website-developer-in-shivajinagar', label: 'Website Developer in Shivajinagar' },
  { href: '/website-design-company-shivajinagar', label: 'Website Design Company Shivajinagar' },
  { href: '/seo-services-in-shivajinagar', label: 'SEO Services in Shivajinagar' },
];

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium text-slate-500">
            Pricing &amp; Deliverables · Shivajinagar, Bengaluru
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.12] max-w-2xl">
            One simple ₹9,999 website plan — no confusing tiers
          </h1>
          <p className="text-base text-slate-600 max-w-xl leading-relaxed">
            Every Shivajinagar and Bengaluru business gets clean mobile design, local Google SEO setup, and full ownership for one straightforward flat price.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  All-in-One Business Website Plan
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-950 mt-1">
                  Complete Website + Local SEO
                </h2>
              </div>
              <div className="sm:text-right">
                <p className="font-display text-4xl sm:text-5xl font-bold text-slate-950 tabular-nums">
                  ₹9,999
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  One-time price · Launched in 5–7 days
                </p>
              </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700">
              {PLAN_FEATURES.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <a
                href="#service-enquiry"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap"
              >
                <span>Start for ₹9,999</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-blue-700">
                {RELATED_PILLARS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1 hover:text-blue-800"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="service-enquiry" className="py-12 lg:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            sourceSlug="/services"
            heading="Book Your ₹9,999 Website"
            compact
          />
        </div>
      </section>
    </div>
  );
}
