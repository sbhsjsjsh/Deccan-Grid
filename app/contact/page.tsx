import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import EnquiryForm from '@/components/EnquiryForm';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: `Contact Website Designer Shivajinagar | ${SITE_CONFIG.businessName}`,
    description:
      'Contact DeccanGrid Studio on Lady Curzon Road, Shivajinagar, Bengaluru for a free website design quote or local SEO audit.',
    alternates: { canonical: `${siteUrl}/contact` },
  };
}

export default function ContactPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs font-medium text-slate-500">
            Contact · Shivajinagar, Bengaluru 560001
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12]">
            Start your website or SEO project
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Tell us a little about your business and we will reply within 4 business hours with a clear INR quote.
          </p>

          <div className="pt-4 border-t border-slate-200 space-y-3 text-sm text-slate-600">
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
              <span>{SITE_CONFIG.address.full}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-slate-400 shrink-0" />
              <a href={`tel:${SITE_CONFIG.phoneHref}`} className="font-medium text-slate-900 hover:text-blue-700">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-blue-700">
                {SITE_CONFIG.email}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-slate-400 shrink-0" />
              <span>{SITE_CONFIG.hours}</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm sourceSlug="/contact" defaultArea="Shivajinagar, Bengaluru" />
        </div>
      </div>
    </div>
  );
}
