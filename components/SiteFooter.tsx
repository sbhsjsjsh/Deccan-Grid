'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';

const REALTOR_LINKS = [
  { href: '/website-design-for-realtors', label: 'Website Design for Realtors' },
  { href: '/seo-strategy-for-real-estate-agents', label: 'SEO Strategy for Real Estate Agents' },
  { href: '/buyer-lead-generation-for-realtors', label: 'Buyer Lead Generation for Realtors' },
  { href: '/seller-lead-generation-for-listing-agents', label: 'Seller Lead Generation for Listing Agents' },
  { href: '/affordable-9999-website-plan-for-realtors', label: '₹9,999 Website Plan for Realtors' },
];

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-tight text-white inline-block"
            >
              {SITE_CONFIG.businessName}
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Real estate website design, property showcase engineering, and organic SEO built for realtors, brokers, and developers.
            </p>
            <p className="text-xs text-slate-400 pt-1">
              {SITE_CONFIG.focusLabel}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white mb-3">
              Popular Realtor Guides
            </h3>
            <ul className="space-y-2 text-sm">
              {REALTOR_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white mb-3">
              Studio
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-slate-400 hover:text-white transition-colors">
                  ₹9,999 Realtor Plan
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-slate-400 hover:text-white transition-colors">
                  Real Estate Solutions
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-slate-400 hover:text-white transition-colors">
                  All 3,000 Realtor SEO Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Send an Enquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.businessName} · Real Estate Web Design &amp; SEO.</p>
          <div className="flex items-center gap-3">
            <a href="/sitemap.xml" className="hover:text-slate-300 transition-colors">
              Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <Link href="/admin" className="hover:text-slate-300 transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
