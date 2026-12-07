import PDFDocument from 'pdfkit';

const FONT_FAMILIES = {
  sans: { regular: 'Helvetica', bold: 'Helvetica-Bold', oblique: 'Helvetica-Oblique' },
  serif: { regular: 'Times-Roman', bold: 'Times-Bold', oblique: 'Times-Italic' },
  mono: { regular: 'Courier', bold: 'Courier-Bold', oblique: 'Courier-Oblique' },
};

const FONT_SCALES = {
  small: 0.92,
  medium: 1.0,
  large: 1.08,
};

const SECTION_LABELS = {
  summary: 'Professional Summary',
  experience: 'Work Experience',
  projects: 'Projects',
  education: 'Education',
  skills: 'Technical Skills',
  certifications: 'Certifications & Awards',
};

function sanitizeText(value) {
  return String(value ?? '')
    .replace(/\r\n/g, '\n')
    .trim();
}

export function generateResumePdfBuffer(resume) {
  return new Promise((resolve, reject) => {
    const settings = resume.settings || {};
    const template = settings.template || 'modern';
    const accent = settings.accentColor || '#2563eb';
    const fonts = FONT_FAMILIES[settings.fontFamily] || FONT_FAMILIES.sans;
    const scale = FONT_SCALES[settings.fontSize] || 1.0;

    const doc = new PDFDocument({
      size: 'LETTER',
      margins: { top: 40, bottom: 40, left: 44, right: 44 },
      info: {
        Title: resume.title || resume.personalInfo?.fullName || 'Resume',
        Author: resume.personalInfo?.fullName || 'Resume Builder',
        Creator: 'Resume Builder Web Application',
      },
    });

    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const pageWidth = doc.page.width;
    const contentWidth = pageWidth - doc.page.margins.left - doc.page.margins.right;
    const bottomLimit = doc.page.height - doc.page.margins.bottom;
    const leftX = doc.page.margins.left;

    const sz = (base) => Math.round(base * scale * 10) / 10;

    const ensureSpace = (neededHeight) => {
      if (doc.y + neededHeight > bottomLimit) {
        doc.addPage();
      }
    };

    const drawHeader = () => {
      const p = resume.personalInfo || {};
      const fullName = sanitizeText(p.fullName) || 'Your Name';
      const jobTitle = sanitizeText(p.jobTitle);
      const contactParts = [
        sanitizeText(p.email),
        sanitizeText(p.phone),
        sanitizeText(p.location),
        sanitizeText(p.website),
        sanitizeText(p.linkedin),
        sanitizeText(p.github),
      ].filter(Boolean);

      if (template === 'modern') {
        doc
          .rect(leftX, doc.y, 4, jobTitle ? 46 : 30)
          .fill(accent);

        const textX = leftX + 14;
        const startY = doc.y;
        doc
          .font(fonts.bold)
          .fontSize(sz(21))
          .fillColor('#0f172a')
          .text(fullName, textX, startY, { width: contentWidth - 14 });

        if (jobTitle) {
          doc
            .font(fonts.regular)
            .fontSize(sz(11.5))
            .fillColor(accent)
            .text(jobTitle, textX, doc.y + 1, { width: contentWidth - 14 });
        }

        doc.y = Math.max(doc.y + 6, startY + (jobTitle ? 50 : 34));
        if (contactParts.length > 0) {
          doc
            .font(fonts.regular)
            .fontSize(sz(8.8))
            .fillColor('#475569')
            .text(contactParts.join('  •  '), leftX, doc.y, { width: contentWidth });
        }
        doc.moveDown(0.5);
        doc
          .moveTo(leftX, doc.y)
          .lineTo(leftX + contentWidth, doc.y)
          .lineWidth(1.2)
          .strokeColor(accent)
          .stroke();
        doc.moveDown(0.6);
      } else if (template === 'classic') {
        doc
          .font(fonts.bold)
          .fontSize(sz(22))
          .fillColor('#111827')
          .text(fullName, leftX, doc.y, { width: contentWidth, align: 'center' });

        if (jobTitle) {
          doc
            .font(fonts.oblique)
            .fontSize(sz(11))
            .fillColor('#374151')
            .text(jobTitle, leftX, doc.y + 1, { width: contentWidth, align: 'center' });
        }

        if (contactParts.length > 0) {
          doc
            .font(fonts.regular)
            .fontSize(sz(8.8))
            .fillColor('#4b5563')
            .text(contactParts.join('  |  '), leftX, doc.y + 4, {
              width: contentWidth,
              align: 'center',
            });
        }

        doc.moveDown(0.5);
        doc
          .moveTo(leftX, doc.y)
          .lineTo(leftX + contentWidth, doc.y)
          .lineWidth(1)
          .strokeColor('#111827')
          .stroke();
        doc.moveDown(0.6);
      } else {
        // Minimal template
        doc
          .font(fonts.bold)
          .fontSize(sz(20))
          .fillColor('#0f172a')
          .text(fullName, leftX, doc.y, { width: contentWidth });

        if (jobTitle) {
          doc
            .font(fonts.regular)
            .fontSize(sz(10.5))
            .fillColor('#64748b')
            .text(jobTitle, leftX, doc.y + 1, { width: contentWidth });
        }

        if (contactParts.length > 0) {
          doc
            .font(fonts.regular)
            .fontSize(sz(8.5))
            .fillColor('#64748b')
            .text(contactParts.join('  /  '), leftX, doc.y + 4, { width: contentWidth });
        }
        doc.moveDown(0.8);
      }
    };

    const drawSectionHeading = (label) => {
      ensureSpace(34);
      doc.moveDown(0.25);
      if (template === 'modern') {
        doc
          .font(fonts.bold)
          .fontSize(sz(10.5))
          .fillColor(accent)
          .text(label.toUpperCase(), leftX, doc.y, {
            width: contentWidth,
            characterSpacing: 0.7,
          });
        doc
          .moveTo(leftX, doc.y + 2)
          .lineTo(leftX + contentWidth, doc.y + 2)
          .lineWidth(0.6)
          .strokeColor('#cbd5e1')
          .stroke();
        doc.y += 6;
      } else if (template === 'classic') {
        doc
          .font(fonts.bold)
          .fontSize(sz(11))
          .fillColor('#111827')
          .text(label.toUpperCase(), leftX, doc.y, {
            width: contentWidth,
            characterSpacing: 0.5,
          });
        doc
          .moveTo(leftX, doc.y + 1)
          .lineTo(leftX + contentWidth, doc.y + 1)
          .lineWidth(0.8)
          .strokeColor('#374151')
          .stroke();
        doc.y += 5;
      } else {
        doc
          .font(fonts.bold)
          .fontSize(sz(9.5))
          .fillColor('#475569')
          .text(label.toUpperCase(), leftX, doc.y, {
            width: contentWidth,
            characterSpacing: 1.1,
          });
        doc.y += 3;
      }
    };

    const drawBullets = (bullets) => {
      const clean = (bullets || []).map(sanitizeText).filter(Boolean);
      for (const bullet of clean) {
        const textHeight = doc.heightOfString(bullet, {
          width: contentWidth - 14,
          font: fonts.regular,
          fontSize: sz(9.4),
        });
        ensureSpace(textHeight + 4);
        const y = doc.y;
        doc
          .font(fonts.bold)
          .fontSize(sz(9.4))
          .fillColor(template === 'modern' ? accent : '#334155')
          .text('•', leftX + 4, y);
        doc
          .font(fonts.regular)
          .fontSize(sz(9.4))
          .fillColor('#1e293b')
          .text(bullet, leftX + 14, y, {
            width: contentWidth - 14,
            lineGap: 1.5,
          });
        doc.y += 2;
      }
    };

    const drawSplitRow = (leftText, rightText, { leftColor = '#0f172a', rightColor = '#475569', leftFont = fonts.bold, leftSize = sz(10.2) } = {}) => {
      const y = doc.y;
      const rightWidth = rightText ? 160 : 0;
      const leftWidth = contentWidth - rightWidth - (rightText ? 8 : 0);

      doc
        .font(leftFont)
        .fontSize(leftSize)
        .fillColor(leftColor)
        .text(leftText, leftX, y, { width: leftWidth });
      const afterLeftY = doc.y;

      if (rightText) {
        doc
          .font(fonts.regular)
          .fontSize(sz(8.8))
          .fillColor(rightColor)
          .text(rightText, leftX + contentWidth - rightWidth, y + 1, {
            width: rightWidth,
            align: 'right',
          });
      }
      doc.y = Math.max(afterLeftY, doc.y);
    };

    const renderers = {
      summary: () => {
        const text = sanitizeText(resume.summary);
        if (!text) return;
        drawSectionHeading(SECTION_LABELS.summary);
        ensureSpace(32);
        doc
          .font(fonts.regular)
          .fontSize(sz(9.5))
          .fillColor('#1e293b')
          .text(text, leftX, doc.y, { width: contentWidth, lineGap: 2 });
        doc.moveDown(0.35);
      },

      experience: () => {
        const items = (resume.experience || []).filter(
          (item) => sanitizeText(item.role) || sanitizeText(item.company)
        );
        if (items.length === 0) return;
        drawSectionHeading(SECTION_LABELS.experience);

        items.forEach((item, idx) => {
          ensureSpace(44);
          const dateRange = [
            sanitizeText(item.startDate),
            item.current ? 'Present' : sanitizeText(item.endDate),
          ]
            .filter(Boolean)
            .join(' – ');

          const titleLine = sanitizeText(item.role) || 'Role';
          drawSplitRow(titleLine, dateRange);

          const subtitleParts = [sanitizeText(item.company), sanitizeText(item.location)].filter(Boolean);
          if (subtitleParts.length > 0) {
            doc
              .font(fonts.oblique)
              .fontSize(sz(9.3))
              .fillColor('#475569')
              .text(subtitleParts.join(' • '), leftX, doc.y, { width: contentWidth });
          }

          doc.y += 2;
          drawBullets(item.bullets);
          if (idx < items.length - 1) doc.moveDown(0.35);
        });
        doc.moveDown(0.25);
      },

      projects: () => {
        const items = (resume.projects || []).filter((item) => sanitizeText(item.name));
        if (items.length === 0) return;
        drawSectionHeading(SECTION_LABELS.projects);

        items.forEach((item, idx) => {
          ensureSpace(40);
          const dateRange = [sanitizeText(item.startDate), sanitizeText(item.endDate)]
            .filter(Boolean)
            .join(' – ');
          const heading = [sanitizeText(item.name), sanitizeText(item.role)]
            .filter(Boolean)
            .join(' — ');

          drawSplitRow(heading, dateRange);

          const tech = (item.techStack || []).map(sanitizeText).filter(Boolean);
          const metaParts = [];
          if (tech.length > 0) metaParts.push(`Tech: ${tech.join(', ')}`);
          if (sanitizeText(item.url)) metaParts.push(sanitizeText(item.url));
          if (metaParts.length > 0) {
            doc
              .font(fonts.oblique)
              .fontSize(sz(8.8))
              .fillColor('#475569')
              .text(metaParts.join('  |  '), leftX, doc.y, { width: contentWidth });
          }

          doc.y += 2;
          drawBullets(item.bullets);
          if (idx < items.length - 1) doc.moveDown(0.35);
        });
        doc.moveDown(0.25);
      },

      education: () => {
        const items = (resume.education || []).filter(
          (item) => sanitizeText(item.degree) || sanitizeText(item.institution)
        );
        if (items.length === 0) return;
        drawSectionHeading(SECTION_LABELS.education);

        items.forEach((item, idx) => {
          ensureSpace(34);
          const degreeLine = sanitizeText(item.degree) || sanitizeText(item.institution);
          drawSplitRow(degreeLine, sanitizeText(item.graduationDate));

          const subParts = [
            sanitizeText(item.institution),
            sanitizeText(item.location),
            sanitizeText(item.gpa) ? `GPA: ${sanitizeText(item.gpa)}` : '',
          ].filter(Boolean);

          if (subParts.length > 0) {
            doc
              .font(fonts.regular)
              .fontSize(sz(9.2))
              .fillColor('#475569')
              .text(subParts.join(' • '), leftX, doc.y, { width: contentWidth });
          }

          if (sanitizeText(item.highlights)) {
            doc
              .font(fonts.regular)
              .fontSize(sz(9))
              .fillColor('#334155')
              .text(sanitizeText(item.highlights), leftX, doc.y + 1, { width: contentWidth });
          }
          if (idx < items.length - 1) doc.moveDown(0.3);
        });
        doc.moveDown(0.25);
      },

      skills: () => {
        const groups = (resume.skills || []).filter(
          (group) => sanitizeText(group.category) || (group.items && group.items.length > 0)
        );
        if (groups.length === 0) return;
        drawSectionHeading(SECTION_LABELS.skills);

        for (const group of groups) {
          const itemsText = (group.items || []).map(sanitizeText).filter(Boolean).join(', ');
          if (!itemsText && !sanitizeText(group.category)) continue;
          ensureSpace(16);
          const label = sanitizeText(group.category);
          if (label) {
            doc
              .font(fonts.bold)
              .fontSize(sz(9.3))
              .fillColor('#0f172a')
              .text(`${label}: `, leftX, doc.y, { continued: Boolean(itemsText), width: contentWidth });
            if (itemsText) {
              doc
                .font(fonts.regular)
                .fontSize(sz(9.3))
                .fillColor('#334155')
                .text(itemsText, { width: contentWidth });
            }
          } else {
            doc
              .font(fonts.regular)
              .fontSize(sz(9.3))
              .fillColor('#334155')
              .text(itemsText, leftX, doc.y, { width: contentWidth });
          }
          doc.y += 2;
        }
        doc.moveDown(0.25);
      },

      certifications: () => {
        const items = (resume.certifications || []).filter((item) => sanitizeText(item.name));
        if (items.length === 0) return;
        drawSectionHeading(SECTION_LABELS.certifications);

        for (const item of items) {
          ensureSpace(18);
          const left = [sanitizeText(item.name), sanitizeText(item.issuer)]
            .filter(Boolean)
            .join(' — ');
          drawSplitRow(left, sanitizeText(item.date), {
            leftFont: fonts.regular,
            leftSize: sz(9.3),
            leftColor: '#1e293b',
          });
          doc.y += 1;
        }
        doc.moveDown(0.2);
      },
    };

    drawHeader();

    const hiddenSet = new Set(settings.hiddenSections || []);
    const order = Array.isArray(settings.sectionOrder) && settings.sectionOrder.length > 0
      ? settings.sectionOrder
      : Object.keys(SECTION_LABELS);

    for (const sectionKey of order) {
      if (hiddenSet.has(sectionKey)) continue;
      const fn = renderers[sectionKey];
      if (fn) fn();
    }

    doc.end();
  });
}
