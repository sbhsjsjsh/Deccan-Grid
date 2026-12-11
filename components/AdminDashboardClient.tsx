'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import {
  REAL_ESTATE_CLUSTERS,
  type EnquiryRecord,
  type IndexingStatus,
  type PageStatus,
  type SeoCluster,
  type SeoPageRecord,
  type SeoPageSummary,
} from '@/lib/seo-types';

interface SummaryStats {
  totalPages: number;
  livePages: number;
  draftPages: number;
  indexablePages: number;
  noindexPages: number;
  sitemapEligiblePages: number;
  totalEnquiries: number;
}

interface PaginationInfo {
  totalFiltered: number;
  page: number;
  pageSize: number;
  totalPagesCount: number;
}

const CLUSTER_OPTIONS: ('All' | SeoCluster)[] = [
  'All',
  'Core Website',
  ...REAL_ESTATE_CLUSTERS,
];

const ADMIN_PAGE_SIZE = 50;

export default function AdminDashboardClient() {
  // Token kept strictly in React memory (never localStorage or sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [configuredViaEnv, setConfiguredViaEnv] = useState(false);

  // Login / First-run setup form state
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmInput, setConfirmInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard data state
  const [siteUrl, setSiteUrl] = useState('');
  const [stats, setStats] = useState<SummaryStats | null>(null);
  const [pages, setPages] = useState<SeoPageSummary[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({
    totalFiltered: 0,
    page: 1,
    pageSize: ADMIN_PAGE_SIZE,
    totalPagesCount: 1,
  });
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // View & filter state
  const [activeTab, setActiveTab] = useState<'pages' | 'enquiries'>('pages');
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [clusterFilter, setClusterFilter] = useState<'All' | SeoCluster>('All');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'live' | 'draft' | 'indexable' | 'noindex'
  >('all');
  const [currentPage, setCurrentPage] = useState(1);

  // Content view drawer & publish modal
  const [selectedPage, setSelectedPage] = useState<SeoPageRecord | null>(null);
  const [loadingDrawer, setLoadingDrawer] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [mutatingSlug, setMutatingSlug] = useState<string | null>(null);
  const [exportingUrls, setExportingUrls] = useState(false);

  // New page form state
  const [newPageName, setNewPageName] = useState('');
  const [newSlugKey, setNewSlugKey] = useState('');
  const [newPrimaryKeyword, setNewPrimaryKeyword] = useState('');
  const [newRelatedKeywords, setNewRelatedKeywords] = useState('');
  const [newMetaDescription, setNewMetaDescription] = useState('');
  const [newAreaFocus, setNewAreaFocus] = useState('Realtors & Property Advisors');
  const [newCluster, setNewCluster] = useState<SeoCluster>('Realtor Web Design');
  const [newStatus, setNewStatus] = useState<PageStatus>('live');
  const [newIndexing, setNewIndexing] = useState<IndexingStatus>('indexable');
  const [publishError, setPublishError] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3500);
  }, []);

  useEffect(() => {
    let active = true;
    async function checkStatus() {
      try {
        const res = await fetch('/api/admin/auth/status', { cache: 'no-store' });
        const data = (await res.json()) as {
          configuredViaEnv?: boolean;
          needsSetup?: boolean;
        };
        if (active) {
          setConfiguredViaEnv(Boolean(data.configuredViaEnv));
          setNeedsSetup(Boolean(data.needsSetup));
        }
      } catch {
        if (active) setAuthError('Unable to reach server authentication endpoint.');
      } finally {
        if (active) setAuthLoading(false);
      }
    }
    checkStatus();
    return () => {
      active = false;
    };
  }, []);

  const loadDashboard = useCallback(
    async (
      authToken: string,
      opts?: {
        q?: string;
        cluster?: 'All' | SeoCluster;
        statusFilter?: 'all' | 'live' | 'draft' | 'indexable' | 'noindex';
        page?: number;
      }
    ) => {
      setDataLoading(true);
      setDataError(null);
      try {
        const qs = new URLSearchParams();
        const qVal = opts?.q !== undefined ? opts.q : appliedSearch;
        const cVal = opts?.cluster !== undefined ? opts.cluster : clusterFilter;
        const sVal =
          opts?.statusFilter !== undefined ? opts.statusFilter : statusFilter;
        const pVal = opts?.page !== undefined ? opts.page : currentPage;

        if (qVal.trim()) qs.set('q', qVal.trim());
        if (cVal !== 'All') qs.set('cluster', cVal);
        if (sVal !== 'all') qs.set('statusFilter', sVal);
        qs.set('page', String(pVal));
        qs.set('pageSize', String(ADMIN_PAGE_SIZE));

        const res = await fetch(`/api/admin/pages?${qs.toString()}`, {
          headers: { Authorization: `Bearer ${authToken}` },
          cache: 'no-store',
        });
        if (res.status === 401) {
          setToken(null);
          setAuthError('Session expired. Please sign in again.');
          return;
        }
        const data = (await res.json()) as {
          ok?: boolean;
          siteUrl?: string;
          stats?: SummaryStats;
          pages?: SeoPageSummary[];
          pagination?: PaginationInfo;
          enquiries?: EnquiryRecord[];
          error?: string;
        };
        if (!res.ok || !data.ok) {
          setDataError(data.error || 'Failed to load SEO pages.');
        } else {
          setSiteUrl(data.siteUrl || '');
          setStats(data.stats || null);
          setPages(data.pages || []);
          if (data.pagination) setPagination(data.pagination);
          setEnquiries(data.enquiries || []);
        }
      } catch {
        setDataError('Network error while loading dashboard data.');
      } finally {
        setDataLoading(false);
      }
    },
    [appliedSearch, clusterFilter, statusFilter, currentPage]
  );

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);

    if (needsSetup) {
      if (passwordInput.trim().length < 8) {
        setAuthError('Please enter an admin password of at least 8 characters.');
        return;
      }
      if (passwordInput !== confirmInput) {
        setAuthError('Passwords do not match.');
        return;
      }
    } else if (!passwordInput) {
      setAuthError('Please enter your admin password.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const endpoint = needsSetup
        ? '/api/admin/auth/setup'
        : '/api/admin/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
      } else {
        setToken(data.token);
        setNeedsSetup(false);
        setPasswordInput('');
        setConfirmInput('');
        await loadDashboard(data.token, { page: 1 });
      }
    } catch {
      setAuthError('Could not connect to server authentication.');
    } finally {
      setAuthSubmitting(false);
    }
  }

  async function handleInspectPage(slug: string) {
    if (!token) return;
    setLoadingDrawer(true);
    try {
      const res = await fetch(
        `/api/admin/pages?slug=${encodeURIComponent(slug)}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        }
      );
      const data = (await res.json()) as {
        ok?: boolean;
        page?: SeoPageRecord;
        error?: string;
      };
      if (res.ok && data.ok && data.page) {
        setSelectedPage(data.page);
      } else {
        showToast(data.error || 'Could not load full page content.');
      }
    } catch {
      showToast('Network error loading page content.');
    } finally {
      setLoadingDrawer(false);
    }
  }

  async function handleExportUrls() {
    if (!token) return;
    setExportingUrls(true);
    try {
      const res = await fetch('/api/admin/pages?export=urls', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (!res.ok) {
        showToast('Could not export URL list.');
        return;
      }
      const text = await res.text();
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'deccangrid-studio-all-urls.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Downloaded complete numbered list of all live website URLs.');
    } catch {
      showToast('Network error exporting URL list.');
    } finally {
      setExportingUrls(false);
    }
  }

  async function handleQuickToggle(
    page: SeoPageSummary,
    field: 'status' | 'indexing'
  ) {
    if (!token) return;
    setMutatingSlug(page.slug);
    const nextValue =
      field === 'status'
        ? page.status === 'live'
          ? 'draft'
          : 'live'
        : page.indexing === 'indexable'
          ? 'noindex'
          : 'indexable';

    try {
      const res = await fetch('/api/admin/pages', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          slug: page.slug,
          [field]: nextValue,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        page?: SeoPageSummary;
        stats?: SummaryStats;
        error?: string;
      };
      if (res.ok && data.ok && data.page) {
        setPages((prev) =>
          prev.map((p) => (p.slug === page.slug ? data.page! : p))
        );
        if (data.stats) setStats(data.stats);
        if (selectedPage?.slug === page.slug) {
          setSelectedPage((prev) =>
            prev ? { ...prev, ...data.page! } : prev
          );
        }
        showToast(
          `Updated ${page.slug} to ${nextValue}. Dynamic /sitemap.xml synced.`
        );
      } else {
        showToast(data.error || 'Update failed.');
      }
    } catch {
      showToast('Network error updating page.');
    } finally {
      setMutatingSlug(null);
    }
  }

  async function handlePublishNewPage(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setPublishError(null);
    setPublishing(true);

    try {
      const res = await fetch('/api/admin/pages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          pageName: newPageName,
          slugKey: newSlugKey,
          primaryKeyword: newPrimaryKeyword,
          relatedKeywords: newRelatedKeywords,
          metaDescription: newMetaDescription,
          areaFocus: newAreaFocus,
          cluster: newCluster,
          status: newStatus,
          indexing: newIndexing,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        page?: SeoPageRecord;
        stats?: SummaryStats;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.page) {
        setPublishError(data.error || 'Could not publish page.');
      } else {
        if (data.stats) setStats(data.stats);
        setShowPublishModal(false);
        setNewPageName('');
        setNewSlugKey('');
        setNewPrimaryKeyword('');
        setNewRelatedKeywords('');
        setNewMetaDescription('');
        showToast(
          `Published ${data.page.slug} and synchronized /sitemap.xml automatically.`
        );
        await loadDashboard(token, { page: 1 });
        setCurrentPage(1);
      }
    } catch {
      setPublishError('Network error publishing page.');
    } finally {
      setPublishing(false);
    }
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setCurrentPage(1);
    setAppliedSearch(searchInput);
    if (token) {
      loadDashboard(token, { q: searchInput, page: 1 });
    }
  }

  const rowOffset = (pagination.page - 1) * pagination.pageSize;

  // =================== UNAUTHENTICATED VIEW ===================
  if (!token) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-lg p-7 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
              <Lock className="w-4 h-4 text-blue-700" />
              <span>Private SEO Portal · Noindex</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-950">
              {needsSetup
                ? 'Initialize Admin Password'
                : 'Sign In to SEO Dashboard'}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {needsSetup
                ? 'Set your private server-side password to lock the DeccanGrid Studio SEO dashboard. You can also configure ADMIN_PASSWORD in environment secrets.'
                : configuredViaEnv
                  ? 'Enter your server-configured admin password to manage real estate SEO pages, metadata, and sitemap synchronization.'
                  : 'Enter your initialized admin password to access the synchronized real estate SEO registry.'}
            </p>
          </div>

          {authLoading ? (
            <div className="py-6 text-sm text-slate-500">
              Checking server authentication status...
            </div>
          ) : (
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authError && (
                <div
                  role="alert"
                  className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5"
                >
                  {authError}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  {needsSetup ? 'Choose Admin Password' : 'Admin Password'}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter password"
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                />
              </div>

              {needsSetup && (
                <div>
                  <label
                    htmlFor="admin-password-confirm"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Confirm Admin Password
                  </label>
                  <input
                    id="admin-password-confirm"
                    type="password"
                    required
                    autoComplete="new-password"
                    value={confirmInput}
                    onChange={(e) => setConfirmInput(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-md transition-colors"
              >
                {authSubmitting
                  ? 'Verifying...'
                  : needsSetup
                    ? 'Save Password & Open Dashboard'
                    : 'Sign In'}
              </button>
            </form>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <Link href="/" className="hover:text-slate-900 underline underline-offset-4">
              Return to Public Website
            </Link>
            <span>Server-Verified Auth</span>
          </div>
        </div>
      </div>
    );
  }

  // =================== AUTHENTICATED DASHBOARD ===================
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm min-w-0">
          <Link
            href="/"
            className="font-display font-bold text-slate-950 whitespace-nowrap shrink-0"
          >
            DeccanGrid Studio
          </Link>
          <span className="text-slate-300">/</span>
          <span className="font-medium text-slate-600 truncate">
            Real Estate SEO Dashboard
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-700 whitespace-nowrap"
          >
            <span>sitemap.xml</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="/robots.txt"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-700 whitespace-nowrap"
          >
            <span>robots.txt</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={handleExportUrls}
            disabled={exportingUrls}
            className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 border border-slate-200 bg-white rounded-md whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exportingUrls ? 'Exporting...' : 'All URLs (.txt)'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowPublishModal(true)}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Publish SEO Page</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setToken(null);
              setSelectedPage(null);
            }}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 border border-slate-200 bg-white rounded-md whitespace-nowrap shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {toast && (
          <div
            role="status"
            className="bg-slate-950 text-white text-xs sm:text-sm px-4 py-3 rounded-md flex items-center justify-between gap-4"
          >
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {dataError && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-md"
          >
            {dataError}
          </div>
        )}

        {/* KPI Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-500">Total Pages</p>
            <p className="font-mono text-2xl font-semibold text-slate-950 tabular-nums mt-1">
              {stats ? stats.totalPages.toLocaleString('en-IN') : '—'}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-500">Live Pages</p>
            <p className="font-mono text-2xl font-semibold text-emerald-700 tabular-nums mt-1">
              {stats ? stats.livePages.toLocaleString('en-IN') : '—'}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-500">Draft Pages</p>
            <p className="font-mono text-2xl font-semibold text-amber-700 tabular-nums mt-1">
              {stats ? stats.draftPages.toLocaleString('en-IN') : '—'}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-500">Indexable Pages</p>
            <p className="font-mono text-2xl font-semibold text-blue-700 tabular-nums mt-1">
              {stats ? stats.indexablePages.toLocaleString('en-IN') : '—'}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-500">Noindex Pages</p>
            <p className="font-mono text-2xl font-semibold text-slate-700 tabular-nums mt-1">
              {stats ? stats.noindexPages.toLocaleString('en-IN') : '—'}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-4">
            <p className="text-xs text-slate-500">In Sitemap.xml</p>
            <p className="font-mono text-2xl font-semibold text-slate-950 tabular-nums mt-1">
              {stats ? stats.sitemapEligiblePages.toLocaleString('en-IN') : '—'}
            </p>
          </div>
        </div>

        {/* Workspace Tab Switcher & Refresh */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('pages')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'pages'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Website SEO Pages ({stats ? stats.totalPages.toLocaleString('en-IN') : '—'})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('enquiries')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'enquiries'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Client Enquiries ({enquiries.length})
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500">
            {siteUrl && (
              <span className="font-mono hidden sm:inline truncate max-w-xs">
                Base URL: {siteUrl}
              </span>
            )}
            <button
              type="button"
              onClick={() => loadDashboard(token)}
              disabled={dataLoading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:border-slate-300"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${dataLoading ? 'animate-spin' : ''}`}
              />
              <span>Sync Data</span>
            </button>
          </div>
        </div>

        {/* TAB 1: ALL WEBSITE PAGES TABLE */}
        {activeTab === 'pages' && (
          <div className="space-y-4">
            {/* Filters Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-2 flex-1 max-w-lg"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search page name, slug, keyword, or meta title..."
                    className="w-full min-h-[40px] pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[40px] px-3.5 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md whitespace-nowrap"
                >
                  Search
                </button>
                {appliedSearch && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      setAppliedSearch('');
                      setCurrentPage(1);
                      if (token) loadDashboard(token, { q: '', page: 1 });
                    }}
                    className="min-h-[40px] px-2.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-950"
                  >
                    Clear
                  </button>
                )}
              </form>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label="Filter by cluster"
                  value={clusterFilter}
                  onChange={(e) => {
                    const nextCluster = e.target.value as 'All' | SeoCluster;
                    setClusterFilter(nextCluster);
                    setCurrentPage(1);
                    if (token) {
                      loadDashboard(token, { cluster: nextCluster, page: 1 });
                    }
                  }}
                  className="min-h-[40px] px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-md text-slate-800"
                >
                  {CLUSTER_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c === 'All' ? 'All Pillars' : c}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => {
                    const nextStatus = e.target.value as
                      | 'all'
                      | 'live'
                      | 'draft'
                      | 'indexable'
                      | 'noindex';
                    setStatusFilter(nextStatus);
                    setCurrentPage(1);
                    if (token) {
                      loadDashboard(token, { statusFilter: nextStatus, page: 1 });
                    }
                  }}
                  className="min-h-[40px] px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-md text-slate-800"
                >
                  <option value="all">All Statuses</option>
                  <option value="live">Live Only</option>
                  <option value="draft">Draft Only</option>
                  <option value="indexable">Indexable Only</option>
                  <option value="noindex">Noindex Only</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
              <p>
                Showing{' '}
                {pagination.totalFiltered === 0
                  ? 0
                  : `${(rowOffset + 1).toLocaleString('en-IN')}–${Math.min(
                      rowOffset + pages.length,
                      pagination.totalFiltered
                    ).toLocaleString('en-IN')}`}{' '}
                of {pagination.totalFiltered.toLocaleString('en-IN')} matching pages
              </p>
              <p className="font-mono">
                Page {pagination.page} / {pagination.totalPagesCount}
              </p>
            </div>

            {/* Responsive Table */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                      <th className="py-3 px-3.5 whitespace-nowrap">#</th>
                      <th className="py-3 px-3.5 whitespace-nowrap">Page Name</th>
                      <th className="py-3 px-3.5 whitespace-nowrap">Slug</th>
                      <th className="py-3 px-3.5 whitespace-nowrap">Primary Keyword</th>
                      <th className="py-3 px-3.5 whitespace-nowrap">Related Keywords</th>
                      <th className="py-3 px-3.5 whitespace-nowrap">Meta Title</th>
                      <th className="py-3 px-3.5 whitespace-nowrap">Meta Description</th>
                      <th className="py-3 px-3.5 whitespace-nowrap">Indexing</th>
                      <th className="py-3 px-3.5 whitespace-nowrap">Status</th>
                      <th className="py-3 px-3.5 whitespace-nowrap text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pages.map((page, idx) => (
                      <tr
                        key={page.id}
                        className="hover:bg-slate-50/80 transition-colors align-top"
                      >
                        <td className="py-3 px-3.5 font-mono text-slate-400 tabular-nums">
                          {rowOffset + idx + 1}
                        </td>
                        <td className="py-3 px-3.5 min-w-[170px]">
                          <p className="font-medium text-slate-950">{page.pageName}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {page.cluster}
                          </p>
                        </td>
                        <td className="py-3 px-3.5 font-mono min-w-[180px]">
                          <a
                            href={page.slug}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-700 hover:underline inline-flex items-center gap-1 break-all"
                          >
                            <span>{page.slug}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        </td>
                        <td className="py-3 px-3.5 min-w-[160px] text-slate-900 font-medium">
                          {page.primaryKeyword}
                        </td>
                        <td className="py-3 px-3.5 min-w-[190px] text-slate-600 leading-relaxed">
                          {page.relatedKeywords.slice(0, 3).join(', ')}
                          {page.relatedKeywords.length > 3
                            ? ` (+${page.relatedKeywords.length - 3})`
                            : ''}
                        </td>
                        <td className="py-3 px-3.5 min-w-[190px] text-slate-800">
                          {page.metaTitle}
                        </td>
                        <td className="py-3 px-3.5 min-w-[230px] text-slate-600 leading-relaxed">
                          <p className="line-clamp-2">{page.metaDescription}</p>
                        </td>
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          <button
                            type="button"
                            disabled={mutatingSlug === page.slug}
                            onClick={() => handleQuickToggle(page, 'indexing')}
                            title="Click to toggle Indexable / Noindex"
                            className={`px-2 py-1 rounded text-[11px] font-semibold border transition-colors ${
                              page.indexing === 'indexable'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
                            }`}
                          >
                            {page.indexing === 'indexable' ? 'Indexable' : 'Noindex'}
                          </button>
                        </td>
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          <button
                            type="button"
                            disabled={mutatingSlug === page.slug || page.isCoreRoute}
                            onClick={() => handleQuickToggle(page, 'status')}
                            title={
                              page.isCoreRoute
                                ? 'Core route stays live'
                                : 'Click to toggle Live / Draft'
                            }
                            className={`px-2 py-1 rounded text-[11px] font-semibold border transition-colors disabled:opacity-60 ${
                              page.status === 'live'
                                ? 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100'
                                : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                            }`}
                          >
                            {page.status === 'live' ? 'Live' : 'Draft'}
                          </button>
                        </td>
                        <td className="py-3 px-3.5 whitespace-nowrap text-right">
                          <button
                            type="button"
                            disabled={loadingDrawer}
                            onClick={() => handleInspectPage(page.slug)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-200 rounded hover:border-blue-700 hover:text-blue-700 disabled:opacity-60"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination Footer */}
            {pagination.totalPagesCount > 1 && (
              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  disabled={pagination.page <= 1 || dataLoading}
                  onClick={() => {
                    const next = Math.max(1, pagination.page - 1);
                    setCurrentPage(next);
                    if (token) loadDashboard(token, { page: next });
                  }}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-md hover:border-slate-900 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous 50</span>
                </button>

                <span className="text-xs font-mono text-slate-600 tabular-nums">
                  Page {pagination.page} of {pagination.totalPagesCount}
                </span>

                <button
                  type="button"
                  disabled={
                    pagination.page >= pagination.totalPagesCount || dataLoading
                  }
                  onClick={() => {
                    const next = Math.min(
                      pagination.totalPagesCount,
                      pagination.page + 1
                    );
                    setCurrentPage(next);
                    if (token) loadDashboard(token, { page: next });
                  }}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-md hover:border-slate-900 disabled:opacity-40"
                >
                  <span>Next 50</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CLIENT ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            {enquiries.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <p className="font-display text-base font-semibold text-slate-900">
                  No enquiries submitted yet
                </p>
                <p className="text-sm text-slate-500">
                  Leads submitted from the homepage, /contact, or any of the 3,000 real estate SEO blog pages will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                      <th className="py-3 px-4">Realtor Name</th>
                      <th className="py-3 px-4">Phone / Email</th>
                      <th className="py-3 px-4">Focus &amp; Segment</th>
                      <th className="py-3 px-4">Source Page</th>
                      <th className="py-3 px-4">Message</th>
                      <th className="py-3 px-4">Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enquiries.map((enq) => (
                      <tr key={enq.id} className="align-top">
                        <td className="py-3 px-4 font-semibold text-slate-950">
                          {enq.name}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-700">
                          <p>{enq.phone}</p>
                          {enq.email && <p className="text-slate-500">{enq.email}</p>}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-medium text-slate-900">{enq.businessType}</p>
                          <p className="text-slate-500">{enq.area}</p>
                        </td>
                        <td className="py-3 px-4 font-mono text-blue-700">
                          {enq.sourceSlug}
                        </td>
                        <td className="py-3 px-4 text-slate-600 max-w-sm">
                          {enq.message || '—'}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-500 tabular-nums whitespace-nowrap">
                          {new Date(enq.createdAt).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* FULL CONTENT VIEW DRAWER */}
      {selectedPage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full SEO content for ${selectedPage.pageName}`}
          className="fixed inset-0 z-50 bg-slate-950/50 flex justify-end"
        >
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="space-y-1">
                <p className="text-xs text-slate-500">
                  {selectedPage.cluster} · Last updated {selectedPage.lastModified}
                </p>
                <h2 className="font-display text-xl font-bold text-slate-950">
                  {selectedPage.pageName}
                </h2>
                <a
                  href={selectedPage.slug}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-blue-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>
                    {siteUrl}
                    {selectedPage.slug === '/' ? '' : selectedPage.slug}
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPage(null)}
                aria-label="Close content drawer"
                className="p-2 text-slate-500 hover:text-slate-950 rounded-md hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Metadata Breakdown */}
            <div className="grid grid-cols-1 gap-3 text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">Meta Title</p>
                <p className="text-slate-950 font-medium mt-0.5">
                  {selectedPage.metaTitle}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Meta Description</p>
                <p className="text-slate-700 mt-0.5">{selectedPage.metaDescription}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Primary Keyword</p>
                <p className="text-slate-950 mt-0.5">{selectedPage.primaryKeyword}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">Related Keywords</p>
                <p className="text-slate-700 mt-0.5">
                  {selectedPage.relatedKeywords.join(' · ')}
                </p>
              </div>
            </div>

            {/* Full Content Outline */}
            <div className="space-y-4">
              <h3 className="font-display text-base font-semibold text-slate-950">
                Full Page Content Outline
              </h3>
              <div className="space-y-3 border border-slate-200 rounded-lg p-4 text-sm">
                <div>
                  <p className="font-mono text-[11px] text-slate-400">H1</p>
                  <p className="font-display font-bold text-slate-950">
                    {selectedPage.h1}
                  </p>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {selectedPage.heroSummary}
                </p>
                {selectedPage.sections.map((sec) => (
                  <div key={sec.h2} className="pt-3 border-t border-slate-100 space-y-2">
                    <p className="font-mono text-[11px] text-slate-400">H2</p>
                    <p className="font-display font-semibold text-slate-950">
                      {sec.h2}
                    </p>
                    {sec.paragraphs.map((para) => (
                      <p key={para.slice(0, 32)} className="text-slate-600">
                        {para}
                      </p>
                    ))}
                    {sec.subpoints?.map((sub) => (
                      <div key={sub.h3} className="pl-3 pt-1 space-y-0.5">
                        <p className="font-medium text-slate-900">{sub.h3}</p>
                        <p className="text-xs text-slate-600">{sub.detail}</p>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Internal Links */}
            <div className="space-y-2">
              <h3 className="font-display text-base font-semibold text-slate-950">
                Internal Links ({selectedPage.internalLinks.length})
              </h3>
              <ul className="divide-y divide-slate-100 border border-slate-200 rounded-lg text-xs">
                {selectedPage.internalLinks.map((lnk) => (
                  <li
                    key={lnk.href}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-4"
                  >
                    <span className="font-medium text-slate-900">{lnk.anchorText}</span>
                    <span className="font-mono text-blue-700">{lnk.href}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* PUBLISH NEW SEO PAGE MODAL */}
      {showPublishModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Publish new real estate SEO page"
          className="fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-lg p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-950">
                Publish New Real Estate SEO Page
              </h2>
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                aria-label="Close modal"
                className="p-1.5 text-slate-500 hover:text-slate-950"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePublishNewPage} className="space-y-4 text-sm">
              {publishError && (
                <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
                  {publishError}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Primary Keyword *
                </label>
                <input
                  type="text"
                  required
                  value={newPrimaryKeyword}
                  onChange={(e) => {
                    const val = e.target.value;
                    setNewPrimaryKeyword(val);
                    if (!newPageName) setNewPageName(val);
                    setNewSlugKey(
                      val
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-+|-+$/g, '')
                    );
                  }}
                  placeholder="e.g. Custom Listing Website for Villa Realtors"
                  className="w-full min-h-[40px] px-3 py-2 border border-slate-300 rounded-md"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Meta title &amp; description will automatically include | DeccanGrid Studio.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Page Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newPageName}
                    onChange={(e) => setNewPageName(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 border border-slate-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={newSlugKey}
                    onChange={(e) => setNewSlugKey(e.target.value)}
                    placeholder="custom-listing-website-for-villa-realtors"
                    className="w-full min-h-[40px] px-3 py-2 font-mono text-xs border border-slate-300 rounded-md"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Related Keywords (comma-separated)
                </label>
                <input
                  type="text"
                  value={newRelatedKeywords}
                  onChange={(e) => setNewRelatedKeywords(e.target.value)}
                  placeholder="villa realtor website, real estate seo, property lead capture"
                  className="w-full min-h-[40px] px-3 py-2 border border-slate-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Unique Meta Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={newMetaDescription}
                  onChange={(e) => setNewMetaDescription(e.target.value)}
                  placeholder="Natural 130–155 character summary including your primary keyword..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Realtor Segment Focus
                </label>
                <input
                  type="text"
                  value={newAreaFocus}
                  onChange={(e) => setNewAreaFocus(e.target.value)}
                  placeholder="Realtors & Property Advisors"
                  className="w-full min-h-[40px] px-3 py-2 border border-slate-300 rounded-md"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Pillar
                  </label>
                  <select
                    value={newCluster}
                    onChange={(e) => setNewCluster(e.target.value as SeoCluster)}
                    className="w-full min-h-[40px] px-2.5 py-2 text-xs border border-slate-300 rounded-md bg-white"
                  >
                    {REAL_ESTATE_CLUSTERS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as PageStatus)}
                    className="w-full min-h-[40px] px-2.5 py-2 text-xs border border-slate-300 rounded-md bg-white"
                  >
                    <option value="live">Live</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Indexing
                  </label>
                  <select
                    value={newIndexing}
                    onChange={(e) =>
                      setNewIndexing(e.target.value as IndexingStatus)
                    }
                    className="w-full min-h-[40px] px-2.5 py-2 text-xs border border-slate-300 rounded-md bg-white"
                  >
                    <option value="indexable">Indexable</option>
                    <option value="noindex">Noindex</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPublishModal(false)}
                  className="min-h-[40px] px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={publishing}
                  className="min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md disabled:opacity-60"
                >
                  {publishing ? 'Publishing...' : 'Publish & Sync Sitemap'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
