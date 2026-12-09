import type { Metadata } from 'next';
import AdminDashboardClient from '@/components/AdminDashboardClient';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `SEO Admin Dashboard | ${SITE_CONFIG.businessName}`,
  description: 'Private SEO management dashboard.',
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
