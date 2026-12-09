export const SITE_CONFIG = {
  businessName: 'DeccanGrid Studio',
  legalName: 'DeccanGrid Studio Web & Local SEO',
  tagline: 'Website Design, Development & Local SEO in Shivajinagar, Bengaluru',
  defaultDomain: 'https://deccangrid.in',
  phoneDisplay: '+91 80 4128 7490',
  phoneHref: '+918041287490',
  whatsappNumber: '919845074910',
  whatsappDisplay: '+91 98450 74910',
  email: 'hello@deccangrid.in',
  address: {
    street: 'No. 42, 2nd Floor, Lady Curzon Road, Near Shivaji Circle & Commercial Street',
    locality: 'Shivajinagar',
    city: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560001',
    country: 'IN',
    full: 'No. 42, 2nd Floor, Lady Curzon Road, Near Shivaji Circle, Shivajinagar, Bengaluru, Karnataka 560001',
  },
  geo: {
    latitude: 12.9857,
    longitude: 77.6057,
  },
  hours: 'Monday – Saturday, 9:30 AM – 7:00 PM IST',
  foundedYear: 2019,
  serviceAreas: [
    'Shivajinagar',
    'Commercial Street',
    'Russell Market',
    'Infantry Road',
    'Cunningham Road',
    'Tasker Town',
    'Lady Curzon Road',
    'Frazer Town',
    'Benson Town',
    'Richards Town',
    'MG Road',
    'Brigade Road',
    'Ulsoor',
    'Vasanth Nagar',
    'Cox Town',
    'Cantonment',
  ],
} as const;

export function normalizeBaseUrl(raw?: string | null): string {
  if (!raw) return SITE_CONFIG.defaultDomain;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return SITE_CONFIG.defaultDomain;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function getStaticBaseUrl(): string {
  if (process.env.SITE_URL && process.env.SITE_URL.trim().length > 0) {
    return normalizeBaseUrl(process.env.SITE_URL);
  }
  if (
    process.env.APP_URL &&
    process.env.APP_URL.trim().length > 0 &&
    process.env.APP_URL !== 'MY_APP_URL'
  ) {
    return normalizeBaseUrl(process.env.APP_URL);
  }
  return SITE_CONFIG.defaultDomain;
}

/**
 * Safe JSON-LD serializer that escapes '<' so </script> injection is impossible.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
