import { SITE_CONFIG, normalizeBaseUrl } from './site-config';

/**
 * Resolves the canonical site base URL on the server:
 * 1. Explicit SITE_URL env override if set
 * 2. Configured production domain (https://deccan-grid.vercel.app)
 */
export async function resolveSiteUrl(): Promise<string> {
  if (process.env.SITE_URL && process.env.SITE_URL.trim().length > 0) {
    return normalizeBaseUrl(process.env.SITE_URL);
  }
  return SITE_CONFIG.defaultDomain;
}
