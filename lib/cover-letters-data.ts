export type CoverLetterCategory =
  | 'Job & Visa Track'
  | 'Academic & Scholarship'
  | 'Immigration Support';

export interface UsCoverLetterTemplate {
  slug: string;
  title: string;
  shortTitle: string;
  category: CoverLetterCategory;
  toneTag: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  senderHeader: {
    name: string;
    contactLine: string;
  };
  dateLine: string;
  recipientBlock: string[];
  subjectLine: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  signatureName: string;
  tips: string[];
  relatedResumeSlug: string;
}

export const US_COVER_LETTERS: UsCoverLetterTemplate[] = [
  {
    slug: 'us-ats-software-engineer-cover-letter',
    title: 'US ATS Software Engineer & Tech Cover Letter',
    shortTitle: 'US Tech / SWE Cover Letter',
    category: 'Job & Visa Track',
    toneTag: 'Concise · Metrics-Driven',
    description: 'High-converting 1-page US tech cover letter engineered for Workday, Greenhouse, and hiring manager reviews with XYZ impact bullets.',
    seoTitle: 'US Software Engineer Cover Letter Sample (.docx & .txt Free)',
    seoDescription: 'Free 1-page US ATS Software Engineer cover letter template (.docx & .txt) tailored for FAANG, startups, and Greenhouse/Workday portals.',
    keywords: ['software engineer cover letter usa', 'ats cover letter template', 'tech cover letter sample'],
    senderHeader: {
      name: '[YOUR FULL NAME]',
      contactLine: '[City, State or Remote] | [Email] | [Phone] | github.com/[handle] | linkedin.com/in/[handle]',
    },
    dateLine: '[Month Day, Year]',
    recipientBlock: ['Hiring Manager / Engineering Recruiting Team', '[Company Name]', '[City, State]'],
    subjectLine: 'Application: Senior Full-Stack Software Engineer (Req #[Job ID])',
    salutation: 'Dear [Hiring Manager Name or Engineering Team],',
    paragraphs: [
      'I am writing to express my strong interest in the Software Engineer position at [Company Name]. With 5+ years building high-throughput TypeScript, Next.js, and distributed cloud services, I admire how your engineering team scales low-latency developer infrastructure and would love to contribute immediately.',
      'In my current role at [Current Company], I re-architected our core API gateway and PostgreSQL query layer, reducing P95 response latency by 42% across 2.5M daily requests while cutting AWS compute spend by $18,000 per month. Previously, I led a 4-engineer squad that shipped a zero-downtime billing migration ahead of schedule.',
      'Beyond shipping production code, I bring strong ownership in automated CI/CD testing, observability, and cross-functional product execution. My attached resume details additional microservices and cloud projects.',
      'Thank you for your time and consideration. I welcome the opportunity to discuss how my systems engineering background can support [Company Name]’s upcoming roadmap.',
    ],
    closing: 'Sincerely,',
    signatureName: '[Your Full Name]',
    tips: [
      'Keep US tech cover letters under 280 words—recruiters spend 10–15 seconds scanning.',
      'Mirror 2–3 exact stack keywords from the job description (e.g., TypeScript, Kubernetes, PostgreSQL).',
    ],
    relatedResumeSlug: 'software-engineer-ats',
  },
  {
    slug: 'remote-usd-contractor-w8ben-cover-letter',
    title: 'Remote USD Contractor & Freelancer (W-8BEN) Cover Letter',
    shortTitle: 'Remote USD (W-8BEN) Cover Letter',
    category: 'Job & Visa Track',
    toneTag: 'Async · Zero Tax Friction',
    description: 'Tailored cover letter for international remote specialists applying to US startups, highlighting US timezone overlap, async communication, and W-8BEN/Wise readiness.',
    seoTitle: 'Remote USD Contractor (W-8BEN) Cover Letter (.docx & .txt Free)',
    seoDescription: 'Free US remote contractor cover letter template (.docx & .txt) addressing W-8BEN compliance, Wise/Deel payouts, and US EST/PST overlap.',
    keywords: ['remote usd contractor cover letter', 'w8ben cover letter', 'international remote job application letter'],
    senderHeader: {
      name: '[YOUR FULL NAME]',
      contactLine: 'Remote (Full US EST Overlap) | [Email] | [Phone] | Wise / Deel & W-8BEN Ready',
    },
    dateLine: '[Month Day, Year]',
    recipientBlock: ['[Founder / Hiring Manager Name]', '[US Company / Startup Name]', 'Remote (United States)'],
    subjectLine: 'Application: Remote [Target Role] — Independent Contractor (W-8BEN Ready)',
    salutation: 'Dear [Hiring Manager Name],',
    paragraphs: [
      'I am excited to apply for the Remote [Target Role] position at [US Company Name]. Having worked asynchronously with distributed US teams for the past 4 years, I specialize in delivering fast, self-directed execution without requiring timezone hand-holding.',
      'At [Previous US Client/Company], I managed [key responsibility—e.g., full-stack product delivery / customer operations / AI evaluation], improving [key metric] by [X]% while collaborating daily in Slack, Linear, and Loom during core US Eastern hours (9 AM – 5 PM EST).',
      'To make onboarding effortless for your finance team, I operate as an established independent contractor with IRS Form W-8BEN ready and USD payout rails active via Wise Business and Deel—ensuring 0% US tax withholding friction and zero visa sponsorship required.',
      'Thank you for reviewing my application. I would be glad to share a short Loom walkthrough or complete a paid trial task at your convenience.',
    ],
    closing: 'Best regards,',
    signatureName: '[Your Full Name]',
    tips: [
      'Explicitly state your US timezone overlap (e.g., 9 AM – 5 PM EST) and W-8BEN readiness to remove employer hesitation.',
    ],
    relatedResumeSlug: 'remote-usd-contractor-resume',
  },
  {
    slug: 'f1-opt-cap-exempt-h1b-cover-letter',
    title: 'F-1 OPT / STEM OPT & Cap-Exempt H-1B Cover Letter',
    shortTitle: 'F-1 OPT / Cap-Exempt H-1B Letter',
    category: 'Job & Visa Track',
    toneTag: 'Clear Authorization · Confident',
    description: 'Frames F-1 OPT/STEM OPT (36-month work authorization) or Cap-Exempt H-1B eligibility clearly for US employers, universities, and teaching hospitals.',
    seoTitle: 'F-1 OPT & Cap-Exempt H-1B Cover Letter Sample (.docx & .txt Free)',
    seoDescription: 'Free US cover letter template (.docx & .txt) for F-1 OPT, STEM OPT, and Cap-Exempt H-1B candidates explaining work authorization clearly.',
    keywords: ['f1 opt cover letter', 'stem opt cover letter sample', 'cap exempt h1b cover letter'],
    senderHeader: {
      name: '[YOUR FULL NAME]',
      contactLine: '[City, State] | [Email] | [Phone] | Authorized to Work in the US (F-1 STEM OPT / Cap-Exempt Eligible)',
    },
    dateLine: '[Month Day, Year]',
    recipientBlock: ['[Hiring Manager / Principal Investigator]', '[Company / University / Medical Center]', '[City, State]'],
    subjectLine: 'Application: [Target Role] — Immediate US Work Authorization (OPT / Cap-Exempt)',
    salutation: 'Dear [Hiring Manager Name],',
    paragraphs: [
      'I am writing to apply for the [Target Role] opening at [Organization Name]. As a recent [M.S./Ph.D.] graduate in [Field] from [University Name], I bring hands-on experience in [Skill 1], [Skill 2], and [Skill 3]—and am ready to contribute from day one.',
      'During my graduate research and internship at [Lab/Company], I [specific achievement with metric, e.g., built an automated Python/Nextflow pipeline that reduced processing time by 45% and co-authored 2 peer-reviewed papers].',
      'From a work-authorization standpoint, I am eligible for immediate employment in the United States under [F-1 OPT with 24-month STEM OPT extension (36 months total without lottery) / Cap-Exempt H-1B sponsorship year-round as a qualifying research institution], making onboarding straightforward for your HR team.',
      'Thank you for your consideration. I look forward to discussing how my technical and research background aligns with your team’s goals.',
    ],
    closing: 'Sincerely,',
    signatureName: '[Your Full Name]',
    tips: [
      'Keep authorization framing factual and brief—never apologize for needing OPT or Cap-Exempt sponsorship.',
    ],
    relatedResumeSlug: 'f1-opt-new-grad-resume',
  },
  {
    slug: 'schedule-a-registered-nurse-cover-letter',
    title: 'Schedule A Registered Nurse (RN / NCLEX / VisaScreen) Cover Letter',
    shortTitle: 'Schedule A RN / Nursing Letter',
    category: 'Job & Visa Track',
    toneTag: 'Clinical · Direct Hospital Hire',
    description: 'Built for international and US-licensed Registered Nurses applying to direct-hire US hospitals under Schedule A EB-3 Green Card sponsorship.',
    seoTitle: 'Schedule A Registered Nurse (RN) US Cover Letter (.docx & .txt Free)',
    seoDescription: 'Free US Registered Nurse (RN) cover letter template (.docx & .txt) highlighting NCLEX-RN pass, CGFNS VisaScreen, and acute-care ICU/ER experience.',
    keywords: ['registered nurse cover letter usa', 'schedule a nurse eb3 cover letter', 'nclex rn application letter'],
    senderHeader: {
      name: '[YOUR FULL NAME], BSN, RN',
      contactLine: '[City, Country / State] | [Email] | [Phone] | NCLEX-RN Passed · CGFNS VisaScreen Ready',
    },
    dateLine: '[Month Day, Year]',
    recipientBlock: ['Nurse Recruitment Team / Director of Nursing', '[Hospital / Health System Name]', '[City, State]'],
    subjectLine: 'Application: Staff Registered Nurse ([ICU / Med-Surg / ED]) — NCLEX-RN Passed',
    salutation: 'Dear Nurse Recruitment Team,',
    paragraphs: [
      'I am writing to apply for the Staff Registered Nurse ([Unit: e.g., Critical Care ICU / Medical-Surgical]) position at [Hospital Name]. With [X]+ years of high-acuity bedside nursing experience and my NCLEX-RN examination passed, I am eager to bring compassionate, evidence-based patient care to your clinical team.',
      'In my current role at [Hospital Name], a [Bed Count]-bed tertiary care facility, I manage a [Patient Ratio] assignment of critically ill patients, titrate vasoactive drips, assist with ventilator weaning, and maintain 100% compliance with infection-control and Epic/EHR documentation protocols.',
      'I have completed [NCLEX-RN licensure / IELTS Academic / CGFNS VisaScreen] and am prepared for direct Schedule A Group I hospital sponsorship without PERM labor certification delays.',
      'Thank you for considering my application. I would welcome the opportunity to interview with your nursing leadership team.',
    ],
    closing: 'Respectfully,',
    signatureName: '[Your Full Name], BSN, RN',
    tips: [
      'State your NCLEX-RN status, English proficiency (IELTS/OET), and VisaScreen readiness in the very first paragraph.',
    ],
    relatedResumeSlug: 'registered-nurse-eb3-resume',
  },
  {
    slug: 'h2a-h2b-seasonal-trades-application-letter',
    title: 'H-2A / H-2B Seasonal & Skilled Trades Application Letter',
    shortTitle: 'H-2A / H-2B Seasonal & Trades Letter',
    category: 'Job & Visa Track',
    toneTag: 'Practical · Direct & Reliable',
    description: 'Clear, straightforward application letter for H-2A agricultural workers and H-2B hospitality, construction, or CDL drivers applying to certified US sponsors.',
    seoTitle: 'H-2A & H-2B Seasonal Worker Application Letter (.docx & .txt Free)',
    seoDescription: 'Free H-2A farm worker and H-2B skilled trades application letter template (.docx & .txt) highlighting readiness, safety record, and availability.',
    keywords: ['h2a application letter', 'h2b job application letter', 'seasonal worker cover letter usa'],
    senderHeader: {
      name: '[YOUR FULL NAME]',
      contactLine: '[City, Country] | [Email] | [Phone / WhatsApp] | Valid Passport · Available Immediately',
    },
    dateLine: '[Month Day, Year]',
    recipientBlock: ['Hiring Manager / Operations Supervisor', '[US Employer / Farm / Contracting Company]', '[City, State]'],
    subjectLine: 'Application: [Seasonal / Trade Role] — Full-Season Availability',
    salutation: 'Dear Hiring Manager,',
    paragraphs: [
      'I am applying for the [Job Title — e.g., Orchard Harvest Worker / Site Electrician / Hospitality Server] position with [Company Name]. I have [X] years of hands-on experience in [field/trade] and am ready to work full-time for the entire contract season.',
      'In my recent work with [Previous Employer], I consistently met daily production targets—[concrete detail: e.g., harvesting 120+ bushels daily / completing 480V commercial wiring / operating CAT excavators with zero safety incidents]—while following all workplace safety rules.',
      'I am physically fit, punctual, comfortable with early morning shifts and outdoor conditions, and hold a valid passport with a clean background record.',
      'Thank you for your time and consideration. Please feel free to contact me by email or WhatsApp for an interview.',
    ],
    closing: 'Sincerely,',
    signatureName: '[Your Full Name]',
    tips: [
      'Keep it short (150–200 words), practical, and focused on daily output, safety, and full-season availability.',
    ],
    relatedResumeSlug: 'h2a-agricultural-farm-worker-resume',
  },
  {
    slug: 'gra-gta-professor-application-letter',
    title: 'GRA / GTA Cold Email & Application Letter to US Professors',
    shortTitle: 'GRA / GTA Professor Inquiry Letter',
    category: 'Academic & Scholarship',
    toneTag: 'Academic · Research-Aligned',
    description: 'Concise, high-response cold email and formal letter of interest for MS/PhD applicants requesting Graduate Research or Teaching Assistantships with full tuition waiver.',
    seoTitle: 'GRA / GTA Professor Cold Email & Application Letter (.docx & .txt)',
    seoDescription: 'Free US Graduate Research Assistant (GRA/GTA) email and letter template (.docx & .txt) to contact US professors for funded MS/PhD positions.',
    keywords: ['email to professor for gra', 'graduate assistantship application letter', 'phd cold email template usa'],
    senderHeader: {
      name: '[YOUR FULL NAME]',
      contactLine: '[City, Country] | [Email] | Google Scholar / GitHub | Prospective [MS/PhD] Applicant ([Fall/Spring Year])',
    },
    dateLine: '[Month Day, Year]',
    recipientBlock: ['Professor [Last Name]', 'Department of [Department Name]', '[US University Name]'],
    subjectLine: 'Prospective [PhD/MS] Student ([Fall 2027]) — Research Interest in [Specific Lab Topic]',
    salutation: 'Dear Professor [Last Name],',
    paragraphs: [
      'I am a [Final-Year B.S. / M.S.] student in [Major] at [University Name] (CGPA: [X.XX/4.00]), writing to express my strong interest in joining your research group at [US University Name] as a Graduate Research Assistant starting [Fall/Spring Year].',
      'I recently read your paper “[Paper Title]” ([Journal/Conference, Year]) and was particularly intrigued by your methodology on [specific technical detail]. In my own thesis research, I implemented [relevant project/method] using [tools], achieving [concrete result/publication].',
      'I have attached my 2-page Academic CV and unofficial transcript for your review. Could you please let me know if you anticipate openings for funded GRA/GTA students in your lab for the upcoming cycle?',
      'Thank you very much for your time and consideration.',
    ],
    closing: 'Respectfully,',
    signatureName: '[Your Full Name]',
    tips: [
      'Always reference 1 specific paper from the professor’s lab—generic mass emails are ignored.',
      'Keep the email under 180 words and attach your Academic CV as a clean US Letter PDF.',
    ],
    relatedResumeSlug: 'graduate-research-assistant-cv',
  },
  {
    slug: 'graduate-statement-of-purpose-sop',
    title: 'Graduate Statement of Purpose (SOP) — MS/PhD & Tuition Waiver',
    shortTitle: 'Statement of Purpose (SOP)',
    category: 'Academic & Scholarship',
    toneTag: 'Academic Narrative · Structured',
    description: '4-part Statement of Purpose structure for US MS/PhD admissions committees, connecting past research, lab fit, and post-graduation impact.',
    seoTitle: 'US Graduate Statement of Purpose (SOP) Template (.docx & .txt Free)',
    seoDescription: 'Free US MS/PhD Statement of Purpose (SOP) template (.docx & .txt) structured for admissions committees and full-funding consideration.',
    keywords: ['statement of purpose template usa', 'phd sop sample', 'graduate school motivation letter'],
    senderHeader: {
      name: '[YOUR FULL NAME]',
      contactLine: 'Applicant for [Ph.D. / M.S. in Field] | [US University Name] | [Email]',
    },
    dateLine: '[Month Day, Year]',
    recipientBlock: ['Graduate Admissions Committee', 'Department of [Department Name]', '[US University Name]'],
    subjectLine: 'Statement of Purpose — [Ph.D. / M.S.] in [Program Name]',
    salutation: 'Dear Admissions Committee,',
    paragraphs: [
      '[Opening Hook & Research Focus]: State the exact scientific or engineering problem that drives your academic work and the specific focus you intend to pursue in graduate school.',
      '[Academic & Research Preparation]: Summarize your strongest undergraduate/master’s research project, quantitative methods, publications, or industry engineering work—highlighting measurable outcomes and independent problem-solving.',
      '[Why This Department & Faculty Fit]: Name 2–3 specific professors at [US University Name] whose labs align with your background, along with university centers or datasets you hope to contribute to.',
      '[Long-Term Career Goals]: Conclude clearly with your post-Ph.D./M.S. trajectory (academic research, R&D leadership, or national-scale engineering impact) and readiness to thrive as a GRA/GTA.',
    ],
    closing: 'Sincerely,',
    signatureName: '[Your Full Name]',
    tips: [
      'Target 750–950 words (approx. 1.5–2 US Letter pages, 11pt font) unless the university specifies a tighter limit.',
    ],
    relatedResumeSlug: 'graduate-research-assistant-cv',
  },
  {
    slug: 'university-application-fee-waiver-letter',
    title: 'US University Application Fee Waiver Request Letter',
    shortTitle: 'University Fee Waiver Request',
    category: 'Academic & Scholarship',
    toneTag: 'Polite · Clear Financial Need',
    description: 'Professional email/letter template to request a graduate application fee waiver ($50–$125 savings per school) from US Admissions Directors or Graduate Coordinators.',
    seoTitle: 'US University Application Fee Waiver Request Letter (.docx & .txt)',
    seoDescription: 'Free US graduate application fee waiver request letter template (.docx & .txt) for international MS/PhD applicants.',
    keywords: ['application fee waiver email template', 'graduate fee waiver request letter usa'],
    senderHeader: {
      name: '[YOUR FULL NAME]',
      contactLine: '[City, Country] | [Email] | Prospective Applicant: [Program Name, Fall/Spring Year]',
    },
    dateLine: '[Month Day, Year]',
    recipientBlock: ['Graduate Admissions Coordinator / Program Director', 'Department of [Department Name]', '[US University Name]'],
    subjectLine: 'Request for Graduate Application Fee Waiver — [Program Name, Fall 2027]',
    salutation: 'Dear [Coordinator Name or Graduate Admissions Team],',
    paragraphs: [
      'I am writing to express my strong interest in applying to the [M.S./Ph.D.] program in [Department Name] at [US University Name] for [Fall/Spring Year]. Having reviewed your curriculum and faculty research, I am eager to submit a competitive application.',
      'As an international applicant from [Country], the $[Fee Amount] application fee presents a significant financial hardship due to currency exchange constraints and my current student/early-career income.',
      'I hold a [Degree] with a [X.XX/4.00] GPA and have attached my Academic CV summarizing my research and coursework. If your department offers fee waivers, webinar promo codes, or need-based reductions for qualified international applicants, I would be deeply grateful for your guidance.',
      'Thank you very much for your time and support.',
    ],
    closing: 'Respectfully,',
    signatureName: '[Your Full Name]',
    tips: [
      'Send 3–4 weeks before the application deadline and check if the department hosts a virtual info session that grants automatic fee waivers.',
    ],
    relatedResumeSlug: 'f1-opt-new-grad-resume',
  },
  {
    slug: 'eb2-niw-proposed-endeavor-recommendation-letter',
    title: 'EB-2 NIW Proposed Endeavor & Recommender Letter Template',
    shortTitle: 'EB-2 NIW Endeavor / Support Letter',
    category: 'Immigration Support',
    toneTag: 'USCIS Dhanasar · Formal',
    description: 'Structured template aligned with the 3-prong Matter of Dhanasar framework for EB-2 National Interest Waiver expert recommendation letters and endeavor summaries.',
    seoTitle: 'EB-2 NIW Recommendation & Proposed Endeavor Letter (.docx & .txt)',
    seoDescription: 'Free EB-2 NIW expert recommendation and proposed endeavor letter template (.docx & .txt) structured around the 3-prong Dhanasar standard.',
    keywords: ['eb2 niw recommendation letter template', 'eb2 niw proposed endeavor sample', 'dhanasar letter format'],
    senderHeader: {
      name: '[RECOMMENDER FULL NAME, Ph.D. / Title]',
      contactLine: '[Institution / Organization] | [City, State/Country] | [Email]',
    },
    dateLine: '[Month Day, Year]',
    recipientBlock: ['U.S. Citizenship and Immigration Services (USCIS)', 'Re: EB-2 National Interest Waiver Petition of [Beneficiary Full Name]'],
    subjectLine: 'Expert Support Letter — National Importance & Qualifications of [Beneficiary Full Name]',
    salutation: 'To Whom It May Concern:',
    paragraphs: [
      '[Recommender Credentials & Context]: I am [Title] at [Institution], where my work focuses on [Field]. I am writing in strong support of [Beneficiary Name]’s EB-2 National Interest Waiver petition based on [his/her/their] original contributions to [Proposed Endeavor Domain].',
      '[Prong 1 — Substantial Merit & National Importance]: [Beneficiary Name]’s proposed endeavor in the United States—advancing [specific technology/healthcare/energy/AI initiative]—carries substantial merit and national importance because it directly addresses [U.S. national priority, economic competitiveness, or public health].',
      '[Prong 2 — Well Positioned to Advance the Endeavor]: [Beneficiary Name] has proven [his/her/their] ability to execute this work through [X peer-reviewed publications, Y citations, patents, or industry deployments adopted by Z organizations].',
      '[Prong 3 — Benefit of Waiving Labor Certification]: Given the urgent U.S. demand for specialized expertise in [domain] and [Beneficiary Name]’s documented track record, waiving the job-offer and labor certification requirement clearly benefits the United States.',
    ],
    closing: 'Sincerely,',
    signatureName: '[Recommender Full Name & Title]',
    tips: [
      'Always pair factual evidence (citations, deployments, grants) with concrete explanations of why the work matters at a national U.S. scale.',
    ],
    relatedResumeSlug: 'eb2-niw-eb1a-petition-cv',
  },
  {
    slug: 'j1-waiver-no-objection-support-letter',
    title: 'J-1 Waiver / No-Objection Statement Request Letter',
    shortTitle: 'J-1 Waiver Request Letter',
    category: 'Immigration Support',
    toneTag: 'Formal · Diplomatic / HR',
    description: 'Formal request letter for J-1 exchange visitors seeking a No-Objection Statement from their home-country embassy or documenting program transition.',
    seoTitle: 'J-1 Waiver No-Objection Request Letter Template (.docx & .txt)',
    seoDescription: 'Free J-1 two-year home residency (212e) No-Objection Statement request letter template (.docx & .txt).',
    keywords: ['j1 waiver no objection letter sample', '212e waiver request letter', 'j1 embassy letter template'],
    senderHeader: {
      name: '[YOUR FULL NAME]',
      contactLine: '[Current US Address] | [Email] | [Phone] | DOS Waiver Case #[Case Number]',
    },
    dateLine: '[Month Day, Year]',
    recipientBlock: ['Office of the Cultural / Education Attaché', 'Embassy of [Home Country] in the United States', 'Washington, D.C.'],
    subjectLine: 'Request for No-Objection Statement — J-1 Waiver Case #[DOS Case Number]',
    salutation: 'Dear Cultural Attaché / Consular Officer,',
    paragraphs: [
      'I am writing to respectfully request a No-Objection Statement in support of my application for a waiver of the two-year home-country physical presence requirement (INA Section 212(e)), under U.S. Department of State Case Number #[Case Number].',
      'I entered the United States on [Date] as a J-1 [Research Scholar / Intern / Specialist] at [US Host Institution] to conduct work in [Field]. My program was funded by [funding source—e.g., host university grant, with no direct home-government funding].',
      'I have been offered a continuation/research role at [US Employer / University] where my work in [Field] contributes to ongoing scientific collaboration. Enclosed are my DS-2019 copies, Third-Party Barcode Page, passport bio page, and supporting offer documentation.',
      'Thank you very much for your time and assistance with this request.',
    ],
    closing: 'Respectfully yours,',
    signatureName: '[Your Full Name]',
    tips: [
      'Include your U.S. Department of State Waiver Case Number in both the subject line and opening paragraph.',
    ],
    relatedResumeSlug: 'j1-trainee-cap-exempt-research-cv',
  },
];

export function getCoverLetterBySlug(slug: string): UsCoverLetterTemplate | undefined {
  return US_COVER_LETTERS.find((c) => c.slug === slug);
}

const CATEGORY_TO_COVER_LETTERS: Record<string, string[]> = {
  'Tech & Remote': [
    'us-ats-software-engineer-cover-letter',
    'remote-usd-contractor-w8ben-cover-letter',
    'f1-opt-cap-exempt-h1b-cover-letter',
  ],
  'Academic & GRA/PhD': [
    'gra-gta-professor-application-letter',
    'graduate-statement-of-purpose-sop',
    'eb2-niw-proposed-endeavor-recommendation-letter',
    'j1-waiver-no-objection-support-letter',
  ],
  'Healthcare & Nursing': [
    'schedule-a-registered-nurse-cover-letter',
    'f1-opt-cap-exempt-h1b-cover-letter',
  ],
  'Engineering & Ops': [
    'h2a-h2b-seasonal-trades-application-letter',
    'us-ats-software-engineer-cover-letter',
    'f1-opt-cap-exempt-h1b-cover-letter',
  ],
  'F-1 / New Grad': [
    'f1-opt-cap-exempt-h1b-cover-letter',
    'university-application-fee-waiver-letter',
    'gra-gta-professor-application-letter',
  ],
  'Business & Finance': [
    'us-ats-software-engineer-cover-letter',
    'remote-usd-contractor-w8ben-cover-letter',
    'f1-opt-cap-exempt-h1b-cover-letter',
  ],
  'Executive & 2-Page Senior': [
    'us-ats-software-engineer-cover-letter',
    'eb2-niw-proposed-endeavor-recommendation-letter',
  ],
  'Creative & Photo': [
    'remote-usd-contractor-w8ben-cover-letter',
    'us-ats-software-engineer-cover-letter',
  ],
  'Education & Teaching': [
    'gra-gta-professor-application-letter',
    'j1-waiver-no-objection-support-letter',
  ],
  'Legal, HR & Medical': [
    'schedule-a-registered-nurse-cover-letter',
    'f1-opt-cap-exempt-h1b-cover-letter',
  ],
  'Sales & Customer Service': [
    'remote-usd-contractor-w8ben-cover-letter',
    'us-ats-software-engineer-cover-letter',
  ],
};

export function getCoverLettersForResume(
  resumeSlug: string,
  resumeCategory: string
): UsCoverLetterTemplate[] {
  const directMatches = US_COVER_LETTERS.filter(
    (cl) => cl.relatedResumeSlug === resumeSlug
  );
  const categorySlugs = CATEGORY_TO_COVER_LETTERS[resumeCategory] || [
    'us-ats-software-engineer-cover-letter',
    'remote-usd-contractor-w8ben-cover-letter',
  ];

  const seen = new Set(directMatches.map((c) => c.slug));
  const combined = [...directMatches];

  for (const slug of categorySlugs) {
    if (!seen.has(slug)) {
      const found = getCoverLetterBySlug(slug);
      if (found) {
        combined.push(found);
        seen.add(slug);
      }
    }
  }

  return combined.slice(0, 3);
}
