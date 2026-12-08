'use client';

import React from 'react';
import { Printer } from 'lucide-react';
import { trackAction } from '@/lib/track-client';

export default function PrintPdfButton({ slug }: { slug: string }) {
  const handlePrint = () => {
    trackAction('resume_pdf_print', `/resume-templates/${slug}`);
    window.print();
  };

  return (
    <button
      type="button"
      onClick={handlePrint}
      className="px-4 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
    >
      <Printer className="w-4 h-4 text-slate-700" />
      Save / Print PDF
    </button>
  );
}
