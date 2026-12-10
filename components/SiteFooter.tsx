'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';

const LOCAL_LINKS = [
  { href: '/website-developer-in-shivajinagar', label: 'Website Developer in Shivajinagar' },
  { href: '/website-design-company-shivajinagar', label: 'Website Design Company Shivajinagar' },
  { href: '/web-development-services-shivajinagar', label: 'Web Development Services Shivajinagar' },
  { href: '/website-developer-near-commercial-street', label: 'Website Developer Near Commercial Street' },
  { href: '/seo-services-in-shivajinagar', label: 'SEO Services in Shivajinagar' },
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
              Website design, development, and local SEO in Shivajinagar, Bengaluru.
            </p>
            <address className="not-italic text-xs text-slate-400 space-y-1 pt-1">
              <p>{SITE_CONFIG.address.full}</p>
              <p>
                <a href={`tel:${SITE_CONFIG.phoneHref}`} className="text-slate-200 hover:text-white">
                  {SITE_CONFIG.phoneDisplay}
                </a>
                {' · '}
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-slate-200 hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-white mb-3">
              Popular Local Services
            </h3>
            <ul className="space-y-2 text-sm">
              {LOCAL_LINKS.map((item) => (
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
                  Services &amp; Pricing
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-slate-400 hover:text-white transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-slate-400 hover:text-white transition-colors">
                  All 100 Bengaluru SEO Pages
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.businessName}, Shivajinagar, Bengaluru.</p>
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
