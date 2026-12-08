import React from 'react';
import { User } from 'lucide-react';
import { UsResumeTemplate } from '@/lib/us-resume-templates';

export default function UsResumeSheet({
  template,
  mini = false,
}: {
  template: UsResumeTemplate;
  mini?: boolean;
}) {
  const {
    layoutStyle,
    sampleHeader,
    summary,
    skillGroups,
    experienceHeading,
    experiences,
    education,
    extraSectionTitle,
    extraItems,
    pageFormat,
    hasPhoto,
  } = template;

  const isMultiPage = pageFormat.includes('2') || pageFormat.includes('3');

  // Mini card preview (10 distinct visual silhouettes)
  if (mini) {
    if (layoutStyle === 'dark-sidebar') {
      return (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm text-[9px] leading-snug text-slate-700 grid grid-cols-12 min-h-[164px]">
          <div className="col-span-4 bg-slate-900 text-white p-2.5 space-y-2">
            <div className="font-bold text-[9px] leading-tight">{sampleHeader.name}</div>
            <div>
              <div className="font-bold text-[7px] text-sky-300 uppercase mb-0.5">Expertise</div>
              <p className="text-[7.5px] text-slate-300 line-clamp-3">{skillGroups[0]?.items}</p>
            </div>
            <div>
              <div className="font-bold text-[7px] text-sky-300 uppercase mb-0.5">Education</div>
              <p className="text-[7.5px] text-slate-300 line-clamp-2">{education[0]?.degree}</p>
            </div>
          </div>
          <div className="col-span-8 p-2.5 space-y-1.5">
            <div className="text-[8px] font-bold text-slate-900 truncate">{sampleHeader.headline}</div>
            <p className="line-clamp-2 text-slate-600">{summary}</p>
            <div>
              <div className="font-bold text-[7.5px] text-slate-900 uppercase border-b border-slate-200 pb-0.5 mb-0.5">
                {experienceHeading}
              </div>
              <div className="font-semibold text-slate-800 truncate">{experiences[0]?.role}</div>
              <p className="line-clamp-2 text-slate-500">• {experiences[0]?.bullets[0]}</p>
            </div>
          </div>
        </div>
      );
    }

    if (layoutStyle === 'editorial-gold') {
      return (
        <div className="bg-[#fcfaf5] border border-amber-200/80 border-t-4 border-t-amber-600 rounded-lg p-3.5 shadow-sm text-[9px] leading-snug text-slate-800 font-serif space-y-1.5 min-h-[164px]">
          <div className="text-center border-b border-amber-500/40 pb-1.5">
            <div className="font-bold text-[10.5px] text-slate-900 tracking-wide">{sampleHeader.name}</div>
            <div className="text-[8px] italic text-amber-800 truncate">{sampleHeader.headline}</div>
          </div>
          <div>
            <div className="font-bold text-[7.5px] uppercase tracking-widest text-amber-900 mb-0.5">
              Executive Profile
            </div>
            <p className="line-clamp-2 text-slate-600">{summary}</p>
          </div>
          <div>
            <div className="font-bold text-[7.5px] uppercase tracking-widest text-amber-900 mb-0.5">
              {experienceHeading}
            </div>
            <div className="font-semibold truncate">{experiences[0]?.role}</div>
            <p className="line-clamp-1 text-slate-500">• {experiences[0]?.bullets[0]}</p>
          </div>
        </div>
      );
    }

    if (layoutStyle === 'artistic-coral') {
      return (
        <div className="bg-white border border-rose-200/80 rounded-lg overflow-hidden shadow-sm text-[9px] leading-snug text-slate-700 min-h-[164px]">
          <div className="bg-gradient-to-r from-rose-600 to-orange-500 text-white px-3 py-2 flex items-center gap-2">
            {hasPhoto && (
              <div className="w-7 h-7 rounded-full bg-white/20 border border-white/40 flex items-center justify-center shrink-0">
                <User className="w-3.5 h-3.5 text-white" />
              </div>
            )}
            <div className="min-w-0">
              <div className="font-extrabold text-[10px] truncate">{sampleHeader.name}</div>
              <div className="text-[7.5px] text-rose-100 truncate">{sampleHeader.headline}</div>
            </div>
          </div>
          <div className="p-3 space-y-1.5">
            <div className="flex flex-wrap gap-1">
              {skillGroups[0]?.items
                .split(',')
                .slice(0, 3)
                .map((s) => (
                  <span key={s} className="px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[7px] font-semibold">
                    {s.trim()}
                  </span>
                ))}
            </div>
            <div className="font-bold text-[8px] text-rose-700 uppercase">{experienceHeading}</div>
            <div className="font-semibold text-slate-800 truncate">{experiences[0]?.role}</div>
            <p className="line-clamp-2 text-slate-500">• {experiences[0]?.bullets[0]}</p>
          </div>
        </div>
      );
    }

    if (layoutStyle === 'timeline-pro') {
      return (
        <div className="bg-white border border-slate-200 rounded-lg p-3.5 shadow-sm text-[9px] leading-snug text-slate-700 space-y-1.5 min-h-[164px]">
          <div className="border-b border-slate-200 pb-1.5">
            <div className="font-bold text-[10px] text-slate-900 truncate">{sampleHeader.name}</div>
            <div className="text-[8px] font-semibold text-violet-700 truncate">{sampleHeader.headline}</div>
          </div>
          <div className="pl-2.5 border-l-2 border-violet-500 space-y-1.5">
            <div>
              <div className="text-[7.5px] font-bold text-violet-700">{experiences[0]?.dates}</div>
              <div className="font-semibold text-slate-900 truncate">{experiences[0]?.role}</div>
              <p className="line-clamp-1 text-slate-500">{experiences[0]?.bullets[0]}</p>
            </div>
            {experiences[1] && (
              <div>
                <div className="text-[7.5px] font-bold text-slate-400">{experiences[1].dates}</div>
                <div className="font-semibold text-slate-700 truncate">{experiences[1].role}</div>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (layoutStyle === 'executive-band') {
      return (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm text-[9px] leading-snug text-slate-700 min-h-[164px]">
          <div className="bg-[#0f296b] text-white px-3.5 py-2.5">
            <div className="font-bold text-[10px] tracking-wide truncate">{sampleHeader.name}</div>
            <div className="text-[8px] text-blue-200 truncate">{sampleHeader.headline}</div>
          </div>
          <div className="p-3.5 space-y-1.5">
            <div>
              <div className="font-bold text-[8px] text-[#0f296b] uppercase border-b border-blue-900/20 pb-0.5 mb-0.5">
                Executive Summary
              </div>
              <p className="line-clamp-2 text-slate-600">{summary}</p>
            </div>
            <div>
              <div className="font-bold text-[8px] text-[#0f296b] uppercase border-b border-blue-900/20 pb-0.5 mb-0.5">
                {experienceHeading}
              </div>
              <div className="font-semibold text-slate-800 truncate">{experiences[0]?.role}</div>
              <p className="line-clamp-1 text-slate-500">• {experiences[0]?.bullets[0]}</p>
            </div>
          </div>
        </div>
      );
    }

    if (layoutStyle === 'modern-split') {
      return (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm text-[9px] leading-snug text-slate-700 grid grid-cols-12 min-h-[164px]">
          <div className="col-span-4 bg-indigo-50/90 border-r border-indigo-100 p-2.5 space-y-2">
            <div className="font-bold text-[9px] text-indigo-950 leading-tight">{sampleHeader.name}</div>
            <div>
              <div className="font-bold text-[7.5px] text-indigo-700 uppercase mb-0.5">Skills</div>
              <p className="text-[8px] text-slate-600 line-clamp-3">{skillGroups[0]?.items}</p>
            </div>
            <div>
              <div className="font-bold text-[7.5px] text-indigo-700 uppercase mb-0.5">Education</div>
              <p className="text-[8px] text-slate-600 line-clamp-2">{education[0]?.degree}</p>
            </div>
          </div>
          <div className="col-span-8 p-2.5 space-y-1.5">
            <div className="text-[8px] font-semibold text-indigo-700 truncate">{sampleHeader.headline}</div>
            <p className="line-clamp-2 text-slate-600">{summary}</p>
            <div>
              <div className="font-bold text-[7.5px] text-slate-900 uppercase border-b border-slate-200 pb-0.5 mb-0.5">
                {experienceHeading}
              </div>
              <div className="font-semibold text-slate-800 truncate">{experiences[0]?.role}</div>
              <p className="line-clamp-2 text-slate-500">• {experiences[0]?.bullets[0]}</p>
            </div>
          </div>
        </div>
      );
    }

    if (layoutStyle === 'photo-smart') {
      return (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm text-[9px] leading-snug text-slate-700 p-3 space-y-2 min-h-[164px]">
          <div className="flex items-center gap-2.5 pb-2 border-b border-blue-100">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 border border-blue-200 flex items-center justify-center shrink-0 text-blue-600">
              <User className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-[10px] text-slate-900 truncate">{sampleHeader.name}</div>
              <div className="text-[8px] font-semibold text-blue-600 truncate">{sampleHeader.headline}</div>
            </div>
          </div>
          <p className="line-clamp-2 text-slate-600">{summary}</p>
          <div>
            <div className="font-bold text-[8px] text-blue-700 uppercase mb-0.5">{experienceHeading}</div>
            <div className="font-semibold text-slate-800 truncate">{experiences[0]?.role}</div>
            <p className="line-clamp-1 text-slate-500">• {experiences[0]?.bullets[0]}</p>
          </div>
        </div>
      );
    }

    if (layoutStyle === 'minimal-teal') {
      return (
        <div className="bg-white border border-slate-200 border-l-4 border-l-teal-600 rounded-lg p-3.5 shadow-sm text-[9px] leading-snug text-slate-700 space-y-1.5 min-h-[164px]">
          <div>
            <div className="font-bold text-[10px] text-slate-900 truncate">{sampleHeader.name}</div>
            <div className="text-[8px] font-semibold text-teal-700 truncate">{sampleHeader.headline}</div>
          </div>
          <div className="flex flex-wrap gap-1 pt-0.5">
            {skillGroups[0]?.items
              .split(',')
              .slice(0, 3)
              .map((s) => (
                <span key={s} className="px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 text-[7.5px] font-medium">
                  {s.trim()}
                </span>
              ))}
          </div>
          <div>
            <div className="font-bold text-[8px] text-teal-800 uppercase border-b border-teal-200 pb-0.5 mb-0.5">
              {experienceHeading}
            </div>
            <div className="font-semibold text-slate-800 truncate">{experiences[0]?.role}</div>
            <p className="line-clamp-2 text-slate-500">• {experiences[0]?.bullets[0]}</p>
          </div>
        </div>
      );
    }

    if (layoutStyle === 'academic-serif') {
      return (
        <div className="bg-[#fffefb] border border-slate-200 rounded-lg p-3.5 shadow-sm text-[9px] leading-snug text-slate-800 font-serif space-y-1.5 min-h-[164px]">
          <div className="text-center border-b-2 border-slate-800 pb-1.5">
            <div className="font-bold text-[10.5px] text-slate-900">{sampleHeader.name}</div>
            <div className="text-[8px] italic text-slate-600 truncate">{sampleHeader.headline}</div>
          </div>
          <div>
            <div className="font-bold text-[8px] uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-0.5">
              {experienceHeading}
            </div>
            <div className="font-semibold truncate">{experiences[0]?.role}</div>
            <p className="line-clamp-2 text-slate-600">• {experiences[0]?.bullets[0]}</p>
          </div>
          <div>
            <div className="font-bold text-[8px] uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-0.5">
              {extraSectionTitle}
            </div>
            <p className="line-clamp-1 text-slate-600">{extraItems[0]}</p>
          </div>
        </div>
      );
    }

    // classic-ats
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-3.5 shadow-sm text-[9px] leading-snug text-slate-700 space-y-1.5 min-h-[164px]">
        <div className="text-center border-b border-slate-200 pb-1.5">
          <div className="font-bold text-[10px] text-slate-900 tracking-wide">{sampleHeader.name}</div>
          <div className="text-[8px] font-semibold text-blue-700 truncate">{sampleHeader.headline}</div>
        </div>
        <div>
          <div className="font-bold text-[8px] text-blue-900 uppercase border-b border-blue-900/20 pb-0.5 mb-0.5">
            Summary
          </div>
          <p className="line-clamp-2 text-slate-600">{summary}</p>
        </div>
        <div>
          <div className="font-bold text-[8px] text-blue-900 uppercase border-b border-blue-900/20 pb-0.5 mb-0.5">
            {experienceHeading}
          </div>
          <div className="font-semibold text-slate-800 truncate">{experiences[0]?.role}</div>
          <p className="line-clamp-2 text-slate-500">• {experiences[0]?.bullets[0]}</p>
        </div>
      </div>
    );
  }

  // FULL US LETTER SHEET RENDERERS
  if (layoutStyle === 'dark-sidebar' || layoutStyle === 'modern-split') {
    const isDark = layoutStyle === 'dark-sidebar';
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 text-slate-800">
        <aside
          className={`md:col-span-4 p-6 space-y-5 ${
            isDark
              ? 'bg-slate-900 text-slate-100'
              : 'bg-indigo-50/70 border-b md:border-b-0 md:border-r border-indigo-100'
          }`}
        >
          <div className="space-y-1">
            <div className={`text-lg font-extrabold leading-tight ${isDark ? 'text-white' : 'text-indigo-950'}`}>
              {sampleHeader.name}
            </div>
            <div className={`text-xs font-semibold ${isDark ? 'text-sky-300' : 'text-indigo-700'}`}>
              {sampleHeader.headline}
            </div>
            <div className={`text-[11px] pt-1 break-words ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {sampleHeader.contactLine}
            </div>
          </div>

          <div className="space-y-2">
            <h2
              className={`text-[11px] font-extrabold uppercase tracking-wider border-b pb-1 ${
                isDark ? 'text-sky-300 border-slate-700' : 'text-indigo-900 border-indigo-200'
              }`}
            >
              Core Skills
            </h2>
            {skillGroups.map((sg) => (
              <div key={sg.label} className="text-xs space-y-0.5">
                <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{sg.label}</div>
                <div className={`leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{sg.items}</div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <h2
              className={`text-[11px] font-extrabold uppercase tracking-wider border-b pb-1 ${
                isDark ? 'text-sky-300 border-slate-700' : 'text-indigo-900 border-indigo-200'
              }`}
            >
              Education
            </h2>
            {education.map((edu, i) => (
              <div key={i} className="text-xs space-y-0.5">
                <div className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{edu.degree}</div>
                <div className={`italic ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{edu.institution}</div>
                <div className={isDark ? 'text-slate-400' : 'text-slate-500'}>{edu.year}</div>
                {edu.details && (
                  <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{edu.details}</div>
                )}
              </div>
            ))}
          </div>
        </aside>

        <div className="md:col-span-8 p-6 sm:p-8 space-y-5">
          <section className="space-y-1.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{summary}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
              {experienceHeading}
            </h2>
            {experiences.map((exp, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
                  <strong className="text-slate-900">{exp.role}</strong>
                  <span className="font-semibold text-slate-500">{exp.dates}</span>
                </div>
                <div className="text-xs italic text-slate-600">
                  {exp.organization} · {exp.location}
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 pt-1">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {isMultiPage && (
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 pt-2 print:hidden">
              <span className="flex-1 h-px bg-slate-200" />
              <span>Page 2 · Credentials &amp; Highlights</span>
              <span className="flex-1 h-px bg-slate-200" />
            </div>
          )}

          <section className="space-y-1.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-1">
              {extraSectionTitle}
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700">
              {extraItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    );
  }

  const isSerif = layoutStyle === 'academic-serif' || layoutStyle === 'editorial-gold';
  const isGold = layoutStyle === 'editorial-gold';
  const isCoral = layoutStyle === 'artistic-coral';
  const isTimeline = layoutStyle === 'timeline-pro';
  const isExec = layoutStyle === 'executive-band';
  const isPhoto = layoutStyle === 'photo-smart';
  const isTeal = layoutStyle === 'minimal-teal';

  const accentHeading = isGold
    ? 'text-amber-900 border-amber-500/40'
    : isCoral
      ? 'text-rose-700 border-rose-200'
      : isTimeline
        ? 'text-violet-800 border-violet-200'
        : isTeal
          ? 'text-teal-800 border-teal-700/30'
          : isSerif
            ? 'text-slate-900 border-slate-400'
            : 'text-blue-900 border-blue-900/30';

  return (
    <div
      className={`rounded-2xl border shadow-sm overflow-hidden text-slate-800 ${
        isGold
          ? 'bg-[#fcfaf5] border-amber-200 border-t-4 border-t-amber-600 font-serif'
          : isSerif
            ? 'bg-[#fffefb] border-slate-200 font-serif'
            : isTeal
              ? 'bg-white border-slate-200 border-l-4 border-l-teal-600'
              : 'bg-white border-slate-200'
      }`}
    >
      {/* Header */}
      {isExec ? (
        <div className="bg-[#0f296b] text-white px-7 py-6 space-y-1">
          <div className="text-xl sm:text-2xl font-bold tracking-tight">{sampleHeader.name}</div>
          <div className="text-xs sm:text-sm font-semibold text-blue-200">{sampleHeader.headline}</div>
          <div className="text-xs text-slate-200 pt-1">{sampleHeader.contactLine}</div>
        </div>
      ) : isCoral ? (
        <div className="bg-gradient-to-r from-rose-600 to-orange-500 text-white px-7 py-6 flex flex-col sm:flex-row items-center gap-4">
          {hasPhoto && (
            <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/50 flex flex-col items-center justify-center shrink-0">
              <User className="w-7 h-7 text-white" />
              <span className="text-[8px] font-bold uppercase">Photo</span>
            </div>
          )}
          <div className="text-center sm:text-left space-y-1">
            <div className="text-xl sm:text-2xl font-extrabold tracking-tight">{sampleHeader.name}</div>
            <div className="text-xs sm:text-sm font-semibold text-rose-100">{sampleHeader.headline}</div>
            <div className="text-xs text-white/90">{sampleHeader.contactLine}</div>
          </div>
        </div>
      ) : isPhoto ? (
        <div className="px-6 sm:px-9 pt-7 pb-4 border-b border-slate-200 flex flex-col sm:flex-row items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 border-2 border-blue-200 flex flex-col items-center justify-center text-blue-700 shrink-0">
            <User className="w-7 h-7" />
            <span className="text-[8px] font-bold uppercase">Photo</span>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <div className="text-xl sm:text-2xl font-bold text-slate-900">{sampleHeader.name}</div>
            <div className="text-xs sm:text-sm font-semibold text-blue-700">{sampleHeader.headline}</div>
            <div className="text-xs text-slate-500">{sampleHeader.contactLine}</div>
          </div>
        </div>
      ) : (
        <div
          className={`px-6 sm:px-10 pt-8 pb-4 border-b ${
            isGold ? 'border-amber-300/60 text-center' : isTeal ? 'border-slate-200 text-left' : 'border-slate-200 text-center'
          } space-y-1`}
        >
          <div className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {sampleHeader.name}
          </div>
          <div
            className={`text-xs sm:text-sm font-semibold ${
              isGold ? 'text-amber-800 italic' : isTeal ? 'text-teal-700' : isTimeline ? 'text-violet-700' : 'text-blue-800'
            }`}
          >
            {sampleHeader.headline}
          </div>
          <div className="text-xs text-slate-500">{sampleHeader.contactLine}</div>
        </div>
      )}

      {/* Body */}
      <div className="p-6 sm:p-10 space-y-5">
        <section className="space-y-1.5">
          <h2 className={`text-xs font-extrabold tracking-wider uppercase border-b pb-1 ${accentHeading}`}>
            Professional Summary
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{summary}</p>
        </section>

        <section className="space-y-1.5">
          <h2 className={`text-xs font-extrabold tracking-wider uppercase border-b pb-1 ${accentHeading}`}>
            Core Skills
          </h2>
          <div className="space-y-1 text-xs sm:text-sm">
            {skillGroups.map((sg) => (
              <p key={sg.label}>
                <strong className="text-slate-900">{sg.label}:</strong>{' '}
                <span className="text-slate-700">{sg.items}</span>
              </p>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className={`text-xs font-extrabold tracking-wider uppercase border-b pb-1 ${accentHeading}`}>
            {experienceHeading}
          </h2>
          <div className={isTimeline ? 'pl-4 border-l-2 border-violet-400 space-y-4' : 'space-y-3'}>
            {experiences.map((exp, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
                  <strong className="text-slate-900">{exp.role}</strong>
                  <span className={`font-semibold ${isTimeline ? 'text-violet-700' : 'text-slate-600'}`}>
                    {exp.dates}
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 text-xs italic text-slate-600">
                  <span>{exp.organization}</span>
                  <span>{exp.location}</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 pt-1">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {isMultiPage && (
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 pt-2 print:hidden">
            <span className="flex-1 h-px bg-slate-200" />
            <span>Page 2 · Education, Licensure &amp; Achievements</span>
            <span className="flex-1 h-px bg-slate-200" />
          </div>
        )}

        <section className="space-y-2">
          <h2 className={`text-xs font-extrabold tracking-wider uppercase border-b pb-1 ${accentHeading}`}>
            Education
          </h2>
          {education.map((edu, idx) => (
            <div key={idx} className="space-y-0.5 text-xs sm:text-sm">
              <div className="flex flex-wrap justify-between gap-2">
                <strong className="text-slate-900">{edu.degree}</strong>
                <span className="font-semibold text-slate-600">{edu.year}</span>
              </div>
              <div className="italic text-slate-600 text-xs">
                {edu.institution} — {edu.location}
              </div>
              {edu.details && <div className="text-xs text-slate-500">{edu.details}</div>}
            </div>
          ))}
        </section>

        <section className="space-y-1.5">
          <h2 className={`text-xs font-extrabold tracking-wider uppercase border-b pb-1 ${accentHeading}`}>
            {extraSectionTitle}
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700">
            {extraItems.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
