import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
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
      'Website developer & web design company in Shivajinagar, Bengaluru. Fast, SEO-friendly websites built for Commercial Street, Infantry Road & Bengaluru businesses.',
    alternates: { canonical: siteUrl },
    openGraph: {
      title: `Website Developer in Shivajinagar | ${SITE_CONFIG.businessName}`,
      description:
        'Clean, fast websites and local SEO built in Shivajinagar, Bengaluru to rank on Google and bring steady client enquiries.',
      url: siteUrl,
    },
  };
}

const CORE_SERVICES = [
  {
    num: '01',
    title: 'Website Design & Development',
    description:
      'Clean, fast websites tailored for shops, clinics, offices, and growing brands — built to look sharp and load fast on every phone.',
    href: '/website-developer-in-shivajinagar',
    linkText: 'Website Developer in Shivajinagar',
  },
  {
    num: '02',
    title: 'Local SEO & Google Maps',
    description:
      'On-page SEO, local schema, and Google Business optimization so Shivajinagar and central Bengaluru buyers find you first.',
    href: '/seo-services-in-shivajinagar',
    linkText: 'SEO Services in Shivajinagar',
  },
  {
    num: '03',
    title: 'Online Stores & Redesigns',
    description:
      'UPI-ready e-commerce stores, WhatsApp catalogs, and SEO-safe redesigns with transparent INR pricing starting at ₹15,000.',
    href: '/ecommerce-website-development-shivajinagar',
    linkText: 'Ecommerce Development',
  },
];

const SELECTED_WORK = [
  {
    image: caseBoutiqueImg,
    alt: 'Commercial Street Bengaluru designer ethnic silk boutique',
    name: 'Zari & Loom House',
    area: 'Commercial Street',
    result: '+184% web & WhatsApp orders in 5 months',
    href: '/boutique-website-design-commercial-street',
  },
  {
    image: caseClinicImg,
    alt: 'Bengaluru specialty dental and medical clinic reception',
    name: 'Dr. Rao’s Medical & Dental Clinic',
    area: 'Tasker Town',
    result: '+142% direct online appointments in 4 months',
    href: '/clinic-website-design-shivajinagar',
  },
  {
    image: caseCafeImg,
    alt: 'Central Bengaluru coffee roastery and bistro dining room',
    name: 'Cantonment Roasters & Bistro',
    area: 'Frazer Town',
    result: '2.1x direct catering bookings in 90 days',
    href: '/restaurant-website-design-shivajinagar',
  },
];

const QUICK_LOCAL_LINKS = [
  { href: '/website-developer-in-shivajinagar', label: 'Website Developer in Shivajinagar' },
  { href: '/website-design-company-shivajinagar', label: 'Website Design Company Shivajinagar' },
  { href: '/web-development-services-shivajinagar', label: 'Web Development Services Shivajinagar' },
  { href: '/website-designer-near-shivajinagar', label: 'Website Designer Near Shivajinagar' },
  { href: '/digital-marketing-agency-shivajinagar', label: 'Digital Marketing Agency Shivajinagar' },
  { href: '/website-developer-near-commercial-street', label: 'Website Developer Near Commercial Street' },
  { href: '/affordable-website-design-bengaluru', label: 'Affordable Website Design Bengaluru' },
  { href: '/website-development-company-bengaluru', label: 'Website Development Company Bengaluru' },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. CLEAN HERO */}
      <section className="border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium text-slate-500">
                Shivajinagar, Bengaluru · Web Design &amp; Local SEO
              </p>
              <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance leading-[1.1] text-[clamp(2.1rem,3.8vw,3.35rem)]">
                Clean websites that rank in Shivajinagar and bring real enquiries
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-lg">
                We build fast, mobile-friendly websites and local Google search presence for businesses across Shivajinagar, Commercial Street, Infantry Road, and central Bengaluru.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#enquiry"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Request Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/work"
                  className="min-h-[44px] inline-flex items-center gap-1 px-2 text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View recent work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <p className="text-xs text-slate-500 pt-1">
                Starting from ₹15,000 · Launched in 7–14 days · Direct studio support
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <Image
                  src={heroStudioImg}
                  alt="DeccanGrid Studio web design workspace in Shivajinagar, Bengaluru"
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES — Clean Hairline Editorial List */}
      <section className="py-14 lg:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              What we build for Bengaluru businesses
            </h2>
            <Link
              href="/services"
              className="text-sm font-medium text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>Services &amp; pricing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {CORE_SERVICES.map((svc) => (
              <div
                key={svc.num}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {svc.num}.
                  </span>
                  <h3 className="font-display text-lg font-semibold text-slate-950">
                    {svc.title}
                  </h3>
                </div>
                <p className="md:col-span-5 text-sm text-slate-600 leading-relaxed">
                  {svc.description}
                </p>
                <div className="md:col-span-3 md:text-right">
                  <Link
                    href={svc.href}
                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800"
                  >
                    <span>{svc.linkText}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SELECTED WORK — Calm 3-Column Visual Proof */}
      <section className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Recent local results
            </h2>
            <Link
              href="/work"
              className="text-sm font-medium text-slate-700 hover:text-blue-700 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>All case studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SELECTED_WORK.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group space-y-3 block"
              >
                <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-slate-200 bg-white">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">{item.area}</p>
                  <h3 className="font-display text-base font-semibold text-slate-950 group-hover:text-blue-700 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm font-medium text-slate-700 tabular-nums">
                    {item.result}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. QUIET ENQUIRY + LOCAL AREAS */}
      <section id="enquiry" className="py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                Let’s talk about your website
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Share a quick note and get a clear written INR quote within 4 business hours — or drop by our studio in Shivajinagar.
              </p>
              <div className="pt-3 space-y-2.5 text-sm text-slate-600">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                  <span>{SITE_CONFIG.address.full}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <a
                    href={`tel:${SITE_CONFIG.phoneHref}`}
                    className="font-medium text-slate-900 hover:text-blue-700"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                sourceSlug="/"
                defaultArea="Shivajinagar, Bengaluru"
                heading="Get a Free Quote"
                compact
              />
            </div>
          </div>

          {/* Quiet Internal Link Strip for Local SEO */}
          <div className="pt-8 border-t border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-900">
                Serving Shivajinagar &amp; Central Bengaluru
              </p>
              <Link
                href="/locations"
                className="text-xs font-medium text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
              >
                <span>Browse all 100 Bengaluru SEO guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">
              {QUICK_LOCAL_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-blue-700 underline-offset-4 hover:underline transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
