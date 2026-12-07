import React from 'react';
import type { Metadata } from 'next';
import AccountClient from '@/components/private/AccountClient';

export const metadata: Metadata = {
  title: 'Account | US Career Solutions',
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountClient />;
}
