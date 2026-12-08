import { NextResponse } from 'next/server';
import {
  Document,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Packer,
  BorderStyle,
} from 'docx';

function sectionHeading(title: string): Paragraph {
  return new Paragraph({
    spacing: { before: 240, after: 80 },
    border: {
      bottom: { color: 'CBD5E1', space: 4, style: BorderStyle.SINGLE, size: 6 },
    },
    children: [
      new TextRun({
        text: title.toUpperCase(),
        bold: true,
        size: 22,
        color: '0F172A',
      }),
    ],
  });
}

function bulletLine(text: string): Paragraph {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60 },
    children: [new TextRun({ text, size: 21, color: '334155' })],
  });
}

export async function GET() {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          // PART 1: 1-PAGE US ATS RESUME TEMPLATE
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: 'YOUR FULL NAME',
                bold: true,
                size: 32,
                color: '0F172A',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: 'City, Country (Open to US Relocation / Remote)  |  +1-XXX-XXX-XXXX  |  you@email.com  |  linkedin.com/in/yourhandle',
                size: 20,
                color: '475569',
              }),
            ],
          }),

          sectionHeading('Professional Summary'),
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: '[Your Title, e.g. Software Engineer / Registered Nurse / Graduate Researcher] with [X]+ years of experience in [2–3 core areas]. Proven track record of [quantified impact, e.g. reducing latency by 35% / managing 12-bed ICU unit / publishing 2 IEEE papers].',
                size: 21,
                color: '334155',
              }),
            ],
          }),

          sectionHeading('Core Skills'),
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: 'Technical / Clinical: [Skill 1], [Skill 2], [Skill 3], [Skill 4]  •  Tools & Platforms: [Tool 1], [Tool 2], [Tool 3]  •  Languages: English (Fluent)',
                size: 21,
                color: '334155',
              }),
            ],
          }),

          sectionHeading('Experience'),
          new Paragraph({
            spacing: { before: 80, after: 40 },
            children: [
              new TextRun({
                text: '[Job Title] — [Company / University Name]',
                bold: true,
                size: 22,
                color: '0F172A',
              }),
              new TextRun({
                text: '   |   [City, Country]   |   [Month Year – Present]',
                size: 20,
                color: '475569',
              }),
            ],
          }),
          bulletLine(
            'Accomplished [X] as measured by [Y% or $ metric], by doing [specific action / tool]. (Google XYZ Formula)'
          ),
          bulletLine(
            'Built / led [project or system] serving [N] users, reducing [cost/time/errors] by [X%].'
          ),
          bulletLine(
            'Collaborated with cross-functional [engineering / clinical / research] teams to deliver [outcome] ahead of schedule.'
          ),

          sectionHeading('Education'),
          new Paragraph({
            spacing: { before: 80, after: 200 },
            children: [
              new TextRun({
                text: '[Degree, e.g. B.S. in Computer Science] — [University Name]',
                bold: true,
                size: 21,
                color: '0F172A',
              }),
              new TextRun({
                text: '   |   GPA: [X.XX / 4.00]   |   [Graduation Year]',
                size: 20,
                color: '475569',
              }),
            ],
          }),

          // PART 2: OUTREACH EMAIL TEMPLATES
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 320, after: 120 },
            children: [
              new TextRun({
                text: 'Part 2: 3 Proven US Outreach Email Templates',
                bold: true,
                size: 26,
                color: '0F172A',
              }),
            ],
          }),

          sectionHeading('Template 1: Professor GRA Cold Email (Funded MS / PhD)'),
          new Paragraph({
            spacing: { after: 140 },
            children: [
              new TextRun({
                text: 'Subject: Prospective Fall 2026 [MS/PhD] Applicant — Interest in [Research Topic] Lab\n\nDear Professor [Last Name],\n\nI have been following your lab’s recent work on [Specific Paper/Topic] at [University]. During my [undergraduate thesis / research role], I worked on [1-sentence project + metric], which aligns closely with your current grant focus.\n\nI am applying for Fall 2026 admission and would be grateful to know if you anticipate GRA openings for incoming students. My 1-page CV and transcript summary are attached.\n\nSincerely,\n[Your Name] | [LinkedIn / Google Scholar]',
                size: 20,
                color: '334155',
              }),
            ],
          }),

          sectionHeading('Template 2: GTA Department Inquiry'),
          new Paragraph({
            spacing: { after: 140 },
            children: [
              new TextRun({
                text: 'Subject: Graduate Teaching Assistantship (GTA) Inquiry — [Department Name], Fall 2026\n\nDear [Graduate Coordinator / Chair],\n\nI am applying to the [MS/PhD] in [Field] for Fall 2026 and am very interested in Graduate Teaching Assistantship (GTA) opportunities. I have [X] semesters of lab/tutoring experience in [Subject] and hold [TOEFL/IELTS Speaking score].\n\nCould you confirm whether admitted applicants are automatically considered for departmental GTA funding, or if a separate form is required?\n\nBest regards,\n[Your Name]',
                size: 20,
                color: '334155',
              }),
            ],
          }),

          sectionHeading('Template 3: Cap-Exempt H-1B Lab / Hospital Direct Pitch'),
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: 'Subject: [Role Title] Candidate ([Your Key Skill]) — Available for [Lab / Department]\n\nHi [Hiring Manager / PI Name],\n\nI noticed your team’s work on [Project/Department] at [University/Hospital]. With [X] years of hands-on experience in [Skill 1, Skill 2], I recently [quantified result].\n\nI have attached my 1-page US resume and would welcome 10 minutes to discuss how I can support your team.\n\nBest,\n[Your Name] | [Phone / LinkedIn]',
                size: 20,
                color: '334155',
              }),
            ],
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type':
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition':
        'attachment; filename="US-Career-Solutions-ATS-Resume-and-Email-Pack.docx"',
      'Cache-Control': 'no-store',
    },
  });
}
