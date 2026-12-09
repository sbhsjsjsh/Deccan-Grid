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
    default: `Website Developer in Shivajinagar | ${SITE_CONFIG.businessName}`,
    template: `%s`,
  },
  description:
    'Top-rated website developer & web design company in Shivajinagar, Bengaluru. We build fast, SEO-friendly websites for Commercial Street, Infantry Road & Bengaluru businesses.',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: SITE_CONFIG.businessName,
    title: `Website Developer in Shivajinagar | ${SITE_CONFIG.businessName}`,
    description:
      'Custom website design, web development, and local SEO services in Shivajinagar, Bengaluru built to rank #1 and convert local traffic.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Website Developer in Shivajinagar | ${SITE_CONFIG.businessName}`,
    description:
      'Custom website design, web development, and local SEO services in Shivajinagar, Bengaluru built to rank #1 and convert local traffic.',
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
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#localbusiness`,
    name: SITE_CONFIG.businessName,
    description:
      'Website design, custom web development, e-commerce engineering, and local SEO agency in Shivajinagar, Bengaluru serving Commercial Street, Infantry Road, Cunningham Road, and central Bengaluru.',
    url: siteUrl,
    telephone: SITE_CONFIG.phoneHref,
    email: SITE_CONFIG.email,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.locality,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
      '@type': 'Place',
      name: `${area}, Bengaluru`,
    })),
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
      lang="en-IN"
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-slate-950 antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(localBusinessSchema) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
