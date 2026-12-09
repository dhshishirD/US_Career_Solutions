'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  MapPin, 
  DollarSign, 
  Clock, 
  ExternalLink, 
  Sparkles, 
  Bookmark, 
  BookmarkCheck,
  CheckCircle2,
  ShieldCheck,
  Globe2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Share2,
  Copy,
  Check,
  X,
  Send,
  FileText,
  Mail
} from 'lucide-react';
import { JobPosting, VisaSponsorshipType } from '@/lib/types';
import { getMatchedKitForJob, getJobSlug } from '@/lib/job-matching';
import DirectApplyModal from '@/components/DirectApplyModal';

interface JobCardProps {
  job: JobPosting;
  onSaveToggle?: (job: JobPosting, isSaved: boolean) => void;
  isInitiallySaved?: boolean;
}

export default function JobCard({ job, onSaveToggle, isInitiallySaved = false }: JobCardProps) {
  const [saved, setSaved] = useState(isInitiallySaved);
  const [showPlaybook, setShowPlaybook] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);

  const toggleSave = () => {
    const nextState = !saved;
    setSaved(nextState);

    // Persist to localStorage tracker
    try {
      const stored = localStorage.getItem('tracked_applications');
      let apps = stored ? JSON.parse(stored) : [];
      if (nextState) {
        if (!apps.some((a: any) => a.id === job.id)) {
          apps.push({
            id: job.id,
            jobTitle: job.title,
            company: job.company,
            status: 'Saved',
            salary: job.salaryMin ? `$${job.salaryMin.toLocaleString()} - $${job.salaryMax?.toLocaleString()} USD/yr` : 'Competitive USD',
            notes: `Source: ${job.location}`,
            updatedAt: new Date().toISOString()
          });
        }
      } else {
        apps = apps.filter((a: any) => a.id !== job.id);
      }
      localStorage.setItem('tracked_applications', JSON.stringify(apps));
    } catch (e) {
      console.warn('LocalStorage not available', e);
    }

    if (onSaveToggle) {
      onSaveToggle(job, nextState);
    }
  };

  const getSponsorshipBadge = (type: VisaSponsorshipType) => {
    switch (type) {
      case 'Cap-Exempt H-1B':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full badge-capexempt">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
            Cap-Exempt H-1B (No Lottery)
          </span>
        );
      case 'H-1B Sponsor':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full badge-h1b">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
            H-1B Visa Sponsor
          </span>
        );
      case 'OPT/CPT Friendly':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full badge-opt">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            OPT / STEM OPT Friendly
          </span>
        );
      case 'US Remote (Contractor/W-8BEN)':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full badge-remote">
            <Globe2 className="w-3.5 h-3.5 text-purple-600" />
            Global Contractor (W-8BEN)
          </span>
        );
      case 'Schedule A EB-3 Nurse':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Schedule A EB-3 (Direct Green Card)
          </span>
        );
      case 'H-2A Agricultural Visa':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-lime-100 text-lime-900 border border-lime-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-lime-700" />
            H-2A Agricultural (Free Housing & Transport)
          </span>
        );
      case 'H-2B Seasonal Visa':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-100 text-teal-900 border border-teal-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-700" />
            H-2B Seasonal Non-Ag (Resort/Hospitality)
          </span>
        );
      case 'J-1 Summer Work / Hospitality':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
            <Globe2 className="w-3.5 h-3.5 text-amber-700" />
            J-1 Summer Work / Exchange
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            US Work Auth Required
          </span>
        );
    }
  };

  const timeAgo = (dateStr: string) => {
    const diffHours = Math.round((Date.now() - new Date(dateStr).getTime()) / (1000 * 60 * 60));
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    const days = Math.round(diffHours / 24);
    return `${days}d ago`;
  };

  const matchedKit = getMatchedKitForJob(job);
  const jobSlug = getJobSlug(job);
  const verifiedDate = new Date(job.lastVerifiedAt || job.postedDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const sourceLabel = job.sourceName || 'Official Portal';

  const shareUrl = `https://www.uscareersolutions.online/jobs`;
  const shareText = `Verified U.S. Opportunity: ${job.title} at ${job.company} (${job.salaryMin ? `$${job.salaryMin.toLocaleString()}/yr` : 'Competitive USD'}) — Apply on US Career Solutions:`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="usc-card-hover bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 hover:border-[#0284C7]/50 hover:shadow-md transition-all duration-200 flex flex-col justify-between relative">
      <div>
        {/* Top bar: Clean Category Text + Single Visa Pill + Actions */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {job.category}
            </span>
            <span className="text-slate-300">·</span>
            {getSponsorshipBadge(job.visaSponsorship)}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <span className="text-[11px] text-slate-400 flex items-center gap-1 mr-1 whitespace-nowrap">
              <Clock className="w-3 h-3" />
              {timeAgo(job.postedDate)}
            </span>

            {/* Share Button */}
            <button
              onClick={() => setShowShareModal(!showShareModal)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              title="Share job on social media"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* Bookmark Tracker Button */}
            <button
              onClick={toggleSave}
              className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-50 transition-colors"
              title={saved ? 'Remove from tracker' : 'Save to tracker'}
            >
              {saved ? (
                <BookmarkCheck className="w-4 h-4 text-blue-600 fill-blue-50" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Share Dropdown Box */}
        {showShareModal && (
          <div className="mb-3 p-3 bg-slate-900 text-white rounded-xl shadow-xl flex items-center justify-between gap-3 text-xs animate-in fade-in duration-200">
            <span className="font-bold text-slate-300">Share Job:</span>
            <div className="flex items-center gap-2">
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 font-bold text-white transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 font-bold text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded bg-sky-700 hover:bg-sky-600 font-bold text-white transition-colors"
              >
                LinkedIn
              </a>
              <button
                onClick={handleCopyLink}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 font-bold text-slate-200 flex items-center gap-1 border border-slate-700"
              >
                {copiedLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedLink ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            <button onClick={() => setShowShareModal(false)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Title and Company */}
        <h3 className="text-base sm:text-[17px] font-bold text-[#0F172A] leading-snug tracking-tight">
          <Link href={`/jobs/${jobSlug}`} className="hover:text-[#2563EB] transition-colors">
            {job.title}
          </Link>
        </h3>

        <div className="flex items-center gap-x-2.5 gap-y-1 mt-2 text-xs sm:text-sm text-slate-600 flex-wrap">
          <span className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
            <Building2 className="w-3.5 h-3.5 text-slate-400" />
            {job.company}
          </span>
          <span className="text-slate-300">·</span>
          <span className="flex items-center gap-1 text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            {job.location}
          </span>
          {job.salaryMin && (
            <>
              <span className="text-slate-300">·</span>
              <span className="font-bold text-[#0284C7] whitespace-nowrap">
                ${job.salaryMin.toLocaleString()} – ${job.salaryMax?.toLocaleString()}/yr
              </span>
            </>
          )}
        </div>

        {/* Trust & Freshness Line */}
        <div className="mt-2.5 flex items-center gap-2 text-[11px] text-slate-500 flex-wrap">
          <span className="inline-flex items-center gap-1 font-semibold text-[#0284C7]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified {verifiedDate}
          </span>
          <span className="text-slate-300">·</span>
          <span>Source: <strong className="text-slate-700">{sourceLabel}</strong></span>
        </div>

        {/* Short description */}
        <p className="mt-3 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {job.description}
        </p>

        {/* Skills tags (clean flat chips, no heavy borders) */}
        {job.skills && job.skills.length > 0 && (
          <div className="flex items-center gap-1.5 mt-3.5 flex-wrap">
            {job.skills.slice(0, 4).map((skill, i) => (
              <span
                key={i}
                className="text-[11px] font-medium bg-slate-100/90 text-slate-700 px-2.5 py-0.5 rounded-md"
              >
                {skill}
              </span>
            ))}
            {job.skills.length > 4 && (
              <span className="text-[11px] text-slate-400 pl-0.5">
                +{job.skills.length - 4} more
              </span>
            )}
          </div>
        )}

        {/* Expandable How-to-Apply Playbook */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setShowPlaybook(!showPlaybook)}
            className="flex items-center justify-between w-full text-xs font-bold text-slate-700 hover:text-blue-600 py-1"
          >
            <span className="flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              How to Apply & Win This Job (Success Checklist)
            </span>
            {showPlaybook ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showPlaybook && (
            <div className="mt-2.5 p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2.5">
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
                <div>
                  <strong>ATS Resume Match:</strong> Inject keywords: <span className="text-blue-600 font-semibold">{job.skills.slice(0, 3).join(', ')}</span>. Use our free AI scanner below.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
                <div>
                  <strong>Cover Letter Tip:</strong> Highlight your experience in asynchronous communication and handling high-impact tasks independently.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</span>
                <div>
                  <strong>Direct Recruiter Reachout:</strong> Send a 3-line note to {job.company}'s hiring manager on LinkedIn immediately after submitting.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action footer: Matched CV/Letter + Direct Official Apply */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 flex-wrap">
          <Link
            href={`/resume-templates/${matchedKit.resumeSlug}`}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F172A] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap"
            title="Open matching A4 Resume Template"
          >
            <FileText className="w-3 h-3 text-[#2563EB]" />
            {matchedKit.resumeLabel}
          </Link>
          <Link
            href={`/cover-letters/${matchedKit.coverLetterSlug}`}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F172A] bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap"
            title="Open matching Cover Letter"
          >
            <Mail className="w-3 h-3 text-[#0284C7]" />
            {matchedKit.coverLetterLabel}
          </Link>
          <Link
            href={`/tools/ats-scanner?jobTitle=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}&desc=${encodeURIComponent(job.description)}`}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-[#0F172A] px-2 py-1.5 rounded-lg transition-colors whitespace-nowrap"
            title="Scan your resume against this job"
          >
            <Sparkles className="w-3 h-3 text-[#F59E0B]" />
            ATS
          </Link>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <Link
            href="/services"
            className="text-[11px] font-semibold text-slate-500 hover:text-[#2563EB] transition-colors whitespace-nowrap"
          >
            1-on-1 Help
          </Link>

          <a
            href={job.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1] px-4 py-2 rounded-xl shadow-xs transition-all whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Direct Official Apply</span>
            <ExternalLink className="w-3 h-3 opacity-85" />
          </a>
        </div>
      </div>
    </div>
  );
}
