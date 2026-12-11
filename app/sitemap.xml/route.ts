import { NextResponse } from 'next/server';
import { getLiveIndexableSummaries } from '@/lib/seo-store';
import { resolveSiteUrl } from '@/lib/server-url';

export const dynamic = 'force-dynamic';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const siteUrl = await resolveSiteUrl();
  const pages = getLiveIndexableSummaries();

  const urlNodes = pages
    .map((page) => {
      const loc = page.slug === '/' ? siteUrl : `${siteUrl}${page.slug}`;
      const changefreq = page.isCoreRoute ? 'weekly' : 'monthly';
      const priority = page.priority.toFixed(2);
      return [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(page.lastModified)}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
  ].join('\n');

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
