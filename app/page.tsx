import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Building2, Check } from 'lucide-react';
import { resolveSiteUrl } from '@/lib/server-url';
import EnquiryForm from '@/components/EnquiryForm';
import heroRealtorImg from '@/src/assets/images/realtor_hero_architecture_1797023209486.jpg';
import benefitSearchImg from '@/src/assets/images/realtor_property_listing_desk_1797023209467.jpg';
import benefit247Img from '@/src/assets/images/benefit_247_business_enquiries_1796879775070.jpg';
import benefitCredibilityImg from '@/src/assets/images/benefit_brand_credibility_desk_1796879775922.jpg';
import benefitMobileImg from '@/src/assets/images/benefit_mobile_first_speed_1796879776981.jpg';
import studioShowcaseImg from '@/src/assets/images/hero_bengaluru_studio_1796848962242.jpg';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: 'Real Estate Website Design for Realtors | DeccanGrid Studio',
    description:
      'Get a complete, mobile-friendly, SEO-ready real estate website for ₹9,999. Built for realtors, brokers, and property advisors to win leads | DeccanGrid Studio',
    alternates: { canonical: siteUrl },
    openGraph: {
      title: 'Real Estate Website Design for Realtors | DeccanGrid Studio',
      description:
        'Complete ₹9,999 real estate website design for realtors — fast mobile pages, organic realtor SEO, and 24/7 buyer & seller lead capture | DeccanGrid Studio',
      url: siteUrl,
    },
  };
}

const REALTOR_BENEFITS = [
  {
    num: '01',
    label: 'Organic Google Visibility',
    title: 'Rank on Google directly instead of renting shared portal leads',
    description:
      'Home buyers, sellers, and property investors search Google before picking a realtor. A clean, SEO-structured website helps your brokerage appear organically when motivated prospects look for representation—without paying per click forever.',
    points: [
      'Engineered with real estate schema, clean URLs, and search-intent headings',
      'Attract exclusive organic leads instead of sharing portal inquiries with rivals',
    ],
    image: benefitSearchImg,
    alt: 'Real estate advisor desk with architectural house floor plans, property keys, and clean tablet listing layout',
    href: '/seo-strategy-for-real-estate-agents',
    linkText: 'SEO Strategy for Real Estate Agents',
  },
  {
    num: '02',
    label: '24/7 Buyer & Seller Lead Capture',
    title: 'Capture viewing requests and seller briefs even during site visits',
    description:
      'Realtors spend hours at property tours, negotiations, and client meetings while buyers browse homes late at night. Your website explains your services clearly and collects qualified property inquiries around the clock.',
    points: [
      'Direct buyer, seller, and investor enquiry forms active 24/7',
      'Zero missed opportunities while you are busy showing properties',
    ],
    image: benefit247Img,
    alt: 'Real estate advisor reviewing incoming buyer and seller website leads on a laptop',
    href: '/buyer-lead-generation-for-realtors',
    linkText: 'Buyer Lead Generation for Realtors',
  },
  {
    num: '03',
    label: 'Instant Seller & Investor Trust',
    title: 'Win exclusive listing mandates with architectural brand credibility',
    description:
      'Property owners evaluate your professionalism online in seconds before signing an exclusive mandate. Having your own minimalist, ad-free real estate website signals authority far better than a generic social link or crowded directory.',
    points: [
      'Showcase your real estate niche, process, and listings without competitor ads',
      'Reinforce your brand name cleanly across every search snippet and page',
    ],
    image: benefitCredibilityImg,
    alt: 'Minimalist real estate website displayed cleanly across laptop and smartphone on a modern desk',
    href: '/website-design-for-realtors',
    linkText: 'Website Design for Realtors',
  },
  {
    num: '04',
    label: 'Fast Mobile Property Experience',
    title: 'Load rapidly on smartphones where property buyers actually browse',
    description:
      'Most home and commercial property searches happen on mobile devices between appointments. We engineer lightweight, responsive real estate pages that open smoothly on mobile data and guide visitors straight into booking a consultation.',
    points: [
      'Mobile-first typography, thumb-friendly forms, and clean visual spacing',
      'Fast page loading that keeps serious property prospects engaged',
    ],
    image: benefitMobileImg,
    alt: 'Property buyer comfortably browsing a fast mobile-friendly realtor website on a smartphone',
    href: '/mobile-first-website-design-for-realtors',
    linkText: 'Mobile-First Website Design for Realtors',
  },
];

const PLAN_INCLUSIONS = [
  'Up to 5 custom mobile-friendly real estate website pages',
  'Real estate SEO structure, JSON-LD schema & clean URLs',
  'Fast smartphone loading optimized for property buyers',
  'Working buyer, seller & investor enquiry capture form',
  'SSL security, robots.txt, dynamic sitemap & Search Console',
  '100% ownership of your domain, files & website code',
];

const QUICK_REALTOR_GUIDES = [
  { href: '/website-design-for-realtors', label: 'Website Design for Realtors' },
  { href: '/website-design-for-luxury-real-estate-agents', label: 'Website Design for Luxury Real Estate Agents' },
  { href: '/seo-strategy-for-real-estate-agents', label: 'SEO Strategy for Real Estate Agents' },
  { href: '/buyer-lead-generation-for-realtors', label: 'Buyer Lead Generation for Realtors' },
  { href: '/seller-lead-generation-for-listing-agents', label: 'Seller Lead Generation for Listing Agents' },
  { href: '/affordable-9999-website-plan-for-realtors', label: 'Affordable ₹9,999 Website Plan for Realtors' },
  { href: '/idx-and-mls-integration-guide-for-realtors', label: 'IDX and MLS Integration Guide for Realtors' },
  { href: '/reducing-portal-dependence-for-real-estate-brokers', label: 'Reducing Portal Dependence for Real Estate Brokers' },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. CLEAN REALTOR HERO */}
      <section className="border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium text-slate-500">
                Real Estate Web Design &amp; Realtor SEO · Built for Agents &amp; Brokers
              </p>
              <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance leading-[1.08] text-[clamp(2.1rem,3.8vw,3.3rem)]">
                Complete real estate website for{' '}
                <span className="text-blue-700 tabular-nums">₹9,999</span> — built to win buyers &amp; sellers
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-lg">
                Give your real estate brand a fast, architectural website engineered to rank organically on Google and capture exclusive buyer, seller, and investor enquiries directly.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#enquiry"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get Your ₹9,999 Realtor Website</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#benefits"
                  className="min-h-[44px] inline-flex items-center gap-1 px-2 text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>See website benefits</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
              <p className="text-xs text-slate-500 pt-1 tabular-nums">
                One simple ₹9,999 plan · Ready in 5–7 days · 100% domain &amp; code ownership
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <Image
                  src={heroRealtorImg}
                  alt="Modern architectural residence with a laptop showcasing a clean real estate property listing website"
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

      {/* 2. WEBSITE BENEFITS FOR REALTORS — EXPLAINED WITH IMAGES */}
      <section id="benefits" className="py-14 lg:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-slate-500">
              Why Every Realtor Needs Their Own Website
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
              Four ways a clean real estate website grows your commissions
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether you represent home buyers, luxury estates, commercial spaces, or new housing developments, owning your website turns organic search traffic into direct deal flow.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-t border-slate-200">
            {REALTOR_BENEFITS.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={item.num}
                  className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  <div
                    className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        referrerPolicy="no-referrer"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-4 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <p className="text-xs font-medium text-slate-500">
                      <span className="font-mono text-blue-700 tabular-nums">{item.num}</span>
                      {' · '}
                      {item.label}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 text-balance leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                    <ul className="space-y-2 pt-1 text-sm text-slate-700">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800"
                      >
                        <span>{item.linkText}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ONLY ₹9,999 ALL-IN-ONE REALTOR WEBSITE PLAN */}
      <section id="pricing" className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-slate-500">
                One Simple, Transparent Plan
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Everything included in our ₹9,999 realtor website plan
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-medium text-blue-700 hover:text-blue-800 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>View full plan details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="relative aspect-[4/3] w-full bg-slate-100">
                <Image
                  src={studioShowcaseImg}
                  alt="DeccanGrid Studio real estate website design and SEO engineering desk"
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-display text-lg font-semibold text-slate-950">
                  Built for independent realtors, brokers &amp; developers
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Stop paying steep recurring platform fees for generic agent templates. Own a fast, clean real estate website engineered for search rankings for one flat price.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      All-in-One Real Estate Website Plan
                    </p>
                    <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 tabular-nums mt-1">
                      ₹9,999
                    </p>
                  </div>
                  <p className="text-xs text-slate-500">
                    One-time price · Ready in 5–7 days
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  No confusing packages or hidden agency lock-in. Just one clear plan crafted for real estate professionals who want a credible website that ranks and brings direct leads.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-700 pt-1">
                  {PLAN_INCLUSIONS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="#enquiry"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Book the ₹9,999 Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/work"
                  className="min-h-[44px] inline-flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors"
                >
                  <span>See real estate solutions</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. QUIET ENQUIRY + REALTOR SEO BLOG DIRECTORY STRIP */}
      <section id="enquiry" className="py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                Ready to launch your ₹9,999 real estate website?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Share a few details about your brokerage or real estate niche and we will reply with a simple 5–7 day launch timeline for our all-in-one ₹9,999 website plan.
              </p>
              <p className="flex items-start gap-2.5 pt-2 text-sm text-slate-600">
                <Building2 className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                <span>Dedicated to independent realtors, brokerages &amp; property developers</span>
              </p>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                sourceSlug="/"
                defaultArea="Residential & Commercial Real Estate"
                heading="Request Your ₹9,999 Realtor Website"
                compact
              />
            </div>
          </div>

          {/* Quiet Internal Link Strip for Realtor SEO Blog Library */}
          <div className="pt-8 border-t border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-900">
                Real Estate Web Design &amp; Realtor SEO Resource Library
              </p>
              <Link
                href="/locations"
                className="text-xs font-medium text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
              >
                <span>Browse all 3,000 Realtor SEO guides</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">
              {QUICK_REALTOR_GUIDES.map((item) => (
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
