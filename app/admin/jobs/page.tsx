import type { Metadata } from 'next';
import AdminJobsClient from '@/components/AdminJobsClient';

export const metadata: Metadata = {
  title: 'Admin: AI Job Verification Queue | US Career Solutions',
  robots: { index: false, follow: false },
};

export default function AdminJobsPage() {
  return <AdminJobsClient />;
}
