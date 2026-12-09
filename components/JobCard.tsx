'use client';

import React, { useState, useEffect } from 'react';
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
import OrgLogo from '@/components/OrgLogo';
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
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
  const verifiedDate = mounted
    ? new Date(job.lastVerifiedAt || job.postedDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : String(job.lastVerifiedAt || job.postedDate).slice(0, 10);
  const postedAgoLabel = mounted ? timeAgo(job.postedDate) : String(job.postedDate).slice(0, 10);
  const sourceLabel = job.sourceName || 'Official Portal';

  const shareUrl = `https://www.uscareersolutions.online/jobs`;
  const shareText = `Verified U.S. Opportunity: ${job.title} at ${job.company} (${job.salaryMin ? `$${job.salaryMin.toLocaleString()}/yr` : 'Competitive USD'}) — Apply on US Career Solutions:`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="usc-card-hover bg-white rounded-2xl border border-slate-200 border-t-2 border-t-[#2563EB] overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between relative">
      <div className="p-5 sm:p-6 space-y-4">
        {/* Top Organization Header + Verified Badge + Actions */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <OrgLogo name={job.company} url={job.sourceUrl} />
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#0F172A] truncate">{job.company}</div>
              <div className="text-[11px] text-slate-500 truncate">
                {job.category} · {postedAgoLabel}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#0284C7] whitespace-nowrap mr-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified {verifiedDate}
            </span>

            {/* Share Button */}
            <button
              onClick={() => setShowShareModal(!showShareModal)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 transition-colors"
              title="Share job on social media"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* Bookmark Tracker Button */}
            <button
              onClick={toggleSave}
              className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-slate-50 transition-colors"
              title={saved ? 'Remove from tracker' : 'Save to tracker'}
            >
              {saved ? (
                <BookmarkCheck className="w-4 h-4 text-[#2563EB] fill-blue-50" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Share Dropdown Box */}
        {showShareModal && (
          <div className="p-3 bg-[#0F172A] text-white rounded-xl shadow-xl flex items-center justify-between gap-3 text-xs">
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

        {/* Title & Description */}
        <div>
          <h3 className="text-base sm:text-[17px] font-bold text-[#0F172A] leading-snug tracking-tight">
            <Link href={`/jobs/${jobSlug}`} className="hover:text-[#2563EB] transition-colors">
              {job.title}
            </Link>
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {job.description}
          </p>
        </div>

        {/* Option B 3-Box Spec Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="bg-slate-50 rounded-xl px-3 py-2">
            <div className="text-slate-400 font-medium">
              {job.salaryMin ? 'Compensation' : 'Source'}
            </div>
            <div className="font-bold text-[#0F172A] mt-0.5 truncate">
              {job.salaryMin
                ? `$${job.salaryMin.toLocaleString()}–$${(job.salaryMax || job.salaryMin).toLocaleString()}`
                : sourceLabel}
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl px-3 py-2">
            <div className="text-slate-400 font-medium">Location</div>
            <div className="font-semibold text-[#0F172A] mt-0.5 truncate">{job.location}</div>
          </div>

          <div className="bg-slate-50 rounded-xl px-3 py-2 col-span-2 sm:col-span-1">
            <div className="text-slate-400 font-medium">Eligibility</div>
            <div className="font-semibold text-[#2563EB] mt-0.5 truncate">{job.visaSponsorship}</div>
          </div>
        </div>

        {/* Expandable How-to-Apply Playbook */}
        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setShowPlaybook(!showPlaybook)}
            className="flex items-center justify-between w-full text-xs font-semibold text-slate-600 hover:text-[#2563EB] py-1"
          >
            <span className="flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-[#F59E0B]" />
              How to Apply &amp; Win This Job
            </span>
            {showPlaybook ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showPlaybook && (
            <div className="mt-2 p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
                <div>
                  <strong>ATS Keywords:</strong> <span className="text-[#2563EB] font-semibold">{job.skills.slice(0, 3).join(', ')}</span>.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
                <div>
                  <strong>Prep Kit:</strong> Tailor your {matchedKit.resumeLabel} and attach the {matchedKit.coverLetterLabel}.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quiet Option B Action Footer */}
      <div className="bg-slate-50/90 border-t border-slate-200/80 px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5 text-xs">
        <div className="flex items-center gap-2.5 font-semibold text-slate-700 flex-wrap">
          <Link
            href={`/resume-templates/${matchedKit.resumeSlug}`}
            className="hover:text-[#2563EB] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
            {matchedKit.resumeLabel}
          </Link>
          <span className="text-slate-300">|</span>
          <Link
            href={`/cover-letters/${matchedKit.coverLetterSlug}`}
            className="hover:text-[#2563EB] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#0284C7]" />
            {matchedKit.coverLetterLabel}
          </Link>
          <span className="text-slate-300">|</span>
          <Link
            href={`/tools/ats-scanner?jobTitle=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}&desc=${encodeURIComponent(job.description)}`}
            className="hover:text-[#2563EB] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            ATS
          </Link>
        </div>

        <a
          href={job.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1E3A8A] text-white font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ml-auto"
        >
          <span>Direct Official Apply</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
