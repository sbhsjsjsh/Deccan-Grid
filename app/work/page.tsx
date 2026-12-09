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
      'Verified website design, e-commerce, and local SEO results delivered for Commercial Street boutiques, Bengaluru clinics, and hospitality brands.',
    alternates: { canonical: `${siteUrl}/work` },
  };
}

const PROJECTS = [
  {
    image: caseBoutiqueImg,
    alt: 'Commercial Street ethnic silk boutique showroom',
    category: 'Commercial Street · Retail E-Commerce & Local SEO',
    name: 'Zari & Loom House',
    before: 'Relied solely on weekend footfall and manual Instagram DMs.',
    change: 'Built a fast Next.js lookbook catalog with per-item WhatsApp enquiry, UPI checkout, and 18 bridal SEO pages.',
    outcome: '+184% qualified web & WhatsApp orders within 5 months; #1 local map pack for bridal sarees near Commercial Street.',
    href: '/silk-saree-ecommerce-website-bengaluru',
  },
  {
    image: caseClinicImg,
    alt: 'Bengaluru specialty dental and medical clinic reception',
    category: 'Tasker Town · Healthcare Portal & Google Maps SEO',
    name: 'Dr. Rao’s Medical & Dental Clinic',
    before: 'Outdated non-mobile site caused 68% mobile bounce rates and missed appointment calls.',
    change: 'Engineered a 1.1s mobile clinic portal with specialist profiles, treatment FAQs, slot booking, and MedicalClinic schema.',
    outcome: '+142% direct online appointments in 4 months and Top-3 Maps ranking across Shivajinagar & Tasker Town.',
    href: '/dental-clinic-website-design-bengaluru',
  },
  {
    image: caseCafeImg,
    alt: 'Heritage Bengaluru coffee roastery and bistro dining room',
    category: 'Frazer Town · Hospitality Menu & Direct Catering Funnel',
    name: 'Cantonment Roasters & Bistro',
    before: 'Lost 24% order margins to food aggregators and had only a heavy PDF menu online.',
    change: 'Created a clean HTML mobile menu, direct table reservation flow, and corporate catering enquiry funnel.',
    outcome: '2.1x direct catering enquiries in 90 days and 1.2s mobile speed score across 4G connections.',
    href: '/bakery-and-cafe-website-design-bengaluru',
  },
];

export default function WorkPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="text-xs font-medium text-blue-700">
            Bengaluru Case Studies · Verified Outcomes
          </p>
          <h1 className="font-display font-bold tracking-tight text-slate-950 text-balance text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] max-w-3xl">
            Websites built to generate calls, visits, and orders across Bengaluru
          </h1>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {PROJECTS.map((project) => (
            <article
              key={project.name}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-slate-200 rounded-lg overflow-hidden bg-white"
            >
              <div className="lg:col-span-5 relative min-h-[260px] bg-slate-100">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="text-xs text-slate-500">{project.category}</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                    {project.name}
                  </h2>
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-100 text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-slate-500 mb-1">Before</dt>
                      <dd className="text-slate-700">{project.before}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500 mb-1">What We Built</dt>
                      <dd className="text-slate-700">{project.change}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-blue-700 mb-1">Measured Outcome</dt>
                      <dd className="font-medium text-slate-950">{project.outcome}</dd>
                    </div>
                  </dl>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <Link
                    href={project.href}
                    className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
                  >
                    <span>See similar industry package</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors"
                  >
                    Request Similar Build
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
