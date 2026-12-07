import React from 'react';
import type { Metadata } from 'next';
import CommandClient from '@/components/private/CommandClient';

export const metadata: Metadata = {
  title: 'Command Center | US Career Solutions',
  robots: { index: false, follow: false },
};

export default function CommandPage() {
  return <CommandClient />;
}
