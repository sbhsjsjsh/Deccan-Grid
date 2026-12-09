'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import type { SeoCluster, SeoPageRecord } from '@/lib/seo-types';

interface LocationsDirectoryClientProps {
  pages: Pick<
    SeoPageRecord,
    'id' | 'slug' | 'pageName' | 'primaryKeyword' | 'cluster' | 'areaFocus' | 'priceRange' | 'timeline'
  >[];
}

const CLUSTERS: ('All' | Exclude<SeoCluster, 'Core Website'>)[] = [
  'All',
  'Core Shivajinagar',
  'Micro-Locations',
  'Web Services',
  'Local SEO & Growth',
  'Bengaluru Industries',
  'Pricing & Hiring',
];

export default function LocationsDirectoryClient({
  pages,
}: LocationsDirectoryClientProps) {
  const [activeCluster, setActiveCluster] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pages.filter((p) => {
      const clusterMatch = activeCluster === 'All' || p.cluster === activeCluster;
      if (!clusterMatch) return false;
      if (!q) return true;
      return (
        p.pageName.toLowerCase().includes(q) ||
        p.primaryKeyword.toLowerCase().includes(q) ||
        p.areaFocus.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    });
  }, [pages, activeCluster, query]);

  return (
    <div className="space-y-8">
      {/* Interactive Filter & Search Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div
          role="tablist"
          aria-label="Filter SEO pages by category"
          className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-lg"
        >
          {CLUSTERS.map((cluster) => {
            const isActive = activeCluster === cluster;
            return (
              <button
                key={cluster}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCluster(cluster)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                  isActive
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {cluster}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search area, service, or keyword..."
            aria-label="Search local SEO pages"
            className="w-full min-h-[42px] pl-10 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          />
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <p className="tabular-nums">
          Showing <strong className="text-slate-900">{filtered.length}</strong> of{' '}
          <strong className="text-slate-900">{pages.length}</strong> live Bengaluru &amp; Shivajinagar landing pages
        </p>
        {(activeCluster !== 'All' || query) && (
          <button
            type="button"
            onClick={() => {
              setActiveCluster('All');
              setQuery('');
            }}
            className="text-blue-700 hover:text-blue-800 font-medium underline underline-offset-4"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Directory Grid */}
      {filtered.length === 0 ? (
        <div className="border border-slate-200 rounded-lg p-10 text-center space-y-3 bg-slate-50">
          <p className="font-display text-lg font-semibold text-slate-900">
            No matching service pages found
          </p>
          <p className="text-sm text-slate-600">
            Try searching for Shivajinagar, Commercial Street, e-commerce, clinic, or SEO.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCluster('All');
              setQuery('');
            }}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md"
          >
            Show All Pages
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((page) => (
            <Link
              key={page.id}
              href={page.slug}
              className="group flex flex-col justify-between p-5 bg-white border border-slate-200 rounded-lg hover:border-blue-700 transition-colors duration-150"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>{page.cluster}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{page.areaFocus}</span>
                </div>
                <h2 className="font-display text-base font-semibold text-slate-950 group-hover:text-blue-700 transition-colors flex items-start justify-between gap-2">
                  <span>{page.primaryKeyword}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-slate-400 group-hover:text-blue-700 transition-colors" />
                </h2>
                <p className="font-mono text-xs text-slate-500 truncate">{page.slug}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 tabular-nums">
                <span>{page.priceRange}</span>
                <span>{page.timeline}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
