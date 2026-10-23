import { expect, it } from "vitest";
import { buildCertificatePdf, newCertificateId } from "@/lib/certificate";

it("creates a selectable-text landscape A4 PDF", async () => {
  const doc = await buildCertificatePdf({name: "Aisha Learner", date: "October 23, 2026", id: "ELQ-2026-TEST01"});
  expect(doc.internal.pageSize.getWidth()).toBeCloseTo(297, 0);
  expect(doc.internal.pageSize.getHeight()).toBeCloseTo(210, 0);
  const output = doc.output();
  expect(output.startsWith("%PDF-")).toBe(true);
  expect(output).toContain("Aisha Learner");
  expect(output).toContain("ELQ-2026-TEST01");
});
it("generates an ID using the actual issue year", () => {
  expect(newCertificateId(new Date("2026-10-23T08:20:00Z"), () => 0)).toBe("ELQ-2026-000000");
});
