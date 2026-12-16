export type UsLayoutStyle =
  | 'classic-ats'
  | 'modern-split'
  | 'executive-band'
  | 'photo-smart'
  | 'academic-serif'
  | 'minimal-teal'
  | 'dark-sidebar'
  | 'editorial-gold'
  | 'artistic-coral'
  | 'timeline-pro';

export interface UsResumeExperience {
  role: string;
  organization: string;
  location: string;
  dates: string;
  bullets: string[];
}

export interface UsResumeEducation {
  degree: string;
  institution: string;
  location: string;
  year: string;
  details?: string;
}

export interface UsResumeTemplate {
  slug: string;
  title: string;
  shortTitle: string;
  category:
    | 'Tech & Remote'
    | 'Academic & GRA/PhD'
    | 'Healthcare & Nursing'
    | 'Business & Finance'
    | 'Creative & Photo'
    | 'Engineering & Ops'
    | 'Education & Teaching'
    | 'Executive & 2-Page Senior'
    | 'Legal, HR & Medical'
    | 'Sales & Customer Service'
    | 'F-1 / New Grad';
  layoutStyle: UsLayoutStyle;
  styleTag: string;
  hasPhoto?: boolean;
  pageFormat: string;
  atsSystems: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  sampleHeader: {
    name: string;
    headline: string;
    contactLine: string;
  };
  summary: string;
  skillGroups: { label: string; items: string }[];
  experienceHeading: string;
  experiences: UsResumeExperience[];
  education: UsResumeEducation[];
  extraSectionTitle: string;
  extraItems: string[];
  usTips: string[];
}

export const US_RESUME_TEMPLATES: UsResumeTemplate[] = [
  {
    slug: 'software-engineer-ats',
    title: 'Software Engineer US ATS Resume',
    shortTitle: 'Software Engineer (FAANG / ATS)',
    category: 'Tech & Remote',
    layoutStyle: 'classic-ats',
    styleTag: 'Classic ATS',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · Greenhouse · Lever',
    description: 'Single-column XYZ-bullet format built for US tech recruiters and automated ATS parsers.',
    seoTitle: 'Software Engineer US Resume Sample & Free .docx / PDF Template (2026 ATS)',
    seoDescription: 'Download a free 1-page US Software Engineer ATS resume template (.docx & PDF) formatted for Workday, Greenhouse, and US tech recruiters.',
    keywords: ['US software engineer resume', 'FAANG ATS resume template', 'software developer CV docx'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Full-Stack Software Engineer · TypeScript · React · Node.js · AWS',
      contactLine: '[City, State or Remote] | [Phone] | [Email] | github.com/[handle] | linkedin.com/in/[handle]',
    },
    summary:
      'Software Engineer with 4+ years of experience building scalable web applications and distributed APIs. Reduced API p95 latency by 42% and shipped production features serving 250K+ monthly active users.',
    skillGroups: [
      { label: 'Languages', items: 'TypeScript, JavaScript (ES6+), Python, SQL, Go' },
      { label: 'Frameworks', items: 'Next.js, React, Node.js, Express, Tailwind CSS, FastAPI' },
      { label: 'Cloud & Data', items: 'AWS (EC2, S3, Lambda), PostgreSQL, Redis, Docker, GitHub Actions' },
    ],
    experienceHeading: 'EXPERIENCE',
    experiences: [
      {
        role: 'Software Engineer',
        organization: '[Company Name]',
        location: 'Remote (US Client)',
        dates: 'Jan 2023 – Present',
        bullets: [
          'Architected Next.js and PostgreSQL analytics dashboard used by 12,000+ daily users, cutting page load time by 38%.',
          'Engineered idempotent Stripe & webhook payment pipeline processing $450K+ monthly volume with 99.98% reliability.',
          'Automated CI/CD test and preview pipelines in GitHub Actions, reducing production regression bugs by 55%.',
        ],
      },
      {
        role: 'Backend Developer',
        organization: '[Previous Company]',
        location: '[City, Country]',
        dates: 'Jun 2021 – Dec 2022',
        bullets: [
          'Built RESTful Node.js microservices and Redis caching layer, improving peak throughput from 400 to 1,400 req/sec.',
          'Migrated legacy SQL reporting queries to indexed materialized views, cutting report generation from 18s to 1.2s.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Computer Science',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2021',
        details: 'GPA: 3.8 / 4.0 · Relevant Coursework: Distributed Systems, Algorithms, Database Internals',
      },
    ],
    extraSectionTitle: 'SELECTED PROJECTS',
    extraItems: [
      'Open-Source Resume Parser (TypeScript, Next.js): Built PDF/DOCX keyword matcher with 1,800+ GitHub stars.',
      'Real-Time Job Feed Aggregator (Python, Postgres): Indexed 25,000+ H-1B LCA records with sub-50ms search.',
    ],
    usTips: [
      'Keep to strictly 1 page for under 10 years of experience.',
      'Use standard US section names (Experience, Education, Skills) — never "Curriculum Vitae".',
      'Lead every bullet with a strong past-tense verb and quantify impact (%, $, latency, users).',
    ],
  },
  {
    slug: 'graduate-research-assistant-cv',
    title: 'Graduate Research Assistant (GRA/GTA) Academic CV',
    shortTitle: 'GRA / GTA PhD & MS Academic CV',
    category: 'Academic & GRA/PhD',
    layoutStyle: 'academic-serif',
    styleTag: 'Academic Serif',
    pageFormat: '2-Page US Academic CV',
    atsSystems: 'Faculty Review · Slate · GradApp',
    description: 'Ivy-League serif academic CV built for US professors reviewing MS/PhD funding and GRA/GTA emails.',
    seoTitle: 'US Graduate Research Assistant (GRA/GTA) CV Sample & Free .docx / PDF',
    seoDescription: 'Free 2-page US Academic CV template (.docx & PDF) tailored for MS/PhD applications, GRA/GTA assistantships, and cold-emailing US professors.',
    keywords: ['US academic CV sample', 'GRA GTA resume template', 'PhD application CV docx'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Prospective Ph.D. / M.S. Researcher · [Your Research Area / Lab Interest]',
      contactLine: '[City, Country] | [Email] | [Phone] | Google Scholar: [Link] | GitHub: [Link]',
    },
    summary:
      'Research-focused graduate applicant with 2 peer-reviewed publications and 2+ years of laboratory experience in [Research Subfield]. Seeking a fully funded Graduate Research Assistantship (GRA/GTA) starting Fall/Spring 2026.',
    skillGroups: [
      { label: 'Research Methods', items: 'Experimental Design, Literature Synthesis, Statistical Modeling, LaTeX' },
      { label: 'Tools & Code', items: 'Python (PyTorch, NumPy, SciPy), R, MATLAB, Git, Linux HPC' },
    ],
    experienceHeading: 'RESEARCH EXPERIENCE',
    experiences: [
      {
        role: 'Undergraduate / Post-Baccalaureate Research Assistant',
        organization: '[University / Research Lab Name]',
        location: '[City, Country]',
        dates: 'May 2023 – Present',
        bullets: [
          'Designed and executed experiments on [specific topic], improving baseline model accuracy by 9.4% across 3 benchmark datasets.',
          'Co-authored manuscript submitted to [Journal/Conference Name] and presented preliminary findings at [Symposium].',
          'Mentored 3 junior students on Python data pipelines and reproducible experiment tracking.',
        ],
      },
      {
        role: 'Teaching Assistant — [Course Name]',
        organization: '[Department Name, University]',
        location: '[City, Country]',
        dates: 'Jan 2023 – Dec 2023',
        bullets: [
          'Led weekly lab sections for 60+ undergraduate students and graded assignments, midterms, and term projects.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in [Major, e.g., Electrical Engineering / Computer Science]',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2024',
        details: 'CGPA: [3.85 / 4.00] · Thesis: "[Your Undergraduate Thesis Title]"',
      },
    ],
    extraSectionTitle: 'PUBLICATIONS & PRESENTATIONS',
    extraItems: [
      '[Last Name, F.], et al. "[Paper Title]." [Journal / Conference Name], 2025. (Under Review / Published)',
      'Poster Presentation: "[Poster Title]," [Annual Research Symposium], 2024.',
      'Honors: Dean’s List (6 semesters), Best Undergraduate Thesis Award (2024).',
    ],
    usTips: [
      'Put Research Interests and Publications near the top — US professors scan for lab fit in 20 seconds.',
      'Never include photo, date of birth, marital status, or passport number.',
      'Attach this CV as a clean PDF named FirstName_LastName_CV.pdf when emailing US PIs.',
    ],
  },
  {
    slug: 'ui-ux-product-designer-creative',
    title: 'UI/UX & Product Designer (Smart 2-Column Creative)',
    shortTitle: 'UI/UX Product Designer (Creative)',
    category: 'Creative & Photo',
    layoutStyle: 'modern-split',
    styleTag: 'Smart 2-Column',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Figma · Dribbble · Ashby · Lever',
    description: 'Modern two-column US creative layout balancing visual hierarchy with crisp recruiter readability.',
    seoTitle: 'US UI/UX & Product Designer Resume Sample (.docx & PDF Free)',
    seoDescription: 'Download a smart 2-column US UI/UX & Product Designer resume template (.docx & PDF) with design system and conversion metrics.',
    keywords: ['US UX designer resume', 'creative US resume template', 'product designer CV'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Senior Product & UI/UX Designer · Design Systems · Figma · B2B SaaS',
      contactLine: '[City, State or Remote] | [Email] | Portfolio: [yourname.design] | Dribbble / LinkedIn',
    },
    summary:
      'Product Designer with 5+ years crafting intuitive SaaS interfaces and scalable Figma design systems. Redesigned core onboarding flows that increased activation by 31% across 180K+ monthly users.',
    skillGroups: [
      { label: 'Design & Prototyping', items: 'Figma, Design Systems, Prototyping, Micro-interactions, Accessibility (WCAG)' },
      { label: 'Research & Handoff', items: 'Usability Testing, User Flows, Maze, Tailwind CSS, Storybook, Notion' },
    ],
    experienceHeading: 'DESIGN EXPERIENCE',
    experiences: [
      {
        role: 'Senior UI/UX Designer',
        organization: '[US SaaS Studio / Startup]',
        location: 'Remote (New York)',
        dates: 'Feb 2023 – Present',
        bullets: [
          'Built a 140-component Figma token system adopted by 4 product squads, cutting UI dev handoff time by 45%.',
          'Conducted 35+ moderated user interviews and redesigned checkout UX, lifting paid conversion by 19%.',
        ],
      },
      {
        role: 'Product Designer',
        organization: '[Digital Agency]',
        location: '[City, Country]',
        dates: 'Jun 2020 – Jan 2023',
        bullets: [
          'Shipped responsive web and iOS experiences for 12+ fintech and healthcare clients.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.F.A. / B.S. in Interaction Design / Human-Computer Interaction',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2020',
      },
    ],
    extraSectionTitle: 'SELECTED CASE STUDIES',
    extraItems: [
      'FinFlow Mobile Redesign: Reduced KYC drop-off from 34% to 11% via progressive disclosure.',
      'MedSync Patient Portal: WCAG 2.1 AA compliant design system serving 60K+ monthly patients.',
    ],
    usTips: [
      'Always put a clickable portfolio URL right at the top — US design hiring managers click it first.',
      'Pair every redesign with a business or usability metric (conversion, task completion, time saved).',
    ],
  },
  {
    slug: 'digital-marketing-growth-photo',
    title: 'Digital Marketing & Growth Lead (Smart Photo US Format)',
    shortTitle: 'Marketing & Growth (With Photo)',
    category: 'Creative & Photo',
    layoutStyle: 'photo-smart',
    styleTag: 'With Photo · Smart',
    hasPhoto: true,
    pageFormat: '1-Page US Letter',
    atsSystems: 'HubSpot · Agencies · Global Teams',
    description: 'Clean smart layout with optional headshot slot — ideal for client-facing marketers, creators, and global remote startups.',
    seoTitle: 'Marketing & Growth Resume Sample With Photo (.docx & PDF Free)',
    seoDescription: 'Free smart US-styled Digital Marketing & Growth resume template with optional photo slot (.docx & PDF).',
    keywords: ['US marketing resume with photo', 'creative resume template docx', 'growth marketer CV'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Growth & Performance Marketer · Paid Social · SEO · Lifecycle CRM',
      contactLine: '[City, Country / Remote] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Data-driven Growth Marketer with 4+ years managing $600K+ annual ad spend across Meta, Google Ads, and SEO content funnels. Scaled organic + paid pipeline by 3.1x while lowering blended CAC by 24%.',
    skillGroups: [
      { label: 'Acquisition', items: 'Google Ads, Meta Ads, Technical SEO, Ahrefs, Landing Page CRO' },
      { label: 'Lifecycle & Data', items: 'HubSpot, Klaviyo, GA4, Looker Studio, Copywriting, A/B Testing' },
    ],
    experienceHeading: 'MARKETING EXPERIENCE',
    experiences: [
      {
        role: 'Growth Marketing Lead',
        organization: '[E-Commerce / SaaS Brand]',
        location: 'Remote (US EST)',
        dates: 'Mar 2023 – Present',
        bullets: [
          'Managed $50K/month Meta and Google Search budgets at 3.8x blended ROAS across US & UK markets.',
          'Grew organic blog traffic from 12K to 95K monthly sessions in 10 months through programmatic SEO clusters.',
        ],
      },
      {
        role: 'Performance Marketing Specialist',
        organization: '[Growth Agency]',
        location: '[City, Country]',
        dates: 'Jan 2021 – Feb 2023',
        bullets: [
          'Built automated Klaviyo email/SMS retention flows generating 28% of total monthly store revenue.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.B.A. in Marketing & Digital Media',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2020',
      },
    ],
    extraSectionTitle: 'CERTIFICATIONS & WINS',
    extraItems: [
      'Google Ads Search & GA4 Certified · HubSpot Inbound Marketing Certified',
      'Scaled 2 DTC product launches past $250K first-quarter revenue.',
    ],
    usTips: [
      'Use the headshot version for client-facing, creative, or international remote roles — use a photo-free ATS version for large US corporate portals.',
      'Highlight ROAS, CAC, organic traffic growth, and email revenue attribution.',
    ],
  },
  {
    slug: 'executive-mba-operations-director',
    title: 'Executive MBA & Operations Director (Navy Header Band)',
    shortTitle: 'Executive MBA / Director (Bold Header)',
    category: 'Business & Finance',
    layoutStyle: 'executive-band',
    styleTag: 'Executive Band',
    pageFormat: '1–2 Page US Letter',
    atsSystems: 'Executive Search · Workday · Korn Ferry',
    description: 'Authoritative dark-navy header banner designed for VPs, Directors, MBA grads, and senior managers.',
    seoTitle: 'US Executive MBA & Director Resume Sample (.docx & PDF Free)',
    seoDescription: 'Download a bold Navy Header Executive MBA & Operations Director US resume template (.docx & PDF).',
    keywords: ['US executive resume template', 'MBA resume sample docx', 'operations director CV'],
    sampleHeader: {
      name: '[YOUR FULL NAME], MBA',
      headline: 'Director of Operations & Strategy · P&L Ownership · Multi-Site Scaling',
      contactLine: '[City, State] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Strategic Operations Leader with 9+ years scaling cross-functional teams of 65+ and managing $40M P&L budgets. Delivered $3.4M in annualized EBITDA expansion through process automation and vendor consolidation.',
    skillGroups: [
      { label: 'Leadership', items: 'P&L Management, Strategic Planning, M&A Integration, Board Reporting' },
      { label: 'Operations', items: 'Lean Six Sigma, OKR Governance, ERP Rollouts (NetSuite/SAP), Vendor Negotiation' },
    ],
    experienceHeading: 'EXECUTIVE EXPERIENCE',
    experiences: [
      {
        role: 'Director of Operations',
        organization: '[Enterprise / Mid-Market Firm]',
        location: '[City, State / Remote]',
        dates: 'Jan 2022 – Present',
        bullets: [
          'Directed 65-person operations organization across 4 regional hubs, lifting on-time SLA from 87% to 98.4%.',
          'Renegotiated top 12 supplier contracts and automated ERP workflows, saving $1.9M annually.',
        ],
      },
      {
        role: 'Senior Operations Manager',
        organization: '[Company Name]',
        location: '[City, Country]',
        dates: 'May 2018 – Dec 2021',
        bullets: [
          'Launched new fulfillment vertical from zero to $14M annual run-rate within 18 months.',
        ],
      },
    ],
    education: [
      {
        degree: 'Master of Business Administration (MBA)',
        institution: '[Business School Name]',
        location: '[City, State / Country]',
        year: '2018',
      },
    ],
    extraSectionTitle: 'BOARD & CERTIFICATIONS',
    extraItems: [
      'Lean Six Sigma Black Belt · Project Management Professional (PMP)',
      'Keynote Speaker, Operations Excellence Summit (2024)',
    ],
    usTips: [
      'Lead with P&L size, headcount led, and EBITDA/margin impact in your summary.',
      'Executive resumes in the US may be 2 full pages when backed by 10+ years of leadership.',
    ],
  },
  {
    slug: 'registered-nurse-eb3-resume',
    title: 'Registered Nurse (RN / Schedule A EB-3) US Resume',
    shortTitle: 'Registered Nurse (RN / EB-3)',
    category: 'Healthcare & Nursing',
    layoutStyle: 'minimal-teal',
    styleTag: 'Clinical Teal',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · Taleo · Hospital HR',
    description: 'Tailored for US hospital HR & EB-3 nursing recruiters: NCLEX-RN, CGFNS, unit acuity, and EHR.',
    seoTitle: 'US Registered Nurse (RN) EB-3 Resume Sample & Free .docx / PDF Template',
    seoDescription: 'Free US Registered Nurse (RN) resume template (.docx & PDF) formatted for US hospitals, NCLEX-RN passers, and Schedule A EB-3 sponsorship.',
    keywords: ['US registered nurse resume', 'NCLEX RN resume template', 'EB3 nurse CV sample'],
    sampleHeader: {
      name: '[YOUR FULL NAME], BSN, RN',
      headline: 'Registered Nurse (ICU / Med-Surg) · NCLEX-RN Passed · BLS / ACLS Certified',
      contactLine: '[City, State / Country] | [Email] | [Phone] | NCLEX-RN Pass | VisaScreen: [In Progress/Complete]',
    },
    summary:
      'Compassionate Registered Nurse with 4+ years of acute-care ICU and Medical-Surgical experience in a 400-bed tertiary hospital. NCLEX-RN passer skilled in ventilator management, telemetry monitoring, and EPIC EHR documentation.',
    skillGroups: [
      { label: 'Clinical Care', items: 'ICU / Telemetry, Ventilator Management, IV Therapy, Wound Care, Triage' },
      { label: 'Systems & Certs', items: 'NCLEX-RN Passed, BLS, ACLS, PALS, EPIC / Cerner EHR, HIPAA Compliance' },
    ],
    experienceHeading: 'CLINICAL EXPERIENCE',
    experiences: [
      {
        role: 'Registered Nurse — Intensive Care Unit (ICU)',
        organization: '[Hospital Name]',
        location: '[City, Country]',
        dates: 'Feb 2022 – Present',
        bullets: [
          'Managed direct care for 2–3 critically ill patients per 12-hour shift in a 24-bed Medical-Surgical ICU.',
          'Administered titrated vasoactive drips, monitored arterial lines, and collaborated with intensivists during rapid responses.',
          'Maintained 100% medication administration safety compliance and zero catheter-associated infections over 18 months.',
        ],
      },
      {
        role: 'Staff Nurse — Medical-Surgical Ward',
        organization: '[Hospital Name]',
        location: '[City, Country]',
        dates: 'Jan 2020 – Jan 2022',
        bullets: [
          'Delivered pre- and post-operative care for 5–6 patients per shift, educating families on discharge protocols.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science in Nursing (BSN)',
        institution: '[Nursing College / University]',
        location: '[City, Country]',
        year: '2019',
      },
    ],
    extraSectionTitle: 'LICENSURE & CREDENTIALS',
    extraItems: [
      'NCLEX-RN Passed — [State Board of Nursing, e.g., New York / Texas]',
      'CGFNS VisaScreen Certificate: [Completed / Expected Month Year]',
      'Certifications: AHA BLS, ACLS (Active)',
    ],
    usTips: [
      'Put NCLEX-RN, BSN, and unit specialty (ICU, ER, Med-Surg, OR) right in the headline.',
      'Include hospital bed count and nurse-to-patient ratio — US nurse recruiters look for those numbers first.',
    ],
  },
  {
    slug: 'data-scientist-ml-resume',
    title: 'Data Scientist & ML Engineer US Resume',
    shortTitle: 'Data Scientist & ML Engineer',
    category: 'Tech & Remote',
    layoutStyle: 'modern-split',
    styleTag: 'Smart 2-Column',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Greenhouse · Workday · iCIMS',
    description: 'Highlights ML pipelines, A/B testing, SQL scale, and measurable business ROI.',
    seoTitle: 'US Data Scientist & ML Engineer Resume Sample (.docx & PDF Free)',
    seoDescription: 'Download a free 1-page US Data Scientist & Machine Learning Engineer ATS resume template (.docx & PDF) with real impact bullets.',
    keywords: ['US data scientist resume', 'machine learning engineer CV', 'data analyst ATS template'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Data Scientist · Machine Learning · Python · SQL · Experimentation',
      contactLine: '[City, State or Remote] | [Email] | [Phone] | linkedin.com/in/[handle] | kaggle.com/[handle]',
    },
    summary:
      'Data Scientist with 3+ years of experience deploying predictive models and A/B experiments. Built churn-prevention and pricing models that drove $1.1M+ annualized revenue lift.',
    skillGroups: [
      { label: 'ML & Stats', items: 'Scikit-Learn, PyTorch, XGBoost, A/B Testing, Causal Inference, NLP' },
      { label: 'Data Stack', items: 'Python, SQL (BigQuery, Snowflake), dbt, Spark, Airflow, Tableau' },
    ],
    experienceHeading: 'EXPERIENCE',
    experiences: [
      {
        role: 'Data Scientist',
        organization: '[Company Name]',
        location: '[City / Remote]',
        dates: 'Mar 2023 – Present',
        bullets: [
          'Trained gradient-boosted churn prediction model on 2.4M user records (0.89 AUC), cutting 90-day churn by 14%.',
          'Designed 18+ randomized A/B tests across onboarding flows, lifting trial-to-paid conversion by 6.8%.',
          'Automated feature engineering in dbt + Airflow, reducing model retraining SLA from 6 hours to 40 minutes.',
        ],
      },
      {
        role: 'Junior Data Analyst',
        organization: '[Company Name]',
        location: '[City, Country]',
        dates: 'Jul 2021 – Feb 2023',
        bullets: [
          'Built executive Tableau dashboards tracking CAC, LTV, and cohort retention across 4 regional markets.',
        ],
      },
    ],
    education: [
      {
        degree: 'M.S. in Data Science / Statistics',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2021',
        details: 'GPA: 3.9 / 4.0',
      },
    ],
    extraSectionTitle: 'CERTIFICATIONS & PROJECTS',
    extraItems: [
      'AWS Certified Machine Learning – Specialty (2024)',
      'LLM RAG Evaluation Benchmark: Built automated faithfulness pipeline for domain Q&A.',
    ],
    usTips: [
      'Pair model metrics (AUC, F1, RMSE) with business outcomes ($ saved, % conversion lift).',
      'List exact SQL dialect and warehouse (Snowflake, BigQuery, Redshift) for ATS keyword matching.',
    ],
  },
  {
    slug: 'remote-usd-contractor-resume',
    title: 'US Remote Contractor & Freelancer (W-8BEN) Resume',
    shortTitle: 'US Remote USD Contractor (W-8BEN)',
    category: 'Tech & Remote',
    layoutStyle: 'photo-smart',
    styleTag: 'With Photo · Remote',
    hasPhoto: true,
    pageFormat: '1-Page US Letter',
    atsSystems: 'Deel · Remote · Ashby · Lever',
    description: 'Built for international talent applying to US remote-first startups under W-8BEN contracts.',
    seoTitle: 'US Remote Contractor (W-8BEN) Resume Sample & Free .docx / PDF',
    seoDescription: 'Download a free 1-page US remote job resume template (.docx & PDF) highlighting async collaboration, US timezone overlap, and USD client outcomes.',
    keywords: ['US remote job resume', 'W-8BEN contractor CV', 'remote startup resume template'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Remote [Your Role] · Async Collaboration · US EST/PST Overlap · W-8BEN Ready',
      contactLine: '[City, Country (UTC+X)] | [Email] | [Phone] | Portfolio: [Link] | LinkedIn: [Link]',
    },
    summary:
      'Self-directed [Role] with 4+ years delivering measurable results for US and European remote-first teams. Experienced in async documentation (Notion, Linear), US EST overlap, and independent W-8BEN invoicing via Deel/Wise.',
    skillGroups: [
      { label: 'Core Skills', items: '[Primary Skill 1], [Primary Skill 2], [Primary Skill 3], Stakeholder Comms' },
      { label: 'Remote Stack', items: 'Slack, Linear, Jira, Notion, Loom, Figma, GitHub, Deel / Wise' },
    ],
    experienceHeading: 'REMOTE & CLIENT EXPERIENCE',
    experiences: [
      {
        role: 'Senior [Your Role] (Remote Contractor)',
        organization: '[US Startup / Agency Name]',
        location: 'Remote (San Francisco / Austin)',
        dates: 'Apr 2023 – Present',
        bullets: [
          'Owned end-to-end delivery of [core deliverable], increasing client retention/conversions by 28% over 2 quarters.',
          'Collaborated asynchronously across US PST and EU time zones with zero missed sprint deadlines.',
        ],
      },
      {
        role: '[Your Role]',
        organization: '[Company Name]',
        location: '[City, Country]',
        dates: 'Jan 2021 – Mar 2023',
        bullets: [
          'Standardized QA and documentation playbooks, cutting onboarding time for new remote hires by 40%.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.A. / B.S. in [Field]',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2020',
      },
    ],
    extraSectionTitle: 'REMOTE READINESS',
    extraItems: [
      'Work Authorization: Independent International Contractor (IRS Form W-8BEN ready, Deel / Rippling / Wise).',
      'Availability: 4–6 hours daily overlap with US Eastern (EST) or Pacific (PST).',
    ],
    usTips: [
      'Explicitly state US timezone overlap and W-8BEN/Deel readiness so founders know hiring you is frictionless.',
      'Highlight async written communication (RFCs, Loom demos, Notion docs).',
    ],
  },
  {
    slug: 'cybersecurity-cloud-devops-resume',
    title: 'Cybersecurity & Cloud DevOps Engineer US Resume',
    shortTitle: 'Cybersecurity & DevOps (Cloud)',
    category: 'Tech & Remote',
    layoutStyle: 'executive-band',
    styleTag: 'Executive Band',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · Greenhouse · Clearance/SOC',
    description: 'Security-focused US template highlighting AWS/Kubernetes, Terraform, SOC 2, and incident response.',
    seoTitle: 'US Cybersecurity & Cloud DevOps Engineer Resume (.docx & PDF)',
    seoDescription: 'Free 1-page US Cybersecurity & Cloud DevOps Engineer ATS resume template (.docx & PDF).',
    keywords: ['US cybersecurity resume', 'cloud devops engineer CV', 'AWS security resume template'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Cloud Security & DevOps Engineer · AWS · Kubernetes · Terraform · SOC 2',
      contactLine: '[City, State / Remote] | [Email] | [Phone] | github.com/[handle] | CISSP / AWS Sec',
    },
    summary:
      'Cloud & Security Engineer with 4+ years hardening multi-account AWS infrastructure, automating Terraform IaC, and leading SOC 2 Type II compliance audits with zero critical findings.',
    skillGroups: [
      { label: 'Cloud & IaC', items: 'AWS (IAM, VPC, EKS, GuardDuty), Terraform, Kubernetes, Docker, Helm' },
      { label: 'Security & CI/CD', items: 'SOC 2, ISO 27001, GitHub Actions, Snyk, Vault, Splunk, Python, Bash' },
    ],
    experienceHeading: 'ENGINEERING EXPERIENCE',
    experiences: [
      {
        role: 'Cloud Security / DevOps Engineer',
        organization: '[Fintech / SaaS Company]',
        location: '[City / Remote]',
        dates: 'Jun 2022 – Present',
        bullets: [
          'Provisioned zero-trust AWS EKS clusters via Terraform across 3 regions, achieving 99.99% uptime.',
          'Integrated automated SAST/DAST and container scanning into GitHub Actions, cutting mean-time-to-remediate by 64%.',
        ],
      },
      {
        role: 'Systems & Security Administrator',
        organization: '[Company Name]',
        location: '[City, Country]',
        dates: 'Jan 2020 – May 2022',
        bullets: [
          'Centralized SIEM alerting in Splunk and reduced false-positive SOC alerts by 48%.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Information Security / Computer Engineering',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2019',
      },
    ],
    extraSectionTitle: 'CERTIFICATIONS',
    extraItems: [
      'AWS Certified Solutions Architect – Professional · CompTIA Security+ / CISSP',
      'Certified Kubernetes Administrator (CKA)',
    ],
    usTips: [
      'Include exact compliance frameworks (SOC 2, HIPAA, PCI-DSS, FedRAMP) — US fintech/healthcare ATS filters heavily on them.',
    ],
  },
  {
    slug: 'finance-business-analyst-resume',
    title: 'Finance, Accounting & Business Analyst US Resume',
    shortTitle: 'Finance & Business Analyst (Wall St)',
    category: 'Business & Finance',
    layoutStyle: 'classic-ats',
    styleTag: 'Wall St Classic',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · Taleo · Big 4 ATS',
    description: 'Classic Wall Street / Big 4 conservative 1-page format focused on financial modeling, SQL, and ROI.',
    seoTitle: 'US Finance & Business Analyst Resume Sample (.docx & PDF Free)',
    seoDescription: 'Free 1-page Wall Street & Big 4 style US Finance and Business Analyst resume template (.docx & PDF).',
    keywords: ['US business analyst resume', 'Wall Street resume format', 'financial analyst CV docx'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Financial & Business Analyst · FP&A · Financial Modeling · SQL · Power BI',
      contactLine: '[City, State] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Analytical Finance & Business Analyst with 3+ years of experience in FP&A, variance analysis, and KPI modeling. Built automated forecasting models covering $25M+ annual operating budgets.',
    skillGroups: [
      { label: 'Finance & ERP', items: 'DCF / 3-Statement Modeling, FP&A, Variance Analysis, NetSuite, SAP' },
      { label: 'Analytics', items: 'Advanced Excel (VBA, Power Query), SQL, Power BI, Tableau, Python' },
    ],
    experienceHeading: 'EXPERIENCE',
    experiences: [
      {
        role: 'Business & Financial Analyst',
        organization: '[Firm / Corporation Name]',
        location: '[City, Country]',
        dates: 'Aug 2022 – Present',
        bullets: [
          'Built rolling 12-month cash flow and P&L forecast in Excel & Power BI for a $25M business unit, improving forecast accuracy to 96%.',
          'Automated month-end close reconciliation using SQL and Power Query, saving 14 hours per cycle.',
        ],
      },
      {
        role: 'Audit / Advisory Associate',
        organization: '[Accounting / Advisory Firm]',
        location: '[City, Country]',
        dates: 'Jul 2020 – Jul 2022',
        bullets: [
          'Executed financial statement audits and SOX control testing for 8 enterprise clients across SaaS and manufacturing.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.B.A. / B.S. in Finance & Accounting',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2020',
        details: 'GPA: 3.82 / 4.00',
      },
    ],
    extraSectionTitle: 'CREDENTIALS & CERTIFICATIONS',
    extraItems: [
      'CFA Level I Passed / ACCA / CPA Candidate',
      'Financial Modeling & Valuation Analyst (FMVA)',
    ],
    usTips: [
      'Keep styling ultra-clean: black text, crisp horizontal rules, zero color bars or graphics.',
      'Quantify budget size, cost savings, and time saved on every bullet.',
    ],
  },
  {
    slug: 'product-manager-us-resume',
    title: 'Product Manager & Tech Lead US Resume',
    shortTitle: 'Product Manager (SaaS / Growth)',
    category: 'Business & Finance',
    layoutStyle: 'executive-band',
    styleTag: 'Executive Band',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Greenhouse · Lever · Ashby',
    description: 'Emphasizes product strategy, PRDs, cross-functional launches, and retention/ARR growth.',
    seoTitle: 'US Product Manager Resume Sample & Free .docx / PDF Template (2026)',
    seoDescription: 'Download a free 1-page US Product Manager ATS resume template (.docx & PDF) with SaaS growth and launch bullets.',
    keywords: ['US product manager resume', 'SaaS PM resume template', 'product owner CV docx'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Product Manager · B2B SaaS · Growth & Activation · Data-Driven Roadmaps',
      contactLine: '[City, State or Remote] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Product Manager with 4+ years shipping B2B and consumer SaaS products from 0-to-1 and scale. Led cross-functional squads of 8 engineers and designers to lift net dollar retention by 16%.',
    skillGroups: [
      { label: 'Product', items: 'Product Strategy, PRDs, User Research, A/B Experimentation, Pricing, GTM' },
      { label: 'Tools', items: 'Amplitude, Mixpanel, SQL, Figma, Linear, Jira, Notion' },
    ],
    experienceHeading: 'EXPERIENCE',
    experiences: [
      {
        role: 'Product Manager',
        organization: '[SaaS Company Name]',
        location: '[City / Remote]',
        dates: 'May 2022 – Present',
        bullets: [
          'Launched self-serve onboarding and usage-based billing tier, growing new ARR by $840K in 9 months.',
          'Partnered with Engineering and Design to cut activation time-to-value from 6 days to 45 minutes (+22% D30 retention).',
        ],
      },
      {
        role: 'Associate Product Manager',
        organization: '[Tech Company]',
        location: '[City, Country]',
        dates: 'Jan 2020 – Apr 2022',
        bullets: [
          'Conducted 50+ customer discovery interviews and prioritized Q1–Q4 roadmap items across mobile and web.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Computer Science / Business Administration',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2019',
      },
    ],
    extraSectionTitle: 'SELECTED LAUNCHES & CERTIFICATIONS',
    extraItems: [
      'AI Workflow Copilot Launch: 35% weekly active adoption across 4,000+ workspace accounts.',
      'Reforge Product Strategy & Growth Series Alumni',
    ],
    usTips: [
      'US PM hiring managers want to see customer discovery + hard product metrics (ARR, retention, activation).',
      'Keep engineering jargon concise; focus on user problem, decision, and outcome.',
    ],
  },
  {
    slug: 'f1-opt-new-grad-resume',
    title: 'F-1 / OPT New Graduate US Resume',
    shortTitle: 'F-1 / OPT New Grad (Entry-Level)',
    category: 'F-1 / New Grad',
    layoutStyle: 'modern-split',
    styleTag: 'Smart 2-Column',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Handshake · Workday · Greenhouse',
    description: 'Education-first 1-page format for international students and recent grads on OPT/STEM OPT.',
    seoTitle: 'F-1 OPT New Graduate US Resume Sample & Free .docx / PDF Template',
    seoDescription: 'Free 1-page US resume template (.docx & PDF) for F-1/OPT international students and recent university graduates.',
    keywords: ['F1 OPT resume template', 'new grad US resume sample', 'international student CV docx'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'M.S. / B.S. Graduate in [Major] · Seeking Entry-Level [Role] · STEM OPT Eligible',
      contactLine: '[City, State] | [Email] | [Phone] | linkedin.com/in/[handle] | github.com/[handle]',
    },
    summary:
      'Recent [Major] graduate (3.85 GPA) with internship and capstone experience in [Domain]. Authorized to work in the US under F-1 OPT (36-month STEM extension eligible).',
    skillGroups: [
      { label: 'Technical', items: '[Core Language/Tool 1], [Tool 2], [Tool 3], [Framework], SQL, Git' },
      { label: 'Analytical', items: 'Technical Writing, Agile Sprints, Unit Testing, Data Visualization' },
    ],
    experienceHeading: 'INTERNSHIPS & CAMPUS EXPERIENCE',
    experiences: [
      {
        role: '[Role] Intern',
        organization: '[Company / University Lab]',
        location: '[City, State]',
        dates: 'May 2025 – Aug 2025',
        bullets: [
          'Developed [feature/module] during 12-week summer internship, reducing manual processing time by 35%.',
          'Presented final architecture and test results to a 15-person engineering team.',
        ],
      },
      {
        role: 'Graduate Teaching / Lab Assistant',
        organization: '[University Name]',
        location: '[City, State]',
        dates: 'Sep 2024 – May 2025',
        bullets: [
          'Held weekly office hours for 45+ students and maintained automated grading scripts in Python.',
        ],
      },
    ],
    education: [
      {
        degree: 'M.S. in [Your Major]',
        institution: '[US University Name]',
        location: '[City, State]',
        year: 'May 2026',
        details: 'GPA: 3.85 / 4.00 · Coursework: [Course 1], [Course 2], [Course 3]',
      },
    ],
    extraSectionTitle: 'ACADEMIC PROJECTS',
    extraItems: [
      '[Capstone Project Name]: Built full-stack / ML solution solving [problem]; achieved [metric].',
      'Hackathon Winner — [University Hackathon] (2025): Built prototype in 24 hours.',
    ],
    usTips: [
      'Put Education at the top as a recent grad (within 12 months of graduation).',
      'Never write "Needs Visa Sponsorship" in giant red text — state "F-1 OPT / STEM OPT eligible" cleanly if helpful.',
    ],
  },
  {
    slug: 'postdoc-academic-research-cv',
    title: 'Postdoc & Cap-Exempt H-1B Research CV',
    shortTitle: 'Postdoc / Cap-Exempt H-1B CV',
    category: 'Academic & GRA/PhD',
    layoutStyle: 'academic-serif',
    styleTag: 'Academic Serif',
    pageFormat: '2–3 Page US Academic CV',
    atsSystems: 'University HR · NIH · National Labs',
    description: 'Comprehensive academic CV for university postdocs, research scientists, and cap-exempt H-1B roles.',
    seoTitle: 'US Postdoc & Research Scientist Academic CV Sample (.docx & PDF Free)',
    seoDescription: 'Free US Postdoc and Cap-Exempt H-1B Research Scientist CV template (.docx & PDF) with grants, peer-reviewed publications, and mentoring.',
    keywords: ['US postdoc CV sample', 'cap exempt H1B resume', 'research scientist CV docx'],
    sampleHeader: {
      name: '[YOUR FULL NAME], Ph.D.',
      headline: 'Postdoctoral Fellow / Research Scientist · [Specialty Area]',
      contactLine: '[City, State / Country] | [Email] | ORCID: [ID] | Google Scholar: [Link]',
    },
    summary:
      'Ph.D. researcher with 6+ peer-reviewed publications (h-index: [X]) and expertise in [Methods/Domain]. Seeking Postdoctoral Fellowship or Research Scientist appointment at a US R1 university or nonprofit research institute.',
    skillGroups: [
      { label: 'Experimental / Computational', items: '[Method 1], [Method 2], [Instrumentation / HPC], Grant Writing' },
      { label: 'Software', items: 'Python, R, Bioconductor / PyTorch, LaTeX, GraphPad Prism' },
    ],
    experienceHeading: 'RESEARCH APPOINTMENTS',
    experiences: [
      {
        role: 'Postdoctoral / Doctoral Researcher',
        organization: '[University / Institute Name]',
        location: '[City, Country]',
        dates: 'Sep 2021 – Present',
        bullets: [
          'Led independent project funded by [Grant/Agency], resulting in 3 first-author publications in high-impact journals.',
          'Co-wrote R01/NSF-style grant sections and supervised 4 graduate and undergraduate trainees.',
        ],
      },
    ],
    education: [
      {
        degree: 'Ph.D. in [Discipline]',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2025',
        details: 'Dissertation: "[Dissertation Title]" · Advisor: Prof. [Name]',
      },
    ],
    extraSectionTitle: 'SELECTED PEER-REVIEWED PUBLICATIONS',
    extraItems: [
      '[Author A, You, Author C]. "[Title]." [Journal Name], Vol. X, pp. 1–12, 2025. DOI: [10.xxxx]',
      '[You, Author B]. "[Title]." [Journal Name], 2024. (Citations: [X])',
      'Peer Reviewer for: [Journal 1], [Journal 2] (8+ manuscripts reviewed).',
    ],
    usTips: [
      'Highlight peer-reviewing, grant writing, and mentoring — these also strengthen future EB-1A / EB-2 NIW petitions.',
      'Universities and affiliated hospitals hire year-round on Cap-Exempt H-1B with no March lottery.',
    ],
  },
  {
    slug: 'civil-mechanical-engineer-us-resume',
    title: 'Civil, Mechanical & Electrical Engineer (PE / EIT) Resume',
    shortTitle: 'Civil / Mechanical Engineer (PE/EIT)',
    category: 'Engineering & Ops',
    layoutStyle: 'minimal-teal',
    styleTag: 'Engineering Teal',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · AECOM / Jacobs / Bechtel ATS',
    description: 'Built for US engineering firms: AutoCAD, Revit, SolidWorks, FE/EIT/PE licensure, and capital project budgets.',
    seoTitle: 'US Civil & Mechanical Engineer (EIT/PE) Resume Sample (.docx & PDF)',
    seoDescription: 'Free 1-page US Civil, Mechanical & Electrical Engineer resume template (.docx & PDF) formatted for US EPC and manufacturing firms.',
    keywords: ['US civil engineer resume', 'mechanical engineer CV docx', 'EIT PE resume sample'],
    sampleHeader: {
      name: '[YOUR FULL NAME], EIT',
      headline: 'Civil / Structural Engineer · AutoCAD · Revit · ASCE / ACI Standards',
      contactLine: '[City, State / Country] | [Email] | [Phone] | FE / EIT Passed | linkedin.com/in/[handle]',
    },
    summary:
      'Licensed Engineer-in-Training (EIT) with 4+ years of structural design and site execution experience across $18M+ commercial and infrastructure projects. Proficient in AutoCAD, Revit, STAAD.Pro, and US IBC/ASCE-7 codes.',
    skillGroups: [
      { label: 'CAD & Simulation', items: 'AutoCAD, Revit, SolidWorks, STAAD.Pro, ETABS, ANSYS, Civil 3D' },
      { label: 'Codes & Delivery', items: 'ASCE 7, ACI 318, AISC, OSHA 30-Hr, Primavera P6, RFIs & Submittals' },
    ],
    experienceHeading: 'ENGINEERING EXPERIENCE',
    experiences: [
      {
        role: 'Project / Design Engineer',
        organization: '[Engineering Consultancy / EPC Firm]',
        location: '[City, Country]',
        dates: 'Apr 2022 – Present',
        bullets: [
          'Designed reinforced concrete and steel framing for 6 commercial facilities ($18M total value) under IBC/ASCE-7 standards.',
          'Coordinated BIM clash detection in Revit with MEP teams, eliminating 42 field RFIs before construction.',
        ],
      },
      {
        role: 'Junior Site Engineer',
        organization: '[Construction Group]',
        location: '[City, Country]',
        dates: 'Jul 2020 – Mar 2022',
        bullets: [
          'Supervised daily QA/QC concrete testing and rebar inspections across a 12-story mixed-use project.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Civil / Mechanical Engineering',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2020',
      },
    ],
    extraSectionTitle: 'LICENSURE & CERTIFICATIONS',
    extraItems: [
      'NCEES Fundamentals of Engineering (FE) Passed — Engineer-in-Training (EIT)',
      'OSHA 30-Hour Construction Safety · Autodesk Certified Professional',
    ],
    usTips: [
      'List US standards (ASCE, ACI, AISC, ASME, IEEE) and CAD tools explicitly for US engineering ATS filters.',
      'Mention dollar value of projects and RFI/schedule savings.',
    ],
  },
  {
    slug: 'supply-chain-logistics-manager',
    title: 'Supply Chain, Procurement & Logistics Manager Resume',
    shortTitle: 'Supply Chain & Logistics Manager',
    category: 'Engineering & Ops',
    layoutStyle: 'classic-ats',
    styleTag: 'Classic ATS',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · SAP SuccessFactors · iCIMS',
    description: 'Focused on global sourcing, inventory turns, SAP/Oracle ERP, and freight cost reductions.',
    seoTitle: 'US Supply Chain & Logistics Manager Resume Sample (.docx & PDF)',
    seoDescription: 'Free 1-page US Supply Chain, Procurement & Logistics Manager resume template (.docx & PDF).',
    keywords: ['US supply chain resume', 'logistics manager CV docx', 'procurement analyst resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME], CSCP',
      headline: 'Supply Chain & Procurement Manager · Global Sourcing · SAP · S&OP',
      contactLine: '[City, State / Country] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Supply Chain Manager with 5+ years optimizing global vendor networks, S&OP forecasting, and 3PL freight logistics across $30M+ annual spend. Cut stockouts by 32% and freight costs by $410K/year.',
    skillGroups: [
      { label: 'Supply Chain', items: 'S&OP, Strategic Sourcing, Demand Planning, 3PL / Freight, Incoterms 2020' },
      { label: 'ERP & Analytics', items: 'SAP S/4HANA, Oracle NetSuite, SQL, Excel, Power BI, Tableau' },
    ],
    experienceHeading: 'EXPERIENCE',
    experiences: [
      {
        role: 'Supply Chain & Procurement Manager',
        organization: '[Manufacturing / Retail Firm]',
        location: '[City, Country]',
        dates: 'Mar 2022 – Present',
        bullets: [
          'Managed $30M+ global vendor spend across 24 suppliers in Asia and North America, negotiating 9% unit cost savings.',
          'Implemented safety-stock optimization in SAP, cutting warehouse carrying costs by $320K while maintaining 98.5% fill rate.',
        ],
      },
      {
        role: 'Logistics & Inventory Analyst',
        organization: '[Distribution Company]',
        location: '[City, Country]',
        dates: 'Jan 2020 – Feb 2022',
        bullets: [
          'Consolidated ocean & air 3PL lanes, reducing average port-to-warehouse lead time by 5 days.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Supply Chain Management / Industrial Engineering',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2019',
      },
    ],
    extraSectionTitle: 'CERTIFICATIONS',
    extraItems: [
      'APICS Certified Supply Chain Professional (CSCP)',
      'Lean Six Sigma Green Belt',
    ],
    usTips: [
      'Put annual spend managed ($M), OTIF %, and freight/inventory savings upfront.',
    ],
  },
  {
    slug: 'healthcare-allied-medical-resume',
    title: 'Allied Health, Pharmacist & Med Tech US Resume',
    shortTitle: 'Allied Health & Med Technologist',
    category: 'Healthcare & Nursing',
    layoutStyle: 'modern-split',
    styleTag: 'Smart 2-Column',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · Taleo · iCIMS',
    description: 'Structured for Medical Technologists (ASCP), Physical Therapists, and Clinical Pharmacists.',
    seoTitle: 'US Allied Health & Medical Technologist Resume Sample (.docx & PDF Free)',
    seoDescription: 'Free 1-page US Allied Health, Pharmacist, and Medical Technologist (ASCP) resume template (.docx & PDF).',
    keywords: ['US medical technologist resume', 'ASCP MLS resume sample', 'US pharmacist CV docx'],
    sampleHeader: {
      name: '[YOUR FULL NAME], MLS (ASCPi)',
      headline: 'Medical Laboratory Scientist / Clinical Specialist · QA/QC & Diagnostics',
      contactLine: '[City, State / Country] | [Email] | [Phone] | ASCPi Certified',
    },
    summary:
      'Detail-oriented Medical Laboratory Scientist with 4+ years of high-volume clinical diagnostics experience in hematology, microbiology, and molecular PCR testing. ASCPi certified and experienced with CAP/CLIA quality standards.',
    skillGroups: [
      { label: 'Laboratory & Clinical', items: 'Hematology, Clinical Chemistry, Microbiology, RT-PCR, Blood Bank' },
      { label: 'Compliance & LIS', items: 'CAP / CLIA Standards, Sysmex, Roche Cobas, Epic Beaker LIS, QA/QC' },
    ],
    experienceHeading: 'CLINICAL EXPERIENCE',
    experiences: [
      {
        role: 'Medical Laboratory Technologist',
        organization: '[Diagnostic Center / Hospital]',
        location: '[City, Country]',
        dates: 'Mar 2022 – Present',
        bullets: [
          'Processed 220+ patient specimens per shift across chemistry and hematology analyzers with <0.2% turnaround delay.',
          'Performed daily Levey-Jennings QC calibrations and preventive maintenance on Roche Cobas & Sysmex systems.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Medical Laboratory Science / Pharmacy',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2021',
      },
    ],
    extraSectionTitle: 'CERTIFICATIONS & LICENSURE',
    extraItems: [
      'ASCPi International Medical Laboratory Scientist — Certification #[XXXX]',
      'OSHA Bloodborne Pathogens & HIPAA Privacy Compliance Training',
    ],
    usTips: [
      'Always list exact analyzer brands (Roche Cobas, Sysmex, Abbott) and LIS software — hospital ATS filters on these.',
      'Include ASCP / ASCPi / FPGEE / DPT credential status right in your header.',
    ],
  },
  {
    slug: 'us-resume-format',
    title: 'Standard US Resume Format (American CV Sample)',
    shortTitle: 'Standard US Resume Format',
    category: 'Tech & Remote',
    layoutStyle: 'classic-ats',
    styleTag: 'Official US Standard',
    pageFormat: '1-Page US Letter',
    atsSystems: 'All US ATS · Indeed · LinkedIn',
    description: 'The exact US-standard reverse-chronological layout expected by American hiring managers — US Letter size, no photo, no DOB.',
    seoTitle: 'US Resume Format & American CV Template (Free 2026 .docx & PDF)',
    seoDescription: 'Download the standard US resume format (.docx & PDF) for USA jobs. Built to American HR rules: 1-page US Letter, zero personal bio, impact bullets.',
    keywords: ['us resume format', 'us cv format', 'united states resume format', 'cv for usa jobs', 'american resume'],
    sampleHeader: {
      name: '[FIRST LAST]',
      headline: '[Target US Job Title] · [Core Skill 1] · [Core Skill 2] · [Core Skill 3]',
      contactLine: '[City, State or Country] | [Phone] | [Professional Email] | linkedin.com/in/[handle]',
    },
    summary:
      'Results-oriented [Job Title] with [X]+ years of experience driving measurable outcomes in [Industry]. Proven track record of [key achievement with % or $ metric] across US and global teams.',
    skillGroups: [
      { label: 'Core Competencies', items: '[Hard Skill 1], [Hard Skill 2], [Hard Skill 3], [Software/Tool], [Methodology]' },
      { label: 'Languages & Auth', items: 'English (Fluent / Native), [Work Authorization if applicable]' },
    ],
    experienceHeading: 'EXPERIENCE',
    experiences: [
      {
        role: '[Most Recent Job Title]',
        organization: '[Employer Name]',
        location: '[City, State / Country]',
        dates: 'Month Year – Present',
        bullets: [
          'Action verb + what you built or led + measurable result (e.g., increased efficiency by 28% across 15 team members).',
          'Spearheaded [project/process], saving [$X/year] or reducing turnaround time from [X] to [Y].',
          'Collaborated with cross-functional stakeholders to deliver [outcome] ahead of schedule.',
        ],
      },
      {
        role: '[Previous Job Title]',
        organization: '[Previous Employer]',
        location: '[City, Country]',
        dates: 'Month Year – Month Year',
        bullets: [
          'Delivered [measurable achievement] while maintaining 99% quality and compliance accuracy.',
        ],
      },
    ],
    education: [
      {
        degree: '[Degree, e.g., B.S. / M.S. in Field]',
        institution: '[University Name]',
        location: '[City, Country]',
        year: 'Year',
      },
    ],
    extraSectionTitle: 'CERTIFICATIONS & AWARDS',
    extraItems: [
      '[Relevant US-recognized Certification or License]',
      '[Notable Award or Published Work]',
    ],
    usTips: [
      'Never include photo, date of birth, father/mother name, religion, marital status, or nationality on a standard US corporate resume.',
      'Use US Letter (8.5" x 11") paper size and reverse-chronological order (newest job first).',
      'Replace "Curriculum Vitae" or "Biodata" with a clean 1-page US Resume.',
    ],
  },
  {
    slug: 'jakes-resume-ats',
    title: "Jake's Resume Style (CS & Software Engineering ATS)",
    shortTitle: "Jake's Resume (CS / Overleaf Style)",
    category: 'Tech & Remote',
    layoutStyle: 'academic-serif',
    styleTag: "Jake's Style · ATS",
    pageFormat: '1-Page US Letter',
    atsSystems: 'FAANG · Workday · Greenhouse',
    description: "Clean, ultra-dense single-page CS/engineering layout popularized on Overleaf & Reddit — now ready in editable Word (.docx) & PDF.",
    seoTitle: "Jake's Resume Template in Word (.docx) & PDF — Free US CS Format",
    seoDescription: "Download the famous Jake's Resume layout as an editable Microsoft Word (.docx) or PDF without needing LaTeX or Overleaf.",
    keywords: ["jake's resume", 'overleaf resume', 'latex resume', 'computer science resume', 'software engineer resume'],
    sampleHeader: {
      name: '[First Last]',
      headline: 'B.S. Computer Science · Full-Stack & Systems Engineering',
      contactLine: '[Phone] | [Email] | linkedin.com/in/[handle] | github.com/[handle]',
    },
    summary:
      'Computer Science engineer specializing in distributed backends, TypeScript web apps, and high-throughput SQL/Python data services.',
    skillGroups: [
      { label: 'Languages', items: 'Java, Python, C/C++, SQL (Postgres), JavaScript, TypeScript, HTML/CSS' },
      { label: 'Frameworks & Tools', items: 'React, Node.js, Next.js, FastAPI, Docker, Git, AWS, Linux' },
    ],
    experienceHeading: 'EXPERIENCE',
    experiences: [
      {
        role: 'Undergraduate Research / Software Intern',
        organization: '[Tech Company / University Lab]',
        location: '[City, State]',
        dates: 'May 2025 – Aug 2025',
        bullets: [
          'Developed a REST API using FastAPI and PostgreSQL that served 10,000+ daily requests with <40ms p95 latency.',
          'Implemented automated unit and integration tests with PyTest and GitHub Actions, raising code coverage to 91%.',
        ],
      },
      {
        role: 'Teaching Assistant — Data Structures & Algorithms',
        organization: '[University Computer Science Dept]',
        location: '[City, Country]',
        dates: 'Sep 2024 – May 2025',
        bullets: [
          'Conducted weekly lab sessions for 80+ students covering trees, graphs, dynamic programming, and Big-O complexity.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science in Computer Science',
        institution: '[University Name]',
        location: '[City, Country]',
        year: 'Expected May 2026',
        details: 'GPA: 3.91 / 4.00',
      },
    ],
    extraSectionTitle: 'PROJECTS',
    extraItems: [
      'Gitlytics (Python, Flask, React, PostgreSQL): Full-stack web app visualizing GitHub commit & PR velocity via OAuth.',
      'Distributed KV Store (Go, Raft): Implemented fault-tolerant key-value store with leader election and log replication.',
    ],
    usTips: [
      "Jake's Resume passes virtually every tech ATS because it uses single-column text, clear dates right-aligned, and zero graphics.",
      'Keep to 1 page and lead with Education if you are a student/new grad, or Experience if you have 2+ years.',
    ],
  },
  {
    slug: 'federal-usajobs-resume',
    title: 'USAJOBS & US Federal Government Resume',
    shortTitle: 'USAJOBS / US Federal Resume',
    category: 'Engineering & Ops',
    layoutStyle: 'executive-band',
    styleTag: 'Federal / USAJOBS',
    pageFormat: '2–3 Page Federal Format',
    atsSystems: 'USAJOBS · Monster Gov · Agency HR',
    description: 'Detailed US Federal format with hours/week, GS grade/series, supervisor details, and accomplishment blocks required by USAJOBS.',
    seoTitle: 'USAJOBS & US Federal Resume Template (.docx & PDF Free 2026)',
    seoDescription: 'Free USAJOBS federal resume template (.docx & PDF) with required hours per week, GS grade equivalents, and specialized experience blocks.',
    keywords: ['usajobs resume', 'federal resume', 'us government resume', 'usajobs resume builder'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Target Series: GS-[XXXX]-[Grade] · [Position Title] · US Citizen / Eligible',
      contactLine: '[Street Address, City, State ZIP] | [Phone] | [Email] | Availability: Full-Time',
    },
    summary:
      'Dedicated public-sector specialist with [X]+ years of experience matching GS-[XX] Specialized Experience requirements in program analysis, regulatory compliance, and stakeholder reporting.',
    skillGroups: [
      { label: 'Federal Competencies', items: 'Program Evaluation, OMB/FAR Compliance, Budget Execution, Cross-Agency Coordination' },
      { label: 'Systems', items: 'Microsoft Excel, SharePoint, SQL, Power BI, Federal Acquisition & Grants Reporting' },
    ],
    experienceHeading: 'WORK EXPERIENCE (FEDERAL FORMAT)',
    experiences: [
      {
        role: '[Job Title] — 40 Hours/Week · Grade/Salary: [GS-12 / $XX,XXX]',
        organization: '[Agency / Organization Name]',
        location: '[City, State]',
        dates: 'MM/YYYY – Present',
        bullets: [
          'Supervisor: [Name, Phone — Okay to contact: Yes/No].',
          'DUTIES: Led end-to-end program audits and policy compliance reviews across 14 regional offices.',
          'ACCOMPLISHMENTS: Reduced grant processing backlog by 34% and saved $280K in annual administrative overhead.',
        ],
      },
    ],
    education: [
      {
        degree: 'M.P.A. / B.S. in [Public Policy / Business / Engineering]',
        institution: '[University Name]',
        location: '[City, State]',
        year: 'Year',
        details: 'Credit Hours Completed: 120+ Semester Hours · GPA: 3.8 / 4.0',
      },
    ],
    extraSectionTitle: 'TRAINING & CLEARANCES',
    extraItems: [
      'Relevant Federal Training: COR Level II / Acquisition Ethics / Records Management',
      'Languages & Security: English (Native) · [Clearance Level if applicable]',
    ],
    usTips: [
      'Unlike private-sector 1-page resumes, USAJOBS HR specialists require hours/week, start/end MM/YYYY dates, and explicit matching to the announcement duties.',
      'Spell out acronyms on first use (e.g., "Contracting Officer Representative (COR)").',
    ],
  },
  {
    slug: 'data-analyst-sql-resume',
    title: 'Data Analyst & BI Specialist US Resume',
    shortTitle: 'Data Analyst (SQL / Power BI)',
    category: 'Tech & Remote',
    layoutStyle: 'modern-split',
    styleTag: 'Smart 2-Column',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · Greenhouse · Lever',
    description: 'High-demand US Data Analyst format showcasing SQL queries, Power BI/Tableau dashboards, Excel automation, and KPI impact.',
    seoTitle: 'US Data Analyst Resume Sample & Free .docx / PDF Template (2026)',
    seoDescription: 'Free 1-page US Data Analyst resume template (.docx & PDF) built around SQL, Python, Tableau, Power BI, and business metrics.',
    keywords: ['data analyst resume', 'data analyst cv', 'data analyst resume entry level', 'sql resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Data Analyst · SQL · Power BI · Tableau · Python · Excel',
      contactLine: '[City, State or Remote] | [Email] | [Phone] | linkedin.com/in/[handle] | github.com/[handle]',
    },
    summary:
      'Analytical Data Analyst with 3+ years turning messy operational datasets into executive dashboards and revenue insights. Automated weekly reporting in SQL and Power BI, saving 20+ team hours per week.',
    skillGroups: [
      { label: 'BI & Databases', items: 'SQL (PostgreSQL, BigQuery, Snowflake), Power BI (DAX), Tableau, Looker' },
      { label: 'Analysis & Code', items: 'Python (Pandas, NumPy), Advanced Excel (PivotTables, XLOOKUP, Power Query)' },
    ],
    experienceHeading: 'EXPERIENCE',
    experiences: [
      {
        role: 'Data Analyst',
        organization: '[E-Commerce / Fintech / SaaS Firm]',
        location: '[City / Remote]',
        dates: 'Feb 2023 – Present',
        bullets: [
          'Built 12 automated Power BI dashboards tracking retention, funnel drop-off, and unit economics for 40+ stakeholders.',
          'Wrote optimized BigQuery SQL pipelines over 15M+ event rows, uncovering $310K in annual ad-spend waste.',
        ],
      },
      {
        role: 'Junior Business Data Analyst',
        organization: '[Company Name]',
        location: '[City, Country]',
        dates: 'Jun 2021 – Jan 2023',
        bullets: [
          'Cleaned and reconciled multi-source CRM and ERP exports using Python (Pandas) with 99.7% data accuracy.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Statistics / Economics / Computer Science',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2021',
      },
    ],
    extraSectionTitle: 'PORTFOLIO & CERTIFICATIONS',
    extraItems: [
      'Microsoft Certified: Power BI Data Analyst Associate (PL-300)',
      'US H-1B Wage & Visa Trend Dashboard (SQL + Tableau Public): Interactive analysis of 50K+ DOL records.',
    ],
    usTips: [
      'Name exact BI tools (Power BI DAX, Tableau, Looker) and SQL dialects (Snowflake, BigQuery, T-SQL).',
      'Always tie dashboards to a decision made or hours/dollars saved.',
    ],
  },
  {
    slug: 'project-manager-pmp-resume',
    title: 'Project Manager (PMP / Agile) US Resume',
    shortTitle: 'Project Manager (PMP / Agile)',
    category: 'Business & Finance',
    layoutStyle: 'executive-band',
    styleTag: 'Executive Band',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · iCIMS · Smartsheet',
    description: 'Built for US IT, Construction, and Enterprise Project Managers — budget size, on-time delivery %, Agile/Waterfall, and PMP.',
    seoTitle: 'US Project Manager (PMP / Agile) Resume Sample (.docx & PDF Free)',
    seoDescription: 'Free 1-page US Project Manager resume template (.docx & PDF) highlighting PMP, Agile Scrum, budget ownership, and on-time delivery.',
    keywords: ['project manager resume', 'it project manager resume', 'project manager cv', 'pmp resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME], PMP, CSM',
      headline: 'Senior Project Manager · Agile & Waterfall · $5M+ Program Delivery',
      contactLine: '[City, State or Remote] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'PMP-certified Project Manager with 6+ years leading cross-functional IT and enterprise rollouts up to $6M. Delivered 95% of milestones on or ahead of schedule while cutting scope-creep overruns by 30%.',
    skillGroups: [
      { label: 'Methodologies', items: 'Agile Scrum, Kanban, Waterfall, Risk Mitigation, Stakeholder Management, RAID Logs' },
      { label: 'Tools', items: 'Jira, MS Project, Smartsheet, Asana, Confluence, Power BI, SAP' },
    ],
    experienceHeading: 'EXPERIENCE',
    experiences: [
      {
        role: 'Project Manager',
        organization: '[Enterprise Tech / Consulting Firm]',
        location: '[City, State / Remote]',
        dates: 'Jan 2022 – Present',
        bullets: [
          'Directed 18-person engineering and QA team to deliver cloud ERP migration ($4.2M budget) 3 weeks ahead of deadline.',
          'Standardized sprint ceremonies and risk registers across 4 client accounts, improving CSAT from 4.1 to 4.8/5.0.',
        ],
      },
      {
        role: 'Project Coordinator',
        organization: '[Company Name]',
        location: '[City, Country]',
        dates: 'May 2019 – Dec 2021',
        bullets: [
          'Tracked project schedules, vendor invoices, and weekly executive status decks for 9 concurrent initiatives.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Engineering / Management',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2018',
      },
    ],
    extraSectionTitle: 'CERTIFICATIONS',
    extraItems: [
      'Project Management Professional (PMP) — PMI',
      'Certified ScrumMaster (CSM) — Scrum Alliance',
    ],
    usTips: [
      'Put PMP / CSM / CAPM right next to your name in the header.',
      'Quantify team size, project budget ($), and schedule/cost variance on every role.',
    ],
  },
  {
    slug: 'chronological-us-resume',
    title: 'Reverse-Chronological US Resume (ATS Gold Standard)',
    shortTitle: 'Reverse-Chronological Standard',
    category: 'Business & Finance',
    layoutStyle: 'classic-ats',
    styleTag: 'Chronological ATS',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · Taleo · Greenhouse · Indeed',
    description: 'The #1 US recruiter-preferred chronological timeline format for steady career progression in any industry.',
    seoTitle: 'Reverse-Chronological US Resume Template (.docx & PDF Free)',
    seoDescription: 'Download the #1 recruiter-preferred reverse-chronological US resume template (.docx & PDF) for seamless ATS parsing.',
    keywords: ['chronological resume', 'reverse chronological resume', 'standard resume', 'ats friendly resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: '[Senior / Mid-Level Role] · [Industry] · [Key Strength]',
      contactLine: '[City, State] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Accomplished [Profession] with [X]+ years of progressive responsibility in [Domain]. Recognized for exceeding KPIs, mentoring junior staff, and delivering reliable operational results.',
    skillGroups: [
      { label: 'Core Skills', items: '[Skill 1], [Skill 2], [Skill 3], [Skill 4], [Skill 5], [Skill 6]' },
    ],
    experienceHeading: 'PROFESSIONAL EXPERIENCE',
    experiences: [
      {
        role: 'Senior [Role Title]',
        organization: '[Current Company]',
        location: '[City, State]',
        dates: 'Mar 2023 – Present',
        bullets: [
          'Promoted within 14 months after exceeding quarterly performance targets by 22%.',
          'Streamlined team workflow, reducing operational bottlenecks by 30%.',
        ],
      },
      {
        role: '[Mid-Level Role Title]',
        organization: '[Previous Company]',
        location: '[City, State]',
        dates: 'Jun 2020 – Feb 2023',
        bullets: [
          'Managed daily client deliverables and maintained 98% SLA compliance across 40+ accounts.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. / B.A. in [Major]',
        institution: '[University Name]',
        location: '[City, State]',
        year: '2020',
      },
    ],
    extraSectionTitle: 'CERTIFICATIONS & HONORS',
    extraItems: [
      '[Industry Certification / License]',
      'Employee of the Quarter (2024)',
    ],
    usTips: [
      'US recruiters overwhelmingly prefer reverse-chronological order over functional/skills-only resumes.',
      'Use Month Year – Month Year date formatting consistently so ATS parsers calculate tenure accurately.',
    ],
  },
  {
    slug: 'entry-level-no-experience-resume',
    title: 'Entry-Level & Student Resume (No Work Experience)',
    shortTitle: 'Student / First Job (No Experience)',
    category: 'F-1 / New Grad',
    layoutStyle: 'minimal-teal',
    styleTag: 'Student / First Job',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Handshake · Indeed · Retail & Campus HR',
    description: 'Turns coursework, volunteer roles, clubs, and academic projects into a confident 1-page US resume for first-time job seekers.',
    seoTitle: 'Resume With No Experience & Student Sample (.docx & PDF Free)',
    seoDescription: 'Free 1-page US resume template (.docx & PDF) for students, interns, and first-time applicants with no formal work experience.',
    keywords: ['resume with no experience', 'student resume', 'resume for first job', 'resume for internship'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: '[Major / High School or College Student] · Seeking [Internship / Entry-Level Role]',
      contactLine: '[City, State] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Motivated [Major] student with strong communication, Microsoft Office, and problem-solving skills demonstrated through university projects and community volunteering. Eager to contribute immediately in an entry-level or internship role.',
    skillGroups: [
      { label: 'Technical & Office', items: 'Microsoft Excel, Google Workspace, Canva, Basic Python / SQL, Social Media' },
      { label: 'Soft Skills', items: 'Customer Service, Team Leadership, Time Management, Bilingual ([Language])' },
    ],
    experienceHeading: 'PROJECTS, VOLUNTEER & CAMPUS LEADERSHIP',
    experiences: [
      {
        role: 'Event Coordinator (Volunteer)',
        organization: '[University Student Club / Community Org]',
        location: '[City, State]',
        dates: 'Sep 2024 – Present',
        bullets: [
          'Coordinated logistics and registration for 3 campus events attended by 250+ students.',
          'Managed $1,500 event budget and promoted sessions across Instagram and email.',
        ],
      },
      {
        role: 'Capstone Team Lead — [Course Project]',
        organization: '[University / College Name]',
        location: '[City, State]',
        dates: 'Jan 2025 – May 2025',
        bullets: [
          'Led a 4-student team to research and present [project topic], earning top 5% class grade.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. / Associate Degree in [Major]',
        institution: '[University / College Name]',
        location: '[City, State]',
        year: 'Expected 2026',
        details: 'GPA: 3.7 / 4.0 · Relevant Coursework: [Course 1], [Course 2]',
      },
    ],
    extraSectionTitle: 'ACHIEVEMENTS & AVAILABILITY',
    extraItems: [
      'Dean’s Honor Roll (2024, 2025)',
      'Availability: Immediate start · Flexible weekday & weekend shifts',
    ],
    usTips: [
      'Never leave Experience blank — use Course Projects, Volunteering, Tutoring, and Club Roles.',
      'Strictly 1 page with strong action verbs (Coordinated, Led, Built, Organized).',
    ],
  },
  {
    slug: 'administrative-assistant-us-resume',
    title: 'Administrative & Executive Assistant US Resume',
    shortTitle: 'Administrative / Office Assistant',
    category: 'Business & Finance',
    layoutStyle: 'photo-smart',
    styleTag: 'With Photo · Smart',
    hasPhoto: true,
    pageFormat: '1-Page US Letter',
    atsSystems: 'Workday · Indeed · Corporate HR',
    description: 'Polished US office & executive support format highlighting calendar management, CRM, travel booking, and executive comms.',
    seoTitle: 'US Administrative & Executive Assistant Resume (.docx & PDF Free)',
    seoDescription: 'Free 1-page US Administrative Assistant & Executive Assistant resume template (.docx & PDF) with calendar, CRM, and office ops metrics.',
    keywords: ['administrative assistant resume', 'executive assistant resume', 'office assistant resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Administrative & Executive Assistant · C-Suite Support · Operations',
      contactLine: '[City, State or Remote] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Organized Administrative & Executive Assistant with 4+ years supporting senior executives, managing complex multi-timezone calendars, coordinating travel, and keeping office operations running smoothly.',
    skillGroups: [
      { label: 'Executive Support', items: 'Calendar Management, Board Decks, Travel & Expense (Concur), Vendor Billing' },
      { label: 'Software', items: 'Microsoft 365 (Excel, Outlook, PowerPoint), Google Workspace, Slack, Notion, HubSpot' },
    ],
    experienceHeading: 'EXPERIENCE',
    experiences: [
      {
        role: 'Executive / Administrative Assistant',
        organization: '[Company Name]',
        location: '[City, State / Remote]',
        dates: 'Apr 2022 – Present',
        bullets: [
          'Managed calendars, inbox triage, and domestic/international travel for 3 VP-level executives.',
          'Processed monthly expense reports ($35K+/mo) and vendor invoices with 100% on-time reconciliation.',
        ],
      },
      {
        role: 'Front Desk / Office Coordinator',
        organization: '[Company Name]',
        location: '[City, Country]',
        dates: 'Jan 2020 – Mar 2022',
        bullets: [
          'Onboarded 25+ new hires, coordinated supply inventory, and cut vendor supply costs by 15%.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.A. / Associate Degree in Business Administration',
        institution: '[College / University Name]',
        location: '[City, Country]',
        year: '2019',
      },
    ],
    extraSectionTitle: 'CERTIFICATIONS',
    extraItems: [
      'Microsoft Office Specialist (MOS) — Excel & Outlook',
    ],
    usTips: [
      'Highlight number of executives supported, monthly expense volume, and software fluency (Outlook, Concur, Google Workspace).',
    ],
  },
  {
    slug: 'nursing-student-new-grad-resume',
    title: 'New Grad Nurse (BSN) & CNA / Medical Assistant Resume',
    shortTitle: 'New Grad Nurse / CNA / Med Asst',
    category: 'Healthcare & Nursing',
    layoutStyle: 'classic-ats',
    styleTag: 'Classic Clinical',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Hospital HR · Workday · Taleo',
    description: 'Built for nursing students, new BSN grads, CNAs, and Medical Assistants showcasing clinical rotations, vitals, and EPIC charting.',
    seoTitle: 'New Grad Nurse & CNA / Medical Assistant Resume (.docx & PDF Free)',
    seoDescription: 'Free 1-page US New Grad Nurse, Nursing Student, CNA, and Medical Assistant resume template (.docx & PDF) with clinical rotation hours.',
    keywords: ['new grad nurse resume', 'nursing student resume', 'cna resume', 'medical assistant resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME], BSN / CNA',
      headline: 'New Graduate Nurse / Clinical Support · BLS Certified · EPIC EHR',
      contactLine: '[City, State] | [Email] | [Phone] | NCLEX-RN: [Scheduled / Passed]',
    },
    summary:
      'Dedicated Nursing Graduate with 650+ clinical rotation hours across Medical-Surgical, Pediatrics, and ICU units. Skilled in patient vitals, medication safety, wound care, and compassionate family communication.',
    skillGroups: [
      { label: 'Clinical Skills', items: 'Vital Signs, Venipuncture, Foley Care, Medication Admin, Patient Intake, HIPAA' },
      { label: 'EHR & Certs', items: 'EPIC EHR, Cerner, AHA Basic Life Support (BLS), First Aid' },
    ],
    experienceHeading: 'CLINICAL ROTATIONS & HEALTHCARE EXPERIENCE',
    experiences: [
      {
        role: 'Senior Nursing Practicum — Medical-Surgical Unit (180 Hours)',
        organization: '[Teaching Hospital Name]',
        location: '[City, State]',
        dates: 'Jan 2026 – Apr 2026',
        bullets: [
          'Provided supervised care for 3–4 patients per shift, administering oral/IV medications and documenting assessments in EPIC.',
          'Collaborated with charge nurses and physicians during shift handoffs and discharge teaching.',
        ],
      },
      {
        role: 'Certified Nursing Assistant (CNA) / Medical Assistant',
        organization: '[Care Center / Clinic]',
        location: '[City, State]',
        dates: 'Jun 2024 – Dec 2025',
        bullets: [
          'Assisted 12+ patients daily with ADLs, mobility, vitals monitoring, and specimen collection.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bachelor of Science in Nursing (BSN)',
        institution: '[Nursing School / University]',
        location: '[City, State]',
        year: 'May 2026',
        details: 'GPA: 3.78 / 4.00 · Sigma Theta Tau Honor Society',
      },
    ],
    extraSectionTitle: 'LICENSURE & CERTIFICATIONS',
    extraItems: [
      'AHA Basic Life Support (BLS) — Active through 2028',
      'NCLEX-RN Examination: [Scheduled Date / Passed]',
    ],
    usTips: [
      'List clinical rotation units and exact hours (e.g., Med-Surg 180 hrs, ICU 120 hrs) so hospital nurse recruiters can place you fast.',
    ],
  },
  {
    slug: 'hospitality-server-h2b-resume',
    title: 'Hospitality, Server, Chef & H-2B Seasonal Worker Resume',
    shortTitle: 'Hospitality / Server / H-2B Seasonal',
    category: 'Engineering & Ops',
    layoutStyle: 'modern-split',
    styleTag: 'Smart 2-Column',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Hospitality HR · Resorts · H-2B Employers',
    description: 'Clean 1-page US resume for resort staff, servers, bartenders, chefs, and H-2B seasonal applicants.',
    seoTitle: 'US Hospitality, Server & H-2B Seasonal Resume (.docx & PDF Free)',
    seoDescription: 'Free 1-page US Hospitality, Restaurant Server, Bartender, and H-2B Seasonal Worker resume template (.docx & PDF).',
    keywords: ['server resume', 'bartender resume', 'hospitality resume', 'chef resume', 'h2b resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Hospitality Specialist / Server · Guest Service · POS Systems · ServSafe',
      contactLine: '[City, Country / State] | [Email] | [Phone] | English: Fluent | H-2B Eligible',
    },
    summary:
      'Energetic Hospitality Professional with 3+ years delivering 5-star guest service in high-volume hotels and restaurants. Skilled in Toast/Micros POS, food safety compliance, and fast-paced team coordination.',
    skillGroups: [
      { label: 'Guest Service', items: 'Table Service (100+ covers/shift), Banquets, Upselling, Conflict Resolution' },
      { label: 'Systems & Certs', items: 'Toast POS, Micros, OpenTable, ServSafe Food Handler, Cash Handling' },
    ],
    experienceHeading: 'HOSPITALITY EXPERIENCE',
    experiences: [
      {
        role: 'Lead Server / Hospitality Associate',
        organization: '[Hotel / Resort / Restaurant Name]',
        location: '[City, Country / US]',
        dates: 'Apr 2023 – Present',
        bullets: [
          'Served 80–120 guests per shift in a 200-seat dining room with 98% positive guest feedback scores.',
          'Trained 6 new staff on POS order entry, table turnover standards, and allergy safety.',
        ],
      },
      {
        role: 'Banquet & Front-of-House Staff',
        organization: '[Resort / Catering Group]',
        location: '[City, Country]',
        dates: 'May 2021 – Mar 2023',
        bullets: [
          'Supported weddings and corporate conferences for 300+ attendees with zero service delays.',
        ],
      },
    ],
    education: [
      {
        degree: 'Diploma / B.S. in Hospitality & Tourism Management',
        institution: '[Institute / University]',
        location: '[City, Country]',
        year: '2021',
      },
    ],
    extraSectionTitle: 'CERTIFICATIONS & AVAILABILITY',
    extraItems: [
      'ServSafe Food Handler · Responsible Beverage Service',
      'Availability: Full-time seasonal or year-round (Weekends, holidays & split shifts)',
    ],
    usTips: [
      'Include average covers/tables per shift, POS software (Toast, Micros, Square), and ServSafe certification.',
    ],
  },
  {
    slug: 'teacher-educator-us-resume',
    title: 'K-12 Teacher & Special Educator US Resume',
    shortTitle: 'US K-12 & Elementary Teacher',
    category: 'Education & Teaching',
    layoutStyle: 'photo-smart',
    styleTag: 'With Photo · Smart',
    hasPhoto: true,
    pageFormat: '1–2 Page US Letter',
    atsSystems: 'SchoolSpring · Frontline · District HR',
    description: 'Built for US school districts and international teachers: state licensure, IEPs, classroom differentiation, and student score growth.',
    seoTitle: 'US Teacher Resume Sample & Free .docx / PDF Template (2026)',
    seoDescription: 'Free US K-12 & Elementary Teacher resume template (.docx & PDF) highlighting state teaching license, ESL/STEM differentiation, and student outcomes.',
    keywords: ['teacher resume', 'teacher resume examples', 'elementary teacher resume', 'preschool teacher resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME], M.Ed.',
      headline: 'Certified Elementary & STEM Educator · State Licensed · ESL Endorsed',
      contactLine: '[City, State] | [Email] | [Phone] | State License #[XXXX]',
    },
    summary:
      'Passionate State-Certified Educator with 6+ years teaching diverse K–8 classrooms. Improved standardized reading and math proficiency by 18% through differentiated instruction and data-driven RTI interventions.',
    skillGroups: [
      { label: 'Instruction', items: 'Curriculum Design, IEP / 504 Accommodations, ESL/ELL Scaffolding, Project-Based Learning' },
      { label: 'EdTech', items: 'Google Classroom, Canvas, Nearpod, Seesaw, MAP Growth Analytics' },
    ],
    experienceHeading: 'TEACHING EXPERIENCE',
    experiences: [
      {
        role: 'Lead Classroom Teacher — Grade 5',
        organization: '[Public / Charter School District]',
        location: '[City, State]',
        dates: 'Aug 2022 – Present',
        bullets: [
          'Taught 26 students across ELA, Math, and Science, lifting state benchmark pass rates from 71% to 89%.',
          'Partnered with special educators to execute 7 individualized IEPs and bilingual parent conferences.',
        ],
      },
      {
        role: 'ESL & Homeroom Teacher',
        organization: '[International / Private Academy]',
        location: '[City, Country]',
        dates: 'Sep 2019 – Jun 2022',
        bullets: [
          'Designed phonics and reading fluency workshops for 110+ English learners.',
        ],
      },
    ],
    education: [
      {
        degree: 'Master of Education (M.Ed.) in Curriculum & Instruction',
        institution: '[University Name]',
        location: '[City, State]',
        year: '2021',
      },
    ],
    extraSectionTitle: 'LICENSURE & ENDORSEMENTS',
    extraItems: [
      'State Professional Educator License (Grades K–6) · ESL / TESOL Endorsement',
      'CPR & First Aid Certified',
    ],
    usTips: [
      'Put your State License status and ESL/SPED endorsements at the very top — US school districts filter on active credentials first.',
    ],
  },
  {
    slug: 'esl-higher-ed-lecturer-cv',
    title: 'ESL Instructor & University Lecturer Academic CV',
    shortTitle: 'ESL / College Lecturer (2-Page)',
    category: 'Education & Teaching',
    layoutStyle: 'academic-serif',
    styleTag: '2-Page Academic',
    pageFormat: '2-Page US Academic CV',
    atsSystems: 'HigherEdJobs · Interfolio · Chronicle',
    description: 'Two-page academic teaching CV for community college instructors, ESL lecturers, and adjunct professors.',
    seoTitle: 'US College Lecturer & ESL Teacher CV Sample (.docx & PDF Free)',
    seoDescription: 'Free 2-page US Lecturer & ESL Teacher CV template (.docx & PDF) for HigherEdJobs and Interfolio applications.',
    keywords: ['esl teacher resume', 'teacher cv', 'experienced teacher resume', 'academic cv'],
    sampleHeader: {
      name: '[YOUR FULL NAME], M.A. TESOL',
      headline: 'University Lecturer & ESL Specialist · Academic Writing · Curriculum Chair',
      contactLine: '[City, State] | [Email] | [Phone] | Portfolio / Syllabi: [Link]',
    },
    summary:
      'Higher-education lecturer with 8+ years teaching undergraduate composition, EAP, and TOEFL/IELTS prep. Authored department writing rubric adopted across 14 course sections.',
    skillGroups: [
      { label: 'Courses Taught', items: 'Academic Writing I & II, Business English, Linguistics, Research Methods' },
      { label: 'LMS & Assessment', items: 'Canvas, Blackboard, Turnitin, Rubrics, OER Course Design' },
    ],
    experienceHeading: 'ACADEMIC APPOINTMENTS',
    experiences: [
      {
        role: 'Senior ESL & Composition Lecturer',
        organization: '[University / Community College]',
        location: '[City, State / Country]',
        dates: 'Aug 2021 – Present',
        bullets: [
          'Taught 4–5 undergraduate sections per semester (120+ students) with 4.8/5.0 student course evaluations.',
          'Chaired curriculum committee revising freshman composition syllabi for AI-era academic integrity.',
        ],
      },
      {
        role: 'Writing Center Director / Instructor',
        organization: '[College Name]',
        location: '[City, Country]',
        dates: 'Sep 2018 – Jul 2021',
        bullets: [
          'Supervised 10 peer writing tutors and ran 25+ thesis/dissertation workshops annually.',
        ],
      },
      {
        role: 'Graduate Teaching Fellow',
        organization: '[University Dept of English]',
        location: '[City, Country]',
        dates: 'Aug 2016 – May 2018',
        bullets: [
          'Instructed introductory rhetoric and composition for first-year international undergraduates.',
        ],
      },
    ],
    education: [
      {
        degree: 'M.A. in TESOL / Applied Linguistics',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2018',
      },
    ],
    extraSectionTitle: 'CONFERENCE PRESENTATIONS & SERVICE',
    extraItems: [
      'TESOL International Convention Presenter (2024): "Scaffolded Peer Review for Multilingual Writers."',
      'Peer Reviewer, Journal of Second Language Writing (2022–Present).',
    ],
    usTips: [
      'List exact course titles taught, student evaluation averages, and committee service.',
    ],
  },
  {
    slug: 'senior-executive-2page-resume',
    title: 'Senior Executive & VP Career Resume (2-Page Luxury Gold)',
    shortTitle: 'Senior Executive / VP (2-Page Gold)',
    category: 'Executive & 2-Page Senior',
    layoutStyle: 'editorial-gold',
    styleTag: 'Editorial Gold · 2-Pg',
    pageFormat: '2-Page US Executive',
    atsSystems: 'Executive Search · Korn Ferry · Spencer Stuart',
    description: 'Distinguished 2-page editorial luxury layout built for seasoned professionals with 10–20+ years of leadership, board impact, and multi-million P&L.',
    seoTitle: '2-Page Senior Executive & VP US Resume Sample (.docx & PDF Free)',
    seoDescription: 'Free 2-page Senior Executive & VP US resume template (.docx & PDF) with editorial gold styling, 15+ year career progression, and P&L metrics.',
    keywords: ['executive resume', '2 page resume', 'two page resume', 'director resume', 'ceo resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Vice President of Strategy & Commercial Operations · $120M P&L · M&A',
      contactLine: '[New York, NY / Remote] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Seasoned Executive Leader with 16+ years scaling B2B enterprises from $35M to $140M ARR across North America and EMEA. Trusted board advisor skilled in turnaround execution, post-merger integration, and global team leadership (180+ staff).',
    skillGroups: [
      { label: 'Executive Mandate', items: 'P&L Expansion, M&A Due Diligence, Board Governance, Go-to-Market Transformation' },
      { label: 'Operational Depth', items: 'Enterprise SaaS, Multi-Region Scaling, Capital Allocation, Executive Talent' },
    ],
    experienceHeading: 'EXECUTIVE LEADERSHIP HISTORY',
    experiences: [
      {
        role: 'Vice President, Global Operations & Strategy',
        organization: '[Fortune 500 / Growth-Equity Portfolio Co.]',
        location: 'New York, NY',
        dates: 'Jan 2021 – Present',
        bullets: [
          'Owned $120M P&L and 180-person organization across 5 hubs, expanding EBITDA margin from 14% to 24% in 3 years.',
          'Led operational integration of 2 strategic acquisitions ($48M combined deal value) ahead of synergy targets.',
        ],
      },
      {
        role: 'Senior Director, Commercial Operations',
        organization: '[Enterprise Corporation]',
        location: 'Chicago, IL',
        dates: 'Apr 2016 – Dec 2020',
        bullets: [
          'Scaled enterprise account retention from 84% to 95% and launched automated forecasting across 90 sales reps.',
        ],
      },
      {
        role: 'Regional Operations Manager',
        organization: '[Global Consultancy / Firm]',
        location: 'Boston, MA',
        dates: 'Jun 2011 – Mar 2016',
        bullets: [
          'Directed multi-site client engagements ($15M+ portfolio) and built regional PMO governance from scratch.',
        ],
      },
    ],
    education: [
      {
        degree: 'Executive MBA (EMBA)',
        institution: '[Top Business School]',
        location: 'United States',
        year: '2015',
      },
      {
        degree: 'B.S. in Economics & Management',
        institution: '[University Name]',
        location: 'United States',
        year: '2009',
      },
    ],
    extraSectionTitle: 'BOARD ROLES & KEYNOTE SPEAKING',
    extraItems: [
      'Advisory Board Member, [Tech/Industry Council] (2022–Present)',
      'Featured Panelist, Gartner Supply Chain & Ops Executive Forum (2024)',
    ],
    usTips: [
      'For 10–20+ years of experience, a clean 2-page US resume is standard — Page 1 covers Summary + last 8 years; Page 2 covers earlier roles, education, and boards.',
    ],
  },
  {
    slug: 'cfo-vp-finance-2page-resume',
    title: 'CFO, Controller & Senior Finance Leader (2-Page Dark Sidebar)',
    shortTitle: 'CFO / Controller (2-Page Dark)',
    category: 'Executive & 2-Page Senior',
    layoutStyle: 'dark-sidebar',
    styleTag: 'Dark Sidebar · 2-Pg',
    pageFormat: '2-Page US Executive',
    atsSystems: 'Executive Search · Workday · Big 4',
    description: 'High-contrast dark charcoal sidebar with crisp white career history — built for CFOs, Controllers, and Senior Finance VPs.',
    seoTitle: '2-Page CFO & Senior Finance Executive Resume (.docx & PDF Free)',
    seoDescription: 'Free 2-page CFO, VP Finance & Controller US resume template (.docx & PDF) with sleek dark sidebar, fundraising, and SOX compliance metrics.',
    keywords: ['cfo resume', 'finance manager resume', 'senior accountant resume', '2 page resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME], CPA, MBA',
      headline: 'Chief Financial Officer / VP of Finance · Capital Markets · GAAP · ERP',
      contactLine: '[City, State] | [Email] | [Phone] | Active CPA License | linkedin.com/in/[handle]',
    },
    summary:
      'CPA and Finance Executive with 14+ years leading corporate finance, Series B/C fundraising ($85M raised), SEC/GAAP reporting, and NetSuite/SAP transformations for high-growth and mid-market firms.',
    skillGroups: [
      { label: 'Core Finance', items: 'FP&A, US GAAP / IFRS, Audit Readiness, Debt & Equity Raise, Treasury, M&A' },
      { label: 'Systems', items: 'NetSuite, SAP S/4HANA, Anaplan, Adaptive Insights, SQL, Power BI' },
    ],
    experienceHeading: 'FINANCE LEADERSHIP',
    experiences: [
      {
        role: 'VP of Finance / Acting CFO',
        organization: '[Mid-Market SaaS / Manufacturing Co.]',
        location: 'Austin, TX',
        dates: 'Mar 2021 – Present',
        bullets: [
          'Led $45M Series C equity + $20M venture debt round and managed board/investor reporting packages.',
          'Cut month-end close from 14 business days to 5 days via NetSuite automation and intercompany controls.',
        ],
      },
      {
        role: 'Corporate Controller',
        organization: '[Enterprise Group]',
        location: 'Dallas, TX',
        dates: 'Feb 2017 – Feb 2021',
        bullets: [
          'Managed 18-person accounting & tax team through 4 consecutive clean Big 4 financial audits.',
        ],
      },
      {
        role: 'Senior Audit Manager',
        organization: '[Big 4 Accounting Firm]',
        location: 'New York, NY',
        dates: 'Sep 2012 – Jan 2017',
        bullets: [
          'Directed SOX 404 internal controls and SEC 10-K/10-Q reviews for Fortune 1000 clients.',
        ],
      },
    ],
    education: [
      {
        degree: 'M.S. in Accountancy & MBA',
        institution: '[University Name]',
        location: 'United States',
        year: '2012',
      },
    ],
    extraSectionTitle: 'LICENSES & DEAL HIGHLIGHTS',
    extraItems: [
      'Certified Public Accountant (CPA) — Active State License',
      'Led financial diligence for 3 cross-border M&A transactions ($110M+ enterprise value).',
    ],
    usTips: [
      'Include fundraising totals, audit track record (clean Big 4 audits), and close-cycle speedups.',
    ],
  },
  {
    slug: 'graphic-designer-artistic-resume',
    title: 'Graphic Designer & Creative Director (Artistic Studio)',
    shortTitle: 'Graphic Designer (Artistic Studio)',
    category: 'Creative & Photo',
    layoutStyle: 'artistic-coral',
    styleTag: 'Artistic Studio',
    hasPhoto: true,
    pageFormat: '1-Page US Letter',
    atsSystems: 'Creative Studios · Agencies · Dribbble',
    description: 'Expressive studio-styled layout with warm coral accents, skill chips, and optional headshot — built for Graphic Designers, Brand Leads & Video Editors.',
    seoTitle: 'Graphic Designer & Creative US Resume Sample (.docx & PDF Free)',
    seoDescription: 'Free artistic US Graphic Designer & Creative Director resume template (.docx & PDF) with portfolio highlights and brand campaign metrics.',
    keywords: ['graphic designer resume', 'creative resume', 'creative director resume', 'art director resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Senior Graphic & Brand Designer · Visual Identity · Motion · Packaging',
      contactLine: '[Los Angeles / Remote] | [Email] | Behance / Portfolio: [Link] | Instagram: [@handle]',
    },
    summary:
      'Visual Storyteller and Brand Designer with 5+ years shaping memorable identities, packaging, and digital campaigns for DTC and tech brands. Delivered creative assets driving 42% higher ad click-through rates.',
    skillGroups: [
      { label: 'Creative Suite', items: 'Illustrator, Photoshop, InDesign, After Effects, Figma, Premiere Pro' },
      { label: 'Specialties', items: 'Brand Identity, Typography, Packaging, Motion Graphics, Print Production' },
    ],
    experienceHeading: 'CREATIVE EXPERIENCE',
    experiences: [
      {
        role: 'Lead Brand & Graphic Designer',
        organization: '[Creative Agency / DTC Brand]',
        location: 'Remote (US)',
        dates: 'May 2022 – Present',
        bullets: [
          'Rebranded flagship packaging and social ad library across 18 SKUs, lifting retail sell-through by 34%.',
          'Art-directed quarterly photo and motion shoots while managing 3 freelance illustrators.',
        ],
      },
      {
        role: 'Visual Designer',
        organization: '[Studio Name]',
        location: '[City, Country]',
        dates: 'Jul 2020 – Apr 2022',
        bullets: [
          'Designed pitch decks, editorial layouts, and campaign visuals for 20+ startup launches.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.F.A. in Graphic Design & Visual Communication',
        institution: '[Art / Design School]',
        location: '[City, Country]',
        year: '2020',
      },
    ],
    extraSectionTitle: 'AWARDS & EXHIBITIONS',
    extraItems: [
      'Awwwards / Behance Featured Brand Identity (2024)',
      'Adobe Creative Jam Finalist',
    ],
    usTips: [
      'Creative agencies love personality and clean typography — pair this studio layout with a strong Behance/web portfolio link.',
    ],
  },
  {
    slug: 'architect-urban-designer-portfolio-cv',
    title: 'Architect & Interior Designer (2-Page Editorial Portfolio CV)',
    shortTitle: 'Architect / Interior Designer (2-Pg)',
    category: 'Creative & Photo',
    layoutStyle: 'editorial-gold',
    styleTag: 'Editorial Gold · 2-Pg',
    pageFormat: '2-Page Portfolio CV',
    atsSystems: 'Architecture Firms · AIA · Gensler / HOK',
    description: 'Sophisticated 2-page architectural CV highlighting BIM/Revit, LEED credentials, built square footage, and project phases (SD–CA).',
    seoTitle: 'US Architect & Interior Designer CV Sample (.docx & PDF Free)',
    seoDescription: 'Free 2-page US Architect & Interior Designer portfolio CV template (.docx & PDF) with AIA/LEED credentials and project phases.',
    keywords: ['architecture resume', 'interior designer resume', 'architecture cv', 'project architect resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME], AIA, LEED AP',
      headline: 'Project Architect & Urban Designer · Revit BIM · Commercial & Mixed-Use',
      contactLine: '[City, State] | [Email] | [Phone] | Portfolio PDF: [Link]',
    },
    summary:
      'Licensed Architect with 8+ years leading schematic design, construction documents, and CA for 1.2M+ sq. ft. of commercial, civic, and mixed-use developments in the US and abroad.',
    skillGroups: [
      { label: 'BIM & 3D', items: 'Autodesk Revit, Rhino 3D, Grasshopper, AutoCAD, V-Ray, Enscape, Adobe CC' },
      { label: 'Practice', items: 'SD / DD / CD / CA Phases, IBC / ADA Code Compliance, LEED BD+C, Spec Writing' },
    ],
    experienceHeading: 'ARCHITECTURAL PRACTICE',
    experiences: [
      {
        role: 'Project Architect',
        organization: '[Architecture & Design Practice]',
        location: '[City, State]',
        dates: 'Mar 2021 – Present',
        bullets: [
          'Led 6-person Revit BIM team delivering $42M mixed-use residential tower from DD through Construction Admin.',
          'Coordinated structural, MEP, and facade consultants to achieve LEED Gold certification.',
        ],
      },
      {
        role: 'Architectural Designer',
        organization: '[Design Studio]',
        location: '[City, Country]',
        dates: 'Jun 2017 – Feb 2021',
        bullets: [
          'Produced competition boards, 3D massing studies, and permit sets for 8 civic and hospitality projects.',
        ],
      },
    ],
    education: [
      {
        degree: 'Master of Architecture (M.Arch)',
        institution: '[University School of Architecture]',
        location: '[City, Country]',
        year: '2017',
      },
    ],
    extraSectionTitle: 'LICENSURE & SELECTED BUILT WORKS',
    extraItems: [
      'Registered Architect (NCARB / State License) · LEED AP BD+C',
      'Harborview Innovation Hub (320,000 sq. ft., Completed 2024) — Lead Design Architect',
    ],
    usTips: [
      'Always state project square footage, dollar budget, and exact AIA phases owned (SD, DD, CD, CA).',
    ],
  },
  {
    slug: 'nurse-practitioner-physician-2page',
    title: 'Nurse Practitioner (NP), Travel RN & Physician (2-Page Senior Clinical)',
    shortTitle: 'NP / Travel RN / Physician (2-Page)',
    category: 'Healthcare & Nursing',
    layoutStyle: 'timeline-pro',
    styleTag: '2-Page Clinical Timeline',
    pageFormat: '2-Page US Clinical CV',
    atsSystems: 'Hospital Credentialing · Locum · Workday',
    description: 'Comprehensive 2-page senior clinical timeline for Nurse Practitioners (NP), Travel RNs, and Physicians with hospital privileges and DEA/NPI.',
    seoTitle: '2-Page Nurse Practitioner, Travel RN & Physician CV (.docx & PDF)',
    seoDescription: 'Free 2-page US Nurse Practitioner (NP), Travel Nurse, and Physician CV template (.docx & PDF) with hospital rotations and board certs.',
    keywords: ['nurse practitioner resume', 'travel nurse resume', 'resume for doctors', 'medical cv'],
    sampleHeader: {
      name: '[YOUR FULL NAME], MSN, APRN, FNP-C',
      headline: 'Family Nurse Practitioner / Senior Travel RN · Primary & Acute Care',
      contactLine: '[City, State] | [Email] | [Phone] | NPI #[XXXX] | Compact RN License',
    },
    summary:
      'Board-Certified Family Nurse Practitioner and former ICU RN with 10+ years of clinical excellence across outpatient clinics, emergency departments, and multi-state hospital systems.',
    skillGroups: [
      { label: 'Clinical Scope', items: 'Differential Diagnosis, Chronic Disease Mgmt, Suturing, Telemetry, Prescriptive Authority' },
      { label: 'Credentials & EHR', items: 'AANP FNP-C, DEA Active, Compact RN, EPIC, Cerner, Athenahealth' },
    ],
    experienceHeading: 'CLINICAL & HOSPITAL TIMELINE',
    experiences: [
      {
        role: 'Nurse Practitioner (FNP-C) — Urgent & Primary Care',
        organization: '[Regional Medical Group]',
        location: '[City, State]',
        dates: 'Jan 2022 – Present',
        bullets: [
          'Managed independent panel of 20–24 acute and chronic care patients daily with 97% patient satisfaction scores.',
          'Interpreted labs, imaging, and EKGs while collaborating with specialists on complex referrals.',
        ],
      },
      {
        role: 'Travel ICU / ER Registered Nurse (Multi-State)',
        organization: '[Level I Trauma Centers — TX, CA, NY]',
        location: 'United States',
        dates: 'Mar 2019 – Dec 2021',
        bullets: [
          'Completed 5 consecutive 13-week critical care assignments across 3 Level I trauma hospitals.',
        ],
      },
      {
        role: 'Staff Registered Nurse — Cardiovascular ICU',
        organization: '[University Medical Center]',
        location: '[City, State]',
        dates: 'Jun 2016 – Feb 2019',
        bullets: [
          'Precepted 8 new-grad RNs on hemodynamic monitoring and post-open-heart recovery.',
        ],
      },
    ],
    education: [
      {
        degree: 'Master of Science in Nursing (MSN — Family Nurse Practitioner)',
        institution: '[University School of Nursing]',
        location: 'United States',
        year: '2021',
      },
      {
        degree: 'Bachelor of Science in Nursing (BSN)',
        institution: '[University Name]',
        location: 'United States',
        year: '2016',
      },
    ],
    extraSectionTitle: 'BOARD CERTIFICATIONS & LICENSES',
    extraItems: [
      'AANP Family Nurse Practitioner (FNP-C) · Active DEA & State Prescriptive Authority',
      'Compact Multi-State RN License · ACLS, BLS, PALS, NIHSS',
    ],
    usTips: [
      'Senior clinicians and travel nurses need 2 pages to list every hospital facility, bed count, trauma level, and multi-state license cleanly.',
    ],
  },
  {
    slug: 'legal-counsel-hr-director-2page',
    title: 'Corporate Legal Counsel & HR Director (2-Page Dark Sidebar)',
    shortTitle: 'Legal Counsel / HR Director (2-Pg)',
    category: 'Legal, HR & Medical',
    layoutStyle: 'dark-sidebar',
    styleTag: 'Dark Sidebar · 2-Pg',
    pageFormat: '2-Page US Executive',
    atsSystems: 'Workday · Greenhouse · Legal Search',
    description: 'Authoritative 2-page US format for Attorneys, Paralegals, HR Directors, and People Ops leaders handling contracts, visas, and compliance.',
    seoTitle: 'US Legal Counsel, Paralegal & HR Director Resume (.docx & PDF)',
    seoDescription: 'Free 2-page US Corporate Legal Counsel & HR Director resume template (.docx & PDF) with employment law, SHRM-SCP, and contract metrics.',
    keywords: ['legal resume', 'hr manager resume', 'legal assistant resume', 'human resources resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME], J.D. / SHRM-SCP',
      headline: 'Senior HR & Legal Compliance Lead · Employment Law · Global Mobility',
      contactLine: '[City, State] | [Email] | [Phone] | Bar Admission / SHRM-SCP',
    },
    summary:
      'Strategic Legal & People Operations Leader with 9+ years advising executives on US employment law, commercial SaaS contracts, H-1B/PERM immigration compliance, and multi-state HR scaling.',
    skillGroups: [
      { label: 'Legal & Compliance', items: 'MSA / SaaS Redlining, EEOC / FLSA / FMLA, H-1B & PERM Mobility, GDPR/CCPA' },
      { label: 'HR & Systems', items: 'Workday, Rippling, Greenhouse, Total Rewards, Employee Relations' },
    ],
    experienceHeading: 'LEGAL & HR LEADERSHIP',
    experiences: [
      {
        role: 'Director of People Operations & Compliance',
        organization: '[Global Tech Employer (400+ Staff)]',
        location: 'San Francisco, CA / Remote',
        dates: 'Feb 2022 – Present',
        bullets: [
          'Reduced outside counsel spend by $260K/year by standardizing SaaS MSAs, NDAs, and multi-state offer templates.',
          'Partnered with immigration counsel to manage 45+ H-1B, O-1, and EB-2 PERM sponsorship cases with 100% audit readiness.',
        ],
      },
      {
        role: 'HR Business Partner / Employment Specialist',
        organization: '[Enterprise Firm]',
        location: 'New York, NY',
        dates: 'May 2018 – Jan 2022',
        bullets: [
          'Led performance calibration, compensation bands, and policy handbooks across 3 US offices.',
        ],
      },
    ],
    education: [
      {
        degree: 'Juris Doctor (J.D.) / M.S. in Human Resource Management',
        institution: '[University Name]',
        location: 'United States',
        year: '2017',
      },
    ],
    extraSectionTitle: 'ADMISSIONS & CREDENTIALS',
    extraItems: [
      'SHRM Senior Certified Professional (SHRM-SCP) · State Bar Member',
    ],
    usTips: [
      'Highlight dollar savings on outside counsel, headcount supported, and exact US compliance statutes (FLSA, FMLA, ERISA, PERM).',
    ],
  },
  {
    slug: 'sales-manager-account-exec-resume',
    title: 'B2B Account Executive & Sales Manager (Artistic Quota Format)',
    shortTitle: 'Account Executive / Sales Manager',
    category: 'Sales & Customer Service',
    layoutStyle: 'artistic-coral',
    styleTag: 'Quota Impact · Bold',
    hasPhoto: true,
    pageFormat: '1–2 Page US Letter',
    atsSystems: 'Salesforce · HubSpot · Gong · Lever',
    description: 'High-energy US sales format putting quota attainment (138% YoY), ARR closed, and enterprise deal sizes front and center.',
    seoTitle: 'US Account Executive & Sales Manager Resume (.docx & PDF Free)',
    seoDescription: 'Free US B2B Account Executive & Sales Manager resume template (.docx & PDF) built around quota attainment, ARR, and President’s Club metrics.',
    keywords: ['sales manager resume', 'sales resume', 'sales executive resume', 'business development resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Enterprise Account Executive · B2B SaaS · 138% Avg Quota Attainment',
      contactLine: '[City, State or Remote] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Top-performing B2B Account Executive with 5+ years closing $50K–$350K ACV enterprise SaaS contracts. 3x President’s Club winner with $4.8M cumulative net-new ARR closed.',
    skillGroups: [
      { label: 'Sales Methodology', items: 'MEDDPICC, Challenger Sale, C-Suite Negotiation, Full-Cycle Outbound' },
      { label: 'Revenue Stack', items: 'Salesforce, HubSpot, Gong, Outreach, LinkedIn Sales Navigator, Clari' },
    ],
    experienceHeading: 'REVENUE & SALES EXPERIENCE',
    experiences: [
      {
        role: 'Enterprise Account Executive',
        organization: '[B2B SaaS Company]',
        location: 'Remote (US)',
        dates: 'Mar 2022 – Present',
        bullets: [
          'Achieved 142% of $1.4M annual quota in FY2025 ($1.99M closed-won ARR) across Fortune 1000 logos.',
          'Shortened enterprise sales cycle from 110 days to 74 days via multi-threaded executive POCs.',
        ],
      },
      {
        role: 'Mid-Market Account Executive',
        organization: '[Tech Platform]',
        location: 'Austin, TX',
        dates: 'Jan 2020 – Feb 2022',
        bullets: [
          'Ranked #2 out of 28 reps nationwide with 129% quota attainment and 94% logo retention.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Business / Communications',
        institution: '[University Name]',
        location: 'United States',
        year: '2019',
      },
    ],
    extraSectionTitle: 'AWARDS & CLUBS',
    extraItems: [
      'President’s Club Winner (2023, 2024, 2025)',
      'MEDDPICC Certified Enterprise Seller',
    ],
    usTips: [
      'US sales directors scan for numbers in the first 5 seconds: quota %, ACV size, total ARR closed, and President’s Club.',
    ],
  },
  {
    slug: 'customer-success-service-resume',
    title: 'Customer Success & Support Specialist US Resume',
    shortTitle: 'Customer Success / Support Lead',
    category: 'Sales & Customer Service',
    layoutStyle: 'timeline-pro',
    styleTag: 'Timeline · Clean',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Zendesk · Gainsight · Intercom · Indeed',
    description: 'Clean timeline format for US Customer Success Managers, Support Leads, and Remote CX Specialists focusing on NRR, CSAT, and ticket resolution.',
    seoTitle: 'US Customer Success & Support Resume Sample (.docx & PDF Free)',
    seoDescription: 'Free 1-page US Customer Success Manager & Customer Service resume template (.docx & PDF) with CSAT, NPS, and retention metrics.',
    keywords: ['customer service resume', 'customer success manager resume', 'call center resume', 'support resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Customer Success Manager · 96% Retention · SaaS Onboarding · Zendesk',
      contactLine: '[City, State or Remote] | [Email] | [Phone] | linkedin.com/in/[handle]',
    },
    summary:
      'Empathetic Customer Success & Support Specialist with 4+ years managing $3.5M book of B2B SaaS accounts. Maintained 98% CSAT and 114% net revenue retention through proactive QBRs and onboarding.',
    skillGroups: [
      { label: 'CX & Retention', items: 'Onboarding, QBRs, Churn Mitigation, Escalation Handling, Knowledge Base' },
      { label: 'Platforms', items: 'Gainsight, Zendesk, Intercom, Salesforce, Jira, Loom' },
    ],
    experienceHeading: 'CUSTOMER EXPERIENCE TIMELINE',
    experiences: [
      {
        role: 'Customer Success Manager',
        organization: '[US SaaS Company]',
        location: 'Remote (US EST)',
        dates: 'Apr 2023 – Present',
        bullets: [
          'Managed 55 mid-market accounts ($3.5M ARR), achieving 96% gross retention and $420K expansion upsells.',
          'Built self-serve Loom onboarding academy that cut Tier-1 support tickets by 31%.',
        ],
      },
      {
        role: 'Senior Customer Support Specialist',
        organization: '[Tech Support Hub]',
        location: '[City, Country]',
        dates: 'Feb 2021 – Mar 2023',
        bullets: [
          'Resolved 60+ daily Zendesk & live-chat tickets with a 98.4% CSAT rating and <12-minute first response.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.A. in Communications / Business',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2020',
      },
    ],
    extraSectionTitle: 'RECOGNITION',
    extraItems: [
      'Top CSAT Performer (4 Consecutive Quarters)',
    ],
    usTips: [
      'Quantify CSAT %, NPS, ticket SLA, and book-of-business ARR managed.',
    ],
  },
  {
    slug: 'h2a-agricultural-farm-worker-resume',
    title: 'H-2A Agricultural, Orchard & Farm Worker Resume',
    shortTitle: 'H-2A Agricultural & Farm Worker',
    category: 'Engineering & Ops',
    layoutStyle: 'classic-ats',
    styleTag: 'H-2A Seasonal · ATS',
    pageFormat: '1-Page US Letter',
    atsSystems: 'SeasonalConnect · DOL H-2A · Employer Direct',
    description: 'Clear, practical 1-page resume for H-2A seasonal farm, orchard, greenhouse, and livestock workers applying to certified US agricultural employers.',
    seoTitle: 'H-2A Agricultural & Farm Worker US Resume Sample (.docx & PDF Free)',
    seoDescription: 'Free 1-page H-2A seasonal agricultural & farm worker resume template (.docx & PDF) highlighting harvest productivity, tractor operation, and physical readiness.',
    keywords: ['h2a farm worker resume', 'agricultural worker cv usa', 'seasonal harvest resume', 'h2a visa resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Seasonal Agricultural & Orchard Harvest Specialist · H-2A Eligible',
      contactLine: '[City, Country] | [Email] | [Phone / WhatsApp] | Available: Full Season',
    },
    summary:
      'Dependable, physically fit agricultural worker with 5+ seasons of commercial orchard harvesting, greenhouse irrigation, and tractor operation. Proven ability to meet daily crate quotas in fast-paced outdoor conditions while following strict USDA food safety and GAP standards.',
    skillGroups: [
      { label: 'Field & Harvest', items: 'Tree Fruit & Berry Picking, Pruning, Thinning, Greenhouse Care, Grading & Packing' },
      { label: 'Equipment & Safety', items: 'Tractor Operation, Drip Irrigation, Hand Tools, GAP Food Safety, Heavy Lifting (50+ lbs)' },
    ],
    experienceHeading: 'AGRICULTURAL WORK HISTORY',
    experiences: [
      {
        role: 'Lead Orchard & Harvest Worker',
        organization: '[Commercial Fruit Farm / Cooperative]',
        location: '[Region, Country]',
        dates: 'Mar 2023 – Present',
        bullets: [
          'Harvested 120+ bushels of apples and stone fruit daily with <2% bruising rate across 10-hour outdoor shifts.',
          'Operated utility tractors and flatbed trailers to transport filled bins safely from orchard rows to cold storage.',
        ],
      },
      {
        role: 'Greenhouse & Irrigation Hand',
        organization: '[Agro Produce Enterprise]',
        location: '[Region, Country]',
        dates: 'Feb 2021 – Feb 2023',
        bullets: [
          'Maintained drip irrigation lines, seedling trays, and pest-scouting logs across 12 acres of vegetable crops.',
        ],
      },
    ],
    education: [
      {
        degree: 'Secondary School / Vocational Agriculture Certificate',
        institution: '[School / Training Center]',
        location: '[City, Country]',
        year: '2020',
      },
    ],
    extraSectionTitle: 'READINESS & AVAILABILITY',
    extraItems: [
      'Valid Passport · Clean Background · Available for 6–10 Month H-2A Contracts',
      'Comfortable with Outdoor Heat/Cold, Ladders (12–16 ft), and Early Morning Shifts',
    ],
    usTips: [
      'Keep it 1 page with concrete daily output (crates/bushels/acres) and list exact season availability.',
      'Highlight tractor/forklift skills and clean safety record—US H-2A employers prioritize reliability.',
    ],
  },
  {
    slug: 'skilled-trades-electrician-welder-h2b',
    title: 'Master Electrician, Welder & Construction Trades (H-2B) Resume',
    shortTitle: 'Electrician / Welder / Trades (H-2B)',
    category: 'Engineering & Ops',
    layoutStyle: 'minimal-teal',
    styleTag: 'Skilled Trades · H-2B',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Indeed · ConstructionJobs · H-2B Contractors',
    description: 'High-clarity trades resume for electricians, MIG/TIG welders, scaffolders, and site technicians targeting US H-2B contractors and industrial employers.',
    seoTitle: 'Electrician, Welder & Skilled Trades US Resume Sample (.docx & PDF)',
    seoDescription: 'Free 1-page US skilled trades resume (.docx & PDF) for electricians, welders, riggers, and construction technicians with OSHA & blueprint skills.',
    keywords: ['electrician resume usa', 'welder resume sample', 'h2b construction resume', 'scaffolding rigger cv'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Industrial Electrician & Certified Welder · Blueprint Reading · OSHA Safety',
      contactLine: '[City, Country] | [Email] | [Phone] | Valid Passport & Trade License',
    },
    summary:
      'Hands-on Industrial Electrician and Structural Welder with 6+ years executing commercial wiring, 3-phase panel installations, and MIG/TIG/Stick welding on large construction sites. Zero lost-time safety incidents across 40+ completed projects.',
    skillGroups: [
      { label: 'Core Trades', items: '3-Phase Wiring, Conduit Bending, MIG/TIG/SMAW Welding, Scaffolding, Rigging' },
      { label: 'Codes & Tools', items: 'NEC Standards, Blueprint & Schematic Reading, Multimeters, PPE & Lockout/Tagout' },
    ],
    experienceHeading: 'TRADE & SITE EXPERIENCE',
    experiences: [
      {
        role: 'Senior Site Electrician & Panel Technician',
        organization: '[Industrial Contracting Co.]',
        location: '[City, Country]',
        dates: 'Jan 2022 – Present',
        bullets: [
          'Installed and tested 480V distribution panels, EMT conduits, and motor controls for 14 commercial facilities.',
          'Troubleshot PLC and breaker faults using digital multimeters, cutting site downtime by 30%.',
        ],
      },
      {
        role: 'Structural Welder & Rigger',
        organization: '[Steel Fabrication & Erection Ltd.]',
        location: '[City, Country]',
        dates: 'May 2019 – Dec 2021',
        bullets: [
          'Completed 6G pipe and structural steel welds passing 99% ultrasonic/radiographic inspection.',
        ],
      },
    ],
    education: [
      {
        degree: 'Diploma in Electrical / Welding Engineering Technology',
        institution: '[Technical Institute]',
        location: '[City, Country]',
        year: '2019',
      },
    ],
    extraSectionTitle: 'TRADE LICENSES & SAFETY',
    extraItems: [
      'Certified Industrial Electrician / 6G Welder Qualification',
      'OSHA 30-Hour Construction Safety Training (or Equivalent Site Safety Card)',
    ],
    usTips: [
      'Lead with voltage levels, weld processes (MIG/TIG/6G), and safety record (zero LTI).',
      'Convert metric measurements if needed and highlight blueprint reading and Lockout/Tagout compliance.',
    ],
  },
  {
    slug: 'cdl-truck-driver-heavy-equipment-resume',
    title: 'CDL-A Truck Driver & Heavy Equipment Operator Resume',
    shortTitle: 'CDL Driver / Heavy Equipment',
    category: 'Engineering & Ops',
    layoutStyle: 'executive-band',
    styleTag: 'Logistics & Fleet',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Tenstreet · DriverPulse · Indeed · Fleet ATS',
    description: 'Dedicated 1-page resume for commercial truck drivers, heavy equipment operators (excavator, crane, loader), and fleet logistics specialists.',
    seoTitle: 'CDL Truck Driver & Heavy Equipment Operator Resume (.docx & PDF)',
    seoDescription: 'Free 1-page US CDL-A truck driver & heavy equipment operator resume template (.docx & PDF) with clean MVR, DOT compliance, and mileage metrics.',
    keywords: ['cdl truck driver resume', 'heavy equipment operator cv', 'excavator operator resume', 'us logistics driver resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Commercial Class-A Driver & Heavy Equipment Operator · Clean Safety Record',
      contactLine: '[City, Country] | [Email] | [Phone] | Clean Driving Record · 500K+ Miles',
    },
    summary:
      'Safety-first Commercial Driver and Heavy Equipment Operator with 7+ years operating 18-wheeler tractor-trailers, excavators, and wheel loaders. Maintained 100% on-time freight delivery and zero preventable accidents across 550,000+ logged miles.',
    skillGroups: [
      { label: 'Vehicles & Machinery', items: 'Semi-Truck (Dry Van / Flatbed), Excavator, Bulldozer, Wheel Loader, Forklift' },
      { label: 'Compliance & Logs', items: 'Pre/Post-Trip Inspections, ELD Logs, Load Securement, Hazmat / Air Brakes' },
    ],
    experienceHeading: 'DRIVING & EQUIPMENT EXPERIENCE',
    experiences: [
      {
        role: 'Long-Haul Commercial Truck Driver',
        organization: '[National Freight & Logistics]',
        location: '[Region, Country]',
        dates: 'Jun 2021 – Present',
        bullets: [
          'Delivered 320+ cross-region flatbed and dry-van loads with a 99.6% on-time arrival rate and zero cargo claims.',
          'Executed daily pre-trip/post-trip DOT-style mechanical inspections and maintained error-free electronic logs.',
        ],
      },
      {
        role: 'Heavy Equipment & Excavator Operator',
        organization: '[Civil Earthworks Corp.]',
        location: '[City, Country]',
        dates: 'Mar 2018 – May 2021',
        bullets: [
          'Operated CAT 320 excavators and D6 bulldozers for trenching, grading, and site preparation on highway projects.',
        ],
      },
    ],
    education: [
      {
        degree: 'Commercial Driving & Heavy Machinery Certification',
        institution: '[Approved Transport Academy]',
        location: '[City, Country]',
        year: '2018',
      },
    ],
    extraSectionTitle: 'ENDORSEMENTS & RECORD',
    extraItems: [
      'Clean Motor Vehicle Record (MVR) · Zero Moving Violations in 7 Years',
      'Air Brakes, Tanker & Forklift Certified · Valid Passport',
    ],
    usTips: [
      'State total accident-free miles, trailer/machine types (CAT, flatbed, reefer), and clean MVR upfront.',
    ],
  },
  {
    slug: 'ai-data-annotator-prompt-evaluator-resume',
    title: 'AI Prompt Evaluator, RLHF & Data Annotation Specialist Resume',
    shortTitle: 'AI Prompt & Data Annotator (USD)',
    category: 'Tech & Remote',
    layoutStyle: 'modern-split',
    styleTag: 'AI Training · Remote',
    pageFormat: '1-Page US Letter',
    atsSystems: 'Greenhouse · Lever · Outlier / Scale / Mercor',
    description: 'Modern 2-column resume built for AI Prompt Evaluators, RLHF Trainers, Code Reasoning Reviewers, and Remote USD Data Annotation specialists.',
    seoTitle: 'AI Prompt Evaluator & Data Annotation US Resume (.docx & PDF Free)',
    seoDescription: 'Free US resume template (.docx & PDF) for AI Prompt Evaluators, RLHF trainers, and LLM code/reasoning reviewers earning USD remotely.',
    keywords: ['ai prompt evaluator resume', 'rlhf trainer resume', 'data annotation resume', 'llm trainer remote cv'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'AI Prompt Evaluator & RLHF Reasoning Specialist · Python · Rubric QA',
      contactLine: 'Remote (US EST Overlap) | [Email] | [Phone] | W-8BEN Ready',
    },
    summary:
      'Detail-oriented AI Evaluation & RLHF Specialist with 3+ years grading LLM reasoning, Python/SQL code outputs, and factuality rubrics for US AI labs. Consistently ranked in the top 5% of annotators with 97.5% inter-annotator agreement.',
    skillGroups: [
      { label: 'AI & Evaluation', items: 'RLHF Ranking, Prompt Engineering, Red-Teaming, Hallucination Audits, Rubric QA' },
      { label: 'Technical Domain', items: 'Python, SQL, TypeScript, JSON Schema, Markdown, LaTeX Math Verification' },
    ],
    experienceHeading: 'AI EVALUATION & ANNOTATION EXPERIENCE',
    experiences: [
      {
        role: 'Senior AI Code & Reasoning Evaluator (Contract)',
        organization: '[US AI Training Platform]',
        location: 'Remote (USD Contractor)',
        dates: 'Feb 2024 – Present',
        bullets: [
          'Evaluated and rewrote 1,400+ multi-turn LLM responses in Python, SQL, and STEM reasoning with a 98% QA audit score.',
          'Authored adversarial red-teaming prompts that uncovered 65+ edge-case safety and logic failures.',
        ],
      },
      {
        role: 'Data Annotation & Linguistics Specialist',
        organization: '[Global AI Data Studio]',
        location: 'Remote',
        dates: 'May 2022 – Jan 2024',
        bullets: [
          'Labeled 18,000+ NLP intent classification and NER samples while mentoring 12 junior reviewers on rubric consistency.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Computer Science / Mathematics',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2022',
      },
    ],
    extraSectionTitle: 'REMOTE & QUALITY METRICS',
    extraItems: [
      'Top 5% Reviewer Tier · 97.5% QA Agreement · Form W-8BEN & Wise USD Ready',
    ],
    usTips: [
      'Highlight QA audit scores, inter-annotator agreement %, and domain depth (coding, STEM, or bilingual fluency).',
    ],
  },
  {
    slug: 'virtual-assistant-remote-ops-resume',
    title: 'Remote Virtual Executive Assistant & Tech Support (Zapier/API) Resume',
    shortTitle: 'Virtual Assistant & Tech Support',
    category: 'Tech & Remote',
    layoutStyle: 'photo-smart',
    styleTag: 'With Photo · Remote USD',
    hasPhoto: true,
    pageFormat: '1-Page US Letter',
    atsSystems: 'Lever · Breezy · Wise / Deel Remote Portals',
    description: 'Smart photo-ready resume for global Virtual Executive Assistants, Operations Coordinators, and Technical Support specialists working remotely for US founders.',
    seoTitle: 'Remote Virtual Assistant & Tech Support US Resume (.docx & PDF Free)',
    seoDescription: 'Free 1-page US Remote Virtual Assistant & Technical Support resume (.docx & PDF) featuring Notion, Zapier, calendar ops, and W-8BEN readiness.',
    keywords: ['virtual assistant resume usa', 'remote executive assistant cv', 'technical support zapier resume', 'w8ben va resume'],
    sampleHeader: {
      name: '[YOUR FULL NAME]',
      headline: 'Global Virtual Executive Assistant & Ops Coordinator · Notion · Zapier · CRM',
      contactLine: 'Remote (US EST/PST) | [Email] | [Phone] | Wise USD / W-8BEN Ready',
    },
    summary:
      'Proactive Remote Executive Assistant & Technical Support Coordinator with 4+ years supporting US SaaS founders and agencies. Automated 15+ recurring workflows in Zapier/Make and managed executive calendars, HubSpot CRM, and Tier-2 customer tickets.',
    skillGroups: [
      { label: 'Executive Ops', items: 'Calendar & Inbox Zero, Travel Booking, SOPs, Notion, Slack, Loom Async Updates' },
      { label: 'Automation & Support', items: 'Zapier, HubSpot, Zendesk, Airtable, Stripe Billing, Basic REST APIs' },
    ],
    experienceHeading: 'REMOTE OPERATIONS EXPERIENCE',
    experiences: [
      {
        role: 'Virtual Executive Assistant & Ops Coordinator',
        organization: '[US Digital Agency]',
        location: 'Remote (US EST)',
        dates: 'Mar 2023 – Present',
        bullets: [
          'Managed CEO calendar, 120+ daily emails, and client onboarding workflows, saving 14 executive hours per week.',
          'Built Zapier + Airtable automations connecting Typeform leads to HubSpot and Slack, eliminating manual data entry.',
        ],
      },
      {
        role: 'Technical Support Specialist',
        organization: '[Cloud SaaS Startup]',
        location: 'Remote',
        dates: 'Jan 2021 – Feb 2023',
        bullets: [
          'Resolved 45+ daily webhook, Zapier, and billing tickets in Zendesk with a 97% CSAT score.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.B.A. in Business Administration',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2020',
      },
    ],
    extraSectionTitle: 'REMOTE READINESS',
    extraItems: [
      '100 Mbps Fiber + Backup Power · Full US EST Overlap · Form W-8BEN Ready',
    ],
    usTips: [
      'US founders hire VAs who show hours saved, tools automated (Zapier/Notion), and reliable US timezone overlap.',
    ],
  },
  {
    slug: 'eb2-niw-eb1a-petition-cv',
    title: 'EB-2 NIW / EB-1A / O-1 Extraordinary Ability Petition CV',
    shortTitle: 'EB-2 NIW / EB-1A / O-1 CV',
    category: 'Academic & GRA/PhD',
    layoutStyle: 'academic-serif',
    styleTag: 'USCIS Petition · 2-Page',
    pageFormat: '2-Page US Letter',
    atsSystems: 'USCIS Petition Packet · Immigration Counsel Review',
    description: 'Structured 2-page serif CV engineered for EB-2 National Interest Waiver (Dhanasar), EB-1A, and O-1A self-petitioners to showcase national importance, citations, and judging.',
    seoTitle: 'EB-2 NIW & EB-1A Petition CV Template (.docx & PDF Free)',
    seoDescription: 'Free 2-page EB-2 NIW, EB-1A, and O-1A USCIS petition CV template (.docx & PDF) highlighting proposed endeavor, citations, peer reviews, and patents.',
    keywords: ['eb2 niw cv template', 'eb1a resume format', 'o1 visa cv sample', 'uscis petition cv'],
    sampleHeader: {
      name: '[YOUR FULL NAME], Ph.D.',
      headline: 'Principal AI & Clean-Energy Researcher · 420+ Citations · 18 Peer Reviews · 2 Patents',
      contactLine: '[City, State / Country] | [Email] | Google Scholar | ORCID: 0000-0000-0000-0000',
    },
    summary:
      'Researcher and Engineer with 8+ years advancing grid-scale battery diagnostics and predictive AI models—directly supporting U.S. clean-energy resilience and infrastructure security. Author of 14 peer-reviewed articles (420+ citations, h-index 10), 2 granted patents, and 18 invited journal peer reviews.',
    skillGroups: [
      { label: 'Proposed Endeavor', items: 'Grid-Scale Energy Storage Diagnostics, Physics-Informed ML, Critical Infrastructure' },
      { label: 'Evidence Pillars', items: 'Original Contributions, Authorship (14 Papers), Judging (18 Reviews), Leading Role' },
    ],
    experienceHeading: 'RESEARCH & LEADERSHIP RECORD',
    experiences: [
      {
        role: 'Lead Research Scientist — Energy Storage AI',
        organization: '[National / Industry Research Lab]',
        location: '[City, Country]',
        dates: '2021 – Present',
        bullets: [
          'Architected diagnostic algorithms adopted by 3 utility-scale battery operators (1.2 GWh monitored capacity).',
          'Secured $1.4M in competitive R&D grant funding as Co-Principal Investigator.',
        ],
      },
      {
        role: 'Postdoctoral Research Fellow',
        organization: '[Research University]',
        location: '[City, Country]',
        dates: '2018 – 2021',
        bullets: [
          'Published 7 first-author IEEE/Nature-portfolio papers cited by researchers across 24 countries.',
        ],
      },
    ],
    education: [
      {
        degree: 'Ph.D. in Electrical & Computer Engineering',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2018',
        details: 'Dissertation: Predictive Fault Diagnostics for Grid-Scale Lithium-Ion Systems',
      },
    ],
    extraSectionTitle: 'JUDGING, PATENTS & KEY PUBLICATIONS',
    extraItems: [
      'Peer Reviewer (18 Manuscripts): IEEE Transactions on Power Systems, Applied Energy, Journal of Power Sources',
      'US/PCT Patent #US-XXXXXXX: Real-Time Thermal Runaway Prediction Method (2023)',
      'Selected Publication: [Author] et al. (2023). Grid-Scale Battery AI. IEEE Trans. Power Syst. (115 Citations)',
    ],
    usTips: [
      'Quantify every USCIS criterion: exact citation count, h-index, number of manuscripts judged, and real-world industry adoption.',
      'Frame your summary around a clear, specific U.S. Proposed Endeavor with national importance.',
    ],
  },
  {
    slug: 'j1-trainee-cap-exempt-research-cv',
    title: 'J-1 Research Scholar & Cap-Exempt H-1B Specialist CV',
    shortTitle: 'J-1 / Cap-Exempt H-1B CV',
    category: 'Academic & GRA/PhD',
    layoutStyle: 'timeline-pro',
    styleTag: 'Cap-Exempt · J-1',
    pageFormat: '2-Page US Letter',
    atsSystems: 'University HR · Workday HigherEd · Research Hospitals',
    description: 'Clean timeline CV tailored for J-1 Research Scholars, J-1 Interns/Trainees, and Cap-Exempt H-1B candidates applying to U.S. universities, teaching hospitals, and non-profit research institutes.',
    seoTitle: 'J-1 Scholar & Cap-Exempt H-1B CV Sample (.docx & PDF Free)',
    seoDescription: 'Free J-1 Research Scholar & Cap-Exempt H-1B CV template (.docx & PDF) for U.S. university labs, teaching hospitals, and non-profit research roles.',
    keywords: ['cap exempt h1b cv', 'j1 research scholar cv', 'university research associate resume', 'hospital research cv'],
    sampleHeader: {
      name: '[YOUR FULL NAME], M.S.',
      headline: 'Bioinformatics & Clinical Research Associate · J-1 / Cap-Exempt H-1B Eligible',
      contactLine: '[City, Country] | [Email] | [Phone] | GitHub / ORCID | Available Immediately',
    },
    summary:
      'Computational Biologist and Clinical Data Associate with 4+ years building Nextflow/Python genomics pipelines and REDCap clinical trial databases. Experienced in IRB-compliant data governance, wet-lab collaboration, and co-authoring NIH-style grant manuscripts.',
    skillGroups: [
      { label: 'Bioinformatics & Data', items: 'Python, R/Bioconductor, Nextflow, RNA-Seq, GATK, REDCap, SQL' },
      { label: 'Research Ops', items: 'IRB Protocols, HIPAA Data Handling, Grant Writing, Biorender, Manuscript Prep' },
    ],
    experienceHeading: 'ACADEMIC & CLINICAL RESEARCH TIMELINE',
    experiences: [
      {
        role: 'Bioinformatics Research Associate',
        organization: '[University Medical Center / Research Institute]',
        location: '[City, Country]',
        dates: 'Jul 2022 – Present',
        bullets: [
          'Processed 800+ whole-exome and RNA-Seq samples using Nextflow on SLURM HPC clusters, cutting turnaround by 45%.',
          'Co-authored 4 peer-reviewed oncology genomics manuscripts and prepared figures for R01 grant renewals.',
        ],
      },
      {
        role: 'Clinical Data Coordinator',
        organization: '[Teaching Hospital Research Unit]',
        location: '[City, Country]',
        dates: 'Jan 2021 – Jun 2022',
        bullets: [
          'Managed REDCap longitudinal registries for 1,200+ patients with 99.8% audit accuracy.',
        ],
      },
    ],
    education: [
      {
        degree: 'M.S. in Bioinformatics / Computational Biology',
        institution: '[University Name]',
        location: '[City, Country]',
        year: '2020',
      },
    ],
    extraSectionTitle: 'SELECTED PUBLICATIONS & PRESENTATIONS',
    extraItems: [
      'Co-Author, "Automated Variant Calling in Clinical Oncology" — BMC Bioinformatics (2024)',
      'Poster Presenter, Annual Computational Genomics Symposium (2023)',
    ],
    usTips: [
      'Universities and teaching hospitals are Cap-Exempt from the H-1B lottery year-round—highlight IRB, grant, and lab-pipeline skills clearly.',
    ],
  },
];

export function getResumeTemplateBySlug(slug: string): UsResumeTemplate | undefined {
  return US_RESUME_TEMPLATES.find((t) => t.slug === slug);
}
