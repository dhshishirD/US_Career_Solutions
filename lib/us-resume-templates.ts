export type UsLayoutStyle =
  | 'classic-ats'
  | 'modern-split'
  | 'executive-band'
  | 'photo-smart'
  | 'academic-serif'
  | 'minimal-teal';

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
    layoutStyle: 'minimal-teal',
    styleTag: 'Clinical Teal',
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
];

export function getResumeTemplateBySlug(slug: string): UsResumeTemplate | undefined {
  return US_RESUME_TEMPLATES.find((t) => t.slug === slug);
}
