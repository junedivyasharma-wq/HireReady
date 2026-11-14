import PDFDocument from "pdfkit";

const clean = (value) =>
    String(value ?? "")
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/[\u201C\u201D]/g, '"')
        .replace(/[\u2013\u2014]/g, "-")
        .replace(/\u2026/g, "...")
        .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, "")
        .trim();

const MARGIN = 50;

export const buildResumePdf = (resume, res) => {
    const doc = new PDFDocument({ size: "A4", margin: MARGIN });
    const contentWidth = doc.page.width - MARGIN * 2;

  
    const fileName = clean(resume.name).replace(/[^a-zA-Z0-9]+/g, "_") || "resume";
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${fileName}_resume.pdf"`);
    doc.pipe(res);


    doc.font("Helvetica-Bold").fontSize(20).text(clean(resume.name));

    const contact = [resume.location, resume.email, resume.phone, ...(resume.links || [])]
        .map(clean)
        .filter(Boolean)
        .join("  |  ");
    if (contact) {
        doc.moveDown(0.2);
        doc.font("Helvetica").fontSize(10).text(contact);
    }
    doc.moveDown(0.8);

 
    const heading = (title) => {
        doc.font("Helvetica-Bold").fontSize(12).text(title.toUpperCase());
        const y = doc.y + 1;
        doc.moveTo(MARGIN, y).lineTo(MARGIN + contentWidth, y).lineWidth(0.5).stroke();
        doc.moveDown(0.4);
    };

    const bullet = (text) => {
        const t = clean(text);
        if (!t) return;
        doc.font("Helvetica").fontSize(10).text(`\u2022 ${t}`, {
            indent: 8,
            width: contentWidth,
        });
    };

    const hasItems = (arr) => Array.isArray(arr) && arr.length > 0;

    if (clean(resume.summary)) {
        heading("Summary");
        doc.font("Helvetica").fontSize(10).text(clean(resume.summary), { width: contentWidth });
        doc.moveDown(0.8);
    }

    if (hasItems(resume.skills)) {
        heading("Skills");
        doc.font("Helvetica").fontSize(10).text(
            resume.skills.map(clean).filter(Boolean).join(", "),
            { width: contentWidth }
        );
        doc.moveDown(0.8);
    }

    if (hasItems(resume.experience)) {
        heading("Experience");
        resume.experience.forEach((job) => {
            doc.font("Helvetica-Bold").fontSize(10).text(
                [job.role, job.company].map(clean).filter(Boolean).join(" - ")
            );
            if (clean(job.duration)) {
                doc.font("Helvetica-Oblique").fontSize(9).text(clean(job.duration));
            }
            (job.bullets || []).forEach(bullet);
            doc.moveDown(0.5);
        });
        doc.moveDown(0.3);
    }

    if (hasItems(resume.projects)) {
        heading("Projects");
        resume.projects.forEach((project) => {
            doc.font("Helvetica-Bold").fontSize(10).text(clean(project.name));
            (project.bullets || []).forEach(bullet);
            doc.moveDown(0.5);
        });
        doc.moveDown(0.3);
    }

    if (hasItems(resume.education)) {
        heading("Education");
        resume.education.forEach((edu) => {
            doc.font("Helvetica-Bold").fontSize(10).text(clean(edu.institute));
            const line = [
                edu.degree,
                edu.year,
                clean(edu.cgpa) ? `CGPA: ${clean(edu.cgpa)}` : "",
            ].map(clean).filter(Boolean).join(" | ");
            if (line) doc.font("Helvetica").fontSize(10).text(line);
            doc.moveDown(0.4);
        });
        doc.moveDown(0.3);
    }

    if (hasItems(resume.certifications)) {
        heading("Certifications");
        resume.certifications.forEach(bullet);
    }

    doc.end();
};