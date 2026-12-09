import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import EnquiryForm from '@/components/EnquiryForm';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: `Contact Website Designer Shivajinagar | ${SITE_CONFIG.businessName}`,
    description:
      'Contact DeccanGrid Studio on Lady Curzon Road, Shivajinagar, Bengaluru for a free website design quote, local SEO audit, or in-person consultation.',
    alternates: { canonical: `${siteUrl}/contact` },
  };
}

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium text-blue-700">
            Contact Studio · Shivajinagar, Bengaluru 560001
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] max-w-3xl">
            Request your free website quote &amp; local SEO review
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Tell us what you want to build or rank. We respond within 4 business hours with a clear INR scope—or meet you in person on Lady Curzon Road.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 space-y-5">
              <h2 className="font-display text-xl font-semibold text-slate-950">
                Shivajinagar Studio Details
              </h2>
              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-slate-950">Office Address</p>
                    <p className="text-slate-600 mt-0.5">{SITE_CONFIG.address.full}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-slate-950">Phone &amp; WhatsApp</p>
                    <p className="mt-0.5">
                      <a href={`tel:${SITE_CONFIG.phoneHref}`} className="hover:text-blue-700">
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                    </p>
                    <p className="text-slate-600">WhatsApp: {SITE_CONFIG.whatsappDisplay}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-slate-950">Email</p>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-blue-700">
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-slate-950">Studio Hours</p>
                    <p className="text-slate-600">{SITE_CONFIG.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg p-6 space-y-3 text-sm">
              <h3 className="font-display text-base font-semibold text-slate-950">
                Helpful Links Before We Meet
              </h3>
              <ul className="space-y-2 text-blue-700">
                <li>
                  <Link href="/website-design-cost-in-bengaluru" className="hover:underline">
                    Website Design Cost in Bengaluru (2026 Breakdown)
                  </Link>
                </li>
                <li>
                  <Link href="/website-design-packages-bengaluru" className="hover:underline">
                    Compare Fixed-Scope Website Packages
                  </Link>
                </li>
                <li>
                  <Link href="/free-website-seo-audit-shivajinagar" className="hover:underline">
                    What’s Included in Our Free Local SEO Audit
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm sourceSlug="/contact" defaultArea="Shivajinagar, Bengaluru" />
          </div>
        </div>
      </section>
    </div>
  );
}
