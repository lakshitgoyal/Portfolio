import { jsPDF } from 'jspdf';
import {
  EDUCATION,
  EXPERIENCES,
  FREELANCE_PROJECTS,
  LEADERSHIP_AND_ACTIVITIES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

export const RESUME_FILENAME = 'Lakshit_Goyal_Resume.pdf';

function toPdfAscii(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, '|');
}

export function buildResumePdfDocument(): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 38;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 36;

  let y = 38;

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = 38;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(26);
    y += 7;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(31, 56, 100); // #1F3864 navy accent
    doc.text(toPdfAscii(title.toUpperCase()), marginX, y);
    y += 3.5;
    doc.setDrawColor(31, 56, 100);
    doc.setLineWidth(0.7);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 11;
  };

  const writeWrappedText = (
    text: string,
    options: {
      fontSize?: number;
      style?: 'normal' | 'bold' | 'italic';
      color?: [number, number, number];
      indent?: number;
      lineHeight?: number;
      gapAfter?: number;
    } = {}
  ) => {
    const {
      fontSize = 8.4,
      style = 'normal',
      color = [30, 41, 59],
      indent = 0,
      lineHeight = fontSize * 1.32,
      gapAfter = 2,
    } = options;

    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(toPdfAscii(text), contentWidth - indent) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight + 2);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
    y += gapAfter;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text(toPdfAscii(PROFILE.name), marginX, y);
  y += 14;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(59, 130, 246);
  doc.text(toPdfAscii(PROFILE.tagline), marginX, y);
  y += 12;

  doc.setFontSize(8.3);
  doc.setTextColor(71, 85, 105);
  doc.text(
    toPdfAscii(
      `${PROFILE.location}  |  ${PROFILE.email}  |  ${PROFILE.phone}  |  linkedin.com/in/lakshitgoyal1726  |  github.com/lakshitgoyal`
    ),
    marginX,
    y
  );
  y += 4;

  // Education
  drawSectionHeader('Education');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(toPdfAscii(EDUCATION.institution), marginX, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(71, 85, 105);
  doc.text(toPdfAscii(EDUCATION.period), pageWidth - marginX, y, { align: 'right' });
  y += 11;

  writeWrappedText(
    `${EDUCATION.degree} (${EDUCATION.standing}) - ${EDUCATION.location}  |  CGPA: ${EDUCATION.cgpa}`,
    { fontSize: 8.4, color: [51, 65, 85], gapAfter: 2 }
  );

  // Experience
  drawSectionHeader('Experience');
  for (const exp of EXPERIENCES) {
    ensureSpace(26);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(toPdfAscii(`${exp.role} - ${exp.organization}`), marginX, y);

    const periodText = exp.mode ? `${exp.period} (${exp.mode})` : exp.period;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(71, 85, 105);
    doc.text(toPdfAscii(periodText), pageWidth - marginX, y, { align: 'right' });
    y += 11;

    for (const bullet of exp.highlights) {
      writeWrappedText(`- ${bullet}`, {
        fontSize: 8.3,
        color: [30, 41, 59],
        indent: 8,
        gapAfter: 1.5,
      });
    }
    y += 2.5;
  }

  // Freelance Work
  drawSectionHeader('Freelance Work');
  for (const item of FREELANCE_PROJECTS) {
    ensureSpace(26);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(toPdfAscii(`${item.client} (${item.urlLabel})`), marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(71, 85, 105);
    doc.text(toPdfAscii(item.period), pageWidth - marginX, y, { align: 'right' });
    y += 11;

    writeWrappedText(item.description, {
      fontSize: 8.3,
      color: [30, 41, 59],
      indent: 8,
      gapAfter: 3,
    });
  }

  // Projects
  drawSectionHeader('Projects');
  for (const proj of PROJECTS) {
    ensureSpace(22);
    const titleLine = proj.subtitle ? `${proj.title} - ${proj.subtitle}` : proj.title;
    writeWrappedText(`${titleLine}: ${proj.description} [${proj.tags.join(', ')}]`, {
      fontSize: 8.3,
      color: [30, 41, 59],
      indent: 0,
      gapAfter: 2.5,
    });
  }

  // Skills
  drawSectionHeader('Technical Skills');
  for (const group of SKILL_GROUPS) {
    writeWrappedText(`${group.title}: ${group.items.join(', ')}`, {
      fontSize: 8.3,
      color: [30, 41, 59],
      gapAfter: 1.8,
    });
  }

  // Leadership & Activities
  drawSectionHeader('Leadership & Activities');
  for (const act of LEADERSHIP_AND_ACTIVITIES) {
    const periodSuffix = act.period ? ` (${act.period})` : '';
    writeWrappedText(`- ${act.title}, ${act.organization}${periodSuffix}`, {
      fontSize: 8.3,
      color: [30, 41, 59],
      indent: 6,
      gapAfter: 1.5,
    });
  }

  doc.setProperties({
    title: `${PROFILE.name} - Resume`,
    subject: 'Software Engineering Resume',
    author: PROFILE.name,
  });

  return doc;
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function downloadResumePdf(): Promise<void> {
  try {
    const response = await fetch(PROFILE.resumeHref, {
      credentials: 'include',
      cache: 'no-cache',
    });

    if (response.ok) {
      const buffer = await response.arrayBuffer();
      const header = new TextDecoder('ascii').decode(buffer.slice(0, 5));
      if (header === '%PDF-' && buffer.byteLength > 500) {
        const blob = new Blob([buffer], { type: 'application/pdf' });
        triggerBlobDownload(blob, RESUME_FILENAME);
        return;
      }
    }
  } catch {
    // Fall back to client-side jsPDF generation below.
  }

  const doc = buildResumePdfDocument();
  const blob = doc.output('blob');
  triggerBlobDownload(blob, RESUME_FILENAME);
}
