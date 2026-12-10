import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import caseBoutiqueImg from '@/src/assets/images/case_commercial_street_1796848961617.jpg';
import caseCafeImg from '@/src/assets/images/case_restaurant_dining_1796848962459.jpg';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: `Website Design Portfolio Bengaluru | ${SITE_CONFIG.businessName}`,
    description:
      'Explore website design and local SEO solutions built for Commercial Street boutiques, Bengaluru clinics, restaurants, and local businesses.',
    alternates: { canonical: `${siteUrl}/work` },
  };
}

const SOLUTIONS = [
  {
    image: caseBoutiqueImg,
    alt: 'Commercial Street retail boutique showcase',
    area: 'Commercial Street · Retail & E-Commerce',
    name: 'Boutique & Showroom Storefronts',
    summary:
      'Clean mobile lookbooks, category filters, UPI/Razorpay checkout, and local SEO pages tailored for apparel, silk saree, and jewellery stores.',
    href: '/silk-saree-ecommerce-website-bengaluru',
  },
  {
    image: caseCafeImg,
    alt: 'Central Bengaluru coffee roastery and bistro dining room',
    area: 'Shivajinagar & Frazer Town · Hospitality',
    name: 'Restaurant, Cafe & Bakery Websites',
    summary:
      'Fast HTML mobile menus (no pinch-zoom PDFs), direct table booking forms, and catering enquiry workflows designed for local diners.',
    href: '/restaurant-website-design-shivajinagar',
  },
];

const MORE_VERTICALS = [
  {
    title: 'Clinics & Dental Practices',
    summary: 'Doctor profiles, treatment pages, consultation hours, and direct appointment request forms.',
    href: '/clinic-website-design-shivajinagar',
  },
  {
    title: 'Corporate, CA & Law Firms',
    summary: 'Clean editorial company profiles, practice area pages, and structured enquiry capture.',
    href: '/corporate-website-design-shivajinagar',
  },
  {
    title: 'Wholesale & B2B Catalogs',
    summary: 'Searchable digital product catalogs with SKU codes and quick bulk quotation forms.',
    href: '/catalog-website-development-shivajinagar',
  },
];

export default function WorkPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium text-slate-500">
            Industry Solutions · Shivajinagar &amp; Bengaluru
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.12] max-w-2xl">
            Websites tailored to how local Bengaluru businesses sell
          </h1>
        </div>
      </section>

      <section className="py-12 lg:py-16 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {SOLUTIONS.map((item) => (
            <article
              key={item.name}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center pb-10 border-b border-slate-200 last:border-b-0 last:pb-0"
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
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  {item.summary}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-5 text-sm">
                  <Link
                    href={item.href}
                    className="font-medium text-slate-900 hover:text-blue-700 inline-flex items-center gap-1"
                  >
                    <span>Explore details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="font-medium text-blue-700 hover:text-blue-800 underline underline-offset-4"
                  >
                    Request a quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {MORE_VERTICALS.map((v) => (
            <Link
              key={v.title}
              href={v.href}
              className="group bg-white border border-slate-200 rounded-lg p-6 space-y-2 hover:border-blue-700 transition-colors"
            >
              <h3 className="font-display text-lg font-semibold text-slate-950 group-hover:text-blue-700 transition-colors">
                {v.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{v.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
