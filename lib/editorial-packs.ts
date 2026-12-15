export interface EditorialTemplateItem {
  slug: string;
  title: string;
  subtitle: string;
  previewImage: string;
  docxUrl: string;
  pagesLabel: string;
}

export interface GuideEditorialPack {
  collageImage: string;
  collageCaption: string;
  serviceCtaTitle: string;
  serviceCtaDesc: string;
  whatsappText: string;
  templates: EditorialTemplateItem[];
}

export const GUIDE_EDITORIAL_PACKS: Record<string, GuideEditorialPack> = {
  'study-usa-zero-tuition-graduate-assistantship': {
    collageImage: 'https://www.uscareersolutions.online/images/guides/usa-graduate-assistantship-cv-templates-uscareersolutions.webp',
    collageCaption: 'US Graduate Assistantship Academic CV, Cold Email to Professor & SOP Templates — US Career Solutions',
    serviceCtaTitle: 'Want Your Academic CV, Cold Email & SOP Tailored 1-on-1?',
    serviceCtaDesc: 'Our US admissions & career editors rewrite your 2-page Academic CV, professor outreach emails, and SOP for R1 GRA/GTA funding.',
    whatsappText: 'Hi, I read the Graduate Assistantship Guide and want 1-on-1 help with my Academic CV, Cold Email, and SOP.',
    templates: [
      {
        slug: 'us-academic-cv-ta-ra-ga',
        title: 'US Academic CV (TA / RA / GA)',
        subtitle: '2-Page Swiss Editorial Format · Research, Publications, GTA & References',
        previewImage: '/images/previews/us-academic-cv-ta-ra-ga.webp',
        docxUrl: '/downloads/templates/us-academic-cv-ta-ra-ga.docx',
        pagesLabel: '2 Pages · US Letter',
      },
      {
        slug: 'professor-cold-email-funding',
        title: 'Cold Email to US Professor for Funding',
        subtitle: '180-Word High-Response Template + 4-Point Faculty Audit',
        previewImage: '/images/previews/professor-cold-email-funding.webp',
        docxUrl: '/downloads/templates/professor-cold-email-funding.docx',
        pagesLabel: '1 Page · US Letter',
      },
      {
        slug: 'us-sop-structure-sample',
        title: 'Statement of Purpose (SOP) Structure Sample',
        subtitle: '2-Page 6-Paragraph Research & Faculty-Fit Blueprint',
        previewImage: '/images/previews/us-sop-structure-sample.webp',
        docxUrl: '/downloads/templates/us-sop-structure-sample.docx',
        pagesLabel: '2 Pages · US Letter',
      },
    ],
  },
  'us-university-application-fee-waiver-list-2026': {
    collageImage: 'https://www.uscareersolutions.online/images/guides/us-university-fee-waiver-letter-templates-uscareersolutions.webp',
    collageCaption: 'US University Application Fee Waiver Request Letter & Financial Need Statement Templates — US Career Solutions',
    serviceCtaTitle: 'Need Help Preparing Your University Fee Waiver & Admissions Pack?',
    serviceCtaDesc: 'Get your Academic CV, SOP, and customized Fee Waiver + Financial Need Statement reviewed by our US Career Solutions team.',
    whatsappText: 'Hi, I read the Application Fee Waiver Guide and need help preparing my US graduate application documents.',
    templates: [
      {
        slug: 'university-fee-waiver-request-letter',
        title: 'Formal University Fee Waiver Request Letter',
        subtitle: 'Admissions Office & Department Coordinator Email/PDF Template',
        previewImage: '/images/previews/university-fee-waiver-request-letter.webp',
        docxUrl: '/downloads/templates/university-fee-waiver-request-letter.docx',
        pagesLabel: '1 Page · US Letter',
      },
      {
        slug: 'graduate-financial-need-statement',
        title: 'Statement of Financial Need',
        subtitle: 'Household Income, FX Burden & Funded Study Declaration',
        previewImage: '/images/previews/graduate-financial-need-statement.webp',
        docxUrl: '/downloads/templates/graduate-financial-need-statement.docx',
        pagesLabel: '1 Page · US Letter',
      },
    ],
  },
  'top-cap-exempt-h1b-sponsors-list-2026': {
    collageImage: 'https://www.uscareersolutions.online/images/guides/cap-exempt-h1b-ats-resume-templates-uscareersolutions.webp',
    collageCaption: 'Cap-Exempt H-1B Single-Column US ATS Resume & Hospital/University Cover Letter — US Career Solutions',
    serviceCtaTitle: 'Targeting Cap-Exempt H-1B Hospitals & Universities?',
    serviceCtaDesc: 'We convert your CV into a single-column US ATS resume (no photo, US Letter) and write your Cap-Exempt H-1B cover letter.',
    whatsappText: 'Hi, I read the Cap-Exempt H-1B Guide and want my resume converted to US ATS format.',
    templates: [
      {
        slug: 'us-ats-single-column-resume',
        title: 'US ATS-Compliant Single-Column Resume',
        subtitle: 'No Photo · US Letter · Quantified Impact Bullets for Greenhouse & Workday',
        previewImage: '/images/previews/us-ats-single-column-resume.webp',
        docxUrl: '/downloads/templates/us-ats-single-column-resume.docx',
        pagesLabel: '1 Page · US Letter',
      },
      {
        slug: 'cap-exempt-h1b-cover-letter',
        title: 'Cap-Exempt H-1B Cover Letter',
        subtitle: 'Tailored for Non-Profit Hospitals, Medical Centers & Research Universities',
        previewImage: '/images/previews/cap-exempt-h1b-cover-letter.webp',
        docxUrl: '/downloads/templates/cap-exempt-h1b-cover-letter.docx',
        pagesLabel: '1 Page · US Letter',
      },
    ],
  },
  'us-remote-jobs-w8ben': {
    collageImage: 'https://www.uscareersolutions.online/images/landing/us-remote-w8ben-contractor-templates-uscareersolutions.webp',
    collageCaption: 'US Remote Jobs W-8BEN Contractor Cover Letter & US-Standard Resume Templates — US Career Solutions',
    serviceCtaTitle: 'Applying for High-Paying US Remote USD Roles?',
    serviceCtaDesc: 'Let our US career specialists tailor your US-standard resume and W-8BEN contractor pitch so you stand out to US hiring managers.',
    whatsappText: 'Hi, I am applying for US Remote W-8BEN jobs and need 1-on-1 resume tailoring.',
    templates: [
      {
        slug: 'us-ats-single-column-resume',
        title: 'US-Standard Remote ATS Resume',
        subtitle: 'Single-Column US Letter · Quantified Remote & Async Engineering Impact',
        previewImage: '/images/previews/us-ats-single-column-resume.webp',
        docxUrl: '/downloads/templates/us-ats-single-column-resume.docx',
        pagesLabel: '1 Page · US Letter',
      },
      {
        slug: 'w8ben-remote-contractor-cover-letter',
        title: 'Remote Contractor Cover Letter (IRS W-8BEN)',
        subtitle: 'Explains Zero-Visa W-8BEN Contracting, Wise/Deel Payouts & EST Overlap',
        previewImage: '/images/previews/w8ben-remote-contractor-cover-letter.webp',
        docxUrl: '/downloads/templates/w8ben-remote-contractor-cover-letter.docx',
        pagesLabel: '1 Page · US Letter',
      },
    ],
  },
  'pass-workday-greenhouse-ats-resume-2026': {
    collageImage: 'https://www.uscareersolutions.online/images/guides/workday-greenhouse-ats-resume-templates-uscareersolutions.webp',
    collageCaption: 'Workday & Greenhouse ATS-Compliant Single-Column US Resume Template — US Career Solutions',
    serviceCtaTitle: 'Want Your Resume Rewritten to Pass Workday & Greenhouse?',
    serviceCtaDesc: 'Our US resume specialists convert your CV into a single-column US Letter ATS format with quantified impact bullets.',
    whatsappText: 'Hi, I read the Workday & Greenhouse ATS Resume Guide and want 1-on-1 ATS resume rewriting.',
    templates: [
      {
        slug: 'workday-greenhouse-ats-resume',
        title: 'Workday & Greenhouse US ATS Resume',
        subtitle: 'Single-Column US Letter · No Tables/Columns · Quantified Impact Bullets',
        previewImage: '/images/previews/workday-greenhouse-ats-resume.webp',
        docxUrl: '/downloads/templates/workday-greenhouse-ats-resume.docx',
        pagesLabel: '1 Page · US Letter',
      },
    ],
  },
  'eb2-niw-self-petition-green-card-guide-2026': {
    collageImage: 'https://www.uscareersolutions.online/images/guides/eb2-niw-endeavor-recommendation-templates-uscareersolutions.webp',
    collageCaption: 'EB-2 NIW Proposed Endeavor Dhanasar Summary & Independent Recommendation Letter — US Career Solutions',
    serviceCtaTitle: 'Preparing an EB-2 NIW Self-Petition Package?',
    serviceCtaDesc: 'Get 1-on-1 assistance structuring your Proposed Endeavor, Dhanasar 3-prong narrative, and expert recommendation drafts.',
    whatsappText: 'Hi, I read the EB-2 NIW Guide and need help structuring my Proposed Endeavor and recommendation letters.',
    templates: [
      {
        slug: 'eb2-niw-proposed-endeavor-statement',
        title: 'EB-2 NIW Proposed Endeavor & Dhanasar Summary',
        subtitle: '2-Page 3-Prong Framework · Substantial Merit, Well-Positioned & National Waiver',
        previewImage: '/images/previews/eb2-niw-proposed-endeavor-statement.webp',
        docxUrl: '/downloads/templates/eb2-niw-proposed-endeavor-statement.docx',
        pagesLabel: '2 Pages · US Letter',
      },
      {
        slug: 'eb2-niw-recommendation-letter-sample',
        title: 'EB-2 NIW Independent Expert Recommendation Letter',
        subtitle: '1-Page USCIS Form I-140 Supporting Endorsement Format',
        previewImage: '/images/previews/eb2-niw-recommendation-letter-sample.webp',
        docxUrl: '/downloads/templates/eb2-niw-recommendation-letter-sample.docx',
        pagesLabel: '1 Page · US Letter',
      },
    ],
  },
};
