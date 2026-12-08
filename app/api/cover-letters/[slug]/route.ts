import { NextRequest, NextResponse } from 'next/server';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  BorderStyle,
} from 'docx';
import { getCoverLetterBySlug, UsCoverLetterTemplate } from '@/lib/cover-letters-data';

export const runtime = 'nodejs';

function buildPlainTextLetter(cl: UsCoverLetterTemplate): string {
  const lines: string[] = [
    cl.senderHeader.name,
    cl.senderHeader.contactLine,
    '',
    cl.dateLine,
    '',
    ...cl.recipientBlock,
    '',
    `Subject: ${cl.subjectLine}`,
    '',
    cl.salutation,
    '',
    ...cl.paragraphs.flatMap((p) => [p, '']),
    cl.closing,
    cl.signatureName,
  ];
  return lines.join('\n') + '\n';
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const cl = getCoverLetterBySlug(slug);

  if (!cl) {
    return NextResponse.json({ error: 'Cover letter template not found' }, { status: 404 });
  }

  const format = (req.nextUrl.searchParams.get('format') || 'docx').toLowerCase();

  if (format === 'txt') {
    const txt = buildPlainTextLetter(cl);
    return new NextResponse(txt, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': `attachment; filename="US-${cl.slug}.txt"`,
        'Cache-Control': 'no-store',
      },
    });
  }

  const children: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: cl.senderHeader.name,
          bold: true,
          size: 28,
          font: 'Calibri',
          color: '0F172A',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 180 },
      border: {
        bottom: { color: 'CBD5E1', space: 6, style: BorderStyle.SINGLE, size: 6 },
      },
      children: [
        new TextRun({
          text: cl.senderHeader.contactLine,
          size: 19,
          font: 'Calibri',
          color: '475569',
        }),
      ],
    }),
    new Paragraph({
      spacing: { before: 120, after: 140 },
      children: [
        new TextRun({
          text: cl.dateLine,
          size: 21,
          font: 'Calibri',
          color: '334155',
        }),
      ],
    }),
    ...cl.recipientBlock.map(
      (line, idx) =>
        new Paragraph({
          spacing: { after: idx === cl.recipientBlock.length - 1 ? 160 : 30 },
          children: [
            new TextRun({
              text: line,
              size: 21,
              font: 'Calibri',
              color: '1E293B',
            }),
          ],
        })
    ),
    new Paragraph({
      spacing: { after: 160 },
      children: [
        new TextRun({
          text: `Subject: ${cl.subjectLine}`,
          bold: true,
          size: 21,
          font: 'Calibri',
          color: '0F172A',
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 120 },
      children: [
        new TextRun({
          text: cl.salutation,
          size: 21,
          font: 'Calibri',
          color: '0F172A',
        }),
      ],
    }),
    ...cl.paragraphs.map(
      (p) =>
        new Paragraph({
          spacing: { after: 140, line: 276 },
          children: [
            new TextRun({
              text: p,
              size: 21,
              font: 'Calibri',
              color: '1E293B',
            }),
          ],
        })
    ),
    new Paragraph({
      spacing: { before: 120, after: 180 },
      children: [
        new TextRun({
          text: cl.closing,
          size: 21,
          font: 'Calibri',
          color: '1E293B',
        }),
      ],
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: cl.signatureName,
          bold: true,
          size: 21,
          font: 'Calibri',
          color: '0F172A',
        }),
      ],
    }),
  ];

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4 210mm x 297mm
            margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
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
      'Content-Disposition': `attachment; filename="US-${cl.slug}.docx"`,
      'Cache-Control': 'no-store',
    },
  });
}
