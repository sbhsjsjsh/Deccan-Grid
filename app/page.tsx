import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import EnquiryForm from '@/components/EnquiryForm';
import heroStudioImg from '@/src/assets/images/hero_bengaluru_studio_1796848962242.jpg';
import benefitLocalDiscoveryImg from '@/src/assets/images/case_commercial_street_1796848961617.jpg';
import benefit247Img from '@/src/assets/images/benefit_247_business_enquiries_1796879775070.jpg';
import benefitCredibilityImg from '@/src/assets/images/benefit_brand_credibility_desk_1796879775922.jpg';
import benefitMobileImg from '@/src/assets/images/benefit_mobile_first_speed_1796879776981.jpg';
import packageShowcaseImg from '@/src/assets/images/case_restaurant_dining_1796848962459.jpg';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: `Website Developer in Shivajinagar | ${SITE_CONFIG.businessName}`,
    description:
      'Get a complete, mobile-friendly, SEO-ready business website in Shivajinagar, Bengaluru for ₹9,999. Built to rank on Google and bring daily local enquiries.',
    alternates: { canonical: siteUrl },
    openGraph: {
      title: `Website Developer in Shivajinagar | ${SITE_CONFIG.businessName}`,
      description:
        'Complete business website design in Shivajinagar, Bengaluru for ₹9,999 — fast mobile pages, local Google SEO, and direct enquiry capture.',
      url: siteUrl,
    },
  };
}

const WEBSITE_BENEFITS = [
  {
    num: '01',
    label: 'Local Google Visibility',
    title: 'Get found first when Shivajinagar customers search Google',
    description:
      'Before visiting a shop, clinic, or office around Shivajinagar, Commercial Street, or Infantry Road, customers check Google on their phones. A clean SEO-ready website helps your business appear right when nearby buyers are ready to enquire.',
    points: [
      'Structured for Shivajinagar & Bengaluru local Google searches',
      'Connects cleanly with your Google Business Profile and Maps',
    ],
    image: benefitLocalDiscoveryImg,
    alt: 'Local retail showroom in Commercial Street and Shivajinagar attracting nearby customers via Google search',
    href: '/seo-services-in-shivajinagar',
    linkText: 'SEO Services in Shivajinagar',
  },
  {
    num: '02',
    label: '24/7 Lead Capture',
    title: 'Receive business enquiries even after closing hours',
    description:
      'Your shop or office may close in the evening, but customers keep searching late at night and on Sundays. Your website showcases your services, answers common questions, and collects customer enquiries around the clock.',
    points: [
      'Built-in enquiry form captures customer requirements anytime',
      'Never miss interested buyers during peak hours or holidays',
    ],
    image: benefit247Img,
    alt: 'Bengaluru business owner reviewing incoming website customer enquiries on a laptop',
    href: '/website-developer-in-shivajinagar',
    linkText: 'Website Developer in Shivajinagar',
  },
  {
    num: '03',
    label: 'Brand Trust & Credibility',
    title: 'Look established and trustworthy before a customer calls',
    description:
      'Buyers compare businesses online in seconds. Having your own clean, modern website builds immediate confidence—unlike relying only on social media pages or crowded listing directories filled with competitor ads.',
    points: [
      'Dedicated space to present your services, pricing, and location clearly',
      'Zero competitor ads or distractions on your business pages',
    ],
    image: benefitCredibilityImg,
    alt: 'Clean modern business website displayed on a laptop and smartphone on a studio desk',
    href: '/website-design-company-shivajinagar',
    linkText: 'Website Design Company Shivajinagar',
  },
  {
    num: '04',
    label: 'Mobile-First Speed',
    title: 'Open fast on every phone and convert visitors smoothly',
    description:
      'Most local Bengaluru customers browse on smartphones over 4G and 5G networks. We design lightweight, mobile-friendly pages that load quickly, stay easy to read on small screens, and guide visitors straight to your enquiry form.',
    points: [
      'Responsive layout built for comfortable mobile browsing',
      'Fast loading speed that keeps customers on your site',
    ],
    image: benefitMobileImg,
    alt: 'Customer comfortably browsing a fast mobile-friendly business website on a smartphone',
    href: '/web-development-services-shivajinagar',
    linkText: 'Web Development Services Shivajinagar',
  },
];

const PACKAGE_INCLUSIONS = [
  'Up to 5 custom mobile-friendly business pages',
  'Shivajinagar & Bengaluru local SEO + schema setup',
  'Fast-loading design optimized for smartphones',
  'Direct customer enquiry form & location section',
  'SSL security, robots.txt, sitemap & Search Console',
  '100% ownership of your domain and website code',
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium text-slate-500">
                Shivajinagar, Bengaluru · Web Design &amp; Local SEO
              </p>
              <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance leading-[1.08] text-[clamp(2.1rem,3.8vw,3.3rem)]">
                Complete business website for{' '}
                <span className="text-blue-700 tabular-nums">₹9,999</span> — built to rank in Shivajinagar
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-lg">
                Take your shop, clinic, office, or local brand online with a fast, mobile-friendly website engineered to show up on Google across Shivajinagar, Commercial Street, and Bengaluru.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#enquiry"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get Your ₹9,999 Website</span>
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
                One simple ₹9,999 plan · Ready in 5–7 days · 100% domain &amp; website ownership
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

      {/* 2. WEBSITE BENEFITS — EXPLAINED WITH IMAGES */}
      <section id="benefits" className="py-14 lg:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-slate-500">
              Why Your Business Needs a Website
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
              Four clear ways a website brings more customers to your business
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether you run a retail store, clinic, restaurant, or service firm in Bengaluru, here is how a clean website pays for itself every single month.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-t border-slate-200">
            {WEBSITE_BENEFITS.map((item, idx) => {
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

      {/* 3. ONLY ₹9,999 ALL-IN-ONE WEBSITE PLAN — VISUAL BREAKDOWN */}
      <section id="pricing" className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-slate-500">
                One Simple, Transparent Plan
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Everything included in our ₹9,999 website plan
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
                  src={packageShowcaseImg}
                  alt="Local Bengaluru shop and hospitality business growing direct customer orders with a website"
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-display text-lg font-semibold text-slate-950">
                  Built for shops, clinics, cafes &amp; local offices
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Skip confusing tiers and hidden upsells. Launch a fast, professional site your customers can find directly on Google for one flat price.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      All-in-One Business Website Plan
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
                  No confusing packages or hidden lock-in. Just one clear plan designed for Shivajinagar and Bengaluru businesses that want a clean, credible website that ranks on Google.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-700 pt-1">
                  {PACKAGE_INCLUSIONS.map((point) => (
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
                  <span>See industry solutions</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. QUIET ENQUIRY + LOCAL SEO LINKS */}
      <section id="enquiry" className="py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                Ready to launch your ₹9,999 website?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Share a few details about your business and we will respond with a simple launch timeline for our all-in-one ₹9,999 website plan.
              </p>
              <p className="flex items-start gap-2.5 pt-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                <span>Serving {SITE_CONFIG.address.full} &amp; Central Bengaluru</span>
              </p>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                sourceSlug="/"
                defaultArea="Shivajinagar, Bengaluru"
                heading="Request Your ₹9,999 Website"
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
