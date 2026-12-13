/** Builds a unique certificate ID, e.g. ELQ-2026-KX7P2Q. */
export function newCertificateId(now: Date = new Date(), rand: () => number = Math.random): string {
  const suffix = Math.floor(rand() * 36 ** 6)
    .toString(36)
    .toUpperCase()
    .padStart(6, "0");
  return `ELQ-${now.getFullYear()}-${suffix}`;
}

export interface CertificateData {
  name: string;
  date: string;
  id: string;
  pathLabel?: string;
}

export async function buildCertificatePdf({ name, date, id, pathLabel }: CertificateData) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const W = 297;
  const H = 210;
  const C = W / 2;
  const navy: [number, number, number] = [30, 35, 72];
  const gold: [number, number, number] = [184, 146, 62];
  const goldLight: [number, number, number] = [222, 196, 132];
  const ivory: [number, number, number] = [253, 250, 242];
  const soft: [number, number, number] = [92, 96, 128];

  doc.setFillColor(...ivory);
  doc.rect(0, 0, W, H, "F");
  // Navy outer frame + triple gold border
  doc.setFillColor(...navy);
  doc.rect(0, 0, W, 6, "F");
  doc.rect(0, H - 6, W, 6, "F");
  doc.rect(0, 0, 6, H, "F");
  doc.rect(W - 6, 0, 6, H, "F");
  doc.setDrawColor(...gold);
  doc.setLineWidth(1.4);
  doc.rect(10, 10, W - 20, H - 20);
  doc.setLineWidth(0.3);
  doc.rect(13, 13, W - 26, H - 26);
  doc.setDrawColor(...goldLight);
  doc.rect(15, 15, W - 30, H - 30);
  // Corner ornaments
  doc.setFillColor(...gold);
  for (const [x, y] of [
    [13, 13],
    [W - 13, 13],
    [13, H - 13],
    [W - 13, H - 13],
  ] as const) {
    doc.circle(x, y, 2.2, "F");
    doc.setDrawColor(...gold);
    doc.setLineWidth(0.4);
    const dx = x < C ? 1 : -1;
    const dy = y < H / 2 ? 1 : -1;
    doc.line(x, y, x + dx * 22, y);
    doc.line(x, y, x, y + dy * 22);
  }

  doc.setTextColor(...gold);
  doc.setFont("times", "bold");
  doc.setFontSize(12);
  doc.text("E L O Q U E N C E", C, 32, { align: "center" });

  doc.setTextColor(...navy);
  doc.setFont("times", "normal");
  doc.setFontSize(34);
  doc.text("CERTIFICATE OF COMPLETION", C, 52, { align: "center", charSpace: 1.2 });

  doc.setDrawColor(...gold);
  doc.setLineWidth(0.5);
  doc.line(C - 50, 60, C - 5, 60);
  doc.line(C + 5, 60, C + 50, 60);
  doc.setFillColor(...gold);
  doc.circle(C, 60, 1.3, "F");

  doc.setTextColor(...soft);
  doc.setFont("times", "italic");
  doc.setFontSize(14);
  doc.text("This certificate is proudly presented to", C, 78, { align: "center" });

  doc.setTextColor(...navy);
  doc.setFont("times", "bolditalic");
  doc.setFontSize(Math.min(38, (38 * 220) / Math.max(220, doc.getTextWidth(name))));
  doc.text(name, C, 100, { align: "center" });
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.4);
  doc.line(C - 75, 106, C + 75, 106);

  doc.setTextColor(...soft);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  if (pathLabel) {
    doc.setFont("times", "bold");
    doc.setFontSize(15);
    doc.text(`${pathLabel} English Learning Path`, C, 115, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
  }
  doc.text(
    "For successfully completing all 15 levels of ELOQUENCE and demonstrating",
    C,
    pathLabel ? 124 : 120,
    { align: "center" },
  );
  doc.text("dedication to improving English language skills.", C, pathLabel ? 131 : 127, {
    align: "center",
  });

  // Signature (left) and date (right)
  doc.setTextColor(...navy);
  doc.setFont("times", "italic");
  doc.setFontSize(20);
  doc.text("Eloquence", 70, 158, { align: "center" });
  doc.setDrawColor(...navy);
  doc.setLineWidth(0.3);
  doc.line(40, 162, 100, 162);
  doc.line(W - 100, 162, W - 40, 162);
  doc.setFont("times", "normal");
  doc.setFontSize(15);
  doc.text(date, W - 70, 158, { align: "center" });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...soft);
  doc.text("ELOQUENCE LEARNING TEAM", 70, 168, { align: "center" });
  doc.text("DATE OF ISSUE", W - 70, 168, { align: "center" });

  // Centre seal + brand
  doc.setFillColor(...gold);
  doc.circle(C, 160, 11, "F");
  doc.setDrawColor(...ivory);
  doc.setLineWidth(0.5);
  doc.circle(C, 160, 9, "S");
  doc.setTextColor(...ivory);
  doc.setFont("times", "bold");
  doc.setFontSize(16);
  doc.text("E", C, 165.5, { align: "center" });
  doc.setTextColor(...navy);
  doc.setFont("times", "bold");
  doc.setFontSize(14);
  doc.text("ELOQUENCE", C, 179, { align: "center", charSpace: 1 });
  doc.setTextColor(...gold);
  doc.setFont("times", "italic");
  doc.setFontSize(10.5);
  doc.text("Empowering Voices, One Word at a Time.", C, 185, { align: "center" });
  doc.setTextColor(...soft);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(`Certificate ID: ${id}`, C, 192, { align: "center" });
  return doc;
}

/** Generates the certificate as a real landscape A4 PDF and downloads it. */
export async function downloadCertificatePdf(data: CertificateData): Promise<void> {
  const doc = await buildCertificatePdf(data);
  doc.save(`ELOQUENCE-Certificate-${data.id}.pdf`);
}

/** Opens the certificate PDF in a new tab with the print dialog. */
export async function printCertificatePdf(data: CertificateData): Promise<void> {
  const doc = await buildCertificatePdf(data);
  doc.autoPrint();
  window.open(doc.output("bloburl"), "_blank");
}
