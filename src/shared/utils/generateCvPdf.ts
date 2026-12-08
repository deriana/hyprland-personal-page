import { jsPDF } from 'jspdf';
import { PROFILE, PROJECTS } from '../../data/portfolio';
import {
  CAPABILITY_GROUPS,
  CERTIFICATIONS,
  EXPERIENCE_TIMELINE,
} from '../../features/landing/data/landingData';

/**
 * Generates and immediately downloads a selectable-text, ATS-friendly A4 PDF CV.
 */
export function downloadAtsCvPdf(): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 14) {
      doc.addPage();
      y = 16;
    }
  };

  const addSectionTitle = (title: string) => {
    ensureSpace(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(20, 20, 24);
    doc.text(title, margin, y);
    y += 1.8;
    doc.setDrawColor(190, 190, 198);
    doc.setLineWidth(0.35);
    doc.line(margin, y, pageWidth - margin, y);
    y += 4.5;
  };

  // Centered Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 15, 18);
  doc.text("Deryana Ma'ruf", pageWidth / 2, y, { align: 'center' });
  y += 5.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(85, 85, 95);
  doc.text(
    `${PROFILE.location} | ${PROFILE.email} | ${PROFILE.github} | ${PROFILE.linkedin}`,
    pageWidth / 2,
    y,
    { align: 'center' }
  );
  y += 5;

  doc.setFontSize(9.2);
  doc.setTextColor(55, 55, 65);
  const summaryLines = doc.splitTextToSize(
    'Backend, DevOps & AI Systems Engineer specializing in high-throughput Go & Java microservices, Laravel full-stack systems, Kubernetes/Docker infrastructure, and local LLM pipelines.',
    contentWidth - 10
  );
  doc.text(summaryLines, pageWidth / 2, y, { align: 'center' });
  y += summaryLines.length * 4.2 + 4;

  // Experience
  addSectionTitle('Experience');
  const workExperiences = EXPERIENCE_TIMELINE.filter((e) => e.org !== 'Lab');
  for (const exp of workExperiences) {
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.8);
    doc.setTextColor(18, 18, 22);
    doc.text(`${exp.role}  •  ${exp.org}`, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(90, 90, 100);
    doc.text(`${exp.period} | ${exp.badge}`, pageWidth - margin, y, { align: 'right' });
    y += 4.2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(55, 55, 65);
    const descLines = doc.splitTextToSize(exp.summary, contentWidth);
    doc.text(descLines, margin, y);
    y += descLines.length * 4;

    for (const bullet of exp.bullets) {
      const bLines = doc.splitTextToSize(`• ${bullet}`, contentWidth - 4);
      ensureSpace(bLines.length * 4);
      doc.text(bLines, margin + 2, y);
      y += bLines.length * 3.9;
    }
    y += 2.5;
  }

  // Selected Engineering Projects
  addSectionTitle('Selected Engineering Projects');
  for (const proj of PROJECTS.slice(0, 4)) {
    const line = `• ${proj.name} (${proj.year}) — ${proj.tagline}. Stack: ${proj.stack.slice(0, 5).join(', ')}.`;
    const pLines = doc.splitTextToSize(line, contentWidth - 2);
    ensureSpace(pLines.length * 4);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(45, 45, 55);
    doc.text(pLines, margin + 1, y);
    y += pLines.length * 4 + 1;
  }
  y += 2;

  // Certifications & Achievements
  addSectionTitle('Certifications & Achievements');
  for (const cert of CERTIFICATIONS) {
    const line = `• ${cert.title} — ${cert.issuer} (${cert.period}) | Credential ID: ${cert.credentialId}`;
    const cLines = doc.splitTextToSize(line, contentWidth - 2);
    ensureSpace(cLines.length * 4);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(45, 45, 55);
    doc.text(cLines, margin + 1, y);
    y += cLines.length * 4 + 0.8;
  }
  y += 3;

  // 3-Column Technical Skills Grid
  ensureSpace(44);
  const colGap = 5;
  const colWidth = (contentWidth - colGap * 2) / 3;
  const startY = y;
  let maxColBottom = startY;

  CAPABILITY_GROUPS.forEach((group, idx) => {
    const x = margin + idx * (colWidth + colGap);
    let colY = startY;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.4);
    doc.setTextColor(20, 20, 24);
    const titleLines = doc.splitTextToSize(group.title, colWidth);
    doc.text(titleLines, x, colY);
    colY += titleLines.length * 3.8 + 0.8;

    doc.setDrawColor(190, 190, 198);
    doc.setLineWidth(0.3);
    doc.line(x, colY, x + colWidth, colY);
    colY += 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(55, 55, 65);
    for (const skill of group.skills) {
      const sLines = doc.splitTextToSize(`• ${skill.name}`, colWidth);
      doc.text(sLines, x, colY);
      colY += sLines.length * 3.7;
    }
    if (colY > maxColBottom) maxColBottom = colY;
  });

  y = maxColBottom + 5;
  ensureSpace(8);
  doc.setDrawColor(220, 220, 225);
  doc.line(margin, y, pageWidth - margin, y);
  y += 4.5;
  doc.setFontSize(8.5);
  doc.setTextColor(80, 80, 90);
  doc.text('Languages: Indonesian (Native), English (Professional Working)', margin, y);
  doc.text('deryana.dev', pageWidth - margin, y, { align: 'right' });

  doc.save('CV_Deryana_Maruf.pdf');
}
