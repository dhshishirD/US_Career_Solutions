import fs from 'fs';
import path from 'path';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  BorderStyle,
} from 'docx';

const ROOT = process.cwd();
const HTML_DIR = path.join(ROOT, 'tmp_wave2_html');
const DOCX_DIR = path.join(ROOT, 'public', 'downloads', 'templates');

fs.mkdirSync(HTML_DIR, { recursive: true });
fs.mkdirSync(DOCX_DIR, { recursive: true });

const BASE_CSS = `
  @page { size: letter; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
    color: #111827;
    background: #ffffff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    width: 8.5in;
    height: 11in;
    overflow: hidden;
    position: relative;
    background: #ffffff;
    page-break-after: always;
    padding: 0.6in 0.7in;
  }
  .page:last-child { page-break-after: auto; }
  .serif { font-family: Georgia, 'Times New Roman', serif; }
  .sec-title {
    font-size: 9.5pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #111827;
    border-bottom: 1.25px solid #111827;
    padding-bottom: 2px;
    margin-top: 11px;
    margin-bottom: 6px;
  }
  .entry { margin-bottom: 8px; }
  .entry-row { display: flex; justify-content: space-between; align-items: baseline; font-size: 9.5pt; font-weight: 700; color: #111827; }
  .entry-sub { display: flex; justify-content: space-between; font-size: 8.8pt; color: #374151; font-style: italic; margin-bottom: 3px; }
  ul.b { list-style: disc; padding-left: 16px; }
  ul.b li { font-size: 9pt; line-height: 1.38; color: #1f2937; margin-bottom: 3px; }
  p.prose { font-size: 9.5pt; line-height: 1.48; color: #1f2937; margin-bottom: 9px; }
  table.clean { width: 100%; border-collapse: collapse; margin: 8px 0 11px; font-size: 8.8pt; }
  table.clean th, table.clean td { border: 1px solid #d1d5db; padding: 5px 8px; text-align: left; }
  table.clean th { background: #f3f4f6; font-weight: 700; color: #111827; font-size: 8pt; text-transform: uppercase; }
  .letterhead { border-bottom: 2px solid #111827; padding-bottom: 10px; margin-bottom: 14px; }
  .letterhead h1 { font-size: 17pt; font-weight: 700; color: #111827; }
  .letterhead .meta { font-size: 8.8pt; color: #4b5563; margin-top: 3px; }
`;

function buildWorkdayResumeHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .res-head { text-align: center; border-bottom: 1.8px solid #111827; padding-bottom: 8px; margin-bottom: 10px; }
    .res-head h1 { font-size: 18.5pt; font-weight: 700; letter-spacing: 0.04em; }
    .res-head .role { font-size: 9.5pt; font-weight: 600; color: #1f2937; margin-top: 2px; }
    .res-head .meta { font-size: 8.5pt; color: #4b5563; margin-top: 3px; }
  </style></head><body>
  <div class="page">
    <div class="res-head">
      <h1 class="serif">EMILY J. PARKER</h1>
      <div class="role">Senior Product &amp; Data Engineer · Workday / Greenhouse ATS-Verified Single-Column Format</div>
      <div class="meta">Seattle, WA · emily.parker.demo@email.com · (206) 555-0174 · linkedin.com/in/emilyparker-data · github.com/eparker-sys</div>
    </div>

    <div class="sec-title" style="margin-top:4px;">Summary</div>
    <p class="prose" style="font-size:9pt; line-height:1.42; margin-bottom:6px;">Data and analytics engineer with 7+ years of experience building petabyte-scale Snowflake, dbt, Python, and Spark pipelines for enterprise SaaS and e-commerce platforms. Reduced warehouse compute spend by $410K/year and improved SLA freshness to under 5 minutes.</p>

    <div class="sec-title">Skills</div>
    <p style="font-size:8.9pt; line-height:1.45; color:#1f2937; margin-bottom:6px;">
      <strong>Data Engineering:</strong> Python, SQL, Snowflake, dbt, Apache Spark, Airflow, Kafka, BigQuery, Databricks<br>
      <strong>Cloud &amp; Backend:</strong> AWS (Glue, EMR, Redshift, S3), Terraform, Docker, Kubernetes, FastAPI, GitHub Actions<br>
      <strong>Analytics &amp; Governance:</strong> Looker, Tableau, DataHub, Great Expectations, SOC 2, GDPR/CCPA Compliance
    </p>

    <div class="sec-title">Experience</div>
    <div class="entry">
      <div class="entry-row"><span>Senior Data Engineer — Cascade Commerce Group</span><span>Feb 2022 – Present</span></div>
      <div class="entry-sub"><span>Enterprise Marketplace &amp; Pricing Intelligence (12M Daily Active Users)</span><span>Seattle, WA</span></div>
      <ul class="b">
        <li>Re-architected 180+ legacy Spark batch jobs into incremental dbt + Snowflake models, cutting daily compute spend by $410,000/year.</li>
        <li>Built near-real-time Kafka-to-Snowflake ingestion pipelines sustaining 95,000 events/sec with 99.99% delivery reliability.</li>
        <li>Automated data quality contracts using Great Expectations in CI/CD, reducing downstream Looker dashboard incidents by 74%.</li>
        <li>Standardized role-based access controls and PII masking across 42 schemas ahead of annual SOC 2 Type II audit.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-row"><span>Data Engineer II — NorthStar Financial Tech</span><span>Jul 2019 – Jan 2022</span></div>
      <div class="entry-sub"><span>Automated Credit Risk &amp; Fraud Feature Store</span><span>San Francisco, CA</span></div>
      <ul class="b">
        <li>Designed Python &amp; Airflow feature pipelines serving 60+ ML scoring models with sub-15-minute freshness SLAs.</li>
        <li>Migrated 14TB of PostgreSQL transaction history to AWS Redshift + S3 Parquet, accelerating analyst queries by 8.4x.</li>
        <li>Collaborated with Risk Science teams to ship 12 production fraud signals saving $2.1M in annual chargebacks.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-row"><span>Analytics Engineer — SoundMetrics Labs</span><span>Jun 2017 – Jun 2019</span></div>
      <div class="entry-sub"><span>B2B Product Telemetry</span><span>Portland, OR</span></div>
      <ul class="b">
        <li>Built self-serve LookML semantic layers and automated cohort retention models used daily by 150+ product managers.</li>
      </ul>
    </div>

    <div class="sec-title">Education &amp; Certifications</div>
    <div class="entry" style="margin-bottom:0;">
      <div class="entry-row"><span>B.S. in Computer Science &amp; Statistics — University of Washington</span><span>Seattle, WA · 2017</span></div>
      <div style="font-size:8.8pt; color:#374151; margin-top:4px;"><strong>Certifications:</strong> SnowPro Core Certified · dbt Analytics Engineering Certification · AWS Data Analytics – Specialty</div>
    </div>
  </div></body></html>`;
}

function buildEb2NiwEndeavorHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .hdr-row { border-bottom: 1.5px solid #111827; padding-bottom: 6px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: baseline; }
    .hdr-row .title { font-size: 13pt; font-weight: 700; }
    .hdr-row .meta { font-size: 8.8pt; color: #4b5563; }
    .niw-p { font-family: Georgia, 'Times New Roman', serif; font-size: 10pt; line-height: 1.52; color: #111827; text-align: justify; margin-bottom: 10px; }
  </style></head><body>
  <div class="page">
    <div class="hdr-row">
      <span class="title serif">EB-2 NIW PROPOSED ENDEAVOR &amp; DHANASAR SUMMARY</span>
      <span class="meta">Petitioner: Dr. Benjamin L. Scott · Cambridge, MA</span>
    </div>

    <table class="clean" style="margin-top:0;">
      <tbody>
        <tr><th style="width:24%;">Petitioner Name</th><td style="width:26%;">Dr. Benjamin L. Scott, Ph.D.</td><th style="width:24%;">Field of Endeavor</th><td>Grid-Scale Battery &amp; Clean Energy Storage</td></tr>
        <tr><th>Highest Degree</th><td>Ph.D. in Materials Science (MIT, 2022)</td><th>Citation Impact</th><td>11 Peer-Reviewed Papers · 480+ Citations</td></tr>
      </tbody>
    </table>

    <div class="sec-title">Executive Summary of Proposed Endeavor</div>
    <p class="niw-p">My proposed endeavor in the United States is to advance solid-state sodium-ion cathode architectures and fast-charging battery management algorithms for utility-scale renewable energy storage. Specifically, I will lead applied R&amp;D to replace supply-constrained lithium and cobalt chemistries with abundant domestic materials capable of sustaining 4,000+ charge-discharge cycles at sub-zero temperatures—directly strengthening US electrical grid resilience and lowering levelized storage costs.</p>

    <div class="sec-title">Prong 1: Substantial Merit and National Importance</div>
    <p class="niw-p">The US Department of Energy identifies grid-scale energy storage as critical national infrastructure for integrating solar and wind generation and preventing seasonal grid blackouts. Current lithium-ion installations rely heavily on imported critical minerals and face thermal-runaway risks. My research directly addresses both vulnerabilities by developing non-flammable, cobalt-free sodium-ion cell chemistries suitable for domestic manufacturing. Prior results published in <em>Advanced Energy Materials</em> and <em>Journal of Power Sources</em> demonstrate a 28% energy-density gain over baseline sodium-ion cells while cutting raw cathode material costs by 36%.</p>

    <div class="sec-title">Prong 2: Well-Positioned to Advance the Proposed Endeavor</div>
    <p class="niw-p">I possess a proven record of scientific leadership and industrial translation in battery electrochemistry:</p>
    <ul class="b">
      <li><strong>Doctoral &amp; Postdoctoral Training:</strong> Earned Ph.D. in Materials Science &amp; Engineering at MIT (2022), followed by two years leading cell-prototyping projects at a DOE-affiliated clean-energy laboratory.</li>
      <li><strong>Peer-Reviewed Record &amp; Citations:</strong> Authored 11 peer-reviewed journal articles (6 first-author) with 480+ independent citations across 24 countries, plus 2 granted US utility patents on solid-electrolyte interfaces.</li>
      <li><strong>Peer Review &amp; Federal Impact:</strong> Served as invited reviewer for 18 manuscripts in <em>ACS Energy Letters</em> and <em>Electrochimica Acta</em>, and contributed experimental data to a $3.4M DOE ARPA-E grid-storage grant.</li>
    </ul>
  </div>

  <div class="page">
    <div class="hdr-row">
      <span class="title serif" style="font-size:10.5pt;">EB-2 NIW PROPOSED ENDEAVOR — DR. BENJAMIN L. SCOTT</span>
      <span class="meta">Page 2 of 2</span>
    </div>

    <div class="sec-title" style="margin-top:4px;">Prong 3: On Balance, Beneficial to Waive the Job Offer &amp; Labor Certification</div>
    <p class="niw-p">Requiring a standard PERM labor certification would delay or restrict my ability to collaborate across national laboratories, domestic battery manufacturers, and utility pilot deployments. Unlike a narrowly scoped corporate role, my endeavor generates broad national benefits through open scientific publications, patent licensing to multiple US clean-tech startups, and technical advisory support for grid-modernization standards. Even assuming qualified US workers exist in general materials engineering, my unique combination of solid-state sodium-ion synthesis and embedded electrochemical impedance modeling cannot be readily substituted without losing substantial momentum on active domestic storage initiatives.</p>

    <div class="sec-title">36-Month US Execution &amp; Commercialization Plan</div>
    <table class="clean">
      <thead><tr><th>Timeline</th><th>Milestone</th><th>Verifiable National Deliverable</th></tr></thead>
      <tbody>
        <tr><td>Months 1–12</td><td>Pouch-Cell Scale-Up</td><td>Validate 5Ah cobalt-free sodium-ion pouch cells at -20°C with partner US pilot line.</td></tr>
        <tr><td>Months 13–24</td><td>Patent &amp; Standards Filing</td><td>File 2 continuation patents on solid-electrolyte coatings; publish open cycle-life dataset.</td></tr>
        <tr><td>Months 25–36</td><td>Utility Microgrid Pilot</td><td>Deploy 250 kWh demonstration rack with regional US utility partner to verify 4,000-cycle SLA.</td></tr>
      </tbody>
    </table>

    <div class="sec-title">Key Documentary Exhibits Checklist (Form I-140)</div>
    <ul class="b">
      <li><strong>Exhibit A:</strong> Official Ph.D. diploma, transcripts, and current CV.</li>
      <li><strong>Exhibit B:</strong> Google Scholar citation report (480+ citations) and full-text copies of top 6 first-author papers.</li>
      <li><strong>Exhibit C:</strong> USPTO patent certificates (2 granted patents) and DOE ARPA-E grant award acknowledgment.</li>
      <li><strong>Exhibit D:</strong> 5 expert recommendation letters (3 independent experts + 2 dependent collaborators).</li>
    </ul>
  </div></body></html>`;
}

function buildEb2NiwRecLetterHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .addr { font-size: 9.3pt; line-height: 1.46; color: #1f2937; margin-bottom: 12px; }
  </style></head><body>
  <div class="page">
    <div class="letterhead">
      <h1 class="serif">DR. CATHERINE M. HAYES, Ph.D.</h1>
      <div class="meta">Professor of Chemical &amp; Materials Engineering · Cambridge, MA · c.hayes.demo@university.edu · (617) 555-0139</div>
    </div>

    <div class="addr">
      <strong>Date:</strong> December 5, 2025<br><br>
      <strong>To:</strong> U.S. Citizenship and Immigration Services (USCIS)<br>
      <strong>Re:</strong> Form I-140 EB-2 National Interest Waiver Petition of <strong>Dr. Benjamin L. Scott</strong>
    </div>

    <p class="prose">Dear Immigration Officer,</p>
    <p class="prose">I am writing as an <strong>independent expert</strong> in electrochemical energy storage to provide my strongest endorsement for the EB-2 National Interest Waiver petition of Dr. Benjamin L. Scott. I have never worked with, supervised, or co-authored with Dr. Scott; I know him strictly through his widely cited publications, his granted US patents, and his presentations at the Electrochemical Society annual meetings.</p>
    <p class="prose">Dr. Scott's work on cobalt-free, solid-state sodium-ion cathode architectures addresses one of the most urgent bottlenecks in US clean-energy infrastructure: reducing domestic reliance on foreign lithium and cobalt supply chains while preventing thermal runaway in utility-scale battery installations. His landmark paper in <em>Advanced Energy Materials</em>—which demonstrated a 28% energy-density improvement and a 36% reduction in cathode material cost—has been cited extensively by independent research groups worldwide, including my own laboratory.</p>
    <p class="prose">In my professional judgment as a tenured professor and principal investigator on federal energy-storage grants, Dr. Scott stands among the top 2% of early-career battery researchers in the United States. Few investigators combine deep synthetic chemistry expertise with practical pouch-cell engineering and impedance diagnostics at his level. His two granted US patents provide actionable manufacturing pathways that are already influencing domestic pilot lines.</p>
    <p class="prose">Because Dr. Scott's ongoing research directly supports US grid reliability and domestic critical-mineral independence, waiving the job-offer and labor-certification requirements is clearly in the national interest of the United States. I recommend approval of his EB-2 NIW petition without reservation.</p>

    <p class="prose" style="margin-top:16px; margin-bottom:0;">Sincerely,<br><br><strong>Catherine M. Hayes, Ph.D.</strong><br>Professor of Materials Engineering · Fellow, Electrochemical Society</p>
  </div></body></html>`;
}

const TEMPLATES = [
  { slug: 'workday-greenhouse-ats-resume', pages: 1, html: buildWorkdayResumeHtml },
  { slug: 'eb2-niw-proposed-endeavor-statement', pages: 2, html: buildEb2NiwEndeavorHtml },
  { slug: 'eb2-niw-recommendation-letter-sample', pages: 1, html: buildEb2NiwRecLetterHtml },
];

for (const t of TEMPLATES) {
  fs.writeFileSync(path.join(HTML_DIR, `${t.slug}.html`), t.html(), 'utf8');
}

function h1(text) {
  return new Paragraph({
    spacing: { before: 200, after: 80 },
    border: { bottom: { color: '111827', space: 4, style: BorderStyle.SINGLE, size: 8 } },
    children: [new TextRun({ text: text.toUpperCase(), bold: true, size: 22, color: '111827' })],
  });
}
function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: opts.after ?? 100 },
    alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    children: [new TextRun({ text, size: opts.size ?? 21, bold: Boolean(opts.bold), italics: Boolean(opts.italics), color: opts.color ?? '1F2937' })],
  });
}
function b(text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60 },
    children: [new TextRun({ text, size: 20, color: '1F2937' })],
  });
}

async function saveDocx(slug, children) {
  const doc = new Document({
    sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 900, right: 900, bottom: 900, left: 900 } } }, children }],
  });
  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync(path.join(DOCX_DIR, `${slug}.docx`), buf);
}

await saveDocx('workday-greenhouse-ats-resume', [
  p('EMILY J. PARKER', { size: 30, bold: true, center: true, after: 40 }),
  p('Senior Product & Data Engineer | Workday & Greenhouse ATS-Compliant Format', { size: 20, bold: true, center: true, after: 40 }),
  p('Seattle, WA | email@example.com | (206) 555-0174 | linkedin.com/in/your-profile', { size: 19, color: '4B5563', center: true, after: 140 }),
  h1('Summary'),
  p('Data and analytics engineer with 7+ years of experience building Snowflake, dbt, Python, and Spark pipelines. Reduced warehouse compute spend by $410K/year and improved SLA freshness under 5 minutes.'),
  h1('Skills'),
  p('Data Engineering: Python, SQL, Snowflake, dbt, Apache Spark, Airflow, Kafka, BigQuery\nCloud & Governance: AWS (Glue, EMR, Redshift, S3), Terraform, Docker, Looker, SOC 2'),
  h1('Experience'),
  p('Senior Data Engineer — Cascade Commerce Group (Feb 2022 – Present)', { bold: true }),
  b('Re-architected 180+ Spark batch jobs into incremental dbt + Snowflake models, cutting compute spend by $410,000/year.'),
  b('Built Kafka-to-Snowflake pipelines sustaining 95,000 events/sec with 99.99% reliability.'),
  p('Data Engineer II — NorthStar Financial Tech (Jul 2019 – Jan 2022)', { bold: true }),
  b('Designed Python & Airflow feature pipelines serving 60+ ML models with sub-15-minute freshness SLAs.'),
  h1('Education & Certifications'),
  p('B.S. in Computer Science & Statistics — University of Washington (2017) | SnowPro Core | dbt Certified'),
]);

await saveDocx('eb2-niw-proposed-endeavor-statement', [
  h1('EB-2 NIW Proposed Endeavor & Dhanasar 3-Prong Summary'),
  p('Petitioner: Dr. Benjamin L. Scott, Ph.D. | Field: Grid-Scale Battery & Clean Energy Storage', { bold: true }),
  h1('Executive Summary of Proposed Endeavor'),
  p('Describe your exact US endeavor in 4–5 concrete sentences: what technical/clinical/economic problem you solve, how your methods work, and the measurable US national benefit.'),
  h1('Prong 1: Substantial Merit and National Importance'),
  p('Cite federal agency priorities (DOE, NIH, NSF, White House initiatives) and quantify the impact of your published research or commercial deployments.'),
  h1('Prong 2: Well-Positioned to Advance the Proposed Endeavor'),
  b('Education & Training: Ph.D. / M.S. in [Field] from [University].'),
  b('Independent Impact: [X] peer-reviewed publications, [X] citations, [X] granted patents, peer-review service.'),
  h1('Prong 3: On Balance, Beneficial to Waive Labor Certification'),
  p('Explain why your work spans multiple US institutions, open standards, or urgent national timelines that cannot wait for PERM labor certification.'),
]);

await saveDocx('eb2-niw-recommendation-letter-sample', [
  h1('EB-2 NIW Independent Expert Recommendation Letter'),
  p('To: U.S. Citizenship and Immigration Services (USCIS)\nRe: Form I-140 EB-2 National Interest Waiver Petition of [Petitioner Name]', { bold: true }),
  p('Dear Immigration Officer,'),
  p('I am writing as an independent expert in [Field] to provide my strongest endorsement for the EB-2 National Interest Waiver petition of [Petitioner Name]. I have never worked with or supervised [Petitioner]; I know their work strictly through their peer-reviewed publications and conference presentations.'),
  p('Detail 2–3 specific breakthroughs by the petitioner, their citation/adoption impact on independent labs, and why waiving PERM labor certification serves the US national interest.'),
  p('Sincerely,\n[Recommender Name, Ph.D.]\n[Title, University / Organization]'),
]);

console.log(`Generated ${TEMPLATES.length} Wave 2 HTML & .docx files.`);
