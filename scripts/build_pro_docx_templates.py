"""Generate 7 bespoke, human-designed US Letter MS Word (.docx) templates with distinct editorial styles and realistic domain content."""
from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

OUT_DIR = Path(r"E:\USC\US_Career_Solutions\public\downloads\templates")
OUT_DIR.mkdir(parents=True, exist_ok=True)

CHARCOAL = RGBColor(0x1E, 0x29, 0x3B)
INK = RGBColor(0x11, 0x18, 0x27)
MUTED = RGBColor(0x64, 0x74, 0x8B)
OXFORD = RGBColor(0x1E, 0x3A, 0x5F)
BURGUNDY = RGBColor(0x7F, 0x1D, 0x1D)
TEAL = RGBColor(0x0F, 0x76, 0x6E)
COBALT = RGBColor(0x1D, 0x4E, 0xD8)


def set_cell_shading(cell, hex_color: str) -> None:
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_margins(cell, top=80, bottom=80, left=120, right=120) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for side, val in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def set_cell_borders(cell, top="none", bottom="none", left="none", right="none") -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = OxmlElement("w:tcBorders")
    for side, spec in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        el = OxmlElement(f"w:{side}")
        if spec == "none":
            el.set(qn("w:val"), "none")
        else:
            color, sz = spec
            el.set(qn("w:val"), "single")
            el.set(qn("w:sz"), sz)
            el.set(qn("w:space"), "0")
            el.set(qn("w:color"), color)
        tcBorders.append(el)
    tcPr.append(tcBorders)


def add_p_border(paragraph, side="bottom", color="CBD5E1", sz="6", space="4") -> None:
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = OxmlElement("w:pBdr")
    b = OxmlElement(f"w:{side}")
    b.set(qn("w:val"), "single")
    b.set(qn("w:sz"), sz)
    b.set(qn("w:space"), space)
    b.set(qn("w:color"), color)
    pBdr.append(b)
    pPr.append(pBdr)


def new_doc(font_name="Georgia", font_size=10.5, top=0.7, bottom=0.65, left=0.8, right=0.8) -> Document:
    doc = Document()
    sec = doc.sections[0]
    sec.page_width = Inches(8.5)
    sec.page_height = Inches(11.0)
    sec.top_margin = Inches(top)
    sec.bottom_margin = Inches(bottom)
    sec.left_margin = Inches(left)
    sec.right_margin = Inches(right)
    normal = doc.styles["Normal"]
    normal.font.name = font_name
    normal.font.size = Pt(font_size)
    normal.font.color.rgb = CHARCOAL
    return doc


def p_text(doc, text="", font="Georgia", size=10.5, bold=False, italic=False, color=CHARCOAL, align=WD_ALIGN_PARAGRAPH.LEFT, before=0, after=5, line=1.18):
    p = doc.add_paragraph()
    p.alignment = align
    p.paragraph_format.space_before = Pt(before)
    p.paragraph_format.space_after = Pt(after)
    p.paragraph_format.line_spacing = line
    if text:
        r = p.add_run(text)
        r.font.name = font
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.italic = italic
        r.font.color.rgb = color
    return p


def add_mixed_p(doc, runs, font="Georgia", size=10.5, after=6, line=1.2):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(after)
    p.paragraph_format.line_spacing = line
    for txt, is_bold, is_italic, col in runs:
        r = p.add_run(txt)
        r.font.name = font
        r.font.size = Pt(size)
        r.font.bold = is_bold
        r.font.italic = is_italic
        r.font.color.rgb = col
    return p


# ---------------------------------------------------------------------------
# 1. Academic Outreach Email & Follow-Up (Classic Serif Academic Letterhead)
# ---------------------------------------------------------------------------
def build_professor_cold_email():
    doc = new_doc(font_name="Georgia", font_size=10.2, top=0.65, bottom=0.6, left=0.8, right=0.8)

    p = p_text(doc, "TARIQ HASAN", font="Georgia", size=15, bold=True, color=INK, align=WD_ALIGN_PARAGRAPH.CENTER, after=2)
    p2 = p_text(
        doc,
        "B.Sc. in Computer Science  ·  tariq.hasan@example.edu  ·  github.com/tariqhasan-ml  ·  Google Scholar",
        font="Calibri", size=9.5, color=MUTED, align=WD_ALIGN_PARAGRAPH.CENTER, after=8
    )
    add_p_border(p2, side="bottom", color="7F1D1D", sz="10", space="6")

    p_text(doc, "SAMPLE 1 — INITIAL FACULTY OUTREACH (GRA / PHD LAB FIT)", font="Calibri", size=8.5, bold=True, color=BURGUNDY, before=8, after=4)
    add_mixed_p(doc, [("To: ", True, False, INK), ("Prof. Elena Vance, Department of Computer Science, University of Illinois Urbana-Champaign", False, False, CHARCOAL)], font="Calibri", size=9.5, after=2)
    add_mixed_p(doc, [("Subject: ", True, False, INK), ("Prospective Fall 2026 PhD Applicant — Graph Compression & Distributed Training Fit", False, False, CHARCOAL)], font="Calibri", size=9.5, after=2)
    add_mixed_p(doc, [("Attachment: ", True, False, INK), ("Tariq_Hasan_Academic_CV.pdf", False, True, MUTED)], font="Calibri", size=9.5, after=8)

    p_text(doc, "Dear Professor Vance,", after=6)
    p_text(
        doc,
        "I am preparing my Fall 2026 PhD application to UIUC's Department of Computer Science. Reading your NeurIPS 2025 paper, "
        "\"Memory-Bounded Message Passing for Billion-Edge Graphs\"—specifically how your group decoupled gradient quantization from "
        "neighborhood sampling—connected directly with my senior thesis on sparse GPU memory scheduling.",
        after=6
    )
    p_text(
        doc,
        "Over the past two years in the Systems & ML Lab at BUET (GPA: 3.91/4.00), I implemented custom CUDA kernels and PyTorch "
        "distributed data-parallel pipelines that reduced peak VRAM usage by 28% on OGB-Papers100M without accuracy loss. This work "
        "led to a co-authored workshop paper at MLSys and an open-source benchmark suite linked in my attached CV.",
        after=6
    )
    p_text(
        doc,
        "Could you share whether you expect to recruit a funded Graduate Research Assistant (GRA) for Fall 2026? I plan to submit my "
        "formal application before the December 15 priority deadline and would be grateful for a brief 10-minute chat if my systems "
        "background aligns with your current NSF-funded projects.",
        after=6
    )
    p_text(doc, "Sincerely,\nTariq Hasan", after=10)

    p_sep = p_text(doc, "SAMPLE 2 — 14-DAY FOLLOW-UP (REPLY ON SAME THREAD)", font="Calibri", size=8.5, bold=True, color=BURGUNDY, before=6, after=4)
    add_p_border(p_sep, side="top", color="E2E8F0", sz="6", space="8")
    p_text(doc, "Dear Professor Vance,", after=5)
    p_text(
        doc,
        "I hope your week is going well. I am following up briefly on my note below regarding Fall 2026 GRA openings in your lab. "
        "Since writing, I finalized my application materials and pushed our reproducible CUDA quantization benchmarks to GitHub. "
        "Thank you very much for your time and consideration.",
        after=5
    )
    p_text(doc, "Best regards,\nTariq Hasan", after=10)

    p_note = p_text(
        doc,
        "Note: Replace personal details, university, paper title, and lab metrics with your own verified work. Keep your final email under 210 words and attach only a 1–2 page PDF Academic CV.",
        font="Calibri", size=9, italic=True, color=MUTED, before=4, after=0
    )
    add_p_border(p_note, side="top", color="CBD5E1", sz="4", space="6")
    doc.save(OUT_DIR / "professor-cold-email-funding.docx")


# ---------------------------------------------------------------------------
# 2. PhD Statement of Purpose (Classic 1-Page / 2-Page Academic Essay Style)
# ---------------------------------------------------------------------------
def build_phd_sop_sample():
    doc = new_doc(font_name="Georgia", font_size=10.0, top=0.6, bottom=0.55, left=0.8, right=0.8)

    # Top running-style academic header (no dark box)
    tbl = doc.add_table(rows=1, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    c0, c1 = tbl.rows[0].cells
    c0.width, c1.width = Inches(4.5), Inches(2.4)
    set_cell_borders(c0, bottom=("1E3A5F", "12"))
    set_cell_borders(c1, bottom=("1E3A5F", "12"))
    set_cell_margins(c0, top=0, bottom=60, left=0, right=0)
    set_cell_margins(c1, top=0, bottom=60, left=0, right=0)

    p0 = c0.paragraphs[0]
    p0.paragraph_format.space_after = Pt(1)
    r0 = p0.add_run("STATEMENT OF PURPOSE")
    r0.font.name = "Georgia"
    r0.font.size = Pt(13)
    r0.font.bold = True
    r0.font.color.rgb = OXFORD

    p0b = c0.add_paragraph()
    p0b.paragraph_format.space_after = Pt(0)
    r0b = p0b.add_run("Ph.D. in Computer Science  ·  Fall 2026")
    r0b.font.name = "Calibri"
    r0b.font.size = Pt(9.5)
    r0b.font.color.rgb = MUTED

    p1 = c1.paragraphs[0]
    p1.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    p1.paragraph_format.space_after = Pt(1)
    r1 = p1.add_run("Tariq Hasan")
    r1.font.name = "Georgia"
    r1.font.size = Pt(11)
    r1.font.bold = True
    r1.font.color.rgb = INK

    p1b = c1.add_paragraph()
    p1b.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    p1b.paragraph_format.space_after = Pt(0)
    r1b = p1b.add_run("Target: University of Illinois Urbana-Champaign")
    r1b.font.name = "Calibri"
    r1b.font.size = Pt(9)
    r1b.font.color.rgb = MUTED

    p_text(doc, "Research Motivation", font="Georgia", size=11, bold=True, color=OXFORD, before=10, after=3)
    p_text(
        doc,
        "While profiling large-scale graph neural networks on single-node GPU clusters during my undergraduate thesis, I encountered a "
        "persistent systems bottleneck: memory bandwidth—not floating-point compute—dictated training throughput once graph neighborhoods "
        "exceeded device SRAM. Addressing this gap is essential if billion-scale scientific graphs in drug discovery and power-grid "
        "modeling are to train affordably outside hyperscale data centers. My objective in pursuing a Ph.D. in Computer Science at UIUC "
        "is to design compiler-assisted memory scheduling and mixed-precision communication primitives for distributed graph learning.",
        after=6
    )

    p_text(doc, "Academic Preparation & Research Experience", font="Georgia", size=11, bold=True, color=OXFORD, before=6, after=3)
    p_text(
        doc,
        "My B.Sc. in Computer Science at BUET (GPA: 3.91/4.00, top 2% of cohort) grounded me in operating systems, computer architecture, "
        "and convex optimization. Beyond coursework, I spent 22 months in the Systems & ML Lab translating theoretical bounds into "
        "low-level systems code:",
        after=5
    )
    add_mixed_p(
        doc,
        [
            ("Sparse GPU Memory Scheduling (Undergraduate Thesis, 2025): ", True, False, INK),
            ("Designed a tile-aware prefetching scheduler in C++/CUDA that overlaps PCIe host-to-device transfers with backward-pass "
             "gradient accumulation. Evaluated across OGB-Papers100M and MAG240M, our scheduler cut peak VRAM consumption by 28% and "
             "improved end-to-end epoch time by 1.38x over DGL baselines, resulting in a co-authored MLSys workshop paper.", False, False, CHARCOAL),
        ],
        after=5
    )
    add_mixed_p(
        doc,
        [
            ("Quantized AllReduce for Distributed Training (Research Internship, 2024): ", True, False, INK),
            ("Built an adaptive 4-bit gradient compression hook in PyTorch Distributed that dynamically adjusts quantization granularity "
             "by layer sensitivity, reducing inter-node NVLink/InfiniBand traffic by 41% with under 0.2% validation-loss drift.", False, False, CHARCOAL),
        ],
        after=6
    )

    p_text(doc, "Faculty Alignment & Why UIUC", font="Georgia", size=11, bold=True, color=OXFORD, before=6, after=3)
    p_text(
        doc,
        "UIUC's Siebel School of Computing and Data Science offers an unmatched intersection of systems compilers and scalable machine "
        "learning. I am particularly eager to work with Professor Elena Vance, whose recent NeurIPS paper on memory-bounded message passing "
        "directly parallels my thesis on asynchronous prefetching; I hope to extend her decoupling framework to multi-GPU heterogeneous "
        "clusters. I also see strong synergy with Professor Marcus Chen's research on ML compiler IRs, where my CUDA kernel experience "
        "could contribute to automated sparsity code generation, supported by UIUC's Delta supercomputing resources.",
        after=6
    )

    p_text(doc, "Long-Term Trajectory", font="Georgia", size=11, bold=True, color=OXFORD, before=6, after=3)
    p_text(
        doc,
        "Following my doctorate, I plan to pursue an academic research career or industrial systems-research leadership role focused on "
        "democratizing large-scale scientific ML. With proven experience in CUDA systems, reproducible benchmarking, and peer-reviewed "
        "publication, I am prepared to contribute to UIUC's research community from day one.",
        after=6
    )
    doc.save(OUT_DIR / "us-sop-structure-sample.docx")


# ---------------------------------------------------------------------------
# 3. Graduate Financial Need Statement (Clean Formal Academic Correspondence)
# ---------------------------------------------------------------------------
def build_financial_need_statement():
    doc = new_doc(font_name="Calibri", font_size=10.5, top=0.7, bottom=0.65, left=0.85, right=0.85)

    p = p_text(doc, "ANIKA RAHMAN", font="Georgia", size=14, bold=True, color=INK, after=2)
    p2 = p_text(doc, "Dhaka, Bangladesh  ·  anika.rahman@example.com  ·  +880 17XX-XXXXXX", font="Calibri", size=9.5, color=MUTED, after=10)
    add_p_border(p2, side="bottom", color="94A3B8", sz="6", space="6")

    p_text(doc, "November 12, 2025", font="Calibri", size=10, color=MUTED, before=4, after=8)
    p_text(doc, "Graduate Admissions Committee\nOffice of Graduate Studies\nPurdue University — West Lafayette, IN", font="Calibri", size=10, color=INK, after=10)

    add_mixed_p(doc, [("Subject: ", True, False, INK), ("Statement of Financial Need for Fall 2026 Graduate Application Fee Waiver", True, False, OXFORD)], font="Calibri", size=10.5, after=8)

    p_text(doc, "Dear Graduate Admissions Committee,", font="Calibri", size=10.5, after=6)
    p_text(
        doc,
        "I am writing to respectfully request a graduate application fee waiver for the Ph.D. program in Electrical and Computer "
        "Engineering at Purdue University for the Fall 2026 intake. Pursuing doctoral research in low-power biomedical sensors in "
        "Purdue's ECE department is my primary academic goal.",
        font="Calibri", size=10.5, after=6
    )
    p_text(
        doc,
        "I completed my B.Sc. in Electrical and Electronic Engineering at Dhaka University with a cumulative GPA of 3.84/4.00 "
        "and have spent the past year conducting wearable-ECG signal-processing research, resulting in one IEEE conference submission. "
        "All components of my application—including my Statement of Purpose, Academic CV, unofficial transcripts, and three faculty "
        "recommendation letters—are finalized and ready for immediate submission.",
        font="Calibri", size=10.5, after=6
    )
    p_text(
        doc,
        "At present, paying the $75 USD international application fee across my target doctoral programs creates a severe financial "
        "barrier. My household's annual income is approximately $4,200 USD equivalent, and ongoing foreign-currency card restrictions "
        "and exchange-rate surcharges in Bangladesh make multiple overseas application fees unaffordable without institutional assistance.",
        font="Calibri", size=10.5, after=6
    )
    p_text(
        doc,
        "I have attached my two-page Academic CV and unofficial university transcript for your review. Thank you very much for your "
        "time, consideration, and continued support of international scholars.",
        font="Calibri", size=10.5, after=12
    )
    p_text(doc, "Sincerely,\nAnika Rahman\nApplication Reference ID: PUR-2026-84920", font="Calibri", size=10.5, color=INK, after=10)
    p_text(doc, "Enclosures: Academic_CV.pdf, Unofficial_Transcript.pdf", font="Calibri", size=9.5, italic=True, color=MUTED, after=0)
    doc.save(OUT_DIR / "graduate-financial-need-statement.docx")


# ---------------------------------------------------------------------------
# 4. University Fee Waiver Request Letter (Formal US Correspondence)
# ---------------------------------------------------------------------------
def build_fee_waiver_request_letter():
    doc = new_doc(font_name="Calibri", font_size=10.5, top=0.7, bottom=0.65, left=0.85, right=0.85)

    p = p_text(doc, "ANIKA RAHMAN", font="Georgia", size=14, bold=True, color=INK, align=WD_ALIGN_PARAGRAPH.RIGHT, after=2)
    p2 = p_text(doc, "anika.rahman@example.com  ·  linkedin.com/in/anikarahman  ·  Dhaka, Bangladesh", font="Calibri", size=9.5, color=MUTED, align=WD_ALIGN_PARAGRAPH.RIGHT, after=10)
    add_p_border(p2, side="bottom", color="1E3A5F", sz="8", space="6")

    p_text(doc, "November 14, 2025", font="Calibri", size=10, color=MUTED, before=4, after=8)
    p_text(doc, "Graduate Admissions Coordinator\nDepartment of Electrical & Computer Engineering\nUniversity of Michigan — Ann Arbor, MI", font="Calibri", size=10, color=INK, after=10)

    add_mixed_p(doc, [("Re: ", True, False, INK), ("Application Fee Waiver Inquiry — Fall 2026 Ph.D. in ECE (Anika Rahman)", True, False, OXFORD)], font="Calibri", size=10.5, after=8)

    p_text(doc, "Dear Graduate Admissions Coordinator,", font="Calibri", size=10.5, after=6)
    p_text(
        doc,
        "I hope this message finds you well. I am preparing my application for the Fall 2026 Ph.D. program in Electrical and Computer "
        "Engineering at the University of Michigan and am writing to inquire about departmental application fee waiver eligibility.",
        font="Calibri", size=10.5, after=8
    )

    # Clean, borderless-feel subtle summary grid
    tbl = doc.add_table(rows=4, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    rows = [
        ("Applicant & Portal ID", "Anika Rahman  (Rackham Portal ID: UM-99412)"),
        ("Academic Record", "B.Sc. in EEE, Dhaka University — GPA: 3.84 / 4.00"),
        ("English Proficiency", "IELTS Academic: 7.5 Overall (Speaking 7.5, Writing 7.0)"),
        ("Research Alignment", "Low-Power Biomedical Sensors — Bio-Interfaces Lab"),
    ]
    for i, (k, v) in enumerate(rows):
        c0, c1 = tbl.rows[i].cells
        c0.width, c1.width = Inches(1.9), Inches(4.9)
        set_cell_shading(c0, "F8FAFC")
        set_cell_shading(c1, "F8FAFC")
        set_cell_margins(c0, top=55, bottom=55, left=100, right=80)
        set_cell_margins(c1, top=55, bottom=55, left=80, right=100)
        set_cell_borders(c0, bottom=("E2E8F0", "4"))
        set_cell_borders(c1, bottom=("E2E8F0", "4"))
        r0 = c0.paragraphs[0].add_run(k)
        r0.font.name, r0.font.size, r0.font.bold, r0.font.color.rgb = "Calibri", Pt(9.5), True, INK
        c0.paragraphs[0].paragraph_format.space_after = Pt(0)
        r1 = c1.paragraphs[0].add_run(v)
        r1.font.name, r1.font.size, r1.font.color.rgb = "Calibri", Pt(9.5), CHARCOAL
        c1.paragraphs[0].paragraph_format.space_after = Pt(0)

    p_text(
        doc,
        "Due to foreign-exchange banking restrictions and household financial constraints, the $90 USD application fee poses a "
        "significant barrier to submitting my application. I attended the ECE Virtual Graduate Open House on October 28 and have "
        "completed all essays and faculty recommendations.",
        font="Calibri", size=10.5, before=8, after=6
    )
    p_text(
        doc,
        "I would be sincerely grateful if the department could consider providing a fee waiver code so I may submit my application "
        "ahead of the December 15 deadline. My Academic CV and summary transcript are attached for your reference.",
        font="Calibri", size=10.5, after=10
    )
    p_text(doc, "Thank you very much for your time and consideration.\n\nSincerely,\nAnika Rahman", font="Calibri", size=10.5, color=INK, after=0)
    doc.save(OUT_DIR / "university-fee-waiver-request-letter.docx")


# ---------------------------------------------------------------------------
# 5. Cap-Exempt H-1B Cover Letter (Clinical / Research Teal Left-Rule)
# ---------------------------------------------------------------------------
def build_cap_exempt_cover_letter():
    doc = new_doc(font_name="Calibri", font_size=10.3, top=0.65, bottom=0.6, left=0.8, right=0.8)

    # Left-accented clinical/research header
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    c = tbl.cell(0, 0)
    c.width = Inches(6.9)
    set_cell_shading(c, "F8FAFC")
    set_cell_margins(c, top=90, bottom=90, left=160, right=120)
    set_cell_borders(c, left=("0F766E", "24"))
    p0 = c.paragraphs[0]
    p0.paragraph_format.space_after = Pt(2)
    r0 = p0.add_run("PRIYA NAIR, M.S.")
    r0.font.name, r0.font.size, r0.font.bold, r0.font.color.rgb = "Georgia", Pt(14), True, INK
    p1 = c.add_paragraph()
    p1.paragraph_format.space_after = Pt(0)
    r1 = p1.add_run("Boston, MA  ·  priya.nair@example.com  ·  (617) 555-0148  ·  ORCID: 0000-0002-1825-0097")
    r1.font.name, r1.font.size, r1.font.color.rgb = "Calibri", Pt(9.5), MUTED

    p_text(doc, "February 3, 2026", font="Calibri", size=10, color=MUTED, before=10, after=6)
    p_text(doc, "Clinical Informatics & Research Recruiting\nMassachusetts General Hospital — Research Institute\nBoston, MA 02114", font="Calibri", size=10, color=INK, after=8)
    add_mixed_p(doc, [("Re: ", True, False, INK), ("Senior Clinical Data Analyst — Oncology Informatics (Req #3289412)", True, False, TEAL)], font="Calibri", size=10.5, after=8)

    p_text(doc, "Dear Clinical Informatics Hiring Team,", font="Calibri", size=10.3, after=6)
    p_text(
        doc,
        "I am writing to apply for the Senior Clinical Data Analyst position within the Oncology Informatics group at Massachusetts "
        "General Hospital. With four years of experience building HIPAA-compliant EHR data pipelines and clinical-trial cohort "
        "analytics, I am excited to support MGH's translational oncology research.",
        font="Calibri", size=10.3, after=6
    )
    add_mixed_p(
        doc,
        [
            ("EHR & HL7-FHIR Pipeline Delivery: ", True, False, INK),
            ("At Dana-Farber / Partners Clinical Systems, I engineered automated Python and SQL ETL workflows extracting longitudinal "
             "Epic Clarity records into OMOP CDM, reducing cohort-feasibility turnaround for principal investigators from 6 days to under 4 hours.", False, False, CHARCOAL),
        ],
        font="Calibri", size=10.3, after=5
    )
    add_mixed_p(
        doc,
        [
            ("Regulatory & Biostatistics Rigor: ", True, False, INK),
            ("Co-authored three peer-reviewed clinical informatics studies in JAMIA, maintaining 100% IRB and HIPAA de-identification "
             "audit compliance across 140,000+ patient encounters.", False, False, CHARCOAL),
        ],
        font="Calibri", size=10.3, after=6
    )
    p_text(
        doc,
        "Regarding work authorization, I am currently working under F-1 STEM OPT valid through July 2027 and am eligible for "
        "year-round, non-lottery Cap-Exempt H-1B sponsorship under INA § 214(g)(5) as a university-affiliated non-profit teaching hospital.",
        font="Calibri", size=10.3, after=6
    )
    p_text(
        doc,
        "My attached resume details my technical stack (Epic Clarity, HL7-FHIR, Python, R, Snowflake) and publications. Thank you for "
        "your time and consideration—I welcome the opportunity to discuss how I can contribute to your team.",
        font="Calibri", size=10.3, after=10
    )
    p_text(doc, "Sincerely,\nPriya Nair, M.S.", font="Calibri", size=10.3, color=INK, after=0)
    doc.save(OUT_DIR / "cap-exempt-h1b-cover-letter.docx")


# ---------------------------------------------------------------------------
# 6. W-8BEN Remote Contractor Cover Letter (Modern US Startup Minimalist)
# ---------------------------------------------------------------------------
def build_w8ben_cover_letter():
    doc = new_doc(font_name="Calibri", font_size=10.3, top=0.65, bottom=0.6, left=0.8, right=0.8)

    p = p_text(doc, "MATEO SILVA", font="Calibri", size=16, bold=True, color=INK, after=1)
    p2 = p_text(
        doc,
        "Senior Full-Stack Engineer  ·  São Paulo (Full US EST Overlap)  ·  mateo@example.dev  ·  github.com/mateosilva",
        font="Calibri", size=9.5, color=COBALT, after=10
    )
    add_p_border(p2, side="bottom", color="1D4ED8", sz="10", space="6")

    p_text(doc, "March 10, 2026  ·  Engineering Recruiting, Vercel (Remote — Worldwide)", font="Calibri", size=9.5, color=MUTED, before=4, after=8)
    add_mixed_p(doc, [("Re: ", True, False, INK), ("Senior Product Engineer — Edge & Developer Experience (W-8BEN / EOR Ready)", True, False, INK)], font="Calibri", size=10.5, after=8)

    p_text(doc, "Hi Vercel Engineering Team,", font="Calibri", size=10.3, after=6)
    p_text(
        doc,
        "I am applying for the Senior Product Engineer role on the Edge & Developer Experience team. Having built production Next.js "
        "and TypeScript applications for the past six years—and followed Vercel's recent Fluid Compute and Turbopack releases closely—"
        "I would love to bring high-ownership distributed product engineering to your team.",
        font="Calibri", size=10.3, after=6
    )
    add_mixed_p(
        doc,
        [
            ("Latency & Scale Impact: ", True, False, INK),
            ("At PagFlow (Series B fintech), I re-architected our checkout API gateway and PostgreSQL read-replica routing in TypeScript "
             "and Rust, cutting P95 response latency by 44% across 3.1M daily requests while reducing AWS compute spend by $16,500/month.", False, False, CHARCOAL),
        ],
        font="Calibri", size=10.3, after=5
    )
    add_mixed_p(
        doc,
        [
            ("Async-First Distributed Execution: ", True, False, INK),
            ("Experienced shipping complex features with US Pacific and Eastern squads through crisp RFCs, recorded Loom walkthroughs, "
             "and automated Playwright/Vitest CI pipelines—with 6+ hours of daily live overlap with US EST.", False, False, CHARCOAL),
        ],
        font="Calibri", size=10.3, after=6
    )
    p_text(
        doc,
        "I am based outside the United States and ready to onboard immediately as an international independent contractor via IRS Form "
        "W-8BEN (USD invoicing via Wise Business or Deel) or through an Employer of Record—with zero US work visa required.",
        font="Calibri", size=10.3, after=6
    )
    p_text(
        doc,
        "My attached single-column resume includes links to open-source PRs and live architecture notes. Thanks for your time—I look "
        "forward to connecting.",
        font="Calibri", size=10.3, after=10
    )
    p_text(doc, "Best,\nMateo Silva", font="Calibri", size=10.3, color=INK, after=0)
    doc.save(OUT_DIR / "w8ben-remote-contractor-cover-letter.docx")


# ---------------------------------------------------------------------------
# 7. EB-2 NIW Proposed Endeavor Statement (Formal Legal Exhibit Style)
# ---------------------------------------------------------------------------
def build_eb2_niw_endeavor():
    doc = new_doc(font_name="Georgia", font_size=10.0, top=0.6, bottom=0.55, left=0.8, right=0.8)

    p = p_text(doc, "EXHIBIT A — STATEMENT OF PROPOSED ENDEAVOR", font="Georgia", size=12.5, bold=True, color=INK, align=WD_ALIGN_PARAGRAPH.CENTER, after=2)
    p2 = p_text(
        doc,
        "Form I-140 Immigrant Petition for Alien Worker (EB-2 National Interest Waiver)  ·  Matter of Dhanasar, 26 I&N Dec. 884 (AAO 2016)",
        font="Calibri", size=9, italic=True, color=MUTED, align=WD_ALIGN_PARAGRAPH.CENTER, after=8
    )
    add_p_border(p2, side="bottom", color="111827", sz="10", space="6")

    add_mixed_p(doc, [("Petitioner: ", True, False, INK), ("Dr. Ariful Islam, Ph.D. in Electrical Engineering    |    ", False, False, CHARCOAL), ("Field: ", True, False, INK), ("Grid-Scale Renewable Energy & AI Control Systems", False, False, CHARCOAL)], font="Calibri", size=9.5, after=8)

    p_text(doc, "I. Specific Proposed Endeavor", font="Georgia", size=10.5, bold=True, color=INK, before=4, after=3)
    p_text(
        doc,
        "My proposed endeavor in the United States is to research, develop, and deploy fault-tolerant, physics-informed AI control "
        "algorithms that stabilize high-penetration solar and battery-storage microgrids across US regional transmission networks. "
        "Rather than performing routine duties limited to a single employer, this endeavor addresses documented grid-interconnection "
        "instability and inverter-tripping bottlenecks identified by the US Department of Energy.",
        after=6
    )

    p_text(doc, "II. Substantial Merit & National Importance (Prong 1)", font="Georgia", size=10.5, bold=True, color=INK, before=4, after=3)
    p_text(
        doc,
        "Modernizing US electric grid resilience is an explicit national priority under the Infrastructure Investment and Jobs Act and "
        "DOE Grid Modernization Initiative. By releasing open-benchmark validation models and partnering with regional utility operators, "
        "my control architecture reduces renewable curtailment and voltage-sag outages across multi-state distribution corridors—delivering "
        "broad national economic and energy-security benefits.",
        after=6
    )

    p_text(doc, "III. Qualifications & Track Record (Prong 2)", font="Georgia", size=10.5, bold=True, color=INK, before=4, after=3)
    tbl = doc.add_table(rows=4, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    ev_rows = [
        ("Academic Foundation", "Ph.D. in Electrical Engineering (Power Systems), Texas A&M University (2023)"),
        ("Scholarly Impact", "9 peer-reviewed IEEE Transactions articles; 310+ independent citations (Google Scholar)"),
        ("Patents & Deployment", "1 granted US patent on inverter fault ride-through; pilot deployed across 42 MW microgrid"),
        ("Expert Validation", "5 independent & dependent advisory letters from US national-lab & utility directors"),
    ]
    for i, (k, v) in enumerate(ev_rows):
        c0, c1 = tbl.rows[i].cells
        c0.width, c1.width = Inches(1.8), Inches(5.1)
        set_cell_shading(c0, "F8FAFC" if i % 2 == 0 else "FFFFFF")
        set_cell_shading(c1, "F8FAFC" if i % 2 == 0 else "FFFFFF")
        set_cell_margins(c0, top=55, bottom=55, left=90, right=80)
        set_cell_margins(c1, top=55, bottom=55, left=80, right=90)
        set_cell_borders(c0, top=("CBD5E1", "4"), bottom=("CBD5E1", "4"), left=("CBD5E1", "4"), right=("CBD5E1", "4"))
        set_cell_borders(c1, top=("CBD5E1", "4"), bottom=("CBD5E1", "4"), left=("CBD5E1", "4"), right=("CBD5E1", "4"))
        r0 = c0.paragraphs[0].add_run(k)
        r0.font.name, r0.font.size, r0.font.bold, r0.font.color.rgb = "Calibri", Pt(9.5), True, INK
        c0.paragraphs[0].paragraph_format.space_after = Pt(0)
        r1 = c1.paragraphs[0].add_run(v)
        r1.font.name, r1.font.size, r1.font.color.rgb = "Calibri", Pt(9.5), CHARCOAL
        c1.paragraphs[0].paragraph_format.space_after = Pt(0)

    p_text(doc, "IV. 36-Month US Execution Plan & Benefit of Waiver (Prong 3)", font="Georgia", size=10.5, bold=True, color=INK, before=8, after=3)
    p_text(
        doc,
        "Over Months 1–12, I will complete real-time hardware-in-the-loop validation with regional utility partners; in Months 13–24, "
        "scale commercial software licensing across ERCOT and WECC microgrid operators; and by Month 36, publish open IEEE compliance "
        "benchmarks. Given the urgency of US grid decarbonization and my cross-sector deployment model, waiving the job-offer and "
        "PERM labor certification requirement serves the national interest.",
        after=8
    )
    p_text(doc, "Respectfully submitted,\nDr. Ariful Islam  ·  Sample Format Only (Not Legal Advice)", font="Calibri", size=9.5, italic=True, color=MUTED, after=0)
    doc.save(OUT_DIR / "eb2-niw-proposed-endeavor-statement.docx")


if __name__ == "__main__":
    build_professor_cold_email()
    build_phd_sop_sample()
    build_financial_need_statement()
    build_fee_waiver_request_letter()
    build_cap_exempt_cover_letter()
    build_w8ben_cover_letter()
    build_eb2_niw_endeavor()
    print("Generated 7 bespoke editorial .docx templates.")
