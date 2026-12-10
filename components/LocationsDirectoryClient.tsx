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
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div
          role="tablist"
          aria-label="Filter pages by category"
          className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg"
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
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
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

        <div className="relative w-full lg:w-72">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search area or service..."
            aria-label="Search local SEO pages"
            className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700"
          />
        </div>
      </div>

      <p className="text-xs text-slate-500 tabular-nums">
        Showing {filtered.length} of {pages.length} pages
      </p>

      {filtered.length === 0 ? (
        <div className="border border-slate-200 rounded-lg p-8 text-center space-y-3 bg-slate-50">
          <p className="text-sm font-medium text-slate-900">
            No matching pages found
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCluster('All');
              setQuery('');
            }}
            className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md"
          >
            Show All Pages
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 divide-y divide-slate-100 md:divide-y-0">
          {filtered.map((page) => (
            <Link
              key={page.id}
              href={page.slug}
              className="group py-3 border-b border-slate-100 flex items-center justify-between gap-3 hover:border-blue-700 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900 group-hover:text-blue-700 truncate transition-colors">
                  {page.primaryKeyword}
                </p>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {page.areaFocus} · {page.priceRange}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-blue-700 transition-colors" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
