import type { Metadata } from 'next';
import AdminCompaniesClient from '@/components/AdminCompaniesClient';

export const metadata: Metadata = {
  title: 'Admin: Top 200 Target Companies | US Career Solutions',
  robots: { index: false, follow: false },
};

export default function AdminCompaniesPage() {
  return <AdminCompaniesClient />;
}
