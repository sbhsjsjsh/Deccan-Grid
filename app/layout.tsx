import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG, getStaticBaseUrl, safeJsonLd } from '@/lib/site-config';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-bricolage',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const siteUrl = getStaticBaseUrl();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B1120',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Real Estate Website Design for Realtors | DeccanGrid Studio',
    template: '%s',
  },
  description:
    'Get a complete, mobile-friendly, SEO-ready real estate website for ₹9,999. Built for realtors, brokers, and property advisors to win leads | DeccanGrid Studio',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: SITE_CONFIG.businessName,
    title: 'Real Estate Website Design for Realtors | DeccanGrid Studio',
    description:
      'Complete ₹9,999 real estate website design & realtor SEO engineered to rank on Google and capture exclusive buyer and seller enquiries | DeccanGrid Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Real Estate Website Design for Realtors | DeccanGrid Studio',
    description:
      'Complete ₹9,999 real estate website design & realtor SEO engineered to rank on Google and capture exclusive buyer and seller enquiries | DeccanGrid Studio',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'ZS7Ji6uzAvCK4ZWV-kfNVwciVcpp0w9o9JPaGPKRc4Q',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#organization`,
    name: SITE_CONFIG.businessName,
    description:
      'Real estate website design, property showcase engineering, and organic realtor SEO studio helping independent realtors, brokers, and developers win direct buyer and seller leads.',
    url: siteUrl,
    priceRange: '₹9,999',
    serviceType: [
      'Real Estate Website Design',
      'Realtor SEO & Content Architecture',
      'Property Portal & Showcase Development',
      'Buyer & Seller Lead Capture Systems',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '09:30',
        closes: '19:00',
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-slate-950 antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(organizationSchema) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
