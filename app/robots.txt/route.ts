import { NextResponse } from 'next/server';
import { resolveSiteUrl } from '@/lib/server-url';

export const dynamic = 'force-dynamic';

export async function GET() {
  const siteUrl = await resolveSiteUrl();

  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /admin/',
    'Disallow: /api/',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
