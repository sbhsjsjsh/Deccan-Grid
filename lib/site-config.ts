export const SITE_CONFIG = {
  businessName: 'DeccanGrid Studio',
  metaSuffix: '| DeccanGrid Studio',
  legalName: 'DeccanGrid Studio — Real Estate Web Design & Realtor SEO',
  tagline: 'Real Estate Website Design, Property Portals & Realtor SEO',
  defaultDomain: 'https://deccan-grid.vercel.app',
  hours: 'Monday – Saturday, 9:30 AM – 7:00 PM',
  focusLabel: 'Real Estate Agents, Brokers & Property Developers',
  specialties: [
    'Independent Realtors',
    'Residential Brokerages',
    'Luxury Property Advisors',
    'Commercial Real Estate Firms',
    'Property Developers & Builders',
    'Listing & Buyer Agents',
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
  return SITE_CONFIG.defaultDomain;
}

/**
 * Ensures any meta title or description ends cleanly with "| DeccanGrid Studio".
 */
export function ensureBrandMeta(text: string): string {
  const clean = text.trim();
  if (!clean) return SITE_CONFIG.businessName;
  if (clean.toLowerCase().endsWith('| deccangrid studio')) {
    return clean;
  }
  return `${clean} | DeccanGrid Studio`;
}

/**
 * Safe JSON-LD serializer that escapes '<' so </script> injection is impossible.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
