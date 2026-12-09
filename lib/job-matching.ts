import { JobPosting } from './types';

export function getJobSlug(job: Pick<JobPosting, 'id' | 'title' | 'company' | 'slug'>): string {
  if (job.slug) return job.slug;
  const base = `${job.title}-${job.company}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 68);
  const suffix = job.id
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '')
    .slice(-6);
  return `${base}-${suffix || 'job'}`;
}

export interface MatchedApplicationKit {
  resumeSlug: string;
  resumeLabel: string;
  coverLetterSlug: string;
  coverLetterLabel: string;
}

export function getMatchedKitForJob(job: Pick<JobPosting, 'visaSponsorship' | 'category'>): MatchedApplicationKit {
  if (job.visaSponsorship === 'Schedule A EB-3 Nurse' || job.category === 'Healthcare & Nursing') {
    return {
      resumeSlug: 'registered-nurse-eb3-resume',
      resumeLabel: 'RN Schedule A CV',
      coverLetterSlug: 'schedule-a-registered-nurse-cover-letter',
      coverLetterLabel: 'RN Hospital Letter',
    };
  }

  if (job.visaSponsorship === 'H-2A Agricultural Visa' || job.category === 'Agricultural & Farming') {
    return {
      resumeSlug: 'h2a-agricultural-farm-worker-resume',
      resumeLabel: 'H-2A Farm CV',
      coverLetterSlug: 'h2a-h2b-seasonal-trades-application-letter',
      coverLetterLabel: 'H-2A/H-2B Letter',
    };
  }

  if (job.visaSponsorship === 'H-2B Seasonal Visa' || job.category === 'Hospitality, Resorts & Seasonal') {
    return {
      resumeSlug: 'hospitality-server-h2b-resume',
      resumeLabel: 'H-2B Seasonal CV',
      coverLetterSlug: 'h2a-h2b-seasonal-trades-application-letter',
      coverLetterLabel: 'H-2A/H-2B Letter',
    };
  }

  if (job.visaSponsorship === 'Cap-Exempt H-1B') {
    return {
      resumeSlug: 'j1-trainee-cap-exempt-research-cv',
      resumeLabel: 'Cap-Exempt CV',
      coverLetterSlug: 'f1-opt-cap-exempt-h1b-cover-letter',
      coverLetterLabel: 'Cap-Exempt Letter',
    };
  }

  if (job.visaSponsorship === 'OPT/CPT Friendly') {
    return {
      resumeSlug: 'f1-opt-new-grad-resume',
      resumeLabel: 'F-1 OPT CV',
      coverLetterSlug: 'f1-opt-cap-exempt-h1b-cover-letter',
      coverLetterLabel: 'OPT Cover Letter',
    };
  }

  if (job.category === 'Data, AI Training & Annotation') {
    return {
      resumeSlug: 'ai-data-annotator-prompt-evaluator-resume',
      resumeLabel: 'AI Annotator CV',
      coverLetterSlug: 'remote-usd-contractor-w8ben-cover-letter',
      coverLetterLabel: 'W-8BEN Letter',
    };
  }

  if (job.category === 'Virtual Assistant & Admin') {
    return {
      resumeSlug: 'virtual-assistant-remote-ops-resume',
      resumeLabel: 'Remote VA CV',
      coverLetterSlug: 'remote-usd-contractor-w8ben-cover-letter',
      coverLetterLabel: 'W-8BEN Letter',
    };
  }

  if (job.visaSponsorship === 'US Remote (Contractor/W-8BEN)') {
    return {
      resumeSlug: 'remote-usd-contractor-resume',
      resumeLabel: 'W-8BEN Remote CV',
      coverLetterSlug: 'remote-usd-contractor-w8ben-cover-letter',
      coverLetterLabel: 'W-8BEN Letter',
    };
  }

  return {
    resumeSlug: 'software-engineer-ats',
    resumeLabel: 'US ATS Resume',
    coverLetterSlug: 'us-ats-software-engineer-cover-letter',
    coverLetterLabel: 'US Cover Letter',
  };
}
