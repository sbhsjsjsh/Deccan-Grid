'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';

const TOP_LOCAL_PILLARS = [
  {
    href: '/website-developer-in-shivajinagar',
    label: 'Website Developer in Shivajinagar',
  },
  {
    href: '/website-design-company-shivajinagar',
    label: 'Website Design Company Shivajinagar',
  },
  {
    href: '/web-development-services-shivajinagar',
    label: 'Web Development Services Shivajinagar',
  },
  {
    href: '/website-designer-near-shivajinagar',
    label: 'Website Designer Near Shivajinagar',
  },
  {
    href: '/website-developer-near-commercial-street',
    label: 'Website Developer Near Commercial Street',
  },
  {
    href: '/seo-services-in-shivajinagar',
    label: 'SEO Services in Shivajinagar',
  },
];

const POPULAR_SERVICES = [
  {
    href: '/ecommerce-website-development-shivajinagar',
    label: 'Ecommerce Website Development',
  },
  {
    href: '/digital-marketing-agency-shivajinagar',
    label: 'Digital Marketing Agency Shivajinagar',
  },
  {
    href: '/google-my-business-optimization-shivajinagar',
    label: 'Google Business Profile Optimization',
  },
  {
    href: '/affordable-website-design-bengaluru',
    label: 'Affordable Website Design Bengaluru',
  },
  {
    href: '/website-design-cost-in-bengaluru',
    label: 'Website Design Cost in Bengaluru',
  },
  {
    href: '/free-website-seo-audit-shivajinagar',
    label: 'Free Website SEO Audit',
  },
];

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Studio Identity & Local NAP */}
          <div className="space-y-4">
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-tight text-white inline-block"
            >
              {SITE_CONFIG.businessName}
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Website engineering, local SEO, and conversion-focused digital storefronts built in Shivajinagar for Bengaluru businesses.
            </p>
            <address className="not-italic text-sm text-slate-400 space-y-1.5 pt-1">
              <p>{SITE_CONFIG.address.full}</p>
              <p>
                Phone:{' '}
                <a
                  href={`tel:${SITE_CONFIG.phoneHref}`}
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="text-xs text-slate-500">{SITE_CONFIG.hours}</p>
            </address>
          </div>

          {/* Core Shivajinagar Pillars */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Shivajinagar Local Pillars
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TOP_LOCAL_PILLARS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Services */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Core Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              {POPULAR_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation & Directory */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Studio Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services" className="text-slate-400 hover:text-white transition-colors">
                  Services Overview
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-slate-400 hover:text-white transition-colors">
                  Bengaluru Case Studies
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-slate-400 hover:text-white transition-colors">
                  All 100 Bengaluru SEO Pages
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Our Shivajinagar Studio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Request Free Quote
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="text-slate-400 hover:text-white transition-colors">
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.businessName}. Serving Shivajinagar, Commercial Street, Infantry Road, Cunningham Road & Central Bengaluru.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/locations" className="hover:text-slate-300 transition-colors">
              Service Areas
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Free SEO Audit
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/admin" className="hover:text-slate-300 transition-colors">
              SEO Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
