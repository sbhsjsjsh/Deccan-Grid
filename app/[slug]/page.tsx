import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Building2, Check } from 'lucide-react';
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
      title: 'Page Not Found | DeccanGrid Studio',
      description:
        'The requested real estate guide could not be found on our website | DeccanGrid Studio',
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
      type: 'article',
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

export default async function SeoBlogLandingPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const page = getPageBySlugKey(slug);

  if (!page || page.isCoreRoute || page.status !== 'live') {
    notFound();
  }

  const siteUrl = await resolveSiteUrl();
  const canonicalUrl = `${siteUrl}${page.slug}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.h1,
    description: page.metaDescription,
    mainEntityOfPage: canonicalUrl,
    dateModified: page.lastModified,
    datePublished: page.lastModified,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.businessName,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: SITE_CONFIG.businessName,
      url: siteUrl,
    },
    about: {
      '@type': 'Thing',
      name: page.primaryKeyword,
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
        name: 'Realtor SEO Blog',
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
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }}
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

      {/* Clean SEO Blog Header */}
      <section className="border-b border-slate-200 py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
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
            <span className="text-slate-800">{page.primaryKeyword}</span>
          </nav>

          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.85rem,3.4vw,2.85rem)] leading-[1.12] max-w-3xl">
            {page.h1}
          </h1>

          <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
            {page.heroSummary}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 pt-1 tabular-nums">
            <span className="font-medium text-slate-900">
              Website Plan: {page.priceRange}
            </span>
            <span aria-hidden="true">·</span>
            <span>Launch: {page.timeline}</span>
            <span aria-hidden="true">·</span>
            <span>Focus: {page.areaFocus}</span>
            <span aria-hidden="true">·</span>
            <span>Updated {page.lastModified}</span>
          </div>
        </div>
      </section>

      {/* Main Blog Content + Compact Sticky Enquiry Form */}
      <section className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-7 space-y-10">
            {/* Key Deliverables / Takeaways */}
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-950">
                Key Highlights &amp; Deliverables
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {page.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Natural SEO Blog Sections (H2 / H3) */}
            {page.sections.map((section) => (
              <div key={section.h2} className="space-y-3.5 pt-6 border-t border-slate-200">
                <h2 className="font-display text-xl font-bold text-slate-950">
                  {section.h2}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p.slice(0, 48)}
                    className="text-sm sm:text-[15px] text-slate-600 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {section.subpoints && section.subpoints.length > 0 && (
                  <div className="space-y-4 pt-2">
                    {section.subpoints.map((sub) => (
                      <div key={sub.h3} className="space-y-1">
                        <h3 className="font-display text-base font-semibold text-slate-950">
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

            {/* FAQs */}
            {page.faqs.length > 0 && (
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <h2 className="font-display text-xl font-bold text-slate-950">
                  Frequently Asked Questions
                </h2>
                <SeoFaqAccordion faqs={page.faqs} />
              </div>
            )}

            {/* Contextual Internal Links */}
            <div className="pt-6 border-t border-slate-200 space-y-3">
              <h2 className="font-display text-base font-semibold text-slate-950">
                Related Real Estate Web Design &amp; SEO Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                {page.internalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-slate-700 hover:text-blue-700 hover:underline underline-offset-4 py-0.5 transition-colors"
                  >
                    {link.anchorText}
                  </Link>
                ))}
              </div>
            </div>
          </article>

          {/* Right Sidebar Enquiry */}
          <aside id="page-enquiry" className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <EnquiryForm
              sourceSlug={page.slug}
              defaultArea={page.areaFocus}
              heading={page.ctaHeadline}
              compact
            />

            <p className="px-1 flex items-start gap-2 text-xs text-slate-500">
              <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span>
                {SITE_CONFIG.businessName} · {SITE_CONFIG.focusLabel}
              </span>
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
