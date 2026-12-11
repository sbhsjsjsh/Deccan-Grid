'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { REAL_ESTATE_CLUSTERS, type SeoCluster } from '@/lib/seo-types';

interface DirectoryItem {
  id: string;
  slug: string;
  primaryKeyword: string;
  cluster: SeoCluster;
  areaFocus: string;
}

interface LocationsDirectoryClientProps {
  pages: DirectoryItem[];
}

const CLUSTERS: ('All' | Exclude<SeoCluster, 'Core Website'>)[] = [
  'All',
  ...REAL_ESTATE_CLUSTERS,
];

const PAGE_SIZE = 36;

export default function LocationsDirectoryClient({
  pages,
}: LocationsDirectoryClientProps) {
  const [activeCluster, setActiveCluster] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pages.filter((p) => {
      const clusterMatch = activeCluster === 'All' || p.cluster === activeCluster;
      if (!clusterMatch) return false;
      if (!q) return true;
      return (
        p.primaryKeyword.toLowerCase().includes(q) ||
        p.areaFocus.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    });
  }, [pages, activeCluster, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const visibleItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  function handleClusterChange(cluster: string) {
    setActiveCluster(cluster);
    setCurrentPage(1);
  }

  function handleQueryChange(next: string) {
    setQuery(next);
    setCurrentPage(1);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div
          role="tablist"
          aria-label="Filter real estate SEO guides by category"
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
                onClick={() => handleClusterChange(cluster)}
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
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search real estate topic..."
            aria-label="Search real estate SEO guides"
            className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 tabular-nums">
        <p>
          Showing{' '}
          {filtered.length === 0
            ? 0
            : `${(startIdx + 1).toLocaleString('en-IN')}–${Math.min(
                startIdx + PAGE_SIZE,
                filtered.length
              ).toLocaleString('en-IN')}`}{' '}
          of {filtered.length.toLocaleString('en-IN')} guides (
          {pages.length.toLocaleString('en-IN')} total live)
        </p>
        {totalPages > 1 && (
          <p>
            Page {safePage} of {totalPages}
          </p>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="border border-slate-200 rounded-lg p-8 text-center space-y-3 bg-slate-50">
          <p className="text-sm font-medium text-slate-900">
            No matching real estate guides found
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCluster('All');
              setQuery('');
              setCurrentPage(1);
            }}
            className="px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md"
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 divide-y divide-slate-100 md:divide-y-0">
            {visibleItems.map((page) => (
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
                    {page.cluster} · {page.areaFocus}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-blue-700 transition-colors" />
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Guide directory pagination"
              className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4"
            >
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-md hover:border-slate-900 disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs font-mono text-slate-600 tabular-nums">
                Page {safePage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-md hover:border-slate-900 disabled:opacity-40 disabled:pointer-events-none"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
