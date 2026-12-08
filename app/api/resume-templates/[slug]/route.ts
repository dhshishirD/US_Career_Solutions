import { NextRequest, NextResponse } from 'next/server';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  BorderStyle,
  TabStopType,
  TabStopPosition,
} from 'docx';
import { getResumeTemplateBySlug } from '@/lib/us-resume-templates';

export const runtime = 'nodejs';

function sectionHeading(title: string): Paragraph {
  return new Paragraph({
    spacing: { before: 180, after: 80 },
    border: {
      bottom: { color: '1E3A8A', space: 3, style: BorderStyle.SINGLE, size: 8 },
    },
    children: [
      new TextRun({
        text: title,
        bold: true,
        size: 21,
        font: 'Calibri',
        color: '1E3A8A',
      }),
    ],
  });
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const tpl = getResumeTemplateBySlug(slug);

  if (!tpl) {
    return NextResponse.json({ error: 'Template not found' }, { status: 404 });
  }

  const children: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: tpl.sampleHeader.name,
          bold: true,
          size: 32,
          font: 'Calibri',
          color: '0F172A',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: tpl.sampleHeader.headline,
          size: 20,
          font: 'Calibri',
          color: '1E3A8A',
          bold: true,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 140 },
      children: [
        new TextRun({
          text: tpl.sampleHeader.contactLine,
          size: 18,
          font: 'Calibri',
          color: '475569',
        }),
      ],
    }),
    sectionHeading('PROFESSIONAL SUMMARY'),
    new Paragraph({
      spacing: { after: 100 },
      children: [
        new TextRun({
          text: tpl.summary,
          size: 20,
          font: 'Calibri',
          color: '1E293B',
        }),
      ],
    }),
    sectionHeading('CORE SKILLS'),
    ...tpl.skillGroups.map(
      (sg) =>
        new Paragraph({
          spacing: { after: 50 },
          children: [
            new TextRun({ text: `${sg.label}: `, bold: true, size: 20, font: 'Calibri', color: '0F172A' }),
            new TextRun({ text: sg.items, size: 20, font: 'Calibri', color: '1E293B' }),
          ],
        })
    ),
    sectionHeading(tpl.experienceHeading),
  ];

  for (const exp of tpl.experiences) {
    children.push(
      new Paragraph({
        spacing: { before: 80, after: 20 },
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
        children: [
          new TextRun({ text: exp.role, bold: true, size: 21, font: 'Calibri', color: '0F172A' }),
          new TextRun({ text: `\t${exp.dates}`, bold: true, size: 19, font: 'Calibri', color: '475569' }),
        ],
      }),
      new Paragraph({
        spacing: { after: 50 },
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
        children: [
          new TextRun({
            text: exp.organization,
            italics: true,
            size: 19,
            font: 'Calibri',
            color: '334155',
          }),
          new TextRun({
            text: `\t${exp.location}`,
            italics: true,
            size: 19,
            font: 'Calibri',
            color: '64748B',
          }),
        ],
      })
    );

    for (const bullet of exp.bullets) {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 40 },
          children: [
            new TextRun({ text: bullet, size: 20, font: 'Calibri', color: '1E293B' }),
          ],
        })
      );
    }
  }

  children.push(sectionHeading('EDUCATION'));
  for (const edu of tpl.education) {
    children.push(
      new Paragraph({
        spacing: { before: 60, after: 20 },
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
        children: [
          new TextRun({ text: edu.degree, bold: true, size: 20, font: 'Calibri', color: '0F172A' }),
          new TextRun({ text: `\t${edu.year}`, bold: true, size: 19, font: 'Calibri', color: '475569' }),
        ],
      }),
      new Paragraph({
        spacing: { after: edu.details ? 20 : 60 },
        children: [
          new TextRun({
            text: `${edu.institution} — ${edu.location}`,
            italics: true,
            size: 19,
            font: 'Calibri',
            color: '334155',
          }),
        ],
      })
    );
    if (edu.details) {
      children.push(
        new Paragraph({
          spacing: { after: 60 },
          children: [new TextRun({ text: edu.details, size: 19, font: 'Calibri', color: '475569' })],
        })
      );
    }
  }

  children.push(sectionHeading(tpl.extraSectionTitle));
  for (const item of tpl.extraItems) {
    children.push(
      new Paragraph({
        bullet: { level: 0 },
        spacing: { after: 40 },
        children: [new TextRun({ text: item, size: 20, font: 'Calibri', color: '1E293B' })],
      })
    );
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 12240, height: 15840 }, // US Letter 8.5 x 11 inches
            margin: { top: 720, right: 864, bottom: 720, left: 864 },
          },
        },
        children,
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type':
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="US-${tpl.slug}-template.docx"`,
      'Cache-Control': 'no-store',
    },
  });
}
