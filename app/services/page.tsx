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
      'Explore custom website design, e-commerce development, local SEO, and Google Maps ranking services in Shivajinagar, Bengaluru by DeccanGrid Studio.',
    alternates: { canonical: `${siteUrl}/services` },
  };
}

const SERVICE_TIERS = [
  {
    name: 'For Local Shops & Clinics',
    title: 'Starter Local Business Website',
    price: '₹15,000 – ₹25,000',
    timeline: '5 – 9 business days',
    points: [
      '5 to 7 responsive pages built for fast 4G mobile loading',
      'LocalBusiness JSON-LD schema pinned to your Bengaluru pin code',
      'Click-to-WhatsApp, tap-to-call bar & validated enquiry form',
      'Google Search Console, XML sitemap & Google Business linkup',
    ],
    slug: '/small-business-website-design-shivajinagar',
    linkLabel: 'Explore Small Business Websites',
  },
  {
    name: 'For Growing Brands & Offices',
    title: 'Growth SEO & Custom Website',
    price: '₹32,000 – ₹68,000',
    timeline: '10 – 16 business days',
    points: [
      '10 to 20 custom-designed pages with Next.js or clean WordPress',
      'Targeted local SEO pages covering Shivajinagar & neighboring areas',
      'Competitor audit, bespoke copywriting & conversion-tested CTAs',
      '90-day post-launch engineering warranty & analytics tracking',
    ],
    slug: '/custom-website-development-shivajinagar',
    linkLabel: 'Explore Custom Development',
  },
  {
    name: 'For Retailers & D2C Stores',
    title: 'Full E-Commerce & Catalog Store',
    price: '₹45,000 – ₹1,45,000',
    timeline: '14 – 28 business days',
    points: [
      'Shopify, WooCommerce, or custom Next.js online storefront',
      'Razorpay / PhonePe / UPI / COD checkout & GST invoicing',
      'Shiprocket / Delhivery courier sync & WhatsApp order alerts',
      'Collection SEO architecture with Product & Offer schema',
    ],
    slug: '/ecommerce-website-development-shivajinagar',
    linkLabel: 'Explore E-Commerce Stores',
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 max-w-4xl">
          <p className="text-xs font-medium text-blue-700">
            Services · Shivajinagar &amp; Bengaluru
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1]">
            Web design, development &amp; local SEO services built for real enquiries
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Every engagement includes clean mobile responsiveness, technical SEO foundations, transparent INR pricing, and full ownership of your domain and source code.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
            Transparent Website &amp; E-Commerce Tiers
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICE_TIERS.map((tier) => (
              <div
                key={tier.title}
                className="bg-white border border-slate-200 rounded-lg p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <p className="text-xs text-slate-500">{tier.name}</p>
                  <h3 className="font-display text-xl font-semibold text-slate-950">
                    {tier.title}
                  </h3>
                  <div className="pb-4 border-b border-slate-100 space-y-1">
                    <p className="font-mono text-2xl font-semibold text-slate-950 tabular-nums">
                      {tier.price}
                    </p>
                    <p className="text-xs text-slate-500">Typical launch: {tier.timeline}</p>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {tier.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={tier.slug}
                  className="pt-4 border-t border-slate-100 text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
                >
                  <span>{tier.linkLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            sourceSlug="/services"
            heading="Request a Custom Proposal for Your Project"
          />
        </div>
      </section>
    </div>
  );
}
