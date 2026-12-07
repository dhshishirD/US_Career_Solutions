import React from 'react';
import type { Metadata } from 'next';
import AuthCallbackClient from '@/components/private/AuthCallbackClient';

export const metadata: Metadata = {
  title: 'Signing In | US Career Solutions',
  robots: { index: false, follow: false },
};

export default function AuthCallbackPage() {
  return <AuthCallbackClient />;
}
