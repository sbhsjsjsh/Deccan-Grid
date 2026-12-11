import type { Metadata } from 'next';
import { Building2, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import EnquiryForm from '@/components/EnquiryForm';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: 'Contact Real Estate Web Designer | DeccanGrid Studio',
    description:
      'Contact DeccanGrid Studio to launch your ₹9,999 real estate website or request a realtor SEO review for your brokerage or agency | DeccanGrid Studio',
    alternates: { canonical: `${siteUrl}/contact` },
  };
}

export default function ContactPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs font-medium text-slate-500">
            Contact · Real Estate Web Design &amp; SEO
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12]">
            Start your ₹9,999 real estate website
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Share a few details about your brokerage, specialty, or upcoming property project and we will follow up with a clear 5–7 day launch plan.
          </p>

          <div className="space-y-3 pt-2 text-sm text-slate-700">
            <p className="flex items-start gap-2.5 text-slate-600">
              <Building2 className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
              <span>{SITE_CONFIG.focusLabel}</span>
            </p>
            <p className="flex items-start gap-2.5 text-slate-600">
              <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
              <span>{SITE_CONFIG.hours}</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm
            sourceSlug="/contact"
            defaultArea="Real Estate Agency / Realtor"
            heading="Request Your ₹9,999 Realtor Website"
          />
        </div>
      </div>
    </div>
  );
}
