import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check, MapPin, Phone, Clock } from 'lucide-react';
import { getPageBySlugKey } from '@/lib/seo-store';
import { SITE_CONFIG, safeJsonLd } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import EnquiryForm from '@/components/EnquiryForm';
import SeoFaqAccordion from '@/components/SeoFaqAccordion';

export const dynamic = 'force-dynamic';

interface SlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlugKey(slug);

  if (!page || page.isCoreRoute || page.status !== 'live') {
    return {
      title: `Page Not Found | ${SITE_CONFIG.businessName}`,
      robots: { index: false, follow: false },
    };
  }

  const siteUrl = await resolveSiteUrl();
  const canonicalUrl = `${siteUrl}${page.slug}`;
  const isIndexable = page.indexing === 'indexable';

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: [page.primaryKeyword, ...page.relatedKeywords],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: isIndexable
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      siteName: SITE_CONFIG.businessName,
      title: page.metaTitle,
      description: page.metaDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

export default async function SeoLandingPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const page = getPageBySlugKey(slug);

  if (!page || page.isCoreRoute || page.status !== 'live') {
    notFound();
  }

  const siteUrl = await resolveSiteUrl();
  const canonicalUrl = `${siteUrl}${page.slug}`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.primaryKeyword,
    description: page.metaDescription,
    url: canonicalUrl,
    areaServed: {
      '@type': 'Place',
      name: `${page.areaFocus}, Bengaluru, Karnataka`,
    },
    provider: {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#localbusiness`,
      name: SITE_CONFIG.businessName,
      telephone: SITE_CONFIG.phoneHref,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.address.street,
        addressLocality: SITE_CONFIG.address.locality,
        addressRegion: SITE_CONFIG.address.region,
        postalCode: SITE_CONFIG.address.postalCode,
        addressCountry: SITE_CONFIG.address.country,
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Bengaluru Areas & Services',
        item: `${siteUrl}/locations`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: page.primaryKeyword,
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema =
    page.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
        />
      )}

      {/* Breadcrumb + Hero Header */}
      <section className="border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-500"
          >
            <Link href="/" className="hover:text-slate-950 transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/locations" className="hover:text-slate-950 transition-colors">
              {page.cluster}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800 font-medium">{page.primaryKeyword}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs font-medium text-blue-700">
                {page.areaFocus} · {SITE_CONFIG.businessName} · Updated {page.lastModified}
              </p>
              <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.09]">
                {page.h1}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
                {page.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#page-enquiry"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Request Written Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneHref}`}
                  className="min-h-[46px] inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-800 hover:text-blue-700 whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Key Facts Summary Panel */}
            <aside className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-lg p-6 space-y-4">
              <h2 className="font-display text-base font-semibold text-slate-950">
                Project Snapshot
              </h2>
              <dl className="divide-y divide-slate-200 text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Typical Investment</dt>
                  <dd className="font-mono font-semibold text-slate-950 tabular-nums text-right">
                    {page.priceRange}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Delivery Window</dt>
                  <dd className="font-medium text-slate-950 tabular-nums text-right">
                    {page.timeline}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Service Focus</dt>
                  <dd className="font-medium text-slate-950 text-right">
                    {page.areaFocus}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Local Studio</dt>
                  <dd className="font-medium text-slate-950 text-right">
                    Shivajinagar, 560001
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Sidebar */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Editorial Long-Form SEO Content */}
          <div className="lg:col-span-7 space-y-12">
            {/* Key Deliverables */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Core Deliverables for {page.primaryKeyword}
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-slate-700">
                {page.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured H2 / H3 Sections */}
            {page.sections.map((section) => (
              <div key={section.h2} className="space-y-4 pt-6 border-t border-slate-200">
                <h2 className="font-display text-2xl font-bold text-slate-950">
                  {section.h2}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p.slice(0, 48)}
                    className="text-sm sm:text-base text-slate-600 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}

                {section.subpoints && section.subpoints.length > 0 && (
                  <div className="space-y-5 pt-3">
                    {section.subpoints.map((sub) => (
                      <div key={sub.h3} className="space-y-1.5">
                        <h3 className="font-display text-lg font-semibold text-slate-950">
                          {sub.h3}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {sub.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Related Search Topics (Clean unboxed metadata, zero pills) */}
            <div className="pt-6 border-t border-slate-200 space-y-2.5">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                Related Local Searches Covered by This Service
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {page.relatedKeywords.join(' · ')}
              </p>
            </div>

            {/* FAQ Section */}
            {page.faqs.length > 0 && (
              <div className="pt-6 border-t border-slate-200 space-y-5">
                <h2 className="font-display text-2xl font-bold text-slate-950">
                  Frequently Asked Questions
                </h2>
                <SeoFaqAccordion faqs={page.faqs} />
              </div>
            )}

            {/* Internal Linking Section */}
            <div className="pt-6 border-t border-slate-200 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-950">
                Explore Related Shivajinagar &amp; Bengaluru Web Services
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {page.internalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group p-4 border border-slate-200 rounded-lg hover:border-blue-700 transition-colors flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-950 group-hover:text-blue-700 transition-colors">
                        {link.anchorText}
                      </p>
                      <p className="text-xs text-slate-500">{link.context}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-blue-700 mt-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Conversion Form & Shivajinagar NAP */}
          <div id="page-enquiry" className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <EnquiryForm
              sourceSlug={page.slug}
              defaultArea={page.areaFocus}
              heading={page.ctaHeadline}
              compact
            />

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-3 text-sm text-slate-600">
              <p className="font-display font-semibold text-slate-950">
                Visit {SITE_CONFIG.businessName} in Shivajinagar
              </p>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-blue-700 shrink-0" />
                <span>{SITE_CONFIG.hours}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
