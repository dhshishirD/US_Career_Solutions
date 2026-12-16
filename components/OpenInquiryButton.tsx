'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { openInquiryWidget } from '@/components/FloatingMessageWidget';

export default function OpenInquiryButton({
  topic,
  label = 'Ask Us / Request Help',
  className = '',
}: {
  topic?: string;
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => openInquiryWidget(topic)}
      className={
        className ||
        'inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors'
      }
    >
      <MessageCircle className="w-4 h-4" />
      {label}
    </button>
  );
}
