import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, Phone, Clock, Check } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import { getAllPages } from '@/lib/seo-store';
import EnquiryForm from '@/components/EnquiryForm';
import heroStudioImg from '@/src/assets/images/hero_bengaluru_studio_1796848962242.jpg';
import caseBoutiqueImg from '@/src/assets/images/case_commercial_street_1796848961617.jpg';
import caseClinicImg from '@/src/assets/images/case_clinic_portal_1796848960604.jpg';
import caseCafeImg from '@/src/assets/images/case_restaurant_dining_1796848962459.jpg';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: `Website Developer in Shivajinagar | ${SITE_CONFIG.businessName}`,
    description:
      'Top website developer & web design company in Shivajinagar, Bengaluru. Custom SEO-friendly websites for Commercial Street, Infantry Road & Bengaluru businesses.',
    alternates: { canonical: siteUrl },
    openGraph: {
      title: `Website Developer in Shivajinagar | ${SITE_CONFIG.businessName}`,
      description:
        'Custom website design, web development, and local SEO built in Shivajinagar, Bengaluru to rank #1 and convert local traffic.',
      url: siteUrl,
    },
  };
}

const CASE_STUDIES = [
  {
    image: caseBoutiqueImg,
    alt: 'Commercial Street Bengaluru designer ethnic silk boutique interior',
    sector: 'Commercial Street Retail · E-Commerce & Local SEO',
    client: 'Zari & Loom House, Commercial Street',
    metric: '+184% WhatsApp & Web Orders in 5 Months',
    summary:
      'Replaced a slow legacy catalog with a mobile-first silk lookbook, UPI checkout, and bridal search landing pages targeting central Bengaluru shoppers.',
    quote:
      'Brides now shortlist sarees from our website before walking into our Commercial Street store. Weekend enquiries nearly tripled.',
    author: 'Farhana Begum, Managing Partner',
    href: '/boutique-website-design-commercial-street',
  },
  {
    image: caseClinicImg,
    alt: 'Contemporary specialty dental and medical clinic reception in central Bengaluru',
    sector: 'Tasker Town Healthcare · Booking Portal & Maps SEO',
    client: 'Dr. Rao’s Medical & Dental Clinic, Bengaluru',
    metric: '+142% Direct Online Appointments in 4 Months',
    summary:
      'Built treatment-wise SEO pages, doctor schedule slots, and Google Business Profile optimization to capture high-intent patient searches around Shivajinagar.',
    quote:
      'We reduced missed front-desk calls and now rank in the top three on Google Maps for dental implants near Shivajinagar.',
    author: 'Dr. Anand Rao, Clinical Director',
    href: '/clinic-website-design-shivajinagar',
  },
  {
    image: caseCafeImg,
    alt: 'Artisanal Bengaluru coffee roastery and heritage dining room',
    sector: 'Central Bengaluru Hospitality · Direct Ordering Site',
    client: 'Cantonment Roasters & Bistro, Frazer Town',
    metric: '2.1x Direct Catering & Table Bookings in 90 Days',
    summary:
      'Launched a 1.1-second mobile menu with direct table booking and party catering quote workflows, shifting repeat orders away from high-commission apps.',
    quote:
      'Customers love checking our live menu on their phones without pinching a PDF, and corporate catering bookings doubled.',
    author: 'Nikhil Menon, Co-Founder',
    href: '/restaurant-website-design-shivajinagar',
  },
];

export default function HomePage() {
  const allPages = getAllPages();
  const top10SeoPages = allPages.filter((p) => !p.isCoreRoute && p.status === 'live').slice(0, 10);
  const microLocations = allPages
    .filter((p) => p.cluster === 'Micro-Locations' && p.status === 'live')
    .slice(0, 12);

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION — Proposition */}
      <section className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-medium text-slate-500">
                  Shivajinagar, Bengaluru 560001 · Lady Curzon Road · Local Web &amp; SEO Studio
                </p>
                <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance leading-[1.08] text-[clamp(2.25rem,4vw,3.65rem)]">
                  Website design &amp; local SEO built to rank #1 in Shivajinagar
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  We design fast, mobile-first websites and local search funnels for Commercial Street shops, Lady Curzon Road clinics, Infantry Road firms, and Bengaluru brands that want consistent calls and WhatsApp enquiries.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#enquiry-section"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>Schedule Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link
                    href="/locations"
                    className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-800 hover:text-blue-700 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore 100 Bengaluru SEO Pages</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 pt-1">
                  <span>In-person meetings in Shivajinagar</span>
                  <span aria-hidden="true">·</span>
                  <span>Transparent INR quotes from ₹15,000</span>
                  <span aria-hidden="true">·</span>
                  <span>100% domain &amp; code ownership</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <Image
                  src={heroStudioImg}
                  alt="DeccanGrid Studio web design and local SEO engineering workspace in Shivajinagar, Bengaluru"
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column KPI proof strip below hero split */}
          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
                140+
              </p>
              <p className="text-xs sm:text-sm text-slate-600">
                Bengaluru business websites launched since 2019
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
                1.2s
              </p>
              <p className="text-xs sm:text-sm text-slate-600">
                Median 4G mobile page load across shipped sites
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
                Top 3
              </p>
              <p className="text-xs sm:text-sm text-slate-600">
                Google Maps &amp; organic local pack focus in 560001
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums">
                7–14d
              </p>
              <p className="text-xs sm:text-sm text-slate-600">
                Standard delivery from kickoff to Google indexing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES — Asymmetric Bento Grid */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium text-blue-700">
                Core Capabilities · Shivajinagar &amp; Bengaluru
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                Engineering, design, and local search working as one system
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-medium text-slate-800 hover:text-blue-700 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>View full service breakdown</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Marquee Card 01 (col-span-2) */}
            <article className="lg:col-span-2 bg-white border border-slate-200 rounded-lg p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs text-slate-500">
                  Flagship Service · Next.js, React &amp; Clean WordPress
                </p>
                <h3 className="font-display text-2xl font-semibold text-slate-950">
                  01. Custom Website Design &amp; Development in Shivajinagar
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  We build clean-coded business websites that open in under two seconds on mobile data, answer customer questions clearly, and route enquiries straight to your phone and WhatsApp. Zero bloated themes or slow drag-and-drop scripts.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <Link
                  href="/website-developer-in-shivajinagar"
                  className="font-medium text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
                >
                  Website Developer in Shivajinagar
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/website-design-company-shivajinagar"
                  className="font-medium text-slate-700 hover:text-slate-950 inline-flex items-center gap-1"
                >
                  Website Design Company Shivajinagar
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/web-development-services-shivajinagar"
                  className="font-medium text-slate-700 hover:text-slate-950 inline-flex items-center gap-1"
                >
                  Web Development Services
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>

            {/* Card 02 (col-span-1) */}
            <article className="bg-white border border-slate-200 rounded-lg p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs text-slate-500">
                  Search Authority · Pin Codes 560001 &amp; 560051
                </p>
                <h3 className="font-display text-2xl font-semibold text-slate-950">
                  02. Local SEO &amp; Google Maps Dominance
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Rank above directories whenever buyers search near Shivajinagar, Commercial Street, or Infantry Road using LocalBusiness schema, hyper-local pages, and Google Business optimization.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-2 text-sm">
                <Link
                  href="/seo-services-in-shivajinagar"
                  className="font-medium text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
                >
                  SEO Services in Shivajinagar
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/google-my-business-optimization-shivajinagar"
                  className="font-medium text-slate-700 hover:text-slate-950 inline-flex items-center gap-1"
                >
                  Google Business Profile Optimization
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>

            {/* Card 03 (col-span-1) */}
            <article className="bg-white border border-slate-200 rounded-lg p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs text-slate-500">
                  Retail &amp; D2C · UPI, Razorpay &amp; Shiprocket
                </p>
                <h3 className="font-display text-2xl font-semibold text-slate-950">
                  03. Commercial Street E-Commerce Stores
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Turn walk-in boutiques, jewellery showrooms, and fabric houses into 24/7 online stores with WhatsApp catalog ordering and commission-free checkout.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-2 text-sm">
                <Link
                  href="/ecommerce-website-development-shivajinagar"
                  className="font-medium text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
                >
                  Ecommerce Website Development
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/website-developer-near-commercial-street"
                  className="font-medium text-slate-700 hover:text-slate-950 inline-flex items-center gap-1"
                >
                  Website Developer Near Commercial Street
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>

            {/* Marquee Card 04 (col-span-2) */}
            <article className="lg:col-span-2 bg-white border border-slate-200 rounded-lg p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs text-slate-500">
                  Performance &amp; Paid Acquisition · Measurable INR ROI
                </p>
                <h3 className="font-display text-2xl font-semibold text-slate-950">
                  04. Digital Marketing, Redesigns &amp; Transparent Bengaluru Packages
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  Already have a site that feels dated or gets clicks without phone calls? We run pin-code targeted Google Ads, SEO-safe redesigns with 301 redirect protection, and fixed-price business packages starting at ₹15,000.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <Link
                  href="/digital-marketing-agency-shivajinagar"
                  className="font-medium text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
                >
                  Digital Marketing Agency Shivajinagar
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/affordable-website-design-bengaluru"
                  className="font-medium text-slate-700 hover:text-slate-950 inline-flex items-center gap-1"
                >
                  Affordable Website Design Bengaluru
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/website-design-cost-in-bengaluru"
                  className="font-medium text-slate-700 hover:text-slate-950 inline-flex items-center gap-1"
                >
                  2026 Pricing Breakdown
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. PROOF OF IMPACT — Bengaluru Case Studies */}
      <section className="py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium text-blue-700">
                Verified Local Proof · Central Bengaluru Clients
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                Concrete enquiry growth for neighborhood businesses
              </h2>
            </div>
            <Link
              href="/work"
              className="text-sm font-medium text-slate-800 hover:text-blue-700 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <span>See all case studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.client}
                className="flex flex-col bg-white border border-slate-200 rounded-lg overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full bg-slate-100 border-b border-slate-200">
                  <Image
                    src={cs.image}
                    alt={cs.alt}
                    fill
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <p className="text-xs text-slate-500">{cs.sector}</p>
                    <h3 className="font-display text-xl font-semibold text-slate-950">
                      {cs.client}
                    </h3>
                    <p className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                      {cs.metric}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {cs.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <blockquote className="text-xs text-slate-700 leading-relaxed">
                      &ldquo;{cs.quote}&rdquo;
                    </blockquote>
                    <p className="text-xs font-medium text-slate-900">{cs.author}</p>
                    <Link
                      href={cs.href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                    >
                      <span>Explore this industry solution</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRIORITY LOCAL SEO PAGES & SHIVAJINAGAR COVERAGE MESH */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-medium text-blue-700">
              Top Local Search Guides · Internal Authority Network
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Dedicated guides for Shivajinagar, Commercial Street &amp; Bengaluru buyers
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every neighborhood and business sector in central Bengaluru has distinct customer habits. Browse our top 10 flagship service pages or explore all 100 dedicated local landing pages.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {top10SeoPages.map((page, index) => (
              <Link
                key={page.id}
                href={page.slug}
                className="group p-5 bg-white border border-slate-200 rounded-lg hover:border-blue-700 transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    {String(index + 1).padStart(2, '0')} · {page.areaFocus.split(',')[0]}
                  </p>
                  <h3 className="font-display text-sm font-semibold text-slate-950 group-hover:text-blue-700 transition-colors leading-snug">
                    {page.primaryKeyword}
                  </h3>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span className="truncate">{page.priceRange}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-slate-400 group-hover:text-blue-700" />
                </div>
              </Link>
            ))}
          </div>

          {/* Nearby Micro-Locations Horizontal Directory */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-950">
                  Neighborhoods Served Within 15 Minutes of Our Shivajinagar Studio
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Click any neighborhood for tailored local pricing, timelines, and SEO strategy.
                </p>
              </div>
              <Link
                href="/locations"
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <span>View all 100 SEO pages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2.5 pt-2 border-t border-slate-100">
              {microLocations.map((loc) => (
                <Link
                  key={loc.id}
                  href={loc.slug}
                  className="text-sm text-slate-700 hover:text-blue-700 py-1 truncate transition-colors"
                >
                  {loc.primaryKeyword}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONVERSION & LOCAL ENQUIRY SECTION */}
      <section id="enquiry-section" className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-blue-700">
                  Direct Local Studio · Shivajinagar, Bengaluru
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                  Get a clear website &amp; local SEO plan within 24 hours
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Share your business goals and receive a fixed-scope INR quote plus a complimentary review of how your business currently appears across Shivajinagar Google searches.
                </p>
              </div>

              <ul className="space-y-3 text-sm text-slate-700 pt-2">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <span>Written fixed quote with zero surprise renewal lock-ins</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <span>Direct in-person kickoff on Lady Curzon Road or at your store</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <span>Full Google Search Console, sitemap &amp; Maps setup included</span>
                </li>
              </ul>

              <div className="pt-6 border-t border-slate-200 space-y-3 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                  <span>{SITE_CONFIG.address.full}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                  <a
                    href={`tel:${SITE_CONFIG.phoneHref}`}
                    className="font-medium text-slate-900 hover:text-blue-700"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>{SITE_CONFIG.hours}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm sourceSlug="/" defaultArea="Shivajinagar, Bengaluru" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
