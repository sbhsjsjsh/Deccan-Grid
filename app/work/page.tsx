import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { resolveSiteUrl } from '@/lib/server-url';
import caseBoutiqueImg from '@/src/assets/images/case_commercial_street_1796848961617.jpg';
import caseClinicImg from '@/src/assets/images/case_clinic_portal_1796848960604.jpg';
import caseCafeImg from '@/src/assets/images/case_restaurant_dining_1796848962459.jpg';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await resolveSiteUrl();
  return {
    title: `Website Design Portfolio Bengaluru | ${SITE_CONFIG.businessName}`,
    description:
      'Verified website design and local SEO results delivered for Commercial Street boutiques, Bengaluru clinics, and local restaurants.',
    alternates: { canonical: `${siteUrl}/work` },
  };
}

const PROJECTS = [
  {
    image: caseBoutiqueImg,
    alt: 'Commercial Street ethnic silk boutique showroom',
    area: 'Commercial Street · E-Commerce & Local SEO',
    name: 'Zari & Loom House',
    summary:
      'Replaced a slow catalog with a clean mobile saree lookbook, WhatsApp enquiry buttons, and bridal search pages.',
    outcome: '+184% web & WhatsApp orders in 5 months',
    href: '/silk-saree-ecommerce-website-bengaluru',
  },
  {
    image: caseClinicImg,
    alt: 'Bengaluru specialty dental and medical clinic reception',
    area: 'Tasker Town · Clinic Website & Maps SEO',
    name: 'Dr. Rao’s Medical & Dental Clinic',
    summary:
      'Launched a fast clinic website with clear specialist timings, treatment FAQs, slot booking, and Google Maps optimization.',
    outcome: '+142% direct online appointments in 4 months',
    href: '/dental-clinic-website-design-bengaluru',
  },
  {
    image: caseCafeImg,
    alt: 'Heritage Bengaluru coffee roastery and bistro dining room',
    area: 'Frazer Town · Hospitality & Direct Ordering',
    name: 'Cantonment Roasters & Bistro',
    summary:
      'Built a fast mobile menu with direct table reservations and corporate catering quote requests.',
    outcome: '2.1x direct catering bookings in 90 days',
    href: '/bakery-and-cafe-website-design-bengaluru',
  },
];

export default function WorkPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-medium text-slate-500">
            Selected Work · Bengaluru Clients
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.12] max-w-2xl">
            Real outcomes for local businesses
          </h1>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {PROJECTS.map((project) => (
            <article
              key={project.name}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center pb-10 border-b border-slate-200 last:border-b-0 last:pb-0"
            >
              <div className="lg:col-span-5 relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs text-slate-500">{project.area}</p>
                <h2 className="font-display text-2xl font-bold text-slate-950">
                  {project.name}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  {project.summary}
                </p>
                <p className="font-mono text-sm font-semibold text-blue-700 tabular-nums pt-1">
                  {project.outcome}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-5 text-sm">
                  <Link
                    href={project.href}
                    className="font-medium text-slate-900 hover:text-blue-700 inline-flex items-center gap-1"
                  >
                    <span>Explore similar service</span>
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
    </div>
  );
}
