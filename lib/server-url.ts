import { headers } from 'next/headers';
import { SITE_CONFIG, normalizeBaseUrl } from './site-config';

/**
 * Resolves the canonical site base URL on the server:
 * 1. Explicit SITE_URL env (custom production domain once provided)
 * 2. APP_URL env (injected Cloud Run URL in preview)
 * 3. Incoming request headers (x-forwarded-host / host)
 * 4. Fallback default domain
 */
export async function resolveSiteUrl(): Promise<string> {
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
  try {
    const hdrs = await headers();
    const host = hdrs.get('x-forwarded-host') || hdrs.get('host');
    const proto = hdrs.get('x-forwarded-proto') || 'https';
    if (host) {
      return `${proto}://${host}`.replace(/\/+$/, '');
    }
  } catch {
    // Static generation context without request headers
  }
  return SITE_CONFIG.defaultDomain;
}
