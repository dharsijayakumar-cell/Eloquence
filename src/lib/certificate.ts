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
}

export async function buildCertificatePdf({ name, date, id }: CertificateData) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const W = 297;
  const H = 210;
  const navy: [number, number, number] = [38, 42, 82];
  const gold: [number, number, number] = [176, 141, 60];
  const ivory: [number, number, number] = [252, 250, 244];

  doc.setFillColor(...ivory);
  doc.rect(0, 0, W, H, "F");
  doc.setDrawColor(...gold);
  doc.setLineWidth(1.2);
  doc.rect(10, 10, W - 20, H - 20);
  doc.setLineWidth(0.4);
  doc.rect(13, 13, W - 26, H - 26);

  doc.setTextColor(...navy);
  doc.setFont("times", "italic");
  doc.setFontSize(15);
  doc.text("E L O Q U E N C E", W / 2, 34, { align: "center" });

  doc.setFont("times", "normal");
  doc.setFontSize(34);
  doc.text("Certificate of Completion", W / 2, 58, { align: "center" });

  doc.setDrawColor(...gold);
  doc.setLineWidth(0.5);
  doc.line(W / 2 - 32, 66, W / 2 + 32, 66);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text("This certifies that", W / 2, 84, { align: "center" });

  doc.setFont("times", "italic");
  doc.setFontSize(30);
  const nameWidth = doc.getTextWidth(name);
  if (nameWidth > W - 60) doc.setFontSize(30 * (W - 60) / nameWidth);
  doc.text(name, W / 2, 100, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text("has successfully completed the 15-level ELOQUENCE English-learning journey,", W / 2, 118, { align: "center" });
  doc.text("covering grammar, vocabulary, idioms, comprehension and everyday communication.", W / 2, 126, { align: "center" });

  doc.setFontSize(11);
  doc.text(`Date of completion: ${date}`, 30, 172);
  doc.text(`Certificate ID: ${id}`, W - 30, 172, { align: "right" });

  doc.setFont("times", "italic");
  doc.setFontSize(10);
  doc.setTextColor(...gold);
  doc.text("eloquence", W / 2, 186, { align: "center" });
  return doc;
}

/** Generates the certificate as a real landscape A4 PDF and downloads it. */
export async function downloadCertificatePdf(data: CertificateData): Promise<void> {
  const doc = await buildCertificatePdf(data);
  doc.save(`ELOQUENCE-Certificate-${data.id}.pdf`);
}

/** Opens the certificate PDF in a new tab with the print dialog. */
export async function printCertificatePdf(data: CertificateData): Promise<void> {
  const tab = window.open("", "_blank");
  if (!tab) throw new Error("Please allow a new tab to print your certificate.");
  const doc = await buildCertificatePdf(data);
  doc.autoPrint();
  tab.location.href = String(doc.output("bloburl"));
}
