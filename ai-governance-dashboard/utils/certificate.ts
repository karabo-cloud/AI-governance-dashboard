"use client";

import { CompletionState } from "@/types/module";
import { Module } from "@/types/module";

export async function generateCertificate(
  module: Module,
  completionState: CompletionState,
  organisationName: string = "Acme Organisation"
): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });

  const pageW = 297;
  const pageH = 210;
  const margin = 20;

  // Background
  doc.setFillColor(242, 242, 242);
  doc.rect(0, 0, pageW, pageH, "F");

  // Top red bar
  doc.setFillColor(227, 6, 19); // #E30613
  doc.rect(0, 0, pageW, 8, "F");

  // Bottom purple bar
  doc.setFillColor(88, 44, 131); // #582C83
  doc.rect(0, pageH - 8, pageW, 8, "F");

  // Left purple accent stripe
  doc.setFillColor(88, 44, 131);
  doc.rect(0, 8, 6, pageH - 16, "F");

  // White content area
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin + 6, 16, pageW - margin * 2 - 6, pageH - 32, 3, 3, "F");

  // Red dot + Michalsons branding
  doc.setFillColor(227, 6, 19);
  doc.circle(34, 26, 3, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(51, 51, 51);
  doc.text("Michalsons", 40, 28);

  // Title
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(88, 44, 131);
  doc.text("AI GOVERNANCE PROGRAMME", pageW / 2, 34, { align: "center" });

  doc.setFontSize(26);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(51, 51, 51);
  doc.text("Certificate of Completion", pageW / 2, 50, { align: "center" });

  // Divider line
  doc.setDrawColor(227, 6, 19);
  doc.setLineWidth(0.8);
  doc.line(pageW / 2 - 50, 54, pageW / 2 + 50, 54);

  // This certifies
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(102, 102, 102);
  doc.text("This certifies that", pageW / 2, 64, { align: "center" });

  // Organisation name
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(51, 51, 51);
  doc.text(organisationName, pageW / 2, 76, { align: "center" });

  // Has completed
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(102, 102, 102);
  doc.text("has successfully completed", pageW / 2, 86, { align: "center" });

  // Module name
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(88, 44, 131);
  doc.text(module.title, pageW / 2, 96, { align: "center" });

  // Steps completed label
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(51, 51, 51);
  doc.text("STEPS COMPLETED", margin + 16, 110);

  // Step list
  const moduleCompletion = completionState[module.id] || {};
  let yPos = 118;
  const leftCol = margin + 16;
  const rightCol = pageW / 2 + 10;
  let col = leftCol;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);

  module.steps.forEach((step, idx) => {
    const completion = moduleCompletion[step.id];
    const date = completion?.completedDate
      ? new Date(completion.completedDate).toLocaleDateString("en-ZA", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      : "—";

    // Checkmark
    doc.setTextColor(227, 6, 19);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("✓", col, yPos);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(51, 51, 51);
    doc.text(step.title, col + 6, yPos);

    doc.setTextColor(150, 150, 150);
    doc.text(date, col + 6, yPos + 4.5);

    yPos += 12;

    // Switch to right column halfway
    if (idx === Math.floor(module.steps.length / 2) - 1) {
      yPos = 118;
      col = rightCol;
    }
  });

  // Issue date
  const issueDate = new Date().toLocaleDateString("en-ZA", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  doc.setFontSize(9);
  doc.setTextColor(102, 102, 102);
  doc.setFont("helvetica", "normal");
  doc.text(`Issued: ${issueDate}`, pageW - margin - 10, pageH - 18, {
    align: "right",
  });

  // Signature line
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.3);
  doc.line(margin + 16, pageH - 22, margin + 70, pageH - 22);
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text("Authorised Signatory", margin + 16, pageH - 17);

  // Save
  const filename = `${module.title.replace(/\s+/g, "_")}_Certificate.pdf`;
  doc.save(filename);
}
