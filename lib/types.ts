export type VisaSponsorshipType = 
  | 'H-1B Sponsor' 
  | 'Cap-Exempt H-1B' 
  | 'Schedule A EB-3 Nurse'
  | 'H-2A Agricultural Visa'
  | 'H-2B Seasonal Visa'
  | 'J-1 Summer Work / Hospitality'
  | 'OPT/CPT Friendly' 
  | 'US Remote (Contractor/W-8BEN)'
  | 'U.S. Citizen / GC (Direct Hire)'
  | 'Requires US Auth';

export type JobCategory = 
  | 'Software & Tech' 
  | 'Customer Support & Helpdesk'
  | 'Data, AI Training & Annotation' 
  | 'Virtual Assistant & Admin'
  | 'Healthcare & Nursing' 
  | 'Agricultural & Farming'
  | 'Hospitality, Resorts & Seasonal'
  | 'Business & Finance' 
  | 'Engineering' 
  | 'Marketing & Sales' 
  | 'Operations & Other';

export type ExperienceLevel = 
  | 'Entry Level / Junior' 
  | 'Mid Level' 
  | 'Senior / Lead';

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  city?: string;
  state?: string;
  isRemote: boolean;
  category: JobCategory;
  experienceLevel?: ExperienceLevel;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency: string;
  salaryPeriod?: 'year' | 'hour';
  visaSponsorship: VisaSponsorshipType;
  sponsorshipConfidence: 'high' | 'medium' | 'unverified';
  description: string;
  requirements: string[];
  skills: string[];
  sourceUrl: string;
  atsType?: 'greenhouse' | 'lever' | 'ashby' | 'workday' | 'icims' | 'custom_html' | 'usajobs' | 'direct';
  postedDate: string; // ISO string
  slug?: string;
  sourceName?: string;
  lastVerifiedAt?: string;
  expiresAt?: string;
  isActive?: boolean;
  isFeatured?: boolean;
  workMode?: 'Remote' | 'Hybrid' | 'Onsite' | 'Not stated';
  salaryText?: string;
  visaSponsorshipStated?: string;
  h1bCapExempt?: boolean;
  education?: string;
  experienceYears?: string;
  deadlineText?: string;
  atsKeywords?: string[];
  requiredDocuments?: string[];
  aiSummaryHtml?: string;
  reviewStatus?: 'pending' | 'active' | 'closed' | 'rejected';
}

export interface CompanySponsorshipRecord {
  companyName: string;
  domain?: string;
  totalH1BFiled: number;
  approvalRate: number; // percentage, e.g. 98.4
  topOccupations: string[];
  capExempt: boolean;
  notes?: string;
}

export interface ATSAnalysisResult {
  matchScore: number; // 0 - 100
  summary: string;
  matchedKeywords: string[];
  missingKeywords: string[];
  formattingScore: number;
  strengthPoints: string[];
  weaknessPoints: string[];
  rewrittenBullets: {
    original: string;
    improved: string;
    reason: string;
  }[];
}

export interface OutreachMessageResult {
  subject: string;
  linkedInConnectionNote: string;
  coldEmailBody: string;
  followUpMessage: string;
}

export type ApplicationStatus = 'Saved' | 'Applied' | 'Interviewing' | 'Offered' | 'Rejected';

export interface TrackedApplication {
  id: string;
  jobId?: string;
  jobTitle: string;
  company: string;
  status: ApplicationStatus;
  appliedDate?: string;
  salary?: string;
  notes?: string;
  contactPerson?: string;
  contactTitle?: string;
  recruiterEmail?: string;
  contactLinkedIn?: string;
  contactStatus?: 'verified' | 'corporate_pattern';
  jobUrl?: string;
  jobDescription?: string;
  readyCvText?: string;
  readyCvFileName?: string;
  readyCoverLetterText?: string;
  readyCoverLetterFileName?: string;
  submissionType?: 'ready_documents' | 'ai_tailored';
  updatedAt: string;
}
