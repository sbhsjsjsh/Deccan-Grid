import type { Metadata } from 'next';
import AdminDashboardClient from '@/components/AdminDashboardClient';
import { ensureBrandMeta } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: ensureBrandMeta('SEO Admin Dashboard'),
  description: ensureBrandMeta('Private real estate SEO management dashboard.'),
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
