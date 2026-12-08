import React from 'react';
import { UsCoverLetterTemplate } from '@/lib/cover-letters-data';

export default function UsCoverLetterSheet({
  letter,
}: {
  letter: UsCoverLetterTemplate;
}) {
  return (
    <div
      className="w-full max-w-[794px] mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-8 sm:p-12 text-slate-800 space-y-5"
      style={{ aspectRatio: '210 / 297' }}
    >
      <div className="border-b border-slate-200 pb-4 space-y-1">
        <div className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          {letter.senderHeader.name}
        </div>
        <div className="text-xs text-slate-500">{letter.senderHeader.contactLine}</div>
      </div>

      <div className="text-xs sm:text-sm text-slate-600">{letter.dateLine}</div>

      <div className="text-xs sm:text-sm text-slate-800 space-y-0.5 leading-snug">
        {letter.recipientBlock.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>

      <div className="text-xs sm:text-sm font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2">
        Subject: {letter.subjectLine}
      </div>

      <div className="text-xs sm:text-sm font-semibold text-slate-900">
        {letter.salutation}
      </div>

      <div className="space-y-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
        {letter.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="pt-3 space-y-4 text-xs sm:text-sm text-slate-800">
        <div>{letter.closing}</div>
        <div className="font-bold text-slate-900">{letter.signatureName}</div>
      </div>
    </div>
  );
}
