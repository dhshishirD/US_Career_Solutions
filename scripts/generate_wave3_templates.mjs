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
const HTML_DIR = path.join(ROOT, 'tmp_wave3_html');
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
  table.clean th, table.clean td { border: 1px solid #d1d5db; padding: 5px 8px; text-align: left; vertical-align: top; }
  table.clean th { background: #f3f4f6; font-weight: 700; color: #111827; font-size: 8pt; text-transform: uppercase; }
  .letterhead { border-bottom: 2px solid #111827; padding-bottom: 10px; margin-bottom: 14px; }
  .letterhead h1 { font-size: 17pt; font-weight: 700; color: #111827; }
  .letterhead .meta { font-size: 8.8pt; color: #4b5563; margin-top: 3px; }
`;

function buildRnResumeHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .res-head { text-align: center; border-bottom: 1.8px solid #111827; padding-bottom: 8px; margin-bottom: 10px; }
    .res-head h1 { font-size: 18.5pt; font-weight: 700; letter-spacing: 0.04em; }
    .res-head .role { font-size: 9.5pt; font-weight: 600; color: #1f2937; margin-top: 2px; }
    .res-head .meta { font-size: 8.5pt; color: #4b5563; margin-top: 3px; }
  </style></head><body>
  <div class="page">
    <div class="res-head">
      <h1 class="serif">RACHEL M. BENNETT, BSN, RN, CCRN</h1>
      <div class="role">Critical Care &amp; Telemetry Registered Nurse · NCLEX-RN Passed · Schedule A EB-3 Direct-Hire Ready</div>
      <div class="meta">Chicago, IL · rachel.bennett.demo@email.com · (312) 555-0162 · Compact RN License #RN-000000</div>
    </div>

    <div class="sec-title" style="margin-top:4px;">Clinical Summary</div>
    <p class="prose" style="font-size:9pt; line-height:1.42; margin-bottom:6px;">Registered Nurse with 5+ years of acute-care ICU and telemetry experience in 600-bed Level I trauma centers. Proficient in Epic EHR documentation, ventilator titration, vasoactive drip management, and rapid-response triage. Holds active NCLEX-RN pass, CGFNS VisaScreen, and BLS/ACLS/CCRN credentials.</p>

    <div class="sec-title">Licensure, Certifications &amp; Clinical Systems</div>
    <p style="font-size:8.9pt; line-height:1.45; color:#1f2937; margin-bottom:6px;">
      <strong>Licensure &amp; Screening:</strong> Active US RN License (Compact eNLC) · NCLEX-RN Passed · CGFNS VisaScreen Certificate<br>
      <strong>Certifications:</strong> CCRN (Critical Care), ACLS, BLS, NIH Stroke Scale (NIHSS), PALS<br>
      <strong>Clinical Competencies:</strong> Epic Inpatient EHR, Ventilator &amp; CRRT Management, Arterial Lines, Sepsis Bundles, HIPAA
    </p>

    <div class="sec-title">Clinical Experience</div>
    <div class="entry">
      <div class="entry-row"><span>Rush University Medical Center — ICU Registered Nurse</span><span>Mar 2022 – Present</span></div>
      <div class="entry-sub"><span>28-Bed Medical-Surgical Intensive Care Unit (Level I Trauma Center)</span><span>Chicago, IL</span></div>
      <ul class="b">
        <li>Managed 1:1 and 1:2 high-acuity ICU patient assignments requiring mechanical ventilation, CRRT, and titrated vasopressors.</li>
        <li>Reduced unit CLABSI incidents by 34% over 12 months by co-leading daily central-line bundle audits in Epic EHR.</li>
        <li>Served as Charge Nurse relief twice weekly, coordinating bed flow and rapid-response transfers for 28 beds.</li>
        <li>Precepted 6 newly hired BSN nurses on hemodynamic monitoring, arterial line care, and code-blue protocols.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-row"><span>Northwestern Memorial Hospital — Step-Down / Telemetry RN</span><span>Jul 2019 – Feb 2022</span></div>
      <div class="entry-sub"><span>36-Bed Cardiac Progressive Care Unit</span><span>Chicago, IL</span></div>
      <ul class="b">
        <li>Monitored continuous 5-lead ECG telemetry for 3–4 post-cardiac-surgery patients per shift, escalating arrhythmias within 2 minutes.</li>
        <li>Achieved 98% medication-administration barcoding compliance (BCMA) across 4,500+ annual high-alert doses.</li>
        <li>Collaborated with case managers and physical therapy to cut average discharge-readiness delays by 18%.</li>
      </ul>
    </div>

    <div class="sec-title">Education &amp; English Proficiency</div>
    <div class="entry" style="margin-bottom:0;">
      <div class="entry-row"><span>Bachelor of Science in Nursing (BSN) — University of Illinois Chicago</span><span>May 2019</span></div>
      <div style="font-size:8.8pt; color:#374151; margin-top:4px;"><strong>VisaScreen / English:</strong> CGFNS VisaScreen Verified · IELTS Academic 8.0 (Speaking 8.0)</div>
    </div>
  </div></body></html>`;
}

function buildNurseCoverHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .addr { font-size: 9.4pt; line-height: 1.48; color: #1f2937; margin-bottom: 14px; }
  </style></head><body>
  <div class="page">
    <div class="letterhead">
      <h1 class="serif">RACHEL M. BENNETT, BSN, RN, CCRN</h1>
      <div class="meta">Critical Care Registered Nurse · rachel.bennett.demo@email.com · (312) 555-0162 · Schedule A EB-3 Ready</div>
    </div>

    <div class="addr">
      <strong>Date:</strong> December 10, 2025<br><br>
      <strong>To:</strong> Nurse Recruitment &amp; ICU Nursing Leadership<br>
      [Hospital / Health System Name]<br>
      [City, State ZIP]
    </div>

    <p class="prose" style="font-weight:700;">Re: Registered Nurse — Intensive Care Unit (Direct-Hire Schedule A EB-3 Candidate)</p>

    <p class="prose">Dear Nurse Recruitment Team,</p>
    <p class="prose">I am writing to apply for the <strong>Registered Nurse (ICU / Critical Care)</strong> position at <strong>[Hospital Name]</strong>. With more than five years of bedside critical care and cardiac telemetry experience in high-volume academic medical centers, I am eager to support your nursing team and patient-safety mission.</p>
    <p class="prose">In my current ICU role at Rush University Medical Center, I manage 1:1 and 1:2 high-acuity assignments involving mechanical ventilation, CRRT, and vasoactive infusions, while serving as relief Charge Nurse for a 28-bed unit. I also co-led Epic EHR central-line bundle audits that helped reduce unit CLABSI rates by 34% over 12 months. Previously, at Northwestern Memorial Hospital, I maintained 98% BCMA medication safety compliance across a 36-bed cardiac step-down unit.</p>
    <p class="prose">For direct-hire immigration readiness: I hold a BSN, an active <strong>NCLEX-RN pass</strong>, a verified <strong>CGFNS VisaScreen certificate</strong>, and BLS/ACLS/CCRN certifications. Because Registered Nurses qualify under <strong>USCIS Schedule A Group I</strong>, [Hospital Name] can file Form I-140 directly without the 18–24 month PERM labor certification step—allowing a streamlined, direct hospital hire.</p>
    <p class="prose">Thank you for your time and consideration. I welcome the opportunity to discuss how my critical-care experience can contribute to [Hospital Name].</p>

    <p class="prose" style="margin-top:14px; margin-bottom:0;">Sincerely,<br><br><strong>Rachel M. Bennett, BSN, RN, CCRN</strong><br>rachel.bennett.demo@email.com · (312) 555-0162</p>
  </div></body></html>`;
}

function buildI983SampleHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .hdr-row { border-bottom: 1.5px solid #111827; padding-bottom: 6px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: baseline; }
    .hdr-row .title { font-size: 13pt; font-weight: 700; }
    .hdr-row .meta { font-size: 8.8pt; color: #4b5563; }
    .box-label { font-size: 8.2pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #111827; background: #f3f4f6; padding: 4px 8px; border: 1px solid #d1d5db; border-bottom: 0; }
    .box-body { border: 1px solid #d1d5db; padding: 8px 10px; font-size: 9pt; line-height: 1.46; color: #1f2937; margin-bottom: 10px; }
  </style></head><body>
  <div class="page">
    <div class="hdr-row">
      <span class="title serif">FORM I-983 TRAINING PLAN — SECTION 5 SAMPLE</span>
      <span class="meta">24-Month STEM OPT Extension · Student: Kevin A. Foster, M.S.</span>
    </div>

    <table class="clean" style="margin-top:0;">
      <tbody>
        <tr><th style="width:24%;">F-1 Student Name</th><td style="width:26%;">Kevin A. Foster</td><th style="width:24%;">STEM CIP Code</th><td>11.0701 (Computer Science)</td></tr>
        <tr><th>E-Verify Employer</th><td>CloudScale Systems Inc. (E-Verify #000000)</td><th>Job Title</th><td>Software Engineer II (Full-Time, 40 hrs/wk)</td></tr>
        <tr><th>Direct Supervisor</th><td>Laura K. Stevens, Engineering Manager</td><th>Training Site</th><td>100 Federal St, Boston, MA 02110</td></tr>
      </tbody>
    </table>

    <div class="box-label">Section 5 · Student Role &amp; Practical Training Description</div>
    <div class="box-body">
      As a Software Engineer II on the Distributed Data Infrastructure team, Kevin Foster will design, test, and maintain fault-tolerant microservices in Go, TypeScript, and PostgreSQL. Daily responsibilities include building idempotent API endpoints, writing automated integration tests, participating in bi-weekly sprint architecture reviews, and profiling query latency under production loads. All tasks directly apply graduate coursework in Distributed Systems, Database Internals, and Software Engineering.
    </div>

    <div class="box-label">Section 5 · Goals &amp; Objectives (How Training Relates to STEM Degree)</div>
    <div class="box-body">
      1. <strong>Months 1–8 (System Architecture &amp; Reliability):</strong> Master production observability (OpenTelemetry, Prometheus), design schema migrations for multi-terabyte PostgreSQL clusters, and reduce p99 API latency by 25%.<br>
      2. <strong>Months 9–16 (Cloud Infrastructure &amp; Security):</strong> Lead containerized deployments on AWS ECS and Kubernetes with Terraform, implementing automated CI/CD security scanning and SOC 2 access controls.<br>
      3. <strong>Months 17–24 (Technical Leadership):</strong> Author design RFCs for cross-team data pipelines, conduct code reviews for junior engineers, and deliver an internal engineering tech talk on distributed consensus.
    </div>

    <div class="box-label">Section 5 · Employer Oversight &amp; Supervision</div>
    <div class="box-body" style="margin-bottom:0;">
      Kevin will be supervised directly by Laura K. Stevens (Engineering Manager, 10+ years experience) through daily standups, weekly 1-on-1 coaching sessions, and formal bi-annual performance evaluations. Every pull request undergoes peer review and automated CI verification prior to deployment.
    </div>
  </div>

  <div class="page">
    <div class="hdr-row">
      <span class="title serif" style="font-size:10.5pt;">FORM I-983 TRAINING PLAN — SECTION 5 &amp; COMPLIANCE</span>
      <span class="meta">Page 2 of 2</span>
    </div>

    <div class="box-label">Section 5 · Measures &amp; Assessments (How Learning Is Evaluated)</div>
    <div class="box-body">
      Progress is measured quarterly using objective engineering metrics: (a) pull-request code quality and test coverage (&gt;85%), (b) completion of assigned sprint milestones and RFC design documents, (c) service uptime SLA (&ge;99.95%), and (d) written 12-month and 24-month STEM OPT Self-Evaluations reviewed and signed by the supervisor.
    </div>

    <div class="sec-title">Employer Attestation &amp; Compliance Summary (Section 4 &amp; 6)</div>
    <table class="clean">
      <thead><tr><th>Requirement</th><th>USCIS / ICE SEVP Standard</th><th>Verification Note</th></tr></thead>
      <tbody>
        <tr><td>E-Verify Enrollment</td><td>Employer must be active in E-Verify</td><td>Enter 5–7 digit E-Verify Company ID in Section 3</td></tr>
        <tr><td>Minimum Hours</td><td>At least 20 hours per week</td><td>Paid position; compensation commensurate with US peers</td></tr>
        <tr><td>Bona Fide Employer-Employee</td><td>Direct supervision by employer</td><td>No 1099 independent contracting; W-2 payroll required</td></tr>
        <tr><td>Reporting Deadlines</td><td>12-month &amp; 24-month evaluations</td><td>Submit signed Evaluation pages to DSO within 10 days</td></tr>
      </tbody>
    </table>

    <div class="sec-title">Checklist Before Submitting Form I-983 to Your DSO</div>
    <ul class="b">
      <li><strong>Wet or Compliant Digital Signatures:</strong> Ensure student (Section 1), employer official (Section 4 &amp; 6) all sign and date in the correct boxes.</li>
      <li><strong>File 90 Days Before Post-Completion OPT Expires:</strong> Allows DSO to issue the STEM OPT I-20 so Form I-765 reaches USCIS on time.</li>
      <li><strong>Keep Copies Forever:</strong> Retain every signed I-983 and evaluation for future H-1B or Green Card (Form I-485) status audits.</li>
    </ul>
  </div></body></html>`;
}

function buildStemOptLetterHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .addr { font-size: 9.4pt; line-height: 1.48; color: #1f2937; margin-bottom: 14px; }
  </style></head><body>
  <div class="page">
    <div class="letterhead">
      <h1 class="serif">KEVIN A. FOSTER, M.S.</h1>
      <div class="meta">Software Engineer II · Boston, MA · kevin.foster.demo@email.com · (617) 555-0155 · F-1 STEM OPT Eligible</div>
    </div>

    <div class="addr">
      <strong>Date:</strong> December 10, 2025<br><br>
      <strong>To:</strong> Laura K. Stevens, Engineering Manager &amp; People Operations Team<br>
      CloudScale Systems Inc.<br>
      100 Federal St, Boston, MA 02110
    </div>

    <p class="prose" style="font-weight:700;">Subject: Request for 24-Month STEM OPT Extension Support (Form I-983) — Zero Filing Cost to Employer</p>

    <p class="prose">Dear Laura and People Operations Team,</p>
    <p class="prose">Thank you for your continued support during my first year on F-1 Post-Completion OPT at CloudScale Systems. Because my M.S. in Computer Science (CIP Code 11.0701) qualifies as a DHS-designated STEM degree and CloudScale Systems is enrolled in <strong>E-Verify</strong>, I am eligible for a <strong>24-month STEM OPT work authorization extension</strong>.</p>
    <p class="prose">To help make this completely straightforward for your team, I want to highlight three key facts:</p>
    <ul class="b" style="margin-bottom:10px;">
      <li><strong>Zero Government Filing Fees for the Employer:</strong> I pay the USCIS Form I-765 filing fee personally; there is no legal or government petition fee required from CloudScale Systems.</li>
      <li><strong>No Lottery or Cap:</strong> Unlike H-1B, STEM OPT is an administrative extension of my existing F-1 work authorization—requiring only a training plan (Form I-983) signed by my manager and HR.</li>
      <li><strong>Drafted Ready for Review:</strong> I have already drafted Section 5 of Form I-983 summarizing my daily engineering work, learning goals, and quarterly evaluation metrics (attached for your review).</li>
    </ul>
    <p class="prose">If everything looks accurate, we simply need your signature in Section 4 (Employer Official) and Section 6 (Supervisor) along with CloudScale's E-Verify Company ID number in Section 3. Once signed, I will submit it to my university's International Students Office (DSO) to issue my updated I-20.</p>
    <p class="prose">Please let me know if you have any questions or would like to review the draft together this week.</p>

    <p class="prose" style="margin-top:14px; margin-bottom:0;">Best regards,<br><br><strong>Kevin A. Foster, M.S.</strong><br>Software Engineer II · kevin.foster.demo@email.com</p>
  </div></body></html>`;
}

const TEMPLATES = [
  { slug: 'schedule-a-rn-us-resume', pages: 1, html: buildRnResumeHtml },
  { slug: 'schedule-a-nurse-cover-letter', pages: 1, html: buildNurseCoverHtml },
  { slug: 'stem-opt-form-i983-training-plan-sample', pages: 2, html: buildI983SampleHtml },
  { slug: 'stem-opt-employer-request-letter', pages: 1, html: buildStemOptLetterHtml },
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
    children: [new TextRun({ text, size: opts.size ?? 21, bold: Boolean(opts.bold), color: opts.color ?? '1F2937' })],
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

await saveDocx('schedule-a-rn-us-resume', [
  p('RACHEL M. BENNETT, BSN, RN, CCRN', { size: 30, bold: true, center: true, after: 40 }),
  p('Critical Care & Telemetry Registered Nurse | NCLEX-RN Passed | Schedule A EB-3 Ready', { size: 20, bold: true, center: true, after: 40 }),
  p('Chicago, IL | email@example.com | (312) 555-0162 | Compact RN License #', { size: 19, color: '4B5563', center: true, after: 140 }),
  h1('Clinical Summary'),
  p('Registered Nurse with 5+ years of acute-care ICU and telemetry experience. Proficient in Epic EHR, ventilator titration, vasoactive infusions, and rapid-response triage. Holds active NCLEX-RN pass, CGFNS VisaScreen, and BLS/ACLS/CCRN credentials.'),
  h1('Licensure & Certifications'),
  p('US RN License (eNLC Compact) | NCLEX-RN Passed | CGFNS VisaScreen | CCRN | ACLS | BLS | NIHSS'),
  h1('Clinical Experience'),
  p('Rush University Medical Center — ICU Registered Nurse (Mar 2022 – Present)', { bold: true }),
  b('Managed 1:1 and 1:2 high-acuity ICU assignments (ventilation, CRRT, vasoactive drips); co-led Epic CLABSI audits cutting rates by 34%.'),
  b('Served as relief Charge Nurse for 28 beds and precepted 6 newly hired BSN nurses.'),
  p('Northwestern Memorial Hospital — Cardiac Step-Down RN (Jul 2019 – Feb 2022)', { bold: true }),
  b('Monitored 5-lead telemetry for 3–4 post-cardiac patients/shift with 98% BCMA medication safety compliance.'),
  h1('Education'),
  p('B.S. in Nursing (BSN) — University of Illinois Chicago (2019) | IELTS Academic 8.0'),
]);

await saveDocx('schedule-a-nurse-cover-letter', [
  h1('Schedule A EB-3 Registered Nurse Cover Letter'),
  p('To: Nurse Recruitment & ICU Leadership, [Hospital Name]\nRe: Registered Nurse — Intensive Care Unit (Direct-Hire Schedule A EB-3 Candidate)', { bold: true }),
  p('Dear Nurse Recruitment Team,'),
  p('I am writing to apply for the Registered Nurse (ICU) position at [Hospital Name]. With 5+ years of acute-care ICU and telemetry experience, I am eager to support your nursing team.'),
  p('At Rush University Medical Center, I manage 1:1 and 1:2 high-acuity ICU assignments and co-led Epic EHR central-line audits that reduced CLABSI rates by 34%.'),
  p('For direct-hire immigration readiness: I hold a BSN, active NCLEX-RN pass, verified CGFNS VisaScreen certificate, and BLS/ACLS/CCRN. Under USCIS Schedule A Group I, [Hospital Name] can file Form I-140 directly without PERM labor certification.'),
  p('Sincerely,\n[Your Full Name, BSN, RN]\n[Email] | [Phone]'),
]);

await saveDocx('stem-opt-form-i983-training-plan-sample', [
  h1('Form I-983 Section 5 Training Plan Sample (24-Month STEM OPT)'),
  p('Student: [Your Name] | CIP Code: [XX.XXXX] | E-Verify Employer: [Company Name] (ID: #[E-Verify ID])', { bold: true }),
  h1('Student Role & Practical Training Description'),
  p('Describe your full-time (40 hrs/week) technical/engineering duties and explicitly connect them to your STEM degree coursework.'),
  h1('Goals & Objectives'),
  b('Months 1–8: System architecture, observability, and measurable reliability metrics.'),
  b('Months 9–16: Cloud infrastructure, security automation, and cross-team delivery.'),
  b('Months 17–24: Technical RFC ownership, code reviews, and mentorship.'),
  h1('Employer Oversight & Measures/Assessments'),
  p('Supervised directly by [Manager Name, Title] via weekly 1-on-1s, code reviews, and quarterly KPIs, with signed 12-month and 24-month evaluations submitted to the DSO.'),
]);

await saveDocx('stem-opt-employer-request-letter', [
  h1('STEM OPT Extension & Form I-983 Employer Request Email'),
  p('Subject: Request for 24-Month STEM OPT Extension Support (Form I-983) — Zero Filing Cost to Employer', { bold: true }),
  p('Dear [Manager Name] and People Operations Team,'),
  p('Because my STEM degree qualifies under DHS rules and [Company Name] participates in E-Verify, I am eligible for a 24-month STEM OPT work authorization extension.'),
  b('Zero government filing fees for the employer (I pay Form I-765 personally).'),
  b('No lottery or cap—simply an extension of existing F-1 OPT authorization.'),
  b('I have drafted Section 5 of Form I-983 for your review and signature in Sections 4 & 6.'),
  p('Thank you for your support,\n[Your Full Name]'),
]);

console.log(`Generated ${TEMPLATES.length} Wave 3 HTML & .docx files.`);
