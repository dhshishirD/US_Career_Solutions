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
const HTML_DIR = path.join(ROOT, 'tmp_editorial_html');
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
    padding: 0.62in 0.72in;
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
    margin-top: 12px;
    margin-bottom: 6px;
  }
  .entry { margin-bottom: 8px; }
  .entry-row { display: flex; justify-content: space-between; align-items: baseline; font-size: 9.5pt; font-weight: 700; color: #111827; }
  .entry-sub { display: flex; justify-content: space-between; font-size: 8.8pt; color: #374151; font-style: italic; margin-bottom: 3px; }
  ul.b { list-style: disc; padding-left: 16px; }
  ul.b li { font-size: 9pt; line-height: 1.38; color: #1f2937; margin-bottom: 3px; }
  p.prose { font-size: 9.6pt; line-height: 1.5; color: #1f2937; margin-bottom: 9px; }
  table.clean { width: 100%; border-collapse: collapse; margin: 8px 0 12px; font-size: 8.8pt; }
  table.clean th, table.clean td { border: 1px solid #d1d5db; padding: 5px 8px; text-align: left; }
  table.clean th { background: #f3f4f6; font-weight: 700; color: #111827; font-size: 8pt; text-transform: uppercase; letter-spacing: 0.04em; }
  .letterhead { border-bottom: 2px solid #111827; padding-bottom: 10px; margin-bottom: 16px; }
  .letterhead h1 { font-size: 17pt; font-weight: 700; color: #111827; letter-spacing: 0.02em; }
  .letterhead .meta { font-size: 8.8pt; color: #4b5563; margin-top: 3px; }
`;

// 1. US Academic CV (TA/RA/GA) - 2 Pages
function buildAcademicCvHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .cv-hdr { text-align: center; border-bottom: 2px solid #111827; padding-bottom: 9px; margin-bottom: 10px; }
    .cv-hdr h1 { font-size: 19pt; font-weight: 700; letter-spacing: 0.04em; color: #111827; }
    .cv-hdr .sub { font-size: 9.2pt; color: #374151; margin-top: 2px; }
    .cv-hdr .contact { font-size: 8.5pt; color: #4b5563; margin-top: 4px; }
  </style></head><body>
  <div class="page">
    <div class="cv-hdr">
      <h1 class="serif">DANIEL R. MILLER</h1>
      <div class="sub">Ph.D. &amp; M.S. Applicant · Machine Learning, Distributed Systems &amp; Computer Vision</div>
      <div class="contact">Ann Arbor, MI · daniel.miller.demo@email.com · (734) 555-0192 · github.com/dmiller-ml · scholar.google.com/dmiller-demo</div>
    </div>

    <div class="sec-title" style="margin-top:4px;">Research Interests</div>
    <p class="prose" style="font-size:9pt; line-height:1.42; margin-bottom:6px;">Efficient multimodal foundation models, low-resource medical imaging, and fault-tolerant distributed training. Seeking a 50% FTE Graduate Research Assistantship (GRA) or Graduate Teaching Assistantship (GTA) for Fall 2026.</p>

    <div class="sec-title">Education</div>
    <div class="entry">
      <div class="entry-row"><span>University of Michigan — Ann Arbor</span><span>Ann Arbor, MI</span></div>
      <div class="entry-sub"><span>B.S. in Computer Science · GPA: 3.92 / 4.00 (Magna Cum Laude, Top 3%)</span><span>May 2024</span></div>
      <ul class="b">
        <li><strong>Honors Thesis:</strong> "Quantized Vision-Language Transformers for Edge Triage in Rural Radiology" (Advisor: Dr. Robert K. Vance).</li>
        <li><strong>Honors &amp; Coursework:</strong> University Honors (8 Semesters), Regents Merit Scholarship; Machine Learning (A+), Distributed Systems (A+), Statistical Inference (A).</li>
        <li><strong>Standardized Scores:</strong> GRE General: 326 (Quant: 168, Verbal: 158, AWA: 4.5).</li>
      </ul>
    </div>

    <div class="sec-title">Research Experience</div>
    <div class="entry">
      <div class="entry-row"><span>Michigan Center for AI &amp; Health Systems — Graduate Research Fellow</span><span>Jun 2024 – Present</span></div>
      <div class="entry-sub"><span>Supervised by Dr. Robert K. Vance · Co-authored 2 peer-reviewed manuscripts</span><span>Ann Arbor, MI</span></div>
      <ul class="b">
        <li>Designed a 4-bit mixed-precision pruning pipeline reducing chest X-ray ViT inference latency by 41% on NVIDIA Jetson Orin without AUROC degradation (0.934 vs. 0.936 baseline).</li>
        <li>Built an automated multi-node PyTorch DDP data-loader benchmark across 140,000 DICOM images, cutting epoch wall-time from 38 minutes to 14 minutes.</li>
        <li>Authored a reproducible Hugging Face evaluation harness adopted by 3 partner clinics for prospective validation.</li>
        <li>Mentored 2 junior undergraduate researchers on DICOM de-identification, calibration curves, and Slurm cluster job scheduling.</li>
      </ul>
    </div>
    <div class="entry">
      <div class="entry-row"><span>Systems &amp; Networking Lab, University of Michigan — Undergraduate Researcher</span><span>Jan 2023 – May 2024</span></div>
      <div class="entry-sub"><span>Supervised by Dr. Sarah E. Bennett · Distributed consensus &amp; gradient compression</span><span>Ann Arbor, MI</span></div>
      <ul class="b">
        <li>Implemented error-feedback top-k gradient sparsification in Go and PyTorch RPC, lowering cross-rack bandwidth usage by 63% across 8 worker nodes.</li>
        <li>Co-developed a fault-injection test suite simulating 15% packet loss and straggler nodes; presented findings at the Midwest Systems Symposium.</li>
      </ul>
    </div>

    <div class="sec-title">Publications &amp; Preprints</div>
    <ul class="b">
      <li><strong>Miller, D. R.</strong>, Vance, R. K., &amp; Bennett, S. E. (2025). "Edge-Quantized Vision-Language Triage for Low-Resource Chest Radiography." <em>IEEE Transactions on Medical Imaging</em> (Under Review, Minor Revision).</li>
      <li>Bennett, S. E., &amp; <strong>Miller, D. R.</strong> (2024). "Bandwidth-Aware Top-k Gradient Compression for Heterogeneous Clusters." <em>Proceedings of USENIX Workshop on ML Systems</em>, pp. 112–119.</li>
      <li><strong>Miller, D. R.</strong>, &amp; Carter, M. T. (2024). "Benchmarking Latency-Accuracy Tradeoffs in Clinical OCR Transformers." <em>arXiv preprint arXiv:2408.00000</em>.</li>
    </ul>

    <div class="sec-title">Selected Research Projects</div>
    <ul class="b">
      <li><strong>MedEdge-ViT (Open Source, 420+ GitHub Stars):</strong> Lightweight DICOM preprocessing and INT4 quantization toolkit with reproducible ONNX/TensorRT export scripts.</li>
      <li><strong>RaftKV-Go:</strong> Fault-tolerant distributed key-value store implementing Raft leader election, log compaction, and linearizable reads in Go.</li>
    </ul>
  </div>

  <div class="page">
    <div style="display:flex; justify-content:space-between; border-bottom:1.25px solid #111827; padding-bottom:4px; margin-bottom:10px; font-size:8.8pt; color:#374151;">
      <span class="serif" style="font-weight:700; color:#111827;">DANIEL R. MILLER — CURRICULUM VITAE</span>
      <span>Page 2 of 2</span>
    </div>

    <div class="sec-title" style="margin-top:4px;">Teaching &amp; Mentorship Experience (GTA Readiness)</div>
    <div class="entry">
      <div class="entry-row"><span>Dept. of Electrical Engineering &amp; Computer Science — Instructional Aide</span><span>Sep 2023 – May 2024</span></div>
      <div class="entry-sub"><span>Courses: EECS 445 (Machine Learning) &amp; EECS 483 (Compiler Construction)</span><span>140+ Enrolled Students</span></div>
      <ul class="b">
        <li>Led weekly 2-hour lab recitations for 60 juniors on PyTorch autograd, backpropagation, and CUDA memory profiling.</li>
        <li>Graded 480+ programming assignments and midterm scripts using standardized rubrics, earning a 4.8/5.0 student evaluation rating.</li>
        <li>Held 4 weekly office hours and authored 6 Git/Docker setup guides that reduced environment-related lab tickets by 55%.</li>
      </ul>
    </div>
    <div class="entry">
      <div class="entry-row"><span>Michigan Competitive Programming Club — Lead Instructor</span><span>Jun 2022 – Aug 2023</span></div>
      <div class="entry-sub"><span>Prepared 45 undergraduates for ICPC North Central Regional</span><span>Volunteer</span></div>
      <ul class="b">
        <li>Delivered 18 structured lectures on dynamic programming, graph algorithms, and amortized analysis; 4 mentored teams qualified for regionals.</li>
        <li>Authored 24 practice problem sets with automated test-case judges.</li>
      </ul>
    </div>

    <div class="sec-title">Technical &amp; Laboratory Skills</div>
    <table class="clean">
      <tbody>
        <tr><th style="width:26%;">Programming Languages</th><td>Python, C++, Go, TypeScript, SQL, Bash, LaTeX</td></tr>
        <tr><th>ML &amp; Vision Frameworks</th><td>PyTorch, JAX, Hugging Face Transformers, ONNX Runtime, TensorRT, scikit-learn</td></tr>
        <tr><th>Systems &amp; HPC</th><td>Linux, Docker, Slurm HPC, PyTorch DDP/FSDP, CUDA Profiling (Nsight), Git</td></tr>
        <tr><th>Experiment &amp; Stats</th><td>Weights &amp; Biases, Overleaf, Statistical Power Analysis, Calibration &amp; AUROC Testing</td></tr>
      </tbody>
    </table>

    <div class="sec-title">Honors, Grants &amp; Awards</div>
    <ul class="b">
      <li><strong>Regents Merit Scholarship (2020–2024):</strong> Awarded top 5% academic tuition stipend across all 8 undergraduate semesters.</li>
      <li><strong>ICPC North Central Regionalist (2023):</strong> Ranked 12th out of 180+ university teams.</li>
      <li><strong>Best Undergraduate Research Poster Award (2024):</strong> EECS Annual Research Symposium, University of Michigan.</li>
      <li><strong>MICCAI Edge-AI Workshop Travel Grant Nominee (2025):</strong> Selected for camera-ready workshop presentation.</li>
    </ul>

    <div class="sec-title">Academic Service &amp; Leadership</div>
    <ul class="b">
      <li><strong>Sub-Reviewer:</strong> IEEE Transactions on Medical Imaging &amp; MICCAI Edge-AI Workshop (2025).</li>
      <li><strong>Vice President, Michigan AI Society (2023–2024):</strong> Organized 5 faculty-led reading groups on LLM quantization and systems ML.</li>
    </ul>

    <div class="sec-title">Academic References</div>
    <table class="clean" style="margin-bottom:0;">
      <thead><tr><th>Thesis &amp; Research Advisor</th><th>Systems Lab &amp; Teaching Supervisor</th></tr></thead>
      <tbody>
        <tr>
          <td><strong>Dr. Robert K. Vance</strong><br>Professor, Dept. of EECS, Univ. of Michigan<br>r.vance.demo@umich.edu · (734) 555-0110</td>
          <td><strong>Dr. Sarah E. Bennett</strong><br>Associate Professor, Dept. of EECS, Univ. of Michigan<br>s.bennett.demo@umich.edu · (734) 555-0118</td>
        </tr>
      </tbody>
    </table>
  </div></body></html>`;
}

// 2. Cold Email to US Professor for Funding - 1 Page
function buildColdEmailHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .email-card { border: 1px solid #d1d5db; padding: 18px 22px; background: #ffffff; margin-top: 10px; }
    .email-hdr { border-bottom: 1px solid #e5e7eb; padding-bottom: 10px; margin-bottom: 14px; font-size: 9.2pt; line-height: 1.55; color: #374151; }
  </style></head><body>
  <div class="page">
    <div class="letterhead">
      <h1 class="serif">COLD EMAIL TO US PROFESSOR FOR FUNDED GRA / PhD</h1>
      <div class="meta">US Graduate Admissions Standard · Concise 185-Word Outreach Template (Attach 2-Page Academic CV Only)</div>
    </div>

    <div class="email-card">
      <div class="email-hdr">
        <strong>To:</strong> Professor [Last Name] &lt;[faculty]@university.edu&gt;<br>
        <strong>Subject:</strong> Prospective Fall 2026 PhD Student — Quantized Vision-Language Models (Ref: Your MICCAI 2025 Paper)<br>
        <strong>Attachment:</strong> Daniel_Miller_Academic_CV.pdf (2 pages, 180 KB)
      </div>
      <p class="prose">Dear Professor [Last Name],</p>
      <p class="prose">I am writing to express my strong interest in joining the <strong>[Lab Name]</strong> at <strong>[University Name]</strong> as a funded Ph.D. (or thesis M.S.) student starting Fall 2026. I recently read your group's paper, <em>"[Exact Paper Title]"</em>, and was particularly struck by your approach to reducing memory overhead in cross-attention layers—an idea that directly relates to my current research.</p>
      <p class="prose">I hold a B.S. in Computer Science from the University of Michigan (GPA 3.92/4.00, top 3%) and currently serve as a Research Fellow at the Michigan Center for AI &amp; Health Systems. My work focuses on 4-bit quantized Vision-Language Transformers, where I reduced edge inference latency by 41% across 140,000 clinical radiographs (manuscript in minor revision at <em>IEEE Transactions on Medical Imaging</em>). Previously, I built a distributed PyTorch DDP gradient-compression pipeline published at a USENIX ML Systems workshop.</p>
      <p class="prose">Given your lab's ongoing NSF-funded work on clinical multimodal AI, I would be excited to contribute immediately to your inference-efficiency benchmarks. I have attached my 2-page Academic CV (GRE 326) for your review.</p>
      <p class="prose">Could you let me know if you are recruiting funded GRA students for Fall 2026, and whether you might have 15 minutes for a brief Zoom conversation?</p>
      <p class="prose" style="margin-bottom:0;">Respectfully,<br><strong>Daniel R. Miller</strong><br>B.S. Computer Science, University of Michigan · GitHub: github.com/dmiller-ml · Scholar: scholar.google.com/dmiller-demo</p>
    </div>

    <div class="sec-title" style="margin-top:18px;">Why US Faculty Respond to This Structure</div>
    <table class="clean">
      <tbody>
        <tr><th style="width:28%;">1. Specific Paper Hook</th><td>Names one exact paper + technical mechanism in sentence 2—proves it is not a mass email.</td></tr>
        <tr><th>2. Quantified Proof</th><td>Leads with class rank (top 3%), concrete metric (41% latency cut), and peer-reviewed venue.</td></tr>
        <tr><th>3. Grant Alignment</th><td>Ties your skillset to the professor's active NSF/NIH grant so funding a GRA makes sense.</td></tr>
        <tr><th>4. Low-Friction Ask</th><td>Asks one clear yes/no question ("recruiting for Fall 2026 + 15-min Zoom") under 200 words.</td></tr>
      </tbody>
    </table>

    <div class="sec-title">Sending &amp; Follow-Up Protocol</div>
    <ul class="b">
      <li><strong>Best Send Window:</strong> Tuesday–Thursday, 8:30–10:15 AM in the professor's US time zone.</li>
      <li><strong>Single Attachment Rule:</strong> Attach only a single PDF Academic CV (never ZIP files, transcripts, or raw Word docs).</li>
      <li><strong>One Polite Follow-Up:</strong> If no reply after 7 business days, reply in the same thread with a 3-line polite nudge.</li>
    </ul>
  </div></body></html>`;
}

// 3. SOP Structure Sample - 2 Pages
function buildSopHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .sop-hdr { border-bottom: 1.5px solid #111827; padding-bottom: 6px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: baseline; }
    .sop-hdr .title { font-size: 13pt; font-weight: 700; color: #111827; }
    .sop-hdr .meta { font-size: 8.8pt; color: #4b5563; }
    .sop-p { font-family: Georgia, 'Times New Roman', serif; font-size: 10.3pt; line-height: 1.56; color: #111827; text-align: justify; margin-bottom: 12px; text-indent: 0.25in; }
    .sop-sub { font-size: 9.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #111827; margin-top: 12px; margin-bottom: 6px; }
  </style></head><body>
  <div class="page">
    <div class="sop-hdr">
      <span class="title serif">STATEMENT OF PURPOSE</span>
      <span class="meta">Daniel R. Miller · Ph.D. in Computer Science (Fall 2026)</span>
    </div>

    <p class="sop-p" style="text-indent:0;">During a rural clinic deployment in northern Michigan in 2023, our diagnostic model required 4.2 seconds per chest radiograph on a clinic workstation—too slow for high-volume screening where clinicians review more than 150 scans every morning. That deployment exposed a fundamental gap in modern medical AI: state-of-the-art multimodal transformers are engineered for multi-GPU cloud clusters rather than the power-constrained edge hardware where community clinics operate. My research goal in pursuing a Ph.D. in Computer Science is to design hardware-aware, quantized vision-language architectures that preserve clinical calibration under strict memory budgets.</p>

    <div class="sop-sub">Academic Foundation &amp; Systems Preparation</div>
    <p class="sop-p">I built the mathematical and systems foundation for this work during my B.S. in Computer Science at the University of Michigan, graduating Magna Cum Laude in the top 3% of my cohort (GPA 3.92/4.00). Advanced coursework in Distributed Systems, Statistical Inference, and Machine Learning pushed me to look beyond aggregate accuracy metrics and investigate memory bandwidth, synchronization overhead, and tail latency. As an Undergraduate Researcher in the Systems and Networking Lab under Dr. Sarah E. Bennett, I implemented error-feedback top-k gradient sparsification in Go and PyTorch RPC, reducing cross-rack communication by 63% across an eight-node cluster without degrading convergence. We also built a fault-injection harness simulating 15% packet loss and straggler nodes, which we presented at a USENIX ML Systems workshop.</p>

    <div class="sop-sub">Primary Research Contribution &amp; Peer-Reviewed Output</div>
    <p class="sop-p">My honors thesis—supervised by Dr. Robert K. Vance and expanded during my Research Fellowship at the Michigan Center for AI &amp; Health Systems—addressed the edge-deployment bottleneck directly. By combining mixed-precision 4-bit weight quantization with sensitivity-guided token pruning, I reduced Vision-Language Transformer inference latency by 41% on NVIDIA Jetson Orin across 140,000 DICOM images while maintaining an AUROC of 0.934 (compared to 0.936 full-precision). Crucially, I discovered that naive post-training quantization disproportionately inflates false-negative rates on rare clinical pathologies, motivating a class-balanced calibration loss that restored sensitivity. This work is currently in minor revision at <em>IEEE Transactions on Medical Imaging</em>, and our open-source evaluation harness has been adopted by three partner clinics.</p>

    <p class="sop-p">Alongside primary experimentation, I learned the discipline of reproducible systems engineering. I designed an automated multi-node PyTorch DDP data-loader benchmark that reduced epoch wall-time from 38 minutes to 14 minutes across 140,000 radiographs and mentored two junior undergraduate researchers on DICOM de-identification and Slurm cluster scheduling.</p>
  </div>

  <div class="page">
    <div class="sop-hdr">
      <span class="title serif" style="font-size:10.5pt;">STATEMENT OF PURPOSE — DANIEL R. MILLER</span>
      <span class="meta">Page 2 of 2</span>
    </div>

    <div class="sop-sub" style="margin-top:4px;">Proposed Doctoral Research Agenda</div>
    <p class="sop-p">At the doctoral level, I plan to investigate two open questions at the intersection of model compression and clinical reliability. First, how does low-bit quantization shift predictive uncertainty and out-of-distribution calibration across demographic cohorts, and can we derive theoretical bounds that guide mixed-precision bit allocation? Second, how can federated fine-tuning adapt compressed vision-language models across partner hospitals without centralizing sensitive patient records or exceeding clinic bandwidth constraints? Answering both questions requires joint mastery of systems-level profiling and statistical learning theory.</p>

    <div class="sop-sub">Why [Target University] &amp; Faculty Fit</div>
    <p class="sop-p">[Target University]'s Department of Computer Science is an ideal environment for this agenda because of its tight integration between systems optimization and trustworthy machine learning. Specifically, I am eager to work with <strong>Professor [Faculty Name 1]</strong>, whose recent work on structured sparsity in multimodal transformers directly complements my quantization benchmarks, and <strong>Professor [Faculty Name 2]</strong>, whose federated healthcare systems lab provides the real-world clinical testbed my research requires. Access to the department's [Specific Lab / Compute Cluster] would also allow me to benchmark multi-node quantized training at scale and collaborate with clinical researchers at the affiliated medical center.</p>

    <div class="sop-sub">Teaching Readiness &amp; Career Trajectory</div>
    <p class="sop-p">Beyond research, I am well prepared to contribute immediately as a Graduate Teaching Assistant. Having served as an Instructional Aide for EECS 445 (Machine Learning) and EECS 483 (Compiler Construction) for over 140 students (receiving a 4.8/5.0 student evaluation rating) and having taught algorithms to 45 undergraduates in our ICPC club, I genuinely enjoy breaking down complex memory-management and optimization concepts in lab recitations.</p>

    <p class="sop-p">Upon completing my Ph.D., I aim to lead an academic or industrial research group building reliable, low-cost AI systems for healthcare. Thank you for your time and consideration of my application.</p>

    <div style="margin-top:18px; border-top:1px solid #d1d5db; padding-top:10px; font-size:8.5pt; color:#4b5563;">
      <strong>US Admissions Note:</strong> Standard US SOPs are 850–1,050 words (2 pages, 10–11pt serif, 0.75–1.0 in margins). Customize the "Why [Target University] &amp; Faculty Fit" section for every single university.
    </div>
  </div></body></html>`;
}

// 4. University Fee Waiver Request Letter - 1 Page
function buildFeeWaiverLetterHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .addr { font-size: 9.4pt; line-height: 1.48; color: #1f2937; margin-bottom: 14px; }
  </style></head><body>
  <div class="page">
    <div class="letterhead">
      <h1 class="serif">HANNAH M. BROOKS</h1>
      <div class="meta">Columbus, OH · hannah.brooks.demo@email.com · (614) 555-0148 · Applicant Portal ID: #[Portal ID]</div>
    </div>

    <div class="addr">
      <strong>Date:</strong> November 12, 2025<br><br>
      <strong>To:</strong> Graduate Admissions Committee &amp; Program Coordinator<br>
      [Department / Program Name], [University Name]<br>
      [University City, State ZIP]
    </div>

    <p class="prose" style="font-weight:700;">Subject: Formal Request for Graduate Application Fee Waiver ($85.00 USD) — Fall 2026</p>

    <p class="prose">Dear Admissions Committee,</p>
    <p class="prose">I am writing to respectfully request an application fee waiver for my Fall 2026 application to the <strong>[Department / Program Name]</strong> at <strong>[University Name]</strong> (Application Reference: <strong>#[Portal ID]</strong>). I have completed all required sections of the online application, including my Academic CV, Statement of Purpose, transcripts, and three letters of recommendation.</p>
    <p class="prose">As a first-generation college graduate and Federal Pell Grant recipient from a single-income household, the $85.00 USD non-refundable application fee—alongside GRE and transcript dispatch fees across multiple graduate programs—presents a significant financial hardship. While I am actively applying to funded Graduate Assistantships to support my graduate studies, paying multiple upfront application fees strains my family's basic living budget.</p>
    <p class="prose">Academically, I graduated with a B.S. in Applied Statistics from Ohio State University (GPA 3.86/4.00, top 5%), hold a GRE Quantitative score of 166, and have already communicated with <strong>Professor [Faculty Name]</strong> regarding potential research fit in your department. I have attached my unofficial transcript and a signed 1-page Statement of Financial Need for your verification.</p>
    <p class="prose">Thank you very much for your time, consideration, and commitment to accessible graduate education. Please let me know if any additional documentation is needed.</p>

    <p class="prose" style="margin-top:14px;">Sincerely,<br><br><strong>Hannah M. Brooks</strong><br>B.S. in Applied Statistics · Applicant ID: #[Portal ID]</p>

    <div class="sec-title" style="margin-top:18px;">Submission Checklist (Before Emailing Admissions)</div>
    <ul class="b">
      <li><strong>Send 10–14 days before the deadline:</strong> Waiver codes typically take 3–5 business days to process.</li>
      <li><strong>Complete 90% of the portal first:</strong> Upload SOP, CV, and unofficial transcripts before requesting a waiver.</li>
      <li><strong>Attach 1 combined PDF:</strong> This request letter + Statement of Financial Need + unofficial transcript / FAFSA summary.</li>
    </ul>
  </div></body></html>`;
}

// 5. Financial Need Statement - 1 Page
function buildFinancialNeedHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body>
  <div class="page">
    <div class="letterhead">
      <h1 class="serif">STATEMENT OF FINANCIAL NEED</h1>
      <div class="meta">Supporting Document for US Graduate Application Fee Waiver · Applicant: Hannah M. Brooks</div>
    </div>

    <table class="clean" style="margin-top:0;">
      <tbody>
        <tr><th style="width:26%;">Applicant Full Name</th><td style="width:24%;">Hannah M. Brooks</td><th style="width:26%;">Location</th><td>Columbus, OH</td></tr>
        <tr><th>Target Program</th><td>M.S. / Ph.D. Data Science</td><th>Current Stipend</th><td>$1,100 USD / Month (Part-Time Lab Asst.)</td></tr>
        <tr><th>Household Size</th><td>4 Persons (Single Earner)</td><th>Annual Household Income</th><td>$28,500 USD / Year (Pell Grant Eligible)</td></tr>
      </tbody>
    </table>

    <div class="sec-title">1. Household Financial Context</div>
    <p class="prose">I am a first-generation graduate applicant from a four-person household in Ohio. My parent's annual adjusted gross income is $28,500 USD, which supports essential housing, healthcare, and my younger sibling's undergraduate expenses. During my undergraduate studies, I relied on the Federal Pell Grant and part-time campus laboratory work ($1,100/month) to cover rent and living expenses without accumulating high-interest private debt.</p>

    <div class="sec-title">2. Itemized Application &amp; Testing Fee Burden</div>
    <p class="prose">Applying to 8–10 competitive research programs entails substantial upfront non-refundable costs that exceed my monthly disposable income:</p>
    <table class="clean">
      <thead><tr><th>Expense Item</th><th>Unit Cost (USD)</th><th>Notes</th></tr></thead>
      <tbody>
        <tr><td>University Graduate Application Fee</td><td>$75 – $105</td><td>Non-refundable per university submission</td></tr>
        <tr><td>ETS GRE Score Report Fee</td><td>$35 / school</td><td>Mandatory official electronic dispatch</td></tr>
        <tr><td>Official University Transcript Dispatch</td><td>$15 / school</td><td>Electronic certified transcript delivery</td></tr>
        <tr><td><strong>Total Out-of-Pocket Per Application</strong></td><td><strong>$125 – $155</strong></td><td><strong>Over $1,100 total across 8 graduate applications</strong></td></tr>
      </tbody>
    </table>

    <div class="sec-title">3. Commitment to Funded Graduate Study</div>
    <p class="prose">I am applying exclusively to research-based M.S. and Ph.D. programs offering full Graduate Research or Teaching Assistantships (GRA/GTA) so that I can sustain my graduate studies independently through academic work. Granting an application fee waiver removes a critical financial barrier and enables me to compete fairly on academic merit.</p>

    <div style="margin-top:20px; border-top:1.5px solid #111827; padding-top:10px; display:flex; justify-content:space-between; font-size:9pt;">
      <div>
        <strong>Declaration:</strong> I certify that the financial information stated above is true and accurate.<br>
        <span style="color:#4b5563;">Signed: Hannah M. Brooks · Date: November 12, 2025</span>
      </div>
      <div style="text-align:right; color:#4b5563; font-size:8.3pt;">FAFSA SAI / Pell Grant summary available upon request.</div>
    </div>
  </div></body></html>`;
}

// 6. US ATS-Compliant Single-Column Resume - 1 Page
function buildAtsResumeHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .res-head { text-align: center; border-bottom: 1.8px solid #111827; padding-bottom: 8px; margin-bottom: 10px; }
    .res-head h1 { font-size: 18.5pt; font-weight: 700; letter-spacing: 0.04em; color: #111827; }
    .res-head .role { font-size: 9.5pt; font-weight: 600; color: #1f2937; margin-top: 2px; }
    .res-head .meta { font-size: 8.5pt; color: #4b5563; margin-top: 3px; }
  </style></head><body>
  <div class="page">
    <div class="res-head">
      <h1 class="serif">MICHAEL T. CARTER, M.S.</h1>
      <div class="role">Senior Full-Stack &amp; Cloud Engineer · Distributed Systems · Cap-Exempt H-1B &amp; Remote Engineering</div>
      <div class="meta">Austin, TX · michael.carter.demo@email.com · (512) 555-0184 · linkedin.com/in/mcarter-eng · github.com/mcarter-sys</div>
    </div>

    <div class="sec-title" style="margin-top:4px;">Professional Summary</div>
    <p class="prose" style="font-size:9pt; line-height:1.42; margin-bottom:6px;">Full-stack software engineer with 6+ years of experience architecting high-throughput TypeScript, React/Next.js, Python, and AWS/Kubernetes platforms. Delivered $1.4M in annualized cloud cost savings and 99.98% uptime across healthcare and fintech production systems.</p>

    <div class="sec-title">Technical Skills</div>
    <p style="font-size:8.9pt; line-height:1.45; color:#1f2937; margin-bottom:6px;">
      <strong>Languages &amp; Web:</strong> TypeScript, JavaScript, Python, Go, React 19, Next.js, Node.js, REST &amp; GraphQL APIs<br>
      <strong>Cloud &amp; DevOps:</strong> AWS (ECS, Lambda, RDS, S3), Docker, Kubernetes, Terraform, GitHub Actions CI/CD<br>
      <strong>Data &amp; Reliability:</strong> PostgreSQL, Redis, Snowflake, Kafka, HIPAA / SOC 2 Compliance, Playwright, Jest, Datadog
    </p>

    <div class="sec-title">Professional Experience</div>
    <div class="entry">
      <div class="entry-row"><span>MedFlow Clinical Systems — Senior Software Engineer</span><span>Jan 2023 – Present</span></div>
      <div class="entry-sub"><span>Healthcare EHR Integration &amp; Patient Portal (1.8M Monthly Active Users)</span><span>Austin, TX (Remote)</span></div>
      <ul class="b">
        <li>Architected a HIPAA-compliant Next.js and PostgreSQL patient scheduling engine handling 45,000+ daily bookings with p95 API latency under 110ms.</li>
        <li>Migrated monolithic Python ETL pipelines to containerized AWS ECS workers with Redis queues, reducing nightly clinical sync time from 3.5 hours to 22 minutes.</li>
        <li>Eliminated $18,000/month in redundant RDS read-replica costs through composite query indexing, PgBouncer pooling, and edge caching.</li>
        <li>Led SOC 2 Type II audit readiness for 14 production microservices and mentored 4 mid-level engineers via weekly architecture reviews.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-row"><span>FinBridge Payments — Software Engineer II</span><span>Mar 2020 – Dec 2022</span></div>
      <div class="entry-sub"><span>Cross-Border USD Settlement &amp; Risk API</span><span>Chicago, IL (Remote)</span></div>
      <ul class="b">
        <li>Built idempotent Node.js and TypeScript payout microservices processing $42M/month across 14 currencies with zero duplicate settlement incidents.</li>
        <li>Implemented automated Playwright and Jest CI/CD regression gates, cutting production hotfix rollbacks by 68% across 180+ annual releases.</li>
        <li>Designed real-time webhook retry queues in PostgreSQL and Redis, improving partner settlement SLA from 98.4% to 99.96%.</li>
      </ul>
    </div>

    <div class="entry">
      <div class="entry-row"><span>Apex Cloud Analytics — Software Engineer</span><span>Jun 2018 – Feb 2020</span></div>
      <div class="entry-sub"><span>B2B SaaS Telemetry Platform</span><span>Atlanta, GA</span></div>
      <ul class="b">
        <li>Developed multi-tenant React analytics dashboards and PostgreSQL materialized views serving 320+ enterprise clients with sub-second query times.</li>
        <li>Reduced frontend bundle size by 37% via code splitting and lazy-loaded chart components.</li>
      </ul>
    </div>

    <div class="sec-title">Education &amp; Certifications</div>
    <div class="entry" style="margin-bottom:0;">
      <div class="entry-row"><span>M.S. in Computer Science — University of Texas at Austin</span><span>2022</span></div>
      <div class="entry-row" style="font-weight:600; margin-top:2px;"><span>B.S. in Computer Science — Georgia Institute of Technology</span><span>2018</span></div>
      <div style="font-size:8.8pt; color:#374151; margin-top:4px;"><strong>Certifications:</strong> AWS Certified Solutions Architect – Associate · Certified Kubernetes Application Developer (CKAD)</div>
    </div>
  </div></body></html>`;
}

// 7. Cap-Exempt H-1B Cover Letter - 1 Page
function buildCapExemptCoverHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .addr { font-size: 9.4pt; line-height: 1.48; color: #1f2937; margin-bottom: 14px; }
  </style></head><body>
  <div class="page">
    <div class="letterhead">
      <h1 class="serif">MICHAEL T. CARTER, M.S.</h1>
      <div class="meta">Senior Clinical Data &amp; Full-Stack Engineer · michael.carter.demo@email.com · (512) 555-0184 · linkedin.com/in/mcarter-eng</div>
    </div>

    <div class="addr">
      <strong>Date:</strong> December 10, 2025<br><br>
      <strong>To:</strong> Hiring Manager &amp; Clinical Informatics Search Committee<br>
      [Hospital / Research University Name]<br>
      [City, State ZIP]
    </div>

    <p class="prose" style="font-weight:700;">Re: Application for Senior Clinical Data &amp; Full-Stack Engineer (Req ID: #[ID])</p>

    <p class="prose">Dear Hiring Committee,</p>
    <p class="prose">I am excited to apply for the <strong>Senior Clinical Data &amp; Full-Stack Engineer</strong> position at <strong>[Institution Name]</strong>. With more than six years of experience building HIPAA-compliant clinical data platforms, EHR integrations, and high-availability web applications, I am eager to support your research and patient-care mission immediately.</p>
    <p class="prose">In my current role at MedFlow Clinical Systems, I architected a Next.js and PostgreSQL scheduling engine serving 1.8 million monthly users with sub-110ms p95 latency, and re-engineered Python clinical ETL pipelines on AWS ECS to cut nightly synchronization time from 3.5 hours to 22 minutes. I also led SOC 2 Type II readiness across 14 microservices and eliminated $18,000/month in redundant database costs. These improvements directly align with your team's need for reliable, audit-ready clinical data workflows.</p>
    <p class="prose">Previously, at FinBridge Payments, I designed idempotent TypeScript and Node.js APIs processing $42M/month and implemented automated CI/CD regression gates that reduced production rollbacks by 68%. I bring the same rigor in automated testing, observability, and data integrity to clinical software engineering.</p>
    <p class="prose">Regarding work authorization: I hold an M.S. in Computer Science from UT Austin and am eligible for <strong>Cap-Exempt H-1B sponsorship</strong>. Because [Institution Name] qualifies as a cap-exempt non-profit research and hospital employer, an H-1B petition can be filed at any time of year without waiting for the annual lottery cycle—enabling a predictable, rapid onboarding timeline.</p>
    <p class="prose">Thank you for your time and consideration. I welcome the opportunity to discuss how my clinical engineering experience can contribute to [Institution Name].</p>

    <p class="prose" style="margin-top:14px; margin-bottom:0;">Sincerely,<br><br><strong>Michael T. Carter, M.S.</strong><br>michael.carter.demo@email.com · github.com/mcarter-sys</p>
  </div></body></html>`;
}

// 8. Remote Contractor (W-8BEN) Cover Letter - 1 Page
function buildW8benCoverHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    .addr { font-size: 9.4pt; line-height: 1.48; color: #1f2937; margin-bottom: 14px; }
  </style></head><body>
  <div class="page">
    <div class="letterhead">
      <h1 class="serif">MICHAEL T. CARTER, M.S.</h1>
      <div class="meta">Senior Full-Stack Engineer · Remote (US EST Overlap) · michael.carter.demo@email.com · github.com/mcarter-sys</div>
    </div>

    <div class="addr">
      <strong>Date:</strong> December 10, 2025<br><br>
      <strong>To:</strong> Engineering Hiring Team<br>
      [US Company Name]<br>
      [Company City, State] (Remote)
    </div>

    <p class="prose" style="font-weight:700;">Re: Remote Senior Full-Stack Engineer — Independent Contractor (IRS Form W-8BEN)</p>

    <p class="prose">Hello [Hiring Manager Name / Team],</p>
    <p class="prose">I am writing to apply for the <strong>Remote Senior Full-Stack Engineer</strong> role at <strong>[US Company Name]</strong>. Over the past six years, I have worked exclusively in distributed, async-first engineering teams using TypeScript, React/Next.js, Python, and PostgreSQL—shipping reliable production features across US time zones.</p>
    <p class="prose">Most recently at MedFlow Clinical Systems, I led the migration of core Python ETL pipelines to containerized AWS ECS workers (cutting nightly sync runtime by 89%) and saved $18,000/month in database infrastructure costs while keeping p95 API latency under 110ms. Previously at FinBridge Payments, I built idempotent cross-border USD settlement APIs processing $42M/month with zero duplicate transactions.</p>
    <p class="prose">I thrive in remote-first cultures with written RFCs, thorough pull-request reviews, and clear ownership. I maintain a consistent 4–5 hour daily overlap with US Eastern Time (9:00 AM – 2:00 PM EST) for standups, architecture syncs, and incident response.</p>
    <p class="prose">For compliance and onboarding simplicity: as an international contractor working 100% outside the United States, I contract cleanly under <strong>IRS Form W-8BEN</strong> (no US work visa sponsorship or local payroll entity required) and invoice monthly via Wise Business, Deel, or ACH/SWIFT.</p>
    <p class="prose">Thank you for your consideration—I would welcome the chance to discuss how I can contribute to your engineering roadmap.</p>

    <p class="prose" style="margin-top:14px; margin-bottom:0;">Best regards,<br><br><strong>Michael T. Carter, M.S.</strong><br>michael.carter.demo@email.com · linkedin.com/in/mcarter-eng</p>
  </div></body></html>`;
}

const TEMPLATES = [
  { slug: 'us-academic-cv-ta-ra-ga', pages: 2, html: buildAcademicCvHtml },
  { slug: 'professor-cold-email-funding', pages: 1, html: buildColdEmailHtml },
  { slug: 'us-sop-structure-sample', pages: 2, html: buildSopHtml },
  { slug: 'university-fee-waiver-request-letter', pages: 1, html: buildFeeWaiverLetterHtml },
  { slug: 'graduate-financial-need-statement', pages: 1, html: buildFinancialNeedHtml },
  { slug: 'us-ats-single-column-resume', pages: 1, html: buildAtsResumeHtml },
  { slug: 'cap-exempt-h1b-cover-letter', pages: 1, html: buildCapExemptCoverHtml },
  { slug: 'w8ben-remote-contractor-cover-letter', pages: 1, html: buildW8benCoverHtml },
];

for (const t of TEMPLATES) {
  fs.writeFileSync(path.join(HTML_DIR, `${t.slug}.html`), t.html(), 'utf8');
}

// Also update .docx files with matching US names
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

await saveDocx('us-academic-cv-ta-ra-ga', [
  p('DANIEL R. MILLER', { size: 32, bold: true, center: true, after: 40 }),
  p('Ph.D. & M.S. Applicant | Machine Learning, Distributed Systems & Computer Vision', { size: 20, color: '374151', center: true, after: 40 }),
  p('Ann Arbor, MI | email@example.com | (734) 555-0192 | github.com/your-handle', { size: 19, color: '4B5563', center: true, after: 160 }),
  h1('Research Interests'),
  p('Efficient multimodal foundation models, low-resource medical imaging, and fault-tolerant distributed training. Seeking a 50% FTE Graduate Research Assistantship (GRA) or Graduate Teaching Assistantship (GTA) for Fall 2026.'),
  h1('Education'),
  p('University of Michigan — Ann Arbor | B.S. in Computer Science (May 2024) | GPA: 3.92 / 4.00', { bold: true }),
  b('Honors Thesis: "Quantized Vision-Language Transformers for Edge Triage in Rural Radiology".'),
  b('GRE General: 326 (Quant: 168, Verbal: 158, AWA: 4.5).'),
  h1('Research Experience'),
  p('Michigan Center for AI & Health Systems — Graduate Research Fellow (Jun 2024 – Present)', { bold: true }),
  b('Designed a 4-bit mixed-precision pruning pipeline reducing chest X-ray ViT inference latency by 41% on NVIDIA Jetson Orin without AUROC degradation.'),
  b('Built automated multi-node PyTorch DDP data-loader benchmark across 140,000 DICOM images, cutting epoch time from 38 min to 14 min.'),
  h1('Publications'),
  b('Miller, D. R., Vance, R. K., & Bennett, S. E. (2025). "Edge-Quantized Vision-Language Triage for Chest Radiography." IEEE TMI (Under Review).'),
  h1('Teaching Experience (GTA Readiness)'),
  p('Dept. of EECS, University of Michigan — Instructional Aide (Sep 2023 – May 2024)', { bold: true }),
  b('Led weekly 2-hour lab recitations for 60 students; graded 480+ assignments with a 4.8/5.0 rating.'),
  h1('Academic References'),
  p('Dr. Robert K. Vance, Professor of EECS | Dr. Sarah E. Bennett, Associate Professor of EECS.'),
]);

await saveDocx('us-ats-single-column-resume', [
  p('MICHAEL T. CARTER, M.S.', { size: 30, bold: true, center: true, after: 40 }),
  p('Senior Full-Stack & Cloud Engineer | Distributed Systems', { size: 20, bold: true, center: true, after: 40 }),
  p('Austin, TX | email@example.com | (512) 555-0184 | linkedin.com/in/your-profile | github.com/your-handle', { size: 19, color: '4B5563', center: true, after: 140 }),
  h1('Professional Summary'),
  p('Full-stack software engineer with 6+ years of experience architecting high-throughput TypeScript, React/Next.js, Python, and AWS/Kubernetes platforms. Delivered $1.4M in annualized cloud cost savings and 99.98% uptime.'),
  h1('Technical Skills'),
  p('Languages & Web: TypeScript, JavaScript, Python, Go, React 19, Next.js, Node.js\nCloud & Data: AWS, Docker, Kubernetes, Terraform, PostgreSQL, Redis, Snowflake, CI/CD'),
  h1('Professional Experience'),
  p('MedFlow Clinical Systems — Senior Software Engineer (Jan 2023 – Present)', { bold: true }),
  b('Architected a HIPAA-compliant Next.js and PostgreSQL patient scheduling engine handling 45,000+ daily bookings with p95 latency under 110ms.'),
  b('Migrated Python ETL pipelines to AWS ECS workers, cutting nightly sync time from 3.5 hours to 22 minutes and saving $18,000/month.'),
  p('FinBridge Payments — Software Engineer II (Mar 2020 – Dec 2022)', { bold: true }),
  b('Built idempotent Node.js and TypeScript payout microservices processing $42M/month across 14 currencies.'),
  h1('Education'),
  p('M.S. in Computer Science — University of Texas at Austin (2022) | B.S. in Computer Science — Georgia Institute of Technology (2018)'),
]);

console.log(`Regenerated ${TEMPLATES.length} US-named HTML & updated .docx files.`);
