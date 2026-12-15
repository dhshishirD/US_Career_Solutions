export type CompanySector =
  | 'big_tech_ai'
  | 'cap_exempt_hospital_uni'
  | 'finance_quant_consulting'
  | 'biotech_pharma_health'
  | 'remote_w8ben_saas';

export type AtsPlatform =
  | 'greenhouse'
  | 'lever'
  | 'ashby'
  | 'workday'
  | 'icims'
  | 'custom_html';

export interface TargetCompanySeed {
  slug: string;
  name: string;
  sector: CompanySector;
  hq_location: string;
  career_url: string;
  official_domain: string;
  ats_type: AtsPlatform;
  ats_board_url: string;
  median_salary_band: string;
  h1b_cap_exempt: boolean;
  visa_sponsorship_history: string;
  remote_friendly: boolean;
  logo_url: string;
}

export const SECTOR_LABELS: Record<CompanySector, string> = {
  big_tech_ai: 'Big Tech, AI & Cloud',
  cap_exempt_hospital_uni: 'Cap-Exempt Hospitals & Research Universities',
  finance_quant_consulting: 'Finance, Quant & Consulting',
  biotech_pharma_health: 'Biotech, Pharma & Healthcare Tech',
  remote_w8ben_saas: 'High-Paying Remote / W-8BEN & SaaS',
};

type RawTuple = [
  name: string,
  hq: string,
  domain: string,
  ats: AtsPlatform,
  tokenOrUrl: string,
  careerUrl?: string,
  remote?: boolean,
  capExempt?: boolean,
  visaNote?: string
];

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildAtsBoardUrl(ats: AtsPlatform, tokenOrUrl: string, careerUrl: string): string {
  if (tokenOrUrl.startsWith('http://') || tokenOrUrl.startsWith('https://')) {
    return tokenOrUrl;
  }
  switch (ats) {
    case 'greenhouse':
      return `https://boards-api.greenhouse.io/v1/boards/${tokenOrUrl}/jobs?content=true`;
    case 'lever':
      return `https://api.lever.co/v0/postings/${tokenOrUrl}?mode=json`;
    case 'ashby':
      return `https://api.ashbyhq.com/posting-api/job-board/${tokenOrUrl}`;
    default:
      return careerUrl;
  }
}

function buildSector(sector: CompanySector, rows: RawTuple[]): TargetCompanySeed[] {
  return rows.map(([name, hq, domain, ats, tokenOrUrl, customCareer, remote, capExempt, visaNote]) => {
    const career_url = customCareer || `https://${domain}/careers`;
    return {
      slug: slugify(name),
      name,
      sector,
      hq_location: hq,
      career_url,
      official_domain: domain,
      ats_type: ats,
      ats_board_url: buildAtsBoardUrl(ats, tokenOrUrl, career_url),
      median_salary_band: 'Not stated',
      h1b_cap_exempt: Boolean(capExempt ?? (sector === 'cap_exempt_hospital_uni')),
      visa_sponsorship_history:
        visaNote ||
        (sector === 'cap_exempt_hospital_uni'
          ? 'Cap-Exempt H-1B eligible (non-profit/university)'
          : sector === 'remote_w8ben_saas'
            ? 'Global remote / W-8BEN contractor friendly'
            : 'Not stated'),
      remote_friendly: Boolean(remote ?? (sector === 'remote_w8ben_saas')),
      logo_url: `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
    };
  });
}

// 1. Big Tech, AI & Cloud (40)
const BIG_TECH_AI: RawTuple[] = [
  ['Google', 'Mountain View, CA', 'google.com', 'custom_html', 'https://www.google.com/about/careers/applications/jobs/results', 'https://careers.google.com'],
  ['Microsoft', 'Redmond, WA', 'microsoft.com', 'custom_html', 'https://careers.microsoft.com/us/en/search-results', 'https://careers.microsoft.com'],
  ['Meta', 'Menlo Park, CA', 'metacareers.com', 'custom_html', 'https://www.metacareers.com/jobs', 'https://www.metacareers.com'],
  ['NVIDIA', 'Santa Clara, CA', 'nvidia.com', 'workday', 'https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite', 'https://www.nvidia.com/en-us/about-nvidia/careers/'],
  ['Apple', 'Cupertino, CA', 'apple.com', 'custom_html', 'https://jobs.apple.com/en-us/search', 'https://jobs.apple.com'],
  ['Amazon', 'Seattle, WA', 'amazon.jobs', 'custom_html', 'https://www.amazon.jobs/en/search', 'https://www.amazon.jobs'],
  ['OpenAI', 'San Francisco, CA', 'openai.com', 'ashby', 'openai', 'https://openai.com/careers'],
  ['Anthropic', 'San Francisco, CA', 'anthropic.com', 'greenhouse', 'anthropic', 'https://www.anthropic.com/careers'],
  ['Stripe', 'South San Francisco, CA', 'stripe.com', 'greenhouse', 'stripe', 'https://stripe.com/jobs'],
  ['Databricks', 'San Francisco, CA', 'databricks.com', 'greenhouse', 'databricks', 'https://www.databricks.com/company/careers'],
  ['Snowflake', 'Bozeman, MT', 'snowflake.com', 'ashby', 'snowflake', 'https://careers.snowflake.com'],
  ['Scale AI', 'San Francisco, CA', 'scale.com', 'greenhouse', 'scaleai', 'https://scale.com/careers'],
  ['Figma', 'San Francisco, CA', 'figma.com', 'greenhouse', 'figma', 'https://www.figma.com/careers/'],
  ['Notion', 'San Francisco, CA', 'notion.so', 'ashby', 'notion', 'https://www.notion.so/careers'],
  ['Airtable', 'San Francisco, CA', 'airtable.com', 'greenhouse', 'airtable', 'https://www.airtable.com/careers'],
  ['Plaid', 'San Francisco, CA', 'plaid.com', 'greenhouse', 'plaid', 'https://plaid.com/careers/'],
  ['Coinbase', 'San Francisco, CA', 'coinbase.com', 'greenhouse', 'coinbase', 'https://www.coinbase.com/careers', true],
  ['Robinhood', 'Menlo Park, CA', 'robinhood.com', 'greenhouse', 'robinhood', 'https://careers.robinhood.com'],
  ['DoorDash', 'San Francisco, CA', 'doordash.com', 'greenhouse', 'doordashusa', 'https://careers.doordash.com'],
  ['Uber', 'San Francisco, CA', 'uber.com', 'custom_html', 'https://www.uber.com/us/en/careers/list/', 'https://www.uber.com/us/en/careers/'],
  ['Lyft', 'San Francisco, CA', 'lyft.com', 'greenhouse', 'lyft', 'https://www.lyft.com/careers'],
  ['Airbnb', 'San Francisco, CA', 'airbnb.com', 'greenhouse', 'airbnb', 'https://careers.airbnb.com'],
  ['Pinterest', 'San Francisco, CA', 'pinterest.com', 'greenhouse', 'pinterest', 'https://www.pinterestcareers.com'],
  ['Snap', 'Santa Monica, CA', 'snap.com', 'workday', 'https://wd1.myworkdaysite.com/recruiting/snapchat/snap', 'https://careers.snap.com'],
  ['Reddit', 'San Francisco, CA', 'redditinc.com', 'greenhouse', 'reddit', 'https://www.redditinc.com/careers'],
  ['Discord', 'San Francisco, CA', 'discord.com', 'greenhouse', 'discord', 'https://discord.com/careers'],
  ['Twilio', 'San Francisco, CA', 'twilio.com', 'greenhouse', 'twilio', 'https://www.twilio.com/en-us/company/jobs'],
  ['Okta', 'San Francisco, CA', 'okta.com', 'greenhouse', 'okta', 'https://www.okta.com/company/careers/'],
  ['Datadog', 'New York, NY', 'datadoghq.com', 'greenhouse', 'datadog', 'https://careers.datadoghq.com'],
  ['Confluent', 'Mountain View, CA', 'confluent.io', 'lever', 'confluent', 'https://www.confluent.io/careers/'],
  ['MongoDB', 'New York, NY', 'mongodb.com', 'greenhouse', 'mongodb', 'https://www.mongodb.com/careers'],
  ['Elastic', 'Mountain View, CA', 'elastic.co', 'greenhouse', 'elastic', 'https://www.elastic.co/about/careers', true],
  ['HashiCorp', 'San Francisco, CA', 'hashicorp.com', 'greenhouse', 'hashicorp', 'https://www.hashicorp.com/careers', true],
  ['Palantir', 'Denver, CO', 'palantir.com', 'lever', 'palantir', 'https://www.palantir.com/careers/'],
  ['SpaceX', 'Hawthorne, CA', 'spacex.com', 'greenhouse', 'spacex', 'https://www.spacex.com/careers/'],
  ['Tesla', 'Austin, TX', 'tesla.com', 'custom_html', 'https://www.tesla.com/careers/search/', 'https://www.tesla.com/careers'],
  ['Netflix', 'Los Gatos, CA', 'netflix.com', 'lever', 'netflix', 'https://jobs.netflix.com'],
  ['Adobe', 'San Jose, CA', 'adobe.com', 'workday', 'https://adobe.wd5.myworkdayjobs.com/external_experienced', 'https://www.adobe.com/careers.html'],
  ['Salesforce', 'San Francisco, CA', 'salesforce.com', 'workday', 'https://salesforce.wd12.myworkdayjobs.com/External_Career_Site', 'https://careers.salesforce.com'],
  ['Oracle', 'Austin, TX', 'oracle.com', 'custom_html', 'https://careers.oracle.com/jobs/', 'https://www.oracle.com/careers/'],
];

// 2. Cap-Exempt Hospitals & Research Universities (40)
const CAP_EXEMPT_HOSPITAL_UNI: RawTuple[] = [
  ['Mayo Clinic', 'Rochester, MN', 'mayoclinic.org', 'custom_html', 'https://jobs.mayoclinic.org/search-jobs', 'https://jobs.mayoclinic.org'],
  ['Cleveland Clinic', 'Cleveland, OH', 'clevelandclinic.org', 'workday', 'https://jobs.clevelandclinic.org/job-search-results/', 'https://jobs.clevelandclinic.org'],
  ['Johns Hopkins Hospital & University', 'Baltimore, MD', 'jhmi.edu', 'custom_html', 'https://jobs.hopkinsmedicine.org/jobs/', 'https://jobs.hopkinsmedicine.org'],
  ['Mass General Brigham', 'Boston, MA', 'massgeneralbrigham.org', 'custom_html', 'https://www.massgeneralbrigham.org/en/careers', 'https://www.massgeneralbrigham.org/en/careers'],
  ['MD Anderson Cancer Center', 'Houston, TX', 'mdanderson.org', 'custom_html', 'https://jobs.mdanderson.org/search-jobs', 'https://jobs.mdanderson.org'],
  ['Stanford Health Care', 'Palo Alto, CA', 'stanfordhealthcare.org', 'custom_html', 'https://careers.stanfordhealthcare.org/us/en/search-results', 'https://careers.stanfordhealthcare.org'],
  ['UCSF Health', 'San Francisco, CA', 'ucsfhealth.org', 'custom_html', 'https://jobs.ucsf.edu/search-jobs', 'https://jobs.ucsf.edu'],
  ['St. Jude Children Research Hospital', 'Memphis, TN', 'stjude.org', 'icims', 'https://jobs.stjude.org/jobs/', 'https://www.stjude.org/jobs.html'],
  ['Memorial Sloan Kettering Cancer Center', 'New York, NY', 'mskcc.org', 'icims', 'https://careers.mskcc.org/jobs/', 'https://careers.mskcc.org'],
  ['Boston Children Hospital', 'Boston, MA', 'childrenshospital.org', 'workday', 'https://jobs.bostonchildrens.org/search-jobs', 'https://jobs.bostonchildrens.org'],
  ['Children Hospital of Philadelphia', 'Philadelphia, PA', 'chop.edu', 'workday', 'https://careers.chop.edu/search/', 'https://careers.chop.edu'],
  ['Mount Sinai Health System', 'New York, NY', 'mountsinai.org', 'custom_html', 'https://careers.mountsinai.org/jobs', 'https://careers.mountsinai.org'],
  ['NYU Langone Health', 'New York, NY', 'nyulangone.org', 'custom_html', 'https://jobs.nyulangone.org/job-search-results/', 'https://jobs.nyulangone.org'],
  ['Cedars-Sinai', 'Los Angeles, CA', 'cedars-sinai.org', 'workday', 'https://careers.cedars-sinai.edu/search-jobs', 'https://careers.cedars-sinai.edu'],
  ['Houston Methodist', 'Houston, TX', 'houstonmethodist.org', 'workday', 'https://www.houstonmethodistcareers.org/jobs/', 'https://www.houstonmethodistcareers.org'],
  ['Emory Healthcare', 'Atlanta, GA', 'emoryhealthcare.org', 'icims', 'https://careers-emory.icims.com/jobs/search', 'https://www.emoryhealthcare.org/careers/'],
  ['Duke University Health System', 'Durham, NC', 'dukehealth.org', 'custom_html', 'https://careers.duke.edu/search/', 'https://careers.duke.edu'],
  ['University of Michigan Health', 'Ann Arbor, MI', 'uofmhealth.org', 'custom_html', 'https://careers.umich.edu/search-jobs', 'https://careers.umich.edu'],
  ['UCLA Health', 'Los Angeles, CA', 'uclahealth.org', 'custom_html', 'https://www.uclahealthcareers.org/jobs/', 'https://www.uclahealthcareers.org'],
  ['Penn Medicine', 'Philadelphia, PA', 'pennmedicine.org', 'custom_html', 'https://careers.pennmedicine.org/jobs/', 'https://careers.pennmedicine.org'],
  ['Northwestern Medicine', 'Chicago, IL', 'nm.org', 'custom_html', 'https://jobs.nm.org/search-jobs', 'https://jobs.nm.org'],
  ['Vanderbilt University Medical Center', 'Nashville, TN', 'vumc.org', 'workday', 'https://vumc.wd1.myworkdayjobs.com/vumccareers', 'https://www.vumc.org/careers/'],
  ['Fred Hutchinson Cancer Center', 'Seattle, WA', 'fredhutch.org', 'icims', 'https://careers-fhcrc.icims.com/jobs/search', 'https://www.fredhutch.org/en/about/careers.html'],
  ['Broad Institute', 'Cambridge, MA', 'broadinstitute.org', 'workday', 'https://broadinstitute.wd1.myworkdayjobs.com/broad_institute', 'https://www.broadinstitute.org/careers'],
  ['MIT', 'Cambridge, MA', 'mit.edu', 'custom_html', 'https://careers.mit.edu/search', 'https://careers.mit.edu'],
  ['Harvard University', 'Cambridge, MA', 'harvard.edu', 'custom_html', 'https://hr.harvard.edu/search-jobs', 'https://hr.harvard.edu/jobs'],
  ['Stanford University', 'Stanford, CA', 'stanford.edu', 'custom_html', 'https://careersearch.stanford.edu/jobs', 'https://careersearch.stanford.edu'],
  ['Caltech', 'Pasadena, CA', 'caltech.edu', 'custom_html', 'https://phf.tbe.taleo.net/phf03/ats/careers/v2/searchResults?org=CALTECH', 'https://hr.caltech.edu/work'],
  ['Carnegie Mellon University', 'Pittsburgh, PA', 'cmu.edu', 'workday', 'https://cmu.wd5.myworkdayjobs.com/CMU', 'https://www.cmu.edu/jobs/'],
  ['Cornell University', 'Ithaca, NY', 'cornell.edu', 'workday', 'https://cornell.wd1.myworkdayjobs.com/CornellCareerPage', 'https://hr.cornell.edu/jobs'],
  ['Columbia University', 'New York, NY', 'columbia.edu', 'custom_html', 'https://opportunities.columbia.edu/en-us/listing/', 'https://opportunities.columbia.edu'],
  ['University of Chicago', 'Chicago, IL', 'uchicago.edu', 'workday', 'https://uchicago.wd5.myworkdayjobs.com/External', 'https://jobs.uchicago.edu'],
  ['Princeton University', 'Princeton, NJ', 'princeton.edu', 'icims', 'https://main-princeton.icims.com/jobs/search', 'https://www.princeton.edu/work-for-princeton'],
  ['Yale University', 'New Haven, CT', 'yale.edu', 'custom_html', 'https://your.yale.edu/work-yale/careers', 'https://your.yale.edu/work-yale/careers'],
  ['University of Pennsylvania', 'Philadelphia, PA', 'upenn.edu', 'workday', 'https://wd1.myworkdaysite.com/recruiting/upenn/careers-at-penn', 'https://www.hr.upenn.edu/PennHR/careers-at-penn'],
  ['UC Berkeley', 'Berkeley, CA', 'berkeley.edu', 'custom_html', 'https://jobs.berkeley.edu/', 'https://jobs.berkeley.edu'],
  ['University of Washington', 'Seattle, WA', 'washington.edu', 'custom_html', 'https://uwhires.admin.washington.edu/eng/candidates/', 'https://hr.uw.edu/jobs/'],
  ['UT Austin', 'Austin, TX', 'utexas.edu', 'workday', 'https://utaustin.wd1.myworkdayjobs.com/UTstaff', 'https://hr.utexas.edu/prospective'],
  ['Georgia Tech', 'Atlanta, GA', 'gatech.edu', 'custom_html', 'https://careers.hprod.onehcm.usg.edu/psc/careers/CAREERS/HRMS/c/HRS_HRAM_FL.HRS_CG_SEARCH_FL.GBL', 'https://hr.gatech.edu/careers'],
  ['Purdue University', 'West Lafayette, IN', 'purdue.edu', 'custom_html', 'https://careers.purdue.edu/search/', 'https://careers.purdue.edu'],
];

// 3. Finance, Quant & Consulting (40)
const FINANCE_QUANT_CONSULTING: RawTuple[] = [
  ['Goldman Sachs', 'New York, NY', 'goldmansachs.com', 'custom_html', 'https://higher.gs.com/results', 'https://www.goldmansachs.com/careers/'],
  ['JPMorgan Chase', 'New York, NY', 'jpmorganchase.com', 'custom_html', 'https://jpmc.fa.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/requisitions', 'https://careers.jpmorgan.com'],
  ['Morgan Stanley', 'New York, NY', 'morganstanley.com', 'custom_html', 'https://morganstanley.tal.net/vx/lang-en-GB/mobile-0/brand-2/candidate/jobboard/vacancy/1/adv/', 'https://www.morganstanley.com/people-opportunities'],
  ['Bank of America', 'Charlotte, NC', 'bankofamerica.com', 'custom_html', 'https://careers.bankofamerica.com/en-us/job-search', 'https://careers.bankofamerica.com'],
  ['Citigroup', 'New York, NY', 'citigroup.com', 'workday', 'https://citi.wd5.myworkdayjobs.com/2', 'https://jobs.citi.com'],
  ['Wells Fargo', 'San Francisco, CA', 'wellsfargo.com', 'workday', 'https://wd1.myworkdaysite.com/recruiting/wf/WellsFargoJobs', 'https://www.wellsfargojobs.com'],
  ['BlackRock', 'New York, NY', 'blackrock.com', 'workday', 'https://blackrock.wd1.myworkdayjobs.com/BlackRock_Professional', 'https://careers.blackrock.com'],
  ['Blackstone', 'New York, NY', 'blackstone.com', 'workday', 'https://blackstone.wd1.myworkdayjobs.com/Blackstone_Careers', 'https://www.blackstone.com/careers/'],
  ['Citadel', 'Miami, FL', 'citadel.com', 'custom_html', 'https://www.citadel.com/careers/open-opportunities/', 'https://www.citadel.com/careers/'],
  ['Jane Street', 'New York, NY', 'janestreet.com', 'custom_html', 'https://www.janestreet.com/join-jane-street/open-roles/', 'https://www.janestreet.com/join-jane-street/'],
  ['Two Sigma', 'New York, NY', 'twosigma.com', 'greenhouse', 'twosigma', 'https://careers.twosigma.com'],
  ['D. E. Shaw', 'New York, NY', 'deshaw.com', 'custom_html', 'https://www.deshaw.com/careers', 'https://www.deshaw.com/careers'],
  ['Hudson River Trading', 'New York, NY', 'hudsonrivertrading.com', 'greenhouse', 'wehrt', 'https://www.hudsonrivertrading.com/careers/'],
  ['Jump Trading', 'Chicago, IL', 'jumptrading.com', 'greenhouse', 'jumptrading', 'https://www.jumptrading.com/careers/'],
  ['Point72', 'Stamford, CT', 'point72.com', 'greenhouse', 'point72', 'https://careers.point72.com'],
  ['Bridgewater Associates', 'Westport, CT', 'bridgewater.com', 'greenhouse', 'bridgewater', 'https://www.bridgewater.com/working-at-bridgewater'],
  ['Capital One', 'McLean, VA', 'capitalone.com', 'workday', 'https://capitalone.wd12.myworkdayjobs.com/Capital_One', 'https://www.capitalonecareers.com'],
  ['American Express', 'New York, NY', 'americanexpress.com', 'workday', 'https://aexp.eightfold.ai/careers', 'https://www.americanexpress.com/en-us/careers/'],
  ['Visa', 'San Francisco, CA', 'visa.com', 'custom_html', 'https://usa.visa.com/en_us/jobs/', 'https://usa.visa.com/careers.html'],
  ['Mastercard', 'Purchase, NY', 'mastercard.com', 'workday', 'https://mastercard.wd1.myworkdayjobs.com/CorporateCareers', 'https://careers.mastercard.com'],
  ['PayPal', 'San Jose, CA', 'paypal.com', 'workday', 'https://paypal.wd1.myworkdayjobs.com/jobs', 'https://careers.pypl.com'],
  ['Block', 'Oakland, CA', 'block.xyz', 'greenhouse', 'block', 'https://block.xyz/careers', true],
  ['McKinsey & Company', 'New York, NY', 'mckinsey.com', 'custom_html', 'https://www.mckinsey.com/careers/search-jobs', 'https://www.mckinsey.com/careers'],
  ['Boston Consulting Group', 'Boston, MA', 'bcg.com', 'custom_html', 'https://careers.bcg.com/global/en/search-results', 'https://careers.bcg.com'],
  ['Bain & Company', 'Boston, MA', 'bain.com', 'custom_html', 'https://www.bain.com/careers/find-a-role/', 'https://www.bain.com/careers/'],
  ['Deloitte', 'New York, NY', 'deloitte.com', 'custom_html', 'https://apply.deloitte.com/careers/SearchJobs', 'https://www2.deloitte.com/us/en/careers/careers.html'],
  ['PwC', 'New York, NY', 'pwc.com', 'workday', 'https://pwc.wd3.myworkdayjobs.com/Global_Experienced_Careers', 'https://www.pwc.com/us/en/careers.html'],
  ['EY', 'New York, NY', 'ey.com', 'custom_html', 'https://careers.ey.com/ey/search/', 'https://www.ey.com/en_us/careers'],
  ['KPMG', 'New York, NY', 'kpmg.com', 'custom_html', 'https://www.kpmguscareers.com/job-search/', 'https://www.kpmguscareers.com'],
  ['Accenture', 'Chicago, IL', 'accenture.com', 'workday', 'https://www.accenture.com/us-en/careers/jobsearch', 'https://www.accenture.com/us-en/careers'],
  ['Bloomberg', 'New York, NY', 'bloomberg.com', 'custom_html', 'https://bloomberg.avature.net/careers', 'https://www.bloomberg.com/company/careers/'],
  ['S&P Global', 'New York, NY', 'spglobal.com', 'workday', 'https://spgi.wd5.myworkdayjobs.com/SPGI_Careers', 'https://careers.spglobal.com'],
  ['Moody Corporation', 'New York, NY', 'moodys.com', 'custom_html', 'https://careers.moodys.com/jobs/', 'https://careers.moodys.com'],
  ['Fidelity Investments', 'Boston, MA', 'fidelity.com', 'custom_html', 'https://jobs.fidelity.com/en/jobs/', 'https://jobs.fidelity.com'],
  ['Vanguard', 'Malvern, PA', 'vanguard.com', 'workday', 'https://vanguard.wd5.myworkdayjobs.com/vanguard_external', 'https://www.vanguardjobs.com'],
  ['Charles Schwab', 'Westlake, TX', 'schwab.com', 'custom_html', 'https://www.schwabjobs.com/search-jobs', 'https://www.schwabjobs.com'],
  ['Interactive Brokers', 'Greenwich, CT', 'interactivebrokers.com', 'greenhouse', 'interactivebrokers', 'https://www.interactivebrokers.com/en/general/about/careers.php'],
  ['Affirm', 'San Francisco, CA', 'affirm.com', 'greenhouse', 'affirm', 'https://www.affirm.com/careers', true],
  ['Chime', 'San Francisco, CA', 'chime.com', 'greenhouse', 'chime', 'https://www.chime.com/careers/'],
  ['SoFi', 'San Francisco, CA', 'sofi.com', 'greenhouse', 'sofi', 'https://www.sofi.com/careers/'],
];

// 4. Biotech, Pharma & Healthcare Tech (40)
const BIOTECH_PHARMA_HEALTH: RawTuple[] = [
  ['Eli Lilly', 'Indianapolis, IN', 'lilly.com', 'workday', 'https://lilly.wd5.myworkdayjobs.com/Lilly_External', 'https://careers.lilly.com'],
  ['Pfizer', 'New York, NY', 'pfizer.com', 'workday', 'https://pfizer.wd1.myworkdayjobs.com/PfizerCareers', 'https://www.pfizer.com/about/careers'],
  ['Amgen', 'Thousand Oaks, CA', 'amgen.com', 'workday', 'https://amgen.wd1.myworkdayjobs.com/en-US/Careers', 'https://careers.amgen.com'],
  ['Moderna', 'Cambridge, MA', 'modernatx.com', 'workday', 'https://modernatx.wd1.myworkdayjobs.com/M_tx', 'https://www.modernatx.com/en-US/careers'],
  ['Regeneron Pharmaceuticals', 'Tarrytown, NY', 'regeneron.com', 'workday', 'https://regeneron.wd1.myworkdayjobs.com/Regeneron_Careers', 'https://careers.regeneron.com'],
  ['Vertex Pharmaceuticals', 'Boston, MA', 'vrtx.com', 'workday', 'https://vrtx.wd5.myworkdayjobs.com/Vertex_Careers', 'https://www.vrtx.com/careers/'],
  ['Gilead Sciences', 'Foster City, CA', 'gilead.com', 'workday', 'https://gilead.wd1.myworkdayjobs.com/gileadcareer', 'https://www.gilead.com/careers'],
  ['Biogen', 'Cambridge, MA', 'biogen.com', 'workday', 'https://biogen.wd5.myworkdayjobs.com/Biogen', 'https://www.biogen.com/careers.html'],
  ['Genentech', 'South San Francisco, CA', 'gene.com', 'workday', 'https://roche.wd3.myworkdayjobs.com/roche-ext', 'https://www.gene.com/careers'],
  ['Johnson & Johnson', 'New Brunswick, NJ', 'jnj.com', 'custom_html', 'https://www.careers.jnj.com/en/jobs/', 'https://www.careers.jnj.com'],
  ['Merck', 'Rahway, NJ', 'merck.com', 'workday', 'https://msd.wd5.myworkdayjobs.com/SearchJobs', 'https://jobs.merck.com'],
  ['Bristol Myers Squibb', 'Princeton, NJ', 'bms.com', 'workday', 'https://bristolmyerssquibb.wd5.myworkdayjobs.com/BMS', 'https://careers.bms.com'],
  ['AbbVie', 'North Chicago, IL', 'abbvie.com', 'custom_html', 'https://careers.abbvie.com/en/jobs', 'https://careers.abbvie.com'],
  ['Abbott Laboratories', 'Abbott Park, IL', 'abbott.com', 'workday', 'https://abbott.wd5.myworkdayjobs.com/abbottcareers', 'https://www.jobs.abbott'],
  ['Thermo Fisher Scientific', 'Waltham, MA', 'thermofisher.com', 'workday', 'https://thermofisher.wd5.myworkdayjobs.com/ThermoFisherCareers', 'https://jobs.thermofisher.com'],
  ['Danaher', 'Washington, DC', 'danaher.com', 'workday', 'https://danaher.wd1.myworkdayjobs.com/DanaherJobs', 'https://jobs.danaher.com'],
  ['Illumina', 'San Diego, CA', 'illumina.com', 'workday', 'https://illumina.wd1.myworkdayjobs.com/illumina-careers', 'https://www.illumina.com/company/careers.html'],
  ['10x Genomics', 'Pleasanton, CA', '10xgenomics.com', 'greenhouse', '10xgenomics', 'https://www.10xgenomics.com/careers'],
  ['Recursion Pharmaceuticals', 'Salt Lake City, UT', 'recursion.com', 'greenhouse', 'recursionpharmaceuticals', 'https://www.recursion.com/careers'],
  ['Insitro', 'South San Francisco, CA', 'insitro.com', 'greenhouse', 'insitro', 'https://insitro.com/careers'],
  ['Tempus AI', 'Chicago, IL', 'tempus.com', 'greenhouse', 'tempus', 'https://www.tempus.com/careers/'],
  ['Veeva Systems', 'Pleasanton, CA', 'veeva.com', 'lever', 'veeva', 'https://careers.veeva.com', true],
  ['Epic Systems', 'Verona, WI', 'epic.com', 'custom_html', 'https://careers.epic.com/Jobs', 'https://careers.epic.com'],
  ['Oracle Health', 'Kansas City, MO', 'oracle.com', 'custom_html', 'https://www.oracle.com/health/careers/', 'https://www.oracle.com/health/careers/'],
  ['Doximity', 'San Francisco, CA', 'doximity.com', 'greenhouse', 'doximity', 'https://workat.doximity.com', true],
  ['Oscar Health', 'New York, NY', 'hioscar.com', 'greenhouse', 'oscar', 'https://www.hioscar.com/careers'],
  ['Humana', 'Louisville, KY', 'humana.com', 'workday', 'https://humana.wd5.myworkdayjobs.com/Humana_External_Career_Site', 'https://careers.humana.com'],
  ['UnitedHealth Group', 'Minnetonka, MN', 'unitedhealthgroup.com', 'custom_html', 'https://careers.unitedhealthgroup.com/job-search-results/', 'https://careers.unitedhealthgroup.com'],
  ['CVS Health', 'Woonsocket, RI', 'cvshealth.com', 'workday', 'https://cvshealth.wd1.myworkdayjobs.com/CVS_Health_Careers', 'https://jobs.cvshealth.com'],
  ['Cigna', 'Bloomfield, CT', 'thecignagroup.com', 'workday', 'https://cigna.wd5.myworkdayjobs.com/cignacareers', 'https://jobs.thecignagroup.com'],
  ['Elevance Health', 'Indianapolis, IN', 'elevancehealth.com', 'workday', 'https://elevancehealth.wd1.myworkdayjobs.com/ELV', 'https://careers.elevancehealth.com'],
  ['Intuitive Surgical', 'Sunnyvale, CA', 'intuitive.com', 'custom_html', 'https://careers.intuitive.com/us/en/search-results', 'https://careers.intuitive.com'],
  ['Stryker', 'Kalamazoo, MI', 'stryker.com', 'workday', 'https://stryker.wd1.myworkdayjobs.com/StrykerCareers', 'https://careers.stryker.com'],
  ['Medtronic', 'Minneapolis, MN', 'medtronic.com', 'workday', 'https://medtronic.wd1.myworkdayjobs.com/MedtronicCareers', 'https://jobs.medtronic.com'],
  ['Boston Scientific', 'Marlborough, MA', 'bostonscientific.com', 'custom_html', 'https://jobs.bostonscientific.com/search/', 'https://jobs.bostonscientific.com'],
  ['Edwards Lifesciences', 'Irvine, CA', 'edwards.com', 'workday', 'https://edwards.wd5.myworkdayjobs.com/EdwardsCareers', 'https://www.edwards.com/careers'],
  ['Dexcom', 'San Diego, CA', 'dexcom.com', 'workday', 'https://dexcom.wd1.myworkdayjobs.com/Dexcom', 'https://careers.dexcom.com'],
  ['Alnylam Pharmaceuticals', 'Cambridge, MA', 'alnylam.com', 'workday', 'https://alnylam.wd5.myworkdayjobs.com/Alnylam_Careers', 'https://www.alnylam.com/careers'],
  ['BioMarin Pharmaceutical', 'San Rafael, CA', 'biomarin.com', 'workday', 'https://biomarin.wd1.myworkdayjobs.com/BioMarin', 'https://www.biomarin.com/careers/'],
  ['Exelixis', 'Alameda, CA', 'exelixis.com', 'greenhouse', 'exelixis', 'https://www.exelixis.com/careers/'],
];

// 5. High-Paying Remote / W-8BEN & SaaS Employers (40)
const REMOTE_W8BEN_SAAS: RawTuple[] = [
  ['GitLab', 'San Francisco, CA (Remote)', 'gitlab.com', 'greenhouse', 'gitlab', 'https://about.gitlab.com/jobs/', true],
  ['Automattic', 'San Francisco, CA (Remote)', 'automattic.com', 'greenhouse', 'automattic', 'https://automattic.com/work-with-us/', true],
  ['Zapier', 'San Francisco, CA (Remote)', 'zapier.com', 'greenhouse', 'zapier', 'https://zapier.com/jobs', true],
  ['Deel', 'San Francisco, CA (Remote)', 'deel.com', 'ashby', 'deel', 'https://www.deel.com/careers/', true],
  ['Vercel', 'San Francisco, CA (Remote)', 'vercel.com', 'greenhouse', 'vercel', 'https://vercel.com/careers', true],
  ['Cloudflare', 'Austin, TX', 'cloudflare.com', 'greenhouse', 'cloudflare', 'https://www.cloudflare.com/careers/', true],
  ['Linear', 'San Francisco, CA (Remote)', 'linear.app', 'ashby', 'linear', 'https://linear.app/careers', true],
  ['Supabase', 'San Francisco, CA (Remote)', 'supabase.com', 'ashby', 'supabase', 'https://supabase.com/careers', true],
  ['PostHog', 'San Francisco, CA (Remote)', 'posthog.com', 'ashby', 'posthog', 'https://posthog.com/careers', true],
  ['PlanetScale', 'San Francisco, CA (Remote)', 'planetscale.com', 'greenhouse', 'planetscale', 'https://planetscale.com/careers', true],
  ['Tailscale', 'Toronto / US (Remote)', 'tailscale.com', 'greenhouse', 'tailscale', 'https://tailscale.com/careers', true],
  ['Raycast', 'Remote', 'raycast.com', 'ashby', 'raycast', 'https://www.raycast.com/jobs', true],
  ['Webflow', 'San Francisco, CA (Remote)', 'webflow.com', 'greenhouse', 'webflow', 'https://webflow.com/careers', true],
  ['Retool', 'San Francisco, CA', 'retool.com', 'greenhouse', 'retool', 'https://retool.com/careers', true],
  ['Replit', 'Foster City, CA', 'replit.com', 'ashby', 'replit', 'https://replit.com/site/careers', true],
  ['Hugging Face', 'New York, NY (Remote)', 'huggingface.co', 'workday', 'https://apply.workable.com/huggingface/', 'https://huggingface.co/jobs', true],
  ['Weights & Biases', 'San Francisco, CA', 'wandb.ai', 'greenhouse', 'weightsandbiases', 'https://wandb.ai/careers', true],
  ['Grafana Labs', 'New York, NY (Remote)', 'grafana.com', 'greenhouse', 'grafanalabs', 'https://grafana.com/about/careers/', true],
  ['Temporal Technologies', 'Bellevue, WA (Remote)', 'temporal.io', 'greenhouse', 'temporaltechnologies', 'https://temporal.io/careers', true],
  ['Fly.io', 'Chicago, IL (Remote)', 'fly.io', 'custom_html', 'https://fly.io/jobs/', 'https://fly.io/jobs/', true],
  ['Neon', 'San Francisco, CA (Remote)', 'neon.tech', 'greenhouse', 'neondatabase', 'https://neon.tech/careers', true],
  ['Prisma', 'Remote', 'prisma.io', 'greenhouse', 'prisma', 'https://www.prisma.io/careers', true],
  ['Sentry', 'San Francisco, CA', 'sentry.io', 'greenhouse', 'sentry', 'https://sentry.io/careers/', true],
  ['Apollo GraphQL', 'San Francisco, CA (Remote)', 'apollographql.com', 'greenhouse', 'apollographql', 'https://www.apollographql.com/careers/', true],
  ['Buffer', 'San Francisco, CA (Remote)', 'buffer.com', 'custom_html', 'https://buffer.com/journey', 'https://buffer.com/journey', true],
  ['Doist', 'Remote', 'doist.com', 'custom_html', 'https://doist.com/careers', 'https://doist.com/careers', true],
  ['DuckDuckGo', 'Paoli, PA (Remote)', 'duckduckgo.com', 'ashby', 'duckduckgo', 'https://duckduckgo.com/hiring', true],
  ['1Password', 'Toronto / US (Remote)', '1password.com', 'ashby', '1password', 'https://1password.com/jobs/', true],
  ['Bitwarden', 'Santa Barbara, CA (Remote)', 'bitwarden.com', 'greenhouse', 'bitwarden', 'https://bitwarden.com/careers/', true],
  ['Canonical', 'Austin, TX (Remote)', 'canonical.com', 'greenhouse', 'canonical', 'https://canonical.com/careers', true],
  ['Wikimedia Foundation', 'San Francisco, CA (Remote)', 'wikimediafoundation.org', 'greenhouse', 'wikimedia', 'https://wikimediafoundation.org/about/jobs/', true],
  ['Mozilla', 'San Francisco, CA (Remote)', 'mozilla.org', 'greenhouse', 'mozilla', 'https://www.mozilla.org/en-US/careers/', true],
  ['Shopify', 'Remote', 'shopify.com', 'custom_html', 'https://www.shopify.com/careers/search', 'https://www.shopify.com/careers', true],
  ['Kraken', 'San Francisco, CA (Remote)', 'kraken.com', 'lever', 'kraken', 'https://jobs.lever.co/kraken', true],
  ['Remote.com', 'San Francisco, CA (Remote)', 'remote.com', 'greenhouse', 'remotecom', 'https://remote.com/careers', true],
  ['Sourcegraph', 'San Francisco, CA (Remote)', 'sourcegraph.com', 'greenhouse', 'sourcegraph91', 'https://sourcegraph.com/jobs', true],
  ['Loom', 'San Francisco, CA (Remote)', 'loom.com', 'greenhouse', 'loom', 'https://www.loom.com/careers', true],
  ['Toggl', 'Remote', 'toggl.com', 'custom_html', 'https://toggl.com/jobs/', 'https://toggl.com/jobs/', true],
  ['Ghost', 'Remote', 'ghost.org', 'custom_html', 'https://ghost.org/careers/', 'https://ghost.org/careers/', true],
  ['Ramp', 'New York, NY', 'ramp.com', 'ashby', 'ramp', 'https://ramp.com/careers', true],
];

export const TARGET_COMPANIES_SEED: TargetCompanySeed[] = [
  ...buildSector('big_tech_ai', BIG_TECH_AI),
  ...buildSector('cap_exempt_hospital_uni', CAP_EXEMPT_HOSPITAL_UNI),
  ...buildSector('finance_quant_consulting', FINANCE_QUANT_CONSULTING),
  ...buildSector('biotech_pharma_health', BIOTECH_PHARMA_HEALTH),
  ...buildSector('remote_w8ben_saas', REMOTE_W8BEN_SAAS),
];
