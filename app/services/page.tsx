import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import EnquiryForm from '@/components/EnquiryForm';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: `Web Development Services Shivajinagar | ${SITE_CONFIG.businessName}`,
    description:
      'Custom website design, e-commerce development, and local SEO services in Shivajinagar, Bengaluru with transparent INR pricing.',
    alternates: { canonical: `${siteUrl}/services` },
  };
}

const SERVICE_TIERS = [
  {
    name: 'Local Shops & Clinics',
    title: 'Starter Website',
    price: '₹15,000 – ₹25,000',
    timeline: '5 – 9 days',
    points: [
      '5–7 clean mobile-friendly pages',
      'Shivajinagar LocalBusiness schema & Google Maps link',
      'WhatsApp enquiry button & tap-to-call bar',
      'Search Console & XML sitemap setup',
    ],
    slug: '/small-business-website-design-shivajinagar',
  },
  {
    name: 'Growing Brands & Offices',
    title: 'Growth SEO Website',
    price: '₹32,000 – ₹68,000',
    timeline: '10 – 16 days',
    points: [
      '10–20 custom pages on Next.js or clean WordPress',
      'Targeted Bengaluru local SEO landing pages',
      'Natural copywriting & conversion tracking',
      '90-day post-launch support included',
    ],
    slug: '/custom-website-development-shivajinagar',
  },
  {
    name: 'Retailers & D2C Stores',
    title: 'E-Commerce Store',
    price: '₹45,000 – ₹1,45,000',
    timeline: '14 – 25 days',
    points: [
      'Shopify, WooCommerce, or custom storefront',
      'Razorpay / UPI / COD checkout & GST bills',
      'Shiprocket shipping & WhatsApp order alerts',
      'Collection & product SEO setup',
    ],
    slug: '/ecommerce-website-development-shivajinagar',
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium text-slate-500">
            Services &amp; Pricing · Shivajinagar, Bengaluru
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.12] max-w-2xl">
            Simple, honest website and local SEO packages
          </h1>
          <p className="text-base text-slate-600 max-w-xl leading-relaxed">
            Every build includes clean mobile design, technical SEO, and full ownership of your domain and files.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICE_TIERS.map((tier) => (
            <div
              key={tier.title}
              className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <p className="text-xs text-slate-500">{tier.name}</p>
                <h2 className="font-display text-xl font-semibold text-slate-950">
                  {tier.title}
                </h2>
                <div className="pb-3 border-b border-slate-100">
                  <p className="font-mono text-xl font-semibold text-slate-950 tabular-nums">
                    {tier.price}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{tier.timeline}</p>
                </div>
                <ul className="space-y-2 text-sm text-slate-700">
                  {tier.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={tier.slug}
                className="pt-3 border-t border-slate-100 text-sm font-medium text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
              >
                <span>See details</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm sourceSlug="/services" heading="Ask for a Custom Estimate" compact />
        </div>
      </section>
    </div>
  );
}
