import type { Metadata } from 'next';
import AdminInquiriesClient from '@/components/AdminInquiriesClient';

export const metadata: Metadata = {
  title: 'Admin: WhatsApp Inquiries | US Career Solutions',
  robots: { index: false, follow: false },
};

export default function AdminInquiriesPage() {
  return <AdminInquiriesClient />;
}
